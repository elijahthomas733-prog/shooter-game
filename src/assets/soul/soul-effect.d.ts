import type * as Three from 'three';

export function createSoul(three: typeof Three): {
  root: Three.Group;
  update(elapsedSeconds: number): void;
  dispose(): void;
};
