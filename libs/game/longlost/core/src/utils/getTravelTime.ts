import { distanceBetween, IVector } from '@o8/core';
import invariant from 'ts-invariant';
import { ILonglostEntity } from '../api/ILonglostEntity';

export const getTravelTime = (source: ILonglostEntity, destination: IVector): number => {
  invariant(source.origin, 'Cannot get travel time. Source not set.');
  invariant(destination, 'Cannot get travel time. Destination not set.');

  const distance = distanceBetween(source.origin, destination);

  invariant(!isNaN(distance), `Cannot get travel time. Distance resulted in NaN.\n${JSON.stringify({ origin: source.origin, destination }, null, 2)}`);

  return distance * 100;
};
