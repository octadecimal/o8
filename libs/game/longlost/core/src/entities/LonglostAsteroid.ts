import { IEntityDefinition } from '@o8/core';
import { ILonglostEntity } from '../api/ILonglostEntity';
import { ILonglostEntityStateMachine, LonglostEntityStateMachine } from '../states/LonglostEntityStateMachine';

export const LonglostAsteroid = (): IEntityDefinition<ILonglostEntity, ILonglostEntityStateMachine> => {
  return {
    type: 'asteroid',
    machine: LonglostEntityStateMachine,
    initialState: 'AcquiringTask',

    defaults: {
      size: 10,
      position: {
        x: 0,
        y: 0,
      },
      rotation: 0,

      capacity: 1_000_000,
      storage: {
        iron: 100_000,
      },
    },

    actions: {
      AcquiringTask: action => {},
      AcquiringTarget: action => {},
      ApproachingTarget: action => {},
      AcquiringAction: action => {},
      ChargingAction: action => {},
      PerformingAction: action => {},
    },
  };
};
