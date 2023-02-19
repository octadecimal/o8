import { angleBetween, clamp, distanceBetween, IEntityDefinition, lerp } from '@o8/core';
import { ILonglostEntity, ILonglostEntityStateMachine, LonglostEntityStateMachine } from '@o8/game/longlost/core';
import invariant from 'ts-invariant';
import { hasFreeCapacity } from '../utils/hasFreeCapacity';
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

      capacity: 10,
      storage: {},
    },

    actions: {
      AcquiringTask: action => {
        action.entity.action = undefined;

        const task = hasFreeCapacity(action.entity) ? 'gather' : 'deposit';

        action.entity.task = {
          type: task,
          start: -1,
          time: -1,
        };

        action.send('TASK_ACQUIRED');
      },

      AcquiringTarget: action => {
        let target: ILonglostEntity | undefined;

        if (action.entity.task.type === 'deposit') {
          target = action.runtime.getNearestEntity<ILonglostEntity>(action.entity, 'starbase');
        } else {
          target = action.runtime.getNearestEntity<ILonglostEntity>(action.entity, 'asteroid');
        }

        if (target) {
          // Snapshot entity origin.
          action.entity.origin = {
            x: action.entity.position.x,
            y: action.entity.position.y,
            r: action.entity.rotation,
          };

          // Get angle between entity and target.
          const angleDisplacement = Math.random() * 2 - 1;
          const angle = angleBetween(action.entity.position, target.position) + angleDisplacement;

          // Set entity target, accounting for target size.
          action.entity.target = {
            entity: target.id,
            x: target.position.x - (target.size + 10) * Math.cos(angle),
            y: target.position.y - (target.size + 10) * Math.sin(angle),
          };

          // Derive task time.
          const distance = distanceBetween(action.entity.origin, action.entity.target);
          action.entity.task.start = action.currentTime;
          action.entity.task.time = distance * 30;

          action.send('TARGET_ACQUIRED');
        } else {
          console.log('No target found :(');
        }
      },

      ApproachingTarget: action => {
        // Get task progress.
        const progress = clamp((action.currentTime - action.entity.task.start) / action.entity.task.time);

        // Lerp from origin to target.
        action.entity.position.x = lerp(action.entity.origin.x, action.entity.target.x, progress);
        action.entity.position.y = lerp(action.entity.origin.y, action.entity.target.y, progress);

        // Check if target reached.
        if (progress >= 1) {
          action.send('TARGET_REACHED');
        }
      },

      AcquiringAction: action => {
        action.entity.action = {
          type: 'mine',
          start: action.currentTime,
          time: 1000,
        };

        action.send('ACTION_ACQUIRED');
      },

      ChargingAction: action => {
        if (action.currentTime >= action.entity.action!.start + action.entity.action!.time) {
          action.send('ACTION_CHARGED');
        }
      },

      PerformingAction: action => {
        if (action.entity.target.entity) {
          // Get target reference.
          const target = action.runtime.getEntity<ILonglostEntity>(action.entity.target.entity);

          action.entity.storage ??= {};
          action.entity.storage['iron'] ??= 0;

          // Remove from target storage.
          invariant(target.storage, `Could not remove from target storage. Target does not have storage: ${String(action.entity.target.entity)}`);
          invariant(action.entity.capacity);

          // Gather
          if (action.entity.task.type === 'gather') {
            if (action.entity.storage['iron'] >= action.entity.capacity) {
              action.send('TARGET_INVALIDATED');
            } else {
              transferStorage(target, action.entity, { iron: 10 });
              action.runtime.invalidateEntity(target);
              action.send('ACTION_PERFORMED');
            }
          } else {
            // Deposit to target.
            transferEntireStorage(action.entity, target);

            // Invalidate target.
            action.runtime.invalidateEntity(target);

            action.send('TARGET_INVALIDATED');
            console.log('Starbase:', target.storage['iron']);
          }
        } else {
          action.send('TARGET_INVALIDATED');
        }
      },
    },
  };
};
