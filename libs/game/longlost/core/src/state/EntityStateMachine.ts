import { assign, createMachine, interpret, MachineConfig, MachineOptions, MachineOptionsFrom, State } from 'xstate';

/* prettier-ignore */
type States =
  | 'Initial'
  | 'Waiting'
  | 'Checking'

/* prettier-ignore */
type Event = 
  | { type: 'CHECK' }
  | { type: 'CHECKED' }

interface Context {
  coolValue: number;
  currentState: States;
}

export const EntityStateMachine = () => {
  /** @xstate-layout N4IgpgJg5mDOIC5QAoC2BDAxgCwJYDswBKAOgEl9cAXXdAGxIHV1qCoBiAYQAkBRTgNIBtAAwBdRKAAOAe1isZ+SSAAeiAJwB2EgFYANCACeiAEwBmAGy6AvtYNoseQqQqt6JTtjCYA1my58grwAIqISSCCy8jSKymoIJgCM6roGxgmWNrYG+DIQcMoOOATEylEKShHxALSJIqlGiNUALAAc2SBFTsTklDT0ZXIVcYhm2vqNCGYpOh1dJS59tAzMrPhQg9G4sVUaFmmIiZrNcxjFzr1uDJ7efuubw7sIrToN6SbqVrO21kA */
  return createMachine(
    {
      tsTypes: {} as import('./EntityStateMachine.typegen').Typegen0,
      schema: {
        context: {} as Context,
        events: {} as Event,
      },
      states: {
        Initial: {
          states: {
            Waiting: {
              on: {
                CHECK: 'Checking',
              },
            },

            Checking: {
              on: {
                CHECKED: 'Waiting',
              },
            },
          },

          initial: 'Waiting',
          entry: 'updateCurrentState',
        },
      },

      initial: 'Initial',
      predictableActionArguments: true,
    },
    {
      actions: {
        updateCurrentState: assign({
          coolValue: context => context.coolValue + 1,
          currentState: context => 'Initial' as States,
        }),
      },
    }
  );
};
