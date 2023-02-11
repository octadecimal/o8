/* eslint-disable @typescript-eslint/no-explicit-any */

import { EventObject } from 'xstate';
import { IEntity } from './IEntity';
import { IEntityStateAction } from './IEntityStateAction';
import { IEntityStateMachineDefinition } from './IEntityStateMachineDefinition';

export interface IEntityDefinition<TEntity extends IEntity = any, TEvents extends EventObject = any> {
  type: string;
  machine: IEntityStateMachineDefinition<TEvents>;
  initialState: string;
  stateActions: Record<string, (action: IEntityStateAction<TEntity, TEvents>) => void>;
}
