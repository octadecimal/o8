import { IStateMachine, IStateMachineDefinition } from '@o8/core';

// prettier-ignore
type States = 
  | "Idling"
  | "Destroying"

// prettier-ignore
type Events =
  | 'DESTROY'

export interface ILonglostStaticEntityStateMachine extends IStateMachine<States, Events> {
  states: States;
  events: Events;
}

export const LonglostStaticEntityStateMachine: IStateMachineDefinition<States, Events> = {
  type: 'LonglostStaticEntityStateMachine',
  on: {
    DESTROY: 'Destroying',
  },
  states: {
    Idling: {},
    Destroying: {},
  },
};
