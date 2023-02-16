import { IEntityDefinition } from '@o8/core';
import { ILonglostEntity, ILonglostEntityStateMachine, LonglostEntityStateMachine } from '@o8/game/longlost/core';

export const LonglostStarbase = (): IEntityDefinition<ILonglostEntity, ILonglostEntityStateMachine> => {
  return {
    type: 'starbase',
    machine: LonglostEntityStateMachine,
    initialState: 'AcquiringTask',

    defaults: {
      position: {
        x: 0,
        y: 0,
      },
    },

    actions: {
      AcquiringTask: action => {
        action.send('TASK_ACQUIRED');
      },

      AcquiringTarget: action => {
        action.send('TARGET_ACQUIRED');
      },

      ApproachingTarget: action => {
        action.send('TARGET_REACHED');
      },

      ChargingAction: action => {
        action.send('ACTION_CHARGED');
      },

      PerformingAction: action => {
        if (Math.random() < 0.5) {
          action.send('ACTION_PERFORMED');
        } else {
          action.send('TARGET_INVALIDATED');
        }
      },
    },
  };
};

/* export const LonglostStarbase: IEntityDefinition<ILonglostEntity, ILonglostEntityStateMachine> = {
  type: 'starbase',
  machine: LonglostEntityStateMachine,
  initialState: 'AcquiringTask',

  actions: {
    AcquiringTask: action => {
      action.send('TASK_ACQUIRED');
    },

    AcquiringTarget: action => {
      action.send('TARGET_ACQUIRED');
    },

    ApproachingTarget: action => {
      action.send('TARGET_REACHED');
    },

    ChargingAction: action => {
      action.send('ACTION_CHARGED');
    },

    PerformingAction: action => {
      if (Math.random() < 0.5) {
        action.send('ACTION_PERFORMED');
      } else {
        action.send('TARGET_INVALIDATED');
      }
    },
  },
};
 */
