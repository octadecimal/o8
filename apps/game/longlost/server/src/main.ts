import { IEntityDefinition, Runtime } from '@o8/core';
import { ILonglostEntity, ILonglostEntityStateMachine, LonglostEntityStateMachine } from '@o8/game/longlost/core';

const Starbase: IEntityDefinition<ILonglostEntity, ILonglostEntityStateMachine> = {
  type: 'starbase',
  machine: LonglostEntityStateMachine,
  initialState: 'AcquiringTask',
  actions: {
    AcquiringTask: action => {
      action.send('TASK_ACQUIRED');
    },
    AcquiringTarget: action => {
      action.send('TASK_ACQUIRED');
    },
  },
};

// Create runtime.
const runtime = new Runtime();

// Register state machines.
runtime.registerStateMachine(LonglostEntityStateMachine);

// Register entities.
runtime.registerEntity(Starbase);

// Start runtime.
runtime.start();
