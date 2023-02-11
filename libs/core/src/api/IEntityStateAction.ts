/* eslint-disable @typescript-eslint/no-explicit-any */

import { EventObject } from 'xstate';
import { Runtime } from '../Runtime';
import { IEntity } from './IEntity';
import { IEntityStateMachine } from './IEntityStateMachine';

export interface IEntityStateAction<TEntity extends IEntity, TEvents extends EventObject> {
  entity: TEntity;
  machine: IEntityStateMachine<TEvents>;
  runtime: Runtime;
  time: number;
  deltaTime: number;
}
