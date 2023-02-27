import { IEntityDefinition, SeedRandom } from '@o8/core';
import { ILonglostEntity } from '../api/ILonglostEntity';
import { Options } from '../options';
import { ILonglostEntityStateMachine, LonglostEntityStateMachine } from '../states/LonglostEntityStateMachine';
import { isActionCharged } from '../utils/isActionCharged';

export const LonglostAsteroidBelt = (): IEntityDefinition<ILonglostEntity, ILonglostEntityStateMachine> => {
  return {
    type: 'asteroidBelt',
    machine: LonglostEntityStateMachine,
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
        const rng = action.room.rng;

        // Spawn asteroids.
        for (let i = 0; i < 100; i++) {
          const size = rng.rangeInt(1, 6);
          const angle = Math.PI * 2 * rng.float();
          action.room.createEntity<ILonglostEntity>('asteroid', {
            parent: action.entity.id,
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

        action.send('SPAWNED');
      },

      AcquiringTask: action => {
        action.send('TASK_ACQUIRED');
      },
      AcquiringTarget: action => {
        action.send('TARGET_ACQUIRED');
      },
      ApproachingTarget: action => {
        action.send('TARGET_REACHED');
      },
      AcquiringAction: action => {
        action.entity.action = {
          type: 'spawn-asteroid',
          start: action.currentTime,
          duration: 1000 * Math.random() + 2500,
        };

        action.send('ACTION_ACQUIRED');
      },
      ChargingAction: action => {
        if (isActionCharged(action.entity, action.currentTime)) {
          action.send('ACTION_CHARGED');
        }
      },
      PerformingAction: action => {
        // Get child asteroids.
        const asteroids = action.room.getEntityWhere<ILonglostEntity>(e => e.parent === action.entity.id);

        // Ignore action if belt is at capacity.
        if (asteroids.length >= action.entity.capacity) {
          action.send('TARGET_INVALIDATED');
          return;
        }

        // Increase random asteroid.
        if (action.room.rng.float() < 0.1) {
          const randomAsteroid = asteroids[action.room.rng.rangeInt(0, asteroids.length)];
          if (randomAsteroid && randomAsteroid.size < Options.MAX_ASTEROID_SIZE) {
            randomAsteroid.size++;
            randomAsteroid.storage['iron']++;

            action.send('TARGET_INVALIDATED');
            return;
          }
        }

        // Spawn new asteroid.
        const angle = Math.PI * 2 * action.room.rng.float();
        action.room.createEntity<ILonglostEntity>('asteroid', {
          parent: action.entity.id,
          size: 1,
          storage: {
            iron: 1,
          },
          position: {
            x: Math.sin(angle) * action.entity.size + action.room.rng.rangeInt(-20, 20),
            y: Math.cos(angle) * action.entity.size + action.room.rng.rangeInt(-20, 20),
          },
        });

        action.send('TARGET_INVALIDATED');
      },
    },
  };
};
