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
          const planetCount = rng.rangeInt(3, 12);

          console.log('-----------------------------');
          console.log('Star size:', starSize);
          console.log('Planet count:', planetCount);
          console.log('-----------------------------');
        }

        action.send('IDLE');
      },
      Idling: action => {},
      Destroying: action => {},
    },
  };
};
