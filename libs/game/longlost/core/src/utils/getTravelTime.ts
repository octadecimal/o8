import { distanceBetween, IVector } from '@o8/core';
import { ILonglostEntity } from '../api/ILonglostEntity';

export const getTravelTime = (source: ILonglostEntity, destination: IVector): number => {
  const distance = distanceBetween(source.origin, destination);
  return distance * 50;
};
