import { IEntity } from '@o8/core';

export interface ILonglostEntity extends IEntity {
  size: number;

  origin: {
    entity?: PropertyKey;
    x: number;
    y: number;
    r: number;
  };

  target: {
    entity?: PropertyKey;
    x: number;
    y: number;
    // r: number;
  };

  task: {
    type: PropertyKey;
    start: number;
    time: number;
  };

  action?: {
    type: PropertyKey;
    start: number;
    time: number;
  };

  capacity?: number;
  storage?: Record<PropertyKey, number>;
}
