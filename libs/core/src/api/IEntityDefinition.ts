/* eslint-disable @typescript-eslint/no-explicit-any */

import { EventObject } from 'xstate';
import { IEntityStateAction } from './IEntityStateAction';
import { IEntityStateMachineDefinition } from './IEntityStateMachineDefinition';

export interface IEntityDefinition<TEvents extends EventObject = any> {
  type: string;
  machine: IEntityStateMachineDefinition<TEvents>;
  initialState: string;
  stateActions: Record<string, (action: IEntityStateAction) => void>;
}
