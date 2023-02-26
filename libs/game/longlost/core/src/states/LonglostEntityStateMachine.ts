import { IStateMachine, IStateMachineDefinition } from '@o8/core';

// prettier-ignore
type States = 
  | "Spawning"
  | "AcquiringTask"
  | "AcquiringTarget"
  | "ApproachingTarget"
  | "AcquiringAction"
  | "ChargingAction"
  | "PerformingAction"

// prettier-ignore
type Events =
  | 'SPAWNED'
  | 'TASK_ACQUIRED'
  | 'TARGET_ACQUIRED'
  | 'TARGET_REACHED'
  | 'ACTION_ACQUIRED'
  | 'ACTION_CHARGED'
  | 'ACTION_PERFORMED'
  | 'TARGET_INVALIDATED'

export interface ILonglostEntityStateMachine extends IStateMachine<States, Events> {
  states: States;
  events: Events;
}

export const LonglostEntityStateMachine: IStateMachineDefinition<States, Events> = {
  type: 'LonglostEntityStateMachine',
  on: {
    TARGET_INVALIDATED: 'AcquiringTask',
  },
  states: {
    Spawning: {
      on: {
        SPAWNED: 'AcquiringTask',
      },
    },
    AcquiringTask: {
      on: {
        TASK_ACQUIRED: 'AcquiringTarget',
      },
    },
    AcquiringTarget: {
      on: {
        TARGET_ACQUIRED: 'ApproachingTarget',
      },
    },
    ApproachingTarget: {
      on: {
        TARGET_REACHED: 'AcquiringAction',
      },
    },
    AcquiringAction: {
      on: {
        ACTION_ACQUIRED: 'ChargingAction',
      },
    },
    ChargingAction: {
      on: {
        ACTION_CHARGED: 'PerformingAction',
      },
    },
    PerformingAction: {
      on: {
        ACTION_PERFORMED: 'AcquiringAction',
      },
    },
  },
};
