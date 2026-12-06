import type { Creation } from '../character';
import { aeloriaEnglish } from './aeloria.en';
import type { Destination } from './types';

export type Reaction = 'power' | 'healing' | 'magic' | 'physical' | 'monster' | 'few' | 'neutral';

const startingReactions: Record<Creation['skill'], Reaction> = {
  appraisal: 'neutral',
  ember: 'magic',
  mending: 'healing',
  step: 'neutral',
};

export function reactionForSkill(skill: Creation['skill']): Reaction {
  return startingReactions[skill];
}

export class Conversation {
  private index = 0;

  constructor(
    private key: string,
    private readonly reaction: Reaction = 'neutral',
    private readonly script = aeloriaEnglish,
  ) {}

  get node() { return this.script[this.key]; }
  get line() { return this.node.lines[this.index]; }
  get last() { return this.index === this.node.lines.length - 1; }

  advance(choice?: number): Extract<Destination, { finish: string }>['finish'] | undefined {
    if (!this.last) {
      if (choice === undefined) this.index++;
      return;
    }
    const destination = choice === undefined ? this.node.next : this.node.choices?.[choice]?.target;
    if (!destination) return;
    if ('finish' in destination) return destination.finish;
    this.key = destination.node === '$reaction'
      ? this.reaction === 'neutral' ? 'forgetting-body' : `reaction-${this.reaction}`
      : destination.node;
    this.index = 0;
  }
}
