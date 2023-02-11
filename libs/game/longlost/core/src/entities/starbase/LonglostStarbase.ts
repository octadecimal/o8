import { IEntityDefinition } from '@o8/core';
import { ILonglostEntity } from '../../api/ILonglostEntity';
import { LonglostSimpleTaskStateMachine, LonglostSimpleTaskStateMachineEvents } from '../../state/LonglostSimpleTaskStateMachine';

type Entity = ILonglostEntity;
type Events = LonglostSimpleTaskStateMachineEvents;

export const LonglostStarbase: IEntityDefinition<Entity, Events> = {
  type: 'starbase',
  machine: LonglostSimpleTaskStateMachine,
  initialState: 'AcquireTask',
  stateActions: {
    AcquiringTask: action => {
      console.log('Acquiring task...', action.entity);
      action.machine.send('TASK_ACQUIRED');
    },

    AcquiringTarget: action => {
      // action.entity.

      console.log('Acquiring target...', action.entity);
      action.machine.send('TARGET_ACQUIRED');
    },

    PerformAction: action => {
      console.log('Performing action...', action.entity);
      action.machine.send('ACTION_COMPLETED');
    },
  },
};
