export type Medal = 'gold' | 'silver' | 'bronze' | 'none';

export function medalFor(points: number): Medal {
  if (points >= 90) return 'gold';
  if (points >= 70) return 'silver';
  if (points >= 50) return 'bronze';
  return 'none';
}
