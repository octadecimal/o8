import { IEntityDefinition } from '@o8/core';
import { LonglostCommonStateMachineDefinition, LonglostCommonStateMachineEvents } from '../../state/LonglostCommonStateMachine';

export const Starbase: IEntityDefinition<LonglostCommonStateMachineEvents> = {
  type: 'starbase',
  machine: LonglostCommonStateMachineDefinition,
  initialState: 'AcquireTask',
  stateActions: {
    AcquiringTask: (entity, machine) => {
      console.log('Acquiring task...', entity);
      machine.send('TASK_ACQUIRED');
    },
    AcquiringTarget: (entity, machine) => {
      console.log('Acquiring target...', entity);
      machine.send('TARGET_ACQUIRED');
    },
    PerformAction: (entity, machine) => {
      console.log('Performing action...', entity);
      machine.send('ACTION_COMPLETED');
    },
  },
};
