import { IEntityDefinition } from '@o8/core';
import { ILonglostEntity } from '../../api/ILonglostEntity';
import { LonglostSimpleTaskStateMachine, LonglostSimpleTaskStateMachineEvents as LonglostSimpleTaskEvents } from '../../state/LonglostSimpleTaskStateMachine';

export const LonglostStarbase: IEntityDefinition<ILonglostEntity, LonglostSimpleTaskEvents> = {
  type: 'starbase',

  machine: LonglostSimpleTaskStateMachine,
  initialState: 'AcquireTask',

  stateActions: {
    AcquiringTask: action => {
      console.log('Acquiring task...', action.entity.id);
      action.machine.send('TASK_ACQUIRED');
    },
    PerformingTask: action => {
      console.log('Performing task...', action.entity.id);
      action.machine.send('TASK_COMPLETED');
    },
  },
};
