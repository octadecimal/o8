import { IEntityDefinition } from '@o8/core';
import { ILonglostEntity } from '../api/ILonglostEntity';
import { ILonglostStaticEntityStateMachine, LonglostStaticEntityStateMachine } from '../states/LonglostStaticEntityStateMachine';

export const LonglostPlanet = (): IEntityDefinition<ILonglostEntity, ILonglostStaticEntityStateMachine> => {
  return {
    type: 'planet',
    machine: LonglostStaticEntityStateMachine,
    initialState: 'Spawning',

    defaults: {
      size: 1,
      position: {
        x: 0,
        y: 0,
      },
      rotation: 0,
      capacity: 1_000_000,
      storage: {},
    },

    actions: {
      Spawning: action => {
        action.room.createEntity<ILonglostEntity>('starbase', {
          position: action.entity.position,
        });

        action.send('IDLE');
      },

      Idling: action => {},

      Destroying: action => {},
    },
  };
};
