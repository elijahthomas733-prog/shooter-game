import { skillById } from './catalog';

export function selectionProblem(ids: readonly string[], allowEmpty = false): string | undefined {
  if (!ids.length) return allowEmpty ? undefined : 'Choose at least one gift.';
  if (new Set(ids).size !== ids.length) return 'Each gift can only be chosen once.';
  if (ids.some(id => !skillById.has(id))) return 'That gift is unavailable.';
  const divine = ids.filter(id => skillById.get(id)?.baseRank === 'Divine').length;
  if (divine > 1) return 'You can choose only one Divine gift.';
  if (divine && ids.length > 1) return 'Release your other gifts before changing between a Divine gift and non-Divine gifts.';
  if (ids.length > 3) return 'Release one gift before choosing another. You can choose up to three non-Divine gifts.';
}

export function validSelection(value: unknown): value is string[] {
  return Array.isArray(value) && value.every(id => typeof id === 'string') && !selectionProblem(value);
}

export class SkillSelection {
  private chosen = new Set<string>();

  get ids() { return [...this.chosen]; }

  has(id: string) { return this.chosen.has(id); }

  acquire(id: string) {
    const problem = selectionProblem([...this.chosen, id]);
    if (!problem) this.chosen.add(id);
    return problem;
  }

  release(id: string) { this.chosen.delete(id); }
  clear() { this.chosen.clear(); }
}
