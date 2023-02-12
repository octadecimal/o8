import { createMachine } from 'xstate';

export const createLonglostEntityStateMachine = () => {
  /** @xstate-layout N4IgpgJg5mDOIC5QAoC2BDAxgCwJYDswBKAOgEkIAbMAYgAUBRAJQDEB5JgWQH0BBAYQAqZNgDkA2gAYAuolAAHAPaxcAF1yL8ckAA9EARgAcAZgA0IAJ6IAnNZIB2AKySXANkcAWAEyP714-YAvoHmaFh4hKR0YABOAGaKMagEULyY6po0-Lyi-AwAMnxCIhIy2koqGVpIugaGhiSOXsYexk2G+kb6xobmVgg+riQmxqPWhk7W+l6ursGhGDgExCTR8YnJ+KnpGvgk-NjoMVApaVU0AsJi3PwAErxMAOIMACJSsjUVarvaeggeHgakk8rgmjj6iEGw1GYzBUy89iCIRAYSWkVWsQSSVOO00JF48nklAsOPOlxKfDodHyZFe73Kym+ml+iFB+hI+kc+kkHn0s35swhA0cQxGsMm00RwWR+EUEDg2lREWIDMqPxqf2mQrstlshlc1lckk5Phm8xRi2VpAo1FVTOqoD+Ru1DWcLkk7m8vn8SIW4WWUUxG1J6oUjKqLP+LhIwI8oKc2vsJA8usNTm67kN5qVAYx62xWzOu32h2OIeZn3Dodq-1cZksdUcMfdHs8Pj8AWzltzayxm22VXxhOJ5YdIC+EY1iDjxhI1g9PiFowafNm9mMXkk1i8cf00sCQA */
  return createMachine({
    states: {
      Idle: {
        on: {
          PERFORM_ACTION: 'PerformingAction',
        },
      },

      PerformingAction: {
        states: {
          ChargingAction: {
            on: {
              ACTION_CHARGED: 'ApplyingAction',
            },
          },

          ApplyingAction: {
            on: {
              ACTION_APPLIED: 'ChargingAction',
            },
          },
        },

        initial: 'ChargingAction',

        on: {
          CANCEL_ACTION: 'Idle',
        },
      },
    },

    initial: 'Idle',
  });
};

export type LonglostEntityStateMachine = ReturnType<typeof createLonglostEntityStateMachine>;
