import { angleBetween, clamp, distanceBetween, IEntityDefinition, lerp } from '@o8/core';
import { ILonglostEntity, ILonglostEntityStateMachine, LonglostEntityStateMachine } from '@o8/game/longlost/core';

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
    },

    actions: {
      AcquiringTask: action => {
        action.entity.task = {
          type: 'wander',
          start: -1,
          time: -1,
        };

        action.send('TASK_ACQUIRED');
      },

      AcquiringTarget: action => {
        let targetAcquired = true;

        // Get nearest asteroid.
        const asteroid = action.runtime.getNearestEntity<ILonglostEntity>(action.entity, 'asteroid');
        targetAcquired = true;

        if (asteroid && targetAcquired) {
          // Snapshot entity origin.
          action.entity.origin = {
            x: action.entity.position.x,
            y: action.entity.position.y,
            r: action.entity.rotation,
          };

          // Get angle between entity and target.
          const angle = angleBetween(action.entity.position, asteroid.position);

          // Set entity target, accounting for target size.
          action.entity.target = {
            entity: asteroid.id,
            x: asteroid.position.x - (asteroid.size + 30) * Math.cos(angle),
            y: asteroid.position.y - (asteroid.size + 30) * Math.sin(angle),
          };

          // Derive task time.
          const distance = distanceBetween(action.entity.origin, action.entity.target);
          action.entity.task.start = action.currentTime;
          action.entity.task.time = distance * 10;

          action.send('TARGET_ACQUIRED');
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

      ChargingAction: action => {
        action.send('ACTION_CHARGED');
      },

      PerformingAction: action => {
        if (Math.random() < 0.85) {
          action.send('ACTION_PERFORMED');
        } else {
          action.send('TARGET_INVALIDATED');
        }
      },
    },
  };
};
