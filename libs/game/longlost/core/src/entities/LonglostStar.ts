import { IEntityDefinition } from '@o8/core';
import { ILonglostEntity } from '../api/ILonglostEntity';
import { ILonglostStaticEntityStateMachine, LonglostStaticEntityStateMachine } from '../states/LonglostStaticEntityStateMachine';

export const LonglostStar = (): IEntityDefinition<ILonglostEntity, ILonglostStaticEntityStateMachine> => {
  return {
    type: 'star',
    machine: LonglostStaticEntityStateMachine,
    initialState: 'Spawning',

    defaults: {
      size: 1,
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
        action.send('IDLE');
      },

      Idling: action => {},

      Destroying: action => {},
    },
  };
};
