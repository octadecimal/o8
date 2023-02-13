import { IEntityDefinition, Runtime } from '@o8/core';
import { ILonglostEntityStateMachine, LonglostEntityStateMachineConfig } from '@o8/game/longlost/core';

const starbase: IEntityDefinition<ILonglostEntityStateMachine> = {
  type: 'starbase',
  machine: LonglostEntityStateMachineConfig,
  actions: {
    AcquiringTask: action => {
      action.send('TASK_ACQUIRED');
    },
    AcquiringTarget: action => {
      action.send('TASK_ACQUIRED');
    },
  },
};

const runtime = new Runtime();

runtime.registerStateMachine(LonglostEntityStateMachineConfig);
