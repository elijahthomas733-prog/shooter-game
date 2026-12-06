import { skillById } from './skills/catalog';
import { validSelection } from './skills/selection';

export const modes = [
  { id: 'memory', name: 'Memorybound', icon: '◇', description: 'Begin again with the memories of your life on Earth.' },
  { id: 'new-soul', name: 'New Soul', icon: '✦', description: 'Start your new life with a clean slate.' },
] as const;

export const races = [
  { id: 'human', name: 'Human', icon: '☼', description: 'Mortal and adaptable, with a gift for finding their place.' },
  { id: 'elf', name: 'Elf', icon: '♧', description: 'Long-lived folk with keen senses and an affinity for magic.' },
  { id: 'beastkin', name: 'Beastkin', icon: '❖', description: 'Agile folk with animal features and sharp instincts.' },
  { id: 'drakeborn', name: 'Drakeborn', icon: '♢', description: 'Rare descendants of dragons, marked by scales and horns.' },
  { id: 'wisp', name: 'Wisp', icon: '✧', description: 'A monster race formed from light and stray magical energy.' },
] as const;

const legacySkills = [
  { id: 'appraisal', name: 'Appraisal', icon: '◎', description: 'Attune yourself to the properties of unfamiliar things.' },
  { id: 'ember', name: 'Embercraft', icon: '✦', description: 'Begin with an affinity for conjuring and shaping flame.' },
  { id: 'mending', name: 'Mending Light', icon: '✚', description: 'Begin with an affinity for restorative magic.' },
  { id: 'step', name: 'Windstep', icon: '↝', description: 'Sense the movement of air and move lightly on your feet.' },
] as const;

export const difficulties = [
  { id: 'gentle', name: 'Gentle', icon: '◌', description: 'Death is intended to return you to a safe checkpoint.' },
  { id: 'standard', name: 'Standard', icon: '◇', description: 'Death is intended to carry a cost before you return.' },
  { id: 'iron-soul', name: 'Iron Soul', icon: '✦', description: 'Death is intended to be permanent for this character.' },
] as const;

export type Creation = {
  mode: typeof modes[number]['id'];
  name: string;
  age: number;
  race: typeof races[number]['id'];
  skillIds: string[];
  difficulty: typeof difficulties[number]['id'];
};

export const defaults: Creation = { mode: 'memory', name: '', age: 16, race: 'human', skillIds: [], difficulty: 'standard' };
export const SAVE_KEY = 'astral-vow.character';
export type CharacterSave = { version: 2; savedAt: string; character: Creation };
const DRAFT_KEY = 'astral-vow.confirmed-gifts';

const legacyNames = new Map<string, string>(legacySkills.map(skill => [skill.id, skill.name]));
export const skillName = (id: string) => skillById.get(id)?.name ?? legacyNames.get(id) ?? id;

function hasId(options: readonly { id: string }[], value: unknown) {
  return options.some(option => option.id === value);
}

function validIdentity(value: unknown): value is Omit<Creation, 'skillIds'> {
  if (!value || typeof value !== 'object') return false;
  const c = value as Partial<Creation>;
  return typeof c.name === 'string' && c.name.trim().length > 0 && c.name.length <= 32 &&
    typeof c.age === 'number' && Number.isInteger(c.age) && c.age >= 13 && c.age <= 19 &&
    hasId(modes, c.mode) && hasId(races, c.race) && hasId(difficulties, c.difficulty);
}

export function readSave(): CharacterSave | undefined {
  try {
    const record = JSON.parse(localStorage.getItem(SAVE_KEY) ?? 'null');
    const c = record?.character;
    if (!validIdentity(c) || typeof record.savedAt !== 'string') return;
    if (record.version === 2 && validSelection(record.character.skillIds)) return record;
    // Preserve the exact gift from old saves. Retired gifts are readable only
    // in those saves and are not offered as new Library of Souls selections.
    if (record.version === 1 && legacyNames.has(record.character.skill)) {
      const { mode, name, age, race, difficulty } = c;
      return { version: 2, savedAt: record.savedAt,
        character: { mode, name, age, race, difficulty, skillIds: [record.character.skill] } };
    }
  } catch {
    // A blocked storage API or malformed record leaves the title usable.
  }
}

export function saveCharacter(character: Creation): CharacterSave {
  if (!validIdentity(character) || !validSelection(character.skillIds)) throw new Error('Invalid character');
  const record: CharacterSave = { version: 2, savedAt: new Date().toISOString(), character };
  localStorage.setItem(SAVE_KEY, JSON.stringify(record));
  clearGiftDraft();
  return record;
}

export function readGiftDraft(): Pick<Creation, 'mode' | 'skillIds'> | undefined {
  try {
    const draft = JSON.parse(localStorage.getItem(DRAFT_KEY) ?? 'null');
    if (draft?.version === 1 && hasId(modes, draft.mode) && validSelection(draft.skillIds)) {
      return { mode: draft.mode, skillIds: draft.skillIds };
    }
  } catch {
    // Malformed or unavailable checkpoints do not prevent a new journey.
  }
}

export function writeGiftDraft(mode: Creation['mode'], skillIds: string[]) {
  if (!hasId(modes, mode) || !validSelection(skillIds)) throw new Error('Invalid gifts');
  localStorage.setItem(DRAFT_KEY, JSON.stringify({ version: 1, mode, skillIds }));
}

export function clearGiftDraft() {
  try { localStorage.removeItem(DRAFT_KEY); } catch { /* Storage can be disabled. */ }
}
