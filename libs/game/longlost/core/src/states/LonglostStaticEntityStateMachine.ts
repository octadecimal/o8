import { IStateMachine, IStateMachineDefinition } from '@o8/core';

// prettier-ignore
type States = 
  | "Spawning"
  | "Idling"
  | "Destroying"

// prettier-ignore
type Events =
  | 'IDLE'
  | 'DESTROY'

export interface ILonglostStaticEntityStateMachine extends IStateMachine<States, Events> {
  states: States;
  events: Events;
}

export const LonglostStaticEntityStateMachine: IStateMachineDefinition<States, Events> = {
  type: 'LonglostStaticEntityStateMachine',
  on: {
    IDLE: 'Idling',
    DESTROY: 'Destroying',
  },
  states: {
    Spawning: {},
    Idling: {},
    Destroying: {},
  },
};
