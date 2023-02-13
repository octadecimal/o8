import { IStateMachineConfig } from '@o8/core';
import { IStateMachine } from 'libs/core/src/api/IStateMachine';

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

export const LonglostEntityStateMachineConfig: IStateMachineConfig<States, Events> = {
  id: 'LonglostEntityStateMachine',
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
