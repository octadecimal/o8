import { IEntityDefinition } from '@o8/core';
import { ILonglostEntity } from '../api/ILonglostEntity';
import { ILonglostEntityStateMachine, LonglostEntityStateMachine } from '../states/LonglostEntityStateMachine';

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
      rotation: 0,

      size: 25,
      storage: {},
    },

    actions: {
      Spawning: action => {
        action.send('SPAWNED');
      },
      AcquiringTask: action => {},
      AcquiringTarget: action => {},
      ApproachingTarget: action => {},
      AcquiringAction: action => {},
      ChargingAction: action => {},
      PerformingAction: action => {},
    },
  };
};
