import { IEntity } from '@o8/core';

export interface ILonglostEntity extends IEntity {
  x: number;
  y: number;
  r: number;

  task?: PropertyKey;
  target?: PropertyKey;
  targetX?: number;
  targetY?: number;
}
