import data from './skill-catalog-v0.3.json' with { type: 'json' };

export type SkillRank = keyof typeof data.rankColors;
export type Skill = Omit<typeof data.skills[number], 'baseRank'> & { baseRank: SkillRank };

export const rankColors = data.rankColors;
export const catalog: readonly Skill[] = data.skills as Skill[];
export const skillById = new Map(catalog.map(skill => [skill.id, skill]));
export const categories = ['All Skills', 'Divine', ...new Set(catalog.map(skill => skill.category).filter(group => group !== 'Divine'))];

export function searchSkills(query: string, category: string) {
  const match = query.trim().toLocaleLowerCase();
  return catalog.filter(skill => (category === 'All Skills' ||
    (category === 'Divine' ? skill.baseRank === 'Divine' : skill.category === category)) &&
    skill.name.toLocaleLowerCase().includes(match));
}
