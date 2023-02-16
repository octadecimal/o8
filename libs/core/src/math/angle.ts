import { IVector } from '../api/math/IVector';

export const angleBetween = (a: IVector, b: IVector): number => {
  return Math.atan2(b.y - a.y, b.x - a.x);
};
