import { EventObject } from 'xstate';
import { StateEventKeys } from '../types/StateEventKeys';

export interface IEntityStateMachine<TEvents extends EventObject = any> {
  send<TKeys extends StateEventKeys<TEvents>>(event: TKeys): void;
}
