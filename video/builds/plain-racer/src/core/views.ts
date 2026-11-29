export const VIEWS = ['Chase', 'Chase far', 'Hood', 'Cockpit'] as const;
export type ViewName = (typeof VIEWS)[number];

export function nextViewIndex(i: number): number {
  return (i + 1) % VIEWS.length;
}
