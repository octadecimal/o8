/* eslint-disable @typescript-eslint/no-explicit-any */

import { Interpreter } from 'xstate';
import { Runtime } from '../Runtime';
import { IEntity } from './IEntity';

interface IEntityStateActionParams<TEntity extends IEntity> {
  entity: TEntity;
  time: number;
  deltaTime: number;
  runtime: Runtime;
  service: Interpreter<any, any, any>;
}

export type EntityStateAction<TEntity extends IEntity> = (action: IEntityStateActionParams<TEntity>) => void;
