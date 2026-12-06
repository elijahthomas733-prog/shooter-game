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

export const skills = [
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
  skill: typeof skills[number]['id'];
  difficulty: typeof difficulties[number]['id'];
};

export const defaults: Creation = { mode: 'memory', name: '', age: 16, race: 'human', skill: 'appraisal', difficulty: 'standard' };
export const SAVE_KEY = 'astral-vow.character';
export type CharacterSave = { version: 1; savedAt: string; character: Creation };

function hasId(options: readonly { id: string }[], value: unknown) {
  return options.some(option => option.id === value);
}

function validCharacter(value: unknown): value is Creation {
  if (!value || typeof value !== 'object') return false;
  const c = value as Partial<Creation>;
  return typeof c.name === 'string' && c.name.trim().length > 0 && c.name.length <= 32 &&
    typeof c.age === 'number' && Number.isInteger(c.age) && c.age >= 13 && c.age <= 19 &&
    hasId(modes, c.mode) && hasId(races, c.race) && hasId(skills, c.skill) && hasId(difficulties, c.difficulty);
}

export function readSave(): CharacterSave | undefined {
  try {
    const record = JSON.parse(localStorage.getItem(SAVE_KEY) ?? 'null') as Partial<CharacterSave> | null;
    if (record?.version === 1 && typeof record.savedAt === 'string' && validCharacter(record.character)) {
      return { version: 1, savedAt: record.savedAt, character: record.character };
    }
  } catch {
    // Unavailable storage and invalid saves both leave the title screen usable.
  }
}

export function saveCharacter(character: Creation): CharacterSave {
  if (!validCharacter(character)) throw new Error('Invalid character');
  const record: CharacterSave = { version: 1, savedAt: new Date().toISOString(), character };
  localStorage.setItem(SAVE_KEY, JSON.stringify(record));
  return record;
}
