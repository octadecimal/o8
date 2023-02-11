import { IEntityDefinition } from '@o8/core';
import { ILonglostEntity } from '../../api/ILonglostEntity';
import { LonglostResourceStateMachine, LonglostResourceStateMachineEvents } from '../../state/LonglostResourceStateMachine';

export const LonglostAsteroid: IEntityDefinition<ILonglostEntity, LonglostResourceStateMachineEvents> = {
  type: 'asteroid',

  machine: LonglostResourceStateMachine,
  initialState: 'AcquireTask',

  stateActions: {
    Available: action => {
      // action.machine.send('DEPLETED');
    },
    Destroying: action => {
      //
    },
  },
};
