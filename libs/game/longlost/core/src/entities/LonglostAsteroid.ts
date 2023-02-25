import { IEntityDefinition } from '@o8/core';
import { ILonglostEntity } from '../api/ILonglostEntity';
import { ILonglostStaticEntityStateMachine, LonglostStaticEntityStateMachine } from '../states/LonglostStaticEntityStateMachine';
import { getUsedCapacity } from '../utils/getUsedCapacity';

export const LonglostAsteroid = (): IEntityDefinition<ILonglostEntity, ILonglostStaticEntityStateMachine> => {
  return {
    type: 'asteroid',
    machine: LonglostStaticEntityStateMachine,
    initialState: 'Spawning',

    defaults: {
      size: 10,
      position: {
        x: 0,
        y: 0,
      },
      rotation: 0,

      capacity: 1_000_000,
      storage: {
        iron: 10000,
      },
    },

    actions: {
      Spawning: action => {
        action.send('IDLE');
      },

      Idling: action => {
        const usedCapacity = getUsedCapacity(action.entity);
        if (usedCapacity <= 0) {
          action.send('DESTROY');
          return;
        }

        action.entity.size = usedCapacity;
      },
      Destroying: action => {
        action.room.deleteEntity(action.entity.id);
      },
    },
  };
};
