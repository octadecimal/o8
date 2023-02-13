import { IStateMachine, IStateMachineDefinition } from '@o8/core';

// prettier-ignore
type States = 
  | "AcquiringTask"
  | "AcquiringTarget"

// prettier-ignore
type Events =
  | 'TASK_ACQUIRED'
  | 'TARGET_ACQUIRED'

export interface ILonglostEntityStateMachine extends IStateMachine<States, Events> {
  states: States;
  events: Events;
}

export const LonglostEntityStateMachine: IStateMachineDefinition<States, Events> = {
  type: 'LonglostEntityStateMachine',
  initialState: 'AcquiringTask',
  states: {
    AcquiringTask: {
      on: {
        TASK_ACQUIRED: 'AcquiringTask',
      },
    },
    AcquiringTarget: {
      on: {
        TARGET_ACQUIRED: 'AcquiringTask',
      },
    },
  },
};
