import { IEntityDefinition, SeedRandom } from '@o8/core';
import Rand from 'rand-seed';
import invariant from 'ts-invariant';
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

        const hasExistingState = false;

        if (hasExistingState) {
          // TODO: Grab from database/storage any existing state
        } else {
          invariant(action.entity.seed, 'Cannot generate system. System does not have seed.');
          const rng = new SeedRandom(action.entity.seed);

          const starSize = rng.rangeInt(5, 10);
          const planetCount = rng.rangeInt(2, 9);

          console.log('-----------------------------');
          console.log('Star size:', starSize);
          console.log('Planet count:', planetCount);
          console.log('-----------------------------');

          // Create star.
          action.room.createEntity<ILonglostEntity>('star', {
            position: {
              x: 0,
              y: 0,
            },
          });

          // Create planets.
          let planetDistanceOffset = 0;
          for (let i = 0; i < planetCount; i++) {
            planetDistanceOffset += rng.rangeInt(100, 200);
            const distance = i * 100 + planetDistanceOffset;
            const angle = Math.PI * 2 * rng.float();

            const planet = action.room.createEntity<ILonglostEntity>('planet', {
              position: {
                x: Math.sin(angle) * distance,
                y: Math.cos(angle) * distance,
              },
            });

            console.log(planet.position);
          }
        }

        action.send('IDLE');
      },
      Idling: action => {},
      Destroying: action => {},
    },
  };
};
