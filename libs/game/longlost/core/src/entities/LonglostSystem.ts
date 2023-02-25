import { IEntityDefinition } from '@o8/core';
import { ILonglostEntity } from '../api/ILonglostEntity';
import { ILonglostStaticEntityStateMachine, LonglostStaticEntityStateMachine } from '../states/LonglostStaticEntityStateMachine';

export const LonglostSystem = (): IEntityDefinition<ILonglostEntity, ILonglostStaticEntityStateMachine> => {
  return {
    type: 'system',
    machine: LonglostStaticEntityStateMachine,
    initialState: 'Spawning',

    defaults: {
      size: 10000,
      position: {
        x: 0,
        y: 0,
      },
      rotation: 0,

      capacity: 1,
      storage: {},
    },

    actions: {
      Spawning: action => {
        console.log('[system] Spawning :)', action.entity.seed);
        action.send('IDLE');
      },
      Idling: action => {},
      Destroying: action => {},
    },
  };
};
