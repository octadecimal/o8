import { IEntity } from '@o8/core';

export interface ILonglostEntity extends IEntity {
  x: number;
  y: number;
  preferredTask?: string;
  taskStartTime: number;
  taskFinishTime: number;
}
