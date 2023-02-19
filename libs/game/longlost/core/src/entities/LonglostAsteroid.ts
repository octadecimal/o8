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
    },

    actions: {
      AcquiringTask: action => {},
      AcquiringTarget: action => {},
      ApproachingTarget: action => {},
      ChargingAction: action => {},
      PerformingAction: action => {},
    },
  };
};
