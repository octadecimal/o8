import { IEntity, IVector } from '@o8/core';

export interface ILonglostEntity extends IEntity {
  position: IVector;

  rotation: number;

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

  // task?: PropertyKey;
  // taskStart?: number;
  // taskFinish?: number;

  // target?: PropertyKey;
  // targetX?: number;
  // targetY?: number;
}
