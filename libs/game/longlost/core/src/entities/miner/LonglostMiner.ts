import { IEntityDefinition } from '@o8/core';
import { ILonglostEntity } from '../../api/ILonglostEntity';
import { LonglostEntityStateMachineEvents } from '../../state/LonglostEntityStateMachine';
import { LonglostResourceStateMachine, LonglostResourceStateMachineEvents } from '../../state/LonglostResourceStateMachine';

export const LonglostMiner: IEntityDefinition<ILonglostEntity, LonglostEntityStateMachineEvents> = {
  type: 'miner',

  machine: LonglostResourceStateMachine,
  initialState: 'Available',

  stateActions: {
    Available: action => {
      // action.machine.send('DEPLETED');
    },
    Destroying: action => {
      //
    },
  },
};
