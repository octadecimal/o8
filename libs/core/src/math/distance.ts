import { IVector } from '../api/math/IVector';

export const distanceBetween = (a: IVector, b: IVector): number => {
  const dx = b.x - a.x;
  const dy = b.y - a.y;
  return Math.sqrt(dx * dx + dy * dy);
};
