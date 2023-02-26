import { IEntityDefinition } from '@o8/core';
import { ILonglostEntity } from '../api/ILonglostEntity';
import { ILonglostEntityStateMachine, LonglostEntityStateMachine } from '../states/LonglostEntityStateMachine';
import { setTarget } from '../utils/setTarget';
import { stepTowards } from '../utils/stepTowards';

export const LonglostFighter = (): IEntityDefinition<ILonglostEntity, ILonglostEntityStateMachine> => {
  return {
    type: 'fighter',
    machine: LonglostEntityStateMachine,
    initialState: 'AcquiringTask',

    defaults: {
      position: {
        x: 0,
        y: 0,
      },
      rotation: 0,
      size: 0,

      capacity: 1,
      storage: {},
    },

    actions: {
      Spawning: action => {
        action.send('SPAWNED');
      },

      AcquiringTask: action => {
        action.entity.task = {
          type: 'fight',
          start: -1,
          time: -1,
        };

        action.send('TASK_ACQUIRED');
      },

      AcquiringTarget: action => {
        const target = action.room.getNearestEntity<ILonglostEntity>(action.entity, 'wanderer');

        if (target) {
          setTarget(action.entity, target, action.currentTime);
          action.send('TARGET_ACQUIRED');
        }
      },

      ApproachingTarget: action => {
        const target = action.room.getEntityMaybe<ILonglostEntity>(action.entity.target?.entity);

        if (!target) {
          action.send('TARGET_INVALIDATED');
          return;
        }

        const approachProgress = stepTowards(action.entity, action.currentTime);

        if (approachProgress >= 0.5) {
          action.send('TARGET_REACHED');
        }
      },

      AcquiringAction: action => {
        if (action.entity.target.entity) {
          action.room.deleteEntity(action.entity.target.entity);
        }

        action.send('TARGET_INVALIDATED');
      },

      ChargingAction: action => {},

      PerformingAction: action => {},
    },
  };
};
