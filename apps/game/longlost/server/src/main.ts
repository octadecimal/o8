import { IEntityDefinition, Runtime } from '@o8/core';
import { createLonglostEntityStateMachine, ILonglostEntity, LonglostEntityStateMachine } from '@o8/game/longlost/core';

const starbaseDefinition: IEntityDefinition<ILonglostEntity, LonglostEntityStateMachine> = {
  type: 'starbase',
  initialState: 'Idle',
  createStateMachine: createLonglostEntityStateMachine,

  stateActions: {
    Idle: action => {
      console.log('[idle]');
      action.service.send('PERFORM_ACTION');
    },
    'PerformingAction.ChargingAction': action => {
      console.log('Charge....');
      action.service.send('ACTION_CHARGED');
    },
    'PerformingAction.ApplyingAction': action => {
      console.log('PEW!');
      if (Math.random() < 0.5) {
        action.service.send('ACTION_APPLIED');
      } else {
        action.service.send('CANCEL_ACTION');
      }
    },
  },
};

const runtime = new Runtime();

runtime.registerEntityDefinition(starbaseDefinition);

runtime.start();

runtime.createEntity('starbase');
