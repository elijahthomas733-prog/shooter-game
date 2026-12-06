export type Expression = 'gentle-smile' | 'excited-smile' | 'closed-eye-smile' | 'playful-grin' |
  'soft-laughter' | 'concerned' | 'thoughtful' | 'pleasant-surprise' | 'bittersweet-smile' | 'serene';

export type Gesture = 'idle' | 'head-tilt' | 'blink' | 'breathe' | 'hand-over-heart' | 'clasp-hands' |
  'cover-mouth' | 'welcome' | 'extend-hand' | 'touch-chin' | 'blessing' | 'farewell-wave';

export type Cue = { expression: Expression; gesture: Gesture };

export type Line = Cue & {
  /** Stable lookup key for translations and optional recorded voice. */
  id: string;
  text: string;
};

export type Destination = { node: string } | { finish: 'skills' | 'appearance' | 'reincarnation' };
export type Choice = { label: string; target: Destination };
export type DialogueNode = {
  scene: number;
  lines: readonly Line[];
  choices?: readonly Choice[];
  next?: Destination;
};
export type DialogueScript = Record<string, DialogueNode>;
