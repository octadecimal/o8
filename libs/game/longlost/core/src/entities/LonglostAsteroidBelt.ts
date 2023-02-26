import { IEntityDefinition, SeedRandom } from '@o8/core';
import { ILonglostEntity } from '../api/ILonglostEntity';
import { ILonglostStaticEntityStateMachine, LonglostStaticEntityStateMachine } from '../states/LonglostStaticEntityStateMachine';

export const LonglostAsteroidBelt = (): IEntityDefinition<ILonglostEntity, ILonglostStaticEntityStateMachine> => {
  return {
    type: 'asteroidBelt',
    machine: LonglostStaticEntityStateMachine,
    initialState: 'Spawning',

    defaults: {
      size: 1,
      position: {
        x: 0,
        y: 0,
      },
      rotation: 0,
      capacity: 100,
      storage: {},
    },

    actions: {
      Spawning: action => {
        const rng = new SeedRandom(action.entity.id);

        for (let i = 0; i < 100; i++) {
          const size = rng.rangeInt(1, 6);
          const angle = Math.PI * 2 * rng.float();
          action.room.createEntity<ILonglostEntity>('asteroid', {
            size,
            storage: {
              iron: size,
            },
            position: {
              x: Math.sin(angle) * action.entity.size + rng.rangeInt(-20, 20),
              y: Math.cos(angle) * action.entity.size + rng.rangeInt(-20, 20),
            },
          });
        }

        action.send('IDLE');
      },

      Idling: action => {},

      Destroying: action => {},
    },
  };
};
