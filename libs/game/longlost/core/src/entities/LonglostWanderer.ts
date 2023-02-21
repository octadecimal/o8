import { IEntityDefinition } from '@o8/core';
import { ILonglostEntity, ILonglostEntityStateMachine, LonglostEntityStateMachine } from '@o8/game/longlost/core';
import { hasFreeCapacity } from '../utils/hasFreeCapacity';
import { isActionCharged } from '../utils/isActionCharged';
import { setTarget } from '../utils/setTarget';
import { stepTowards } from '../utils/stepTowards';
import { transferEntireStorage, transferStorage } from '../utils/transferStorage';

export const LonglostWanderer = (): IEntityDefinition<ILonglostEntity, ILonglostEntityStateMachine> => {
  return {
    type: 'wanderer',
    machine: LonglostEntityStateMachine,
    initialState: 'AcquiringTask',

    defaults: {
      position: {
        x: 0,
        y: 0,
      },
      rotation: 0,

      capacity: 1,
      storage: {},
    },

    actions: {
      AcquiringTask: action => {
        action.entity.action = undefined;

        // Get gather/deposit task, based on if entity has free capacity.
        const task = hasFreeCapacity(action.entity) ? 'gather' : 'deposit';

        // Set task.
        action.entity.task = {
          type: task,
          start: -1,
          time: -1,
        };

        // Task acquired.
        action.send('TASK_ACQUIRED');
      },

      AcquiringTarget: action => {
        const entity = action.entity;

        let target: ILonglostEntity | undefined;

        // Get target.
        if (entity.task.type === 'deposit') {
          target = action.runtime.getNearestEntity<ILonglostEntity>(entity, 'starbase');
        } else {
          target = action.runtime.getNearestEntity<ILonglostEntity>(entity, 'asteroid');
        }

        // Handle target.
        if (target) {
          // Set target.
          setTarget(entity, target, action.currentTime);

          // Target acquired.
          action.send('TARGET_ACQUIRED');
        }
      },

      ApproachingTarget: action => {
        // Get target.
        const target = action.runtime.getEntityMaybe<ILonglostEntity>(action.entity.target?.entity);

        // Exit if target no longer exists.
        if (!target) {
          action.send('TARGET_INVALIDATED');
          return;
        }

        // Get approach progress.
        const approachProgress = stepTowards(action.entity, action.currentTime);

        // Check if target reached.
        if (approachProgress >= 1) {
          action.send('TARGET_REACHED');
        }
      },

      AcquiringAction: action => {
        const e: Partial<ILonglostEntity> = {
          action: {
            type: 'mine',
            start: action.currentTime,
            time: 1000,
          },
        };
        action.runtime.mergeEntity(action.entity.id, e);

        // Acquire action.
        /* action.entity.action = {
          type: 'mine',
          start: action.currentTime,
          time: 1000,
        }; */

        // Action acquired.
        action.send('ACTION_ACQUIRED');
      },

      ChargingAction: action => {
        // Get target.
        const target = action.runtime.getEntityMaybe<ILonglostEntity>(action.entity.target?.entity);

        // Exit if target no longer exists.
        if (!target) {
          action.send('TARGET_INVALIDATED');
          return;
        }

        if (isActionCharged(action.entity, action.currentTime)) {
          action.send('ACTION_CHARGED');
        }
      },

      PerformingAction: action => {
        const entity = action.entity;

        // Get target.
        const target = action.runtime.getEntityMaybe<ILonglostEntity>(action.entity.target?.entity);

        // Exit if target no longer exists.
        if (!target) {
          action.send('TARGET_INVALIDATED');
          return;
        }

        // Withdraw.
        if (entity.task.type === 'gather') {
          // Capacity full.
          if (!hasFreeCapacity(entity)) {
            action.send('TARGET_INVALIDATED');
            return;
          }

          // Transfer storage: target -> entity
          transferStorage(target, entity, { iron: 1 });
          action.runtime.invalidateEntity(target);

          // Capacity full.
          if (!hasFreeCapacity(entity)) {
            action.send('TARGET_INVALIDATED');
            return;
          }

          // Action performed.
          action.send('ACTION_PERFORMED');
          return;
        }

        // Deposit.
        if (entity.task.type === 'deposit') {
          // Deposit to target.
          transferEntireStorage(entity, target);
          action.runtime.invalidateEntity(target);

          // Target invalidated.
          action.send('TARGET_INVALIDATED');
        }
      },
    },
  };
};
