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
    initialState: 'Spawning',

    defaults: {
      position: {
        x: 0,
        y: 0,
      },
      rotation: 0,
      size: 1,

      capacity: 1,
      storage: {},
    },

    actions: {
      Spawning: action => {
        action.send('SPAWNED');
      },

      AcquiringTask: action => {
        action.entity.action = undefined;

        // Remove any interests of this target.
        const target = action.room.getEntityMaybe<ILonglostEntity>(action.entity.target?.entity);
        if (target?.interests) {
          target.interests = target.interests.filter(t => t !== action.entity.id);
        }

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
        switch (entity.task.type) {
          case 'deposit':
            // Get nearest starbase.
            target = action.room.getNearestEntity<ILonglostEntity>(entity, 'starbase');
            break;
          default:
            // Get nearest asteroid with no interests.
            target = action.room.getNearestEntity<ILonglostEntity>(entity, 'asteroid', e => e.interests === undefined || e.interests.length <= 0);
        }

        // Handle target.
        if (target) {
          // Set target.
          setTarget(entity, target, action.currentTime);

          // Add as interest.
          (target.interests ??= []).push(entity.id);

          // Target acquired.
          action.send('TARGET_ACQUIRED');
        }
      },

      ApproachingTarget: action => {
        // Get target.
        const target = action.room.getEntityMaybe<ILonglostEntity>(action.entity.target?.entity);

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
        // Acquire action.
        action.entity.action = {
          type: 'mine',
          start: action.currentTime,
          duration: 10000,
        };

        // Action acquired.
        action.send('ACTION_ACQUIRED');
      },

      ChargingAction: action => {
        // Get target.
        const target = action.room.getEntityMaybe<ILonglostEntity>(action.entity.target?.entity);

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
        const target = action.room.getEntityMaybe<ILonglostEntity>(action.entity.target?.entity);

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
          action.room.invalidateEntity(target);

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
          action.room.invalidateEntity(target);

          // Target invalidated.
          action.send('TARGET_INVALIDATED');
        }
      },
    },
  };
};
