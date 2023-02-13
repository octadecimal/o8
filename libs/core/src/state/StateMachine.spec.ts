import { IStateMachineDefinition, StateMachine } from '@o8/core';

describe('StateMachine', () => {
  // prettier-ignore
  type EntityStates =
  | 'PoweredOn'
  | 'PoweredOff'

  // prettier-ignore
  type EntityEvents =
  | 'TURN_OFF'
  | 'TURN_ON'
  | 'UNPLUG'

  const config: IStateMachineDefinition<EntityStates, EntityEvents> = {
    type: 'test',
    initialState: 'PoweredOff',
    on: {
      UNPLUG: 'PoweredOff',
    },
    states: {
      PoweredOn: {
        on: {
          TURN_OFF: 'PoweredOff',
        },
      },
      PoweredOff: {
        on: {
          TURN_ON: 'PoweredOn',
        },
      },
    },
  };

  let machine: StateMachine<EntityStates, EntityEvents>;

  beforeEach(() => {
    machine = new StateMachine(config);
  });

  it('should transition from state events', () => {
    // Initial state.
    expect(machine.currentState).toBe('PoweredOff');

    // Power on.
    machine.send('TURN_ON');
    expect(machine.currentState).toBe('PoweredOn');

    // Power on.
    machine.send('TURN_ON');
    expect(machine.currentState).toBe('PoweredOn');

    // Power off.
    machine.send('TURN_OFF');
    expect(machine.currentState).toBe('PoweredOff');

    // Power off.
    machine.send('TURN_OFF');
    expect(machine.currentState).toBe('PoweredOff');
  });

  it('should transition from global events', () => {
    // Initial state.
    expect(machine.currentState).toBe('PoweredOff');

    // Power on.
    machine.send('TURN_ON');
    expect(machine.currentState).toBe('PoweredOn');

    // Disconnect.
    machine.send('UNPLUG');
    expect(machine.currentState).toBe('PoweredOff');
  });
});
