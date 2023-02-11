import { IEntityDefinition } from '@o8/core';
import { ILonglostEntity } from '../../api/ILonglostEntity';
import { LonglostSimpleTaskStateMachine, LonglostSimpleTaskStateMachineEvents as LonglostSimpleTaskEvents } from '../../state/LonglostSimpleTaskStateMachine';

export const LonglostStarbase: IEntityDefinition<ILonglostEntity, LonglostSimpleTaskEvents> = {
  type: 'starbase',

  machine: LonglostSimpleTaskStateMachine,
  initialState: 'AcquireTask',

  stateActions: {
    AcquiringTask: action => {
      // Always find asteroids.
      action.entity.preferredTask = 'FindAsteroid';
      action.entity.taskStartTime = action.time;
      action.entity.taskFinishTime = action.time + 5000;
      action.machine.send('TASK_ACQUIRED');
    },
    PerformingTask: action => {
      if (action.time >= action.entity.taskFinishTime) {
        console.log('Found an asteroid!');

        // Create asteroid.
        action.runtime.createEntity<ILonglostEntity>('asteroid', {
          x: 100,
          y: 200,
        });

        action.machine.send('TASK_COMPLETED');
      }
    },
  },
};
