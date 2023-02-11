import { EventObject, StateMachine } from 'xstate';

export interface IEntityStateMachineDefinition<TEvents extends EventObject = any> {
  create: () => StateMachine<any, any, TEvents, any>;
}
