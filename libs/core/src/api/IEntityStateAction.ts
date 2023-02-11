/* eslint-disable @typescript-eslint/no-explicit-any */

import { EventObject } from 'xstate';
import { Runtime } from '../Runtime';
import { IEntity } from './IEntity';
import { IEntityStateMachine } from './IEntityStateMachine';

export interface IEntityStateAction<TEvents extends EventObject = any> {
  entity: IEntity;
  machine: IEntityStateMachine<TEvents>;
  runtime: Runtime;
}
