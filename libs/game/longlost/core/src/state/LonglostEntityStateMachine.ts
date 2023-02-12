/* eslint-disable @typescript-eslint/no-explicit-any */
import { IEntityStateMachineDefinition } from '@o8/core';
import { createMachine } from 'xstate';

/* prettier-ignore */
type LonglostEntityStateMachineStates =
  | 'Initial'
  | 'Waiting'
  | 'Checking'

/* prettier-ignore */
type LonglostEntityStateMachineEvents = 
  | { type: 'TASK_ACQUIRED' }
  | { type: 'TARGET_ACQUIRED' }
  | { type: 'TARGET_INVALIDATED' }
  | { type: 'ACTION_CHARGED' }

interface LonglostEntityStateMachineContext {
  // coolValue: number;
  // currentState: LonglostEntityStateMachineStates;
}

export const LonglostEntityStateMachine: IEntityStateMachineDefinition = {
  create: () => {
    /** @xstate-layout N4IgpgJg5mDOIC5QFEB2AXAlugngOgEEBjARwFdMAnTVKAFQENYBrAYjoIGUBpAfQIDCARQCqASQBKyACIBtAAwBdRKAAOAe1jZM61CpAAPRAEYAnKbwAWAGwAOAOwBWADQgciW8byP5v+Q+t5R0tTRwAmAF8I1zQsXEJSCmpaRkoYdHYCCQBxZDp+YXEpOSV9DS0sXX0jBEdHazxTMOMHFzcPLx8-AKCQ8KiYjGx8AAkGVAgAGxp6BjSwDI4cvN4xADkANQIAGTFpAjoZBWUkEHLtKtOagGZAxuunY2vTW+vbMOtXdwRje2vG3rXX7GepheTGAYgWLDPBjCbTFJzdJ4AQACyRM2IlVQrEEdDEAHk1rwBCMsrkSic1JoLnorohTLZ-iDrGFHPYwjZLGEHF8TNYLPYQozjNZrtzbLZ5JFIah1BA4PpobgyjTsdVEABaT7tBDaqzmcy2EJBYzGEKWSHK-DEchUGaMFiqio6OmgGrcvkId54Py+HrBUIywZxG2Je2I+boZ20jUIN4NayWeSstrfH1+-z2QKB-rRKFDeJwqYOpELGPq+kIbP-VNeqWNQ2mJ4p8Up2xWwujcYlyPItEY2hY10VkdVzxeOu60W2A1Gs3yIFNWyOTuh2E9hGzKN4AAKYEoADN1JQALaYoiV6kuy7ukzNRy+0K3SX2Yz+FNemdzkXvpc81cogiIA */
    return createMachine({
      tsTypes: {} as import('./LonglostEntityStateMachine.typegen').Typegen0,
      schema: {
        context: {} as LonglostEntityStateMachineContext,
        events: {} as LonglostEntityStateMachineEvents,
      },
      states: {
        AcquiringTask: {
          on: {
            TASK_ACQUIRED: 'AcquiringTarget',
          },
        },

        AcquiringTarget: {
          on: {
            TARGET_ACQUIRED: 'HandlingTarget',
          },
        },

        HandlingTarget: {
          states: {
            ChargingAction: {
              on: {
                ACTION_CHARGED: 'PerformingAction',
              },
            },

            PerformingAction: {},
          },

          initial: 'ChargingAction',

          on: {
            TARGET_INVALIDATED: 'AcquiringTask',
          },
        },
      },

      initial: 'AcquiringTask',
      id: 'Entity',
    });
  },
};
