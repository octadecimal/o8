import { IEntityDefinition } from '@o8/core';
import { ILonglostEntity, ILonglostEntityStateMachine, LonglostEntityStateMachine } from '@o8/game/longlost/core';

export const LonglostWanderer = (): IEntityDefinition<ILonglostEntity, ILonglostEntityStateMachine> => {
  return {
    type: 'wanderer',
    machine: LonglostEntityStateMachine,
    initialState: 'AcquiringTask',

    defaults: {
      x: 0,
      y: 0,
      r: 0,
    },

    actions: {
      AcquiringTask: action => {
        action.entity.task = 'wander';

        action.send('TASK_ACQUIRED');
      },

      AcquiringTarget: action => {
        action.entity.targetX = Math.random() * 1920;
        action.entity.targetY = Math.random() * 1080;

        action.send('TARGET_ACQUIRED');
      },

      ApproachingTarget: action => {
        if (!action.entity.targetX || !action.entity.targetY) {
          console.log('[no target position]');
          action.send('TARGET_REACHED');
          return;
        }

        const dx = action.entity.targetX - action.entity.x;
        const dy = action.entity.targetY - action.entity.y;
        const distance = Math.sqrt(dx * dx + dy * dy);
        const angle = Math.atan2(dx, dy);

        action.entity.x += Math.sin(angle) * action.deltaTime * 0.05;
        action.entity.y += Math.cos(angle) * action.deltaTime * 0.05;
        action.entity.r = angle;

        if (Math.abs(distance) <= 10) {
          action.send('TARGET_REACHED');
        }
      },

      ChargingAction: action => {
        action.send('ACTION_CHARGED');
      },

      PerformingAction: action => {
        if (Math.random() < 0.95) {
          action.send('ACTION_PERFORMED');
        } else {
          action.send('TARGET_INVALIDATED');
        }
      },
    },
  };
};
