import { IEntityDefinition, Runtime } from '@o8/core';
import { ILonglostEntityStateMachine, LonglostEntityStateMachine } from '@o8/game/longlost/core';

const starbase: IEntityDefinition<ILonglostEntityStateMachine> = {
  type: 'starbase',
  machine: LonglostEntityStateMachine,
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

runtime.registerStateMachine(LonglostEntityStateMachine);
