const transitions = {
  title: ['death', 'ready', 'appearance-dialogue'],
  death: ['transition'],
  transition: ['awakening', 'death'],
  awakening: ['introduction'],
  introduction: ['mode'],
  mode: ['skills'],
  skills: ['mode', 'skill-confirmation'],
  'skill-confirmation': ['skills', 'appearance-dialogue'],
  'appearance-dialogue': ['manifestation'],
  manifestation: ['identity'],
  identity: ['race'],
  race: ['identity', 'difficulty'],
  difficulty: ['race', 'character-confirmation'],
  'character-confirmation': ['difficulty', 'farewell'],
  farewell: ['reincarnating'],
  reincarnating: ['ready'],
  ready: ['title'],
} as const;

export type OpeningState = keyof typeof transitions;

export class OpeningSequence {
  private current: OpeningState = 'title';

  get state() { return this.current; }

  advance(next: OpeningState) {
    const destinations: readonly OpeningState[] = transitions[this.current];
    if (!destinations.includes(next)) return false;
    this.current = next;
    return true;
  }
}
