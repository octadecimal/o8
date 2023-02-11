import { EventObject, StateMachine } from 'xstate';

export interface IEntityStateMachineDefinition<TEvents extends EventObject> {
  create: () => StateMachine<any, any, TEvents, any>;
}
