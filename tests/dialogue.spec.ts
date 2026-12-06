import { expect, test } from '@playwright/test';
import { aeloriaEnglish } from '../src/dialogue/aeloria.en';
import { Conversation, reactionForSkill } from '../src/dialogue/conversation';
import type { Reaction } from '../src/dialogue/conversation';

function play(start: string, reaction: Reaction = 'neutral', selections: number[] = []) {
  const conversation = new Conversation(start, reaction);
  const spoken: string[] = [];
  const scenes = new Set<number>();
  for (let step = 0; step < 150; step++) {
    spoken.push(conversation.line.text);
    scenes.add(conversation.node.scene);
    const choice = conversation.last && conversation.node.choices
      ? (selections.shift() ?? 0) : undefined;
    const finish = conversation.advance(choice);
    if (finish) return { spoken, scenes: [...scenes], finish };
  }
  throw new Error('Dialogue did not reach an endpoint');
}

test('all 81 opening choice combinations converge once and unlock skills', () => {
  const questionReplies = [
    "You're in my little sanctuary, a place between life and death.",
    'Oh dear, where are my manners?',
    'Ah... I was wondering when you would ask.',
  ];
  const promises = [
    "That's what I like to hear. Good.",
    "That's all anyone can ask of you, my dear.",
    'My, my! Such ambition from such a tiny little soul!',
  ];
  for (const question of [0, 1, 2]) {
    for (const secondChance of [0, 1, 2]) {
      for (const promise of [0, 1, 2]) {
        for (const gift of [0, 1, 2]) {
          const result = play('awakening', 'neutral', [question, secondChance, promise, gift]);
          expect(result.finish).toBe('skills');
          expect(result.scenes).toEqual([1, 2, 3, 4]);
          expect(result.spoken).toContain(questionReplies[question]);
          expect(result.spoken.filter(line => line === 'My name is Aeloria, the Goddess of Love and Rebirth.')).toHaveLength(1);
          expect(result.spoken.filter(line => line === "I'm afraid your previous life has come to an end, my dear.")).toHaveLength(1);
          expect(result.spoken).toContain(promises[promise]);
          expect(result.spoken.includes('Think of them as little seeds of possibility.')).toBe(gift === 1);
          expect(result.spoken.includes('One Divine blessing takes all of your starting gifts. Otherwise, you may choose up to three gifts of any other rank.')).toBe(gift === 2);
          expect(new Set(result.spoken).size).toBe(result.spoken.length);
        }
      }
    }
  }
});

test('every reaction feeds character creation and all farewell choices reach reincarnation', () => {
  for (const reaction of ['power', 'healing', 'magic', 'physical', 'monster', 'few', 'neutral'] as const) {
    const result = play('review', reaction);
    expect(result.finish).toBe('appearance');
    expect(result.scenes).toEqual([5, 6]);
    if (reaction !== 'neutral') {
      for (const line of aeloriaEnglish[`reaction-${reaction}`].lines) expect(result.spoken).toContain(line.text);
    }
    expect(new Set(result.spoken).size).toBe(result.spoken.length);
  }
  expect(reactionForSkill('mending')).toBe('healing');
  expect(reactionForSkill('ember')).toBe('magic');
  expect(reactionForSkill('appraisal')).toBe('neutral');
  expect(reactionForSkill('step')).toBe('neutral');

  const farewellReplies = [
    "You're very welcome, sweetheart.",
    'Hehe... who knows?',
    'Then off you go, my dear.',
  ];
  for (const choice of [0, 1, 2]) {
    const result = play('new-form', 'neutral', [choice]);
    expect(result.finish).toBe('reincarnation');
    expect(result.scenes).toEqual([7, 8]);
    expect(result.spoken).toContain(farewellReplies[choice]);
  }
});

test('dialogue and animation identifiers are stable and targets exist', () => {
  const lineIds = new Set<string>();
  for (const [id, node] of Object.entries(aeloriaEnglish)) {
    expect(node.lines.length, id).toBeGreaterThan(0);
    expect(Boolean(node.choices) !== Boolean(node.next), id).toBe(true);
    const destinations = node.next ? [node.next] : node.choices!.map(choice => choice.target);
    for (const destination of destinations) {
      if ('node' in destination && destination.node !== '$reaction') expect(aeloriaEnglish[destination.node]).toBeDefined();
    }
    for (const line of node.lines) {
      expect(lineIds.has(line.id)).toBe(false);
      expect(line.expression).toBeTruthy();
      expect(line.gesture).toBeTruthy();
      lineIds.add(line.id);
    }
  }
});
