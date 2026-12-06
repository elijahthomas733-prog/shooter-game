import { expect, test } from '@playwright/test';
import { catalog, rankColors, searchSkills } from '../src/skills/catalog';
import artwork from '../src/skills/artwork-manifest.json' with { type: 'json' };
import { selectionProblem, SkillSelection, validSelection } from '../src/skills/selection';

test('the supplied catalog keeps all 112 unique IDs and seven approved ranks', () => {
  expect(catalog.length).toBe(112);
  expect(new Set(catalog.map(skill => skill.id)).size).toBe(112);
  expect(Object.keys(rankColors)).toEqual(['Common','Uncommon','Rare','Epic','Legendary','Mythical','Divine']);
  expect(Object.values(rankColors)).toEqual(['#b5c7da','#64e4a1','#5cbaff','#be8cff','#f8c86d','#ff728e','#fff0bd']);
  const totals = Object.fromEntries(Object.keys(rankColors).map(rank =>
    [rank, catalog.filter(skill => skill.baseRank === rank).length]));
  expect(totals).toEqual({Common:36, Uncommon:23, Rare:9, Epic:6, Legendary:14, Mythical:8, Divine:16});
  expect(searchSkills('  WORLDWALKER ', 'Divine')).toHaveLength(1);
  expect(searchSkills('Worldwalker', 'Magic')).toHaveLength(0);
  expect(searchSkills('cleaning', 'All Skills')[0].baseRank).toBe('Common');
  for (const skill of catalog) {
    expect(Object.keys(skill).sort()).toEqual(['baseRank','category','description','icon','id','name']);
    expect(skill.name.length).toBeGreaterThan(0);
    expect(skill.description.length).toBeGreaterThan(0);
    expect(artwork[skill.id as keyof typeof artwork]).toMatchObject({ fallback: skill.icon });
  }
  expect(new Set(Object.values(artwork).map(entry => entry.file)).size).toBe(112);
});

test('one Divine is valid, but a second Divine, duplicates, and mixed ranks cannot replace it', () => {
  const draft = new SkillSelection();
  expect(draft.acquire('hero')).toBeUndefined();
  expect(draft.acquire('hero')).toContain('once');
  expect(draft.acquire('saint')).toContain('only one Divine');
  expect(draft.acquire('water-drop')).toContain('Release your other gifts');
  expect(draft.ids).toEqual(['hero']);
  draft.release('hero');
  expect(draft.acquire('water-drop')).toBeUndefined();
  expect(draft.acquire('hero')).toContain('Release your other gifts');
  expect(validSelection(draft.ids)).toBe(true);
});

test('three Mythical gifts are valid and a fourth is rejected', () => {
  const mythical = catalog.filter(skill => skill.baseRank === 'Mythical').slice(0, 3).map(skill => skill.id);
  const draft = new SkillSelection();
  for (const id of mythical) expect(draft.acquire(id)).toBeUndefined();
  expect(draft.acquire('water-drop')).toContain('up to three');
  expect(draft.ids).toEqual(mythical);
  expect(validSelection(draft.ids)).toBe(true);
  draft.release(mythical[0]);
  expect(draft.acquire('water-drop')).toBeUndefined();
  expect(validSelection(JSON.parse(JSON.stringify(draft.ids)))).toBe(true);
  expect(validSelection(['hero', 'hero'])).toBe(false);
  expect(validSelection(['hero', 'water-drop'])).toBe(false);
  expect(validSelection(['unknown'])).toBe(false);
  expect(validSelection([])).toBe(false);
  expect(selectionProblem([])).toContain('at least one');
});
