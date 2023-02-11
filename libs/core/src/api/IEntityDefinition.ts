/* eslint-disable @typescript-eslint/no-explicit-any */

import { EventObject } from 'xstate';
import { IEntity } from './IEntity';
import { IEntityStateMachine } from './IEntityStateMachine';
import { IEntityStateMachineDefinition } from './IEntityStateMachineDefinition';

export interface IEntityDefinition<TEvents extends EventObject = any> {
  type: string;
  machine: IEntityStateMachineDefinition<TEvents>;
  initialState: string;
  stateActions: Record<string, (entity: IEntity, machine: IEntityStateMachine<TEvents>) => void>;
}
