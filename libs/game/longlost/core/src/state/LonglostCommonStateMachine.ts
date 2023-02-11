/* eslint-disable @typescript-eslint/no-explicit-any */

import { IEntityStateMachineDefinition } from '@o8/core';
import { createMachine } from 'xstate';

export type LonglostCommonStateMachineEvents = { type: 'TASK_ACQUIRED' | 'TARGET_ACQUIRED' | 'ACTION_COMPLETED' };

export const LonglostCommonStateMachineDefinition: IEntityStateMachineDefinition<LonglostCommonStateMachineEvents> = {
  create: () => {
    /** @xstate-layout N4IgpgJg5mDOIC5QAoC2BDAxgCwJYDswBKAOgEFMBHAV1wCcCoAVdWAawGImyBlAaQD6ZAMIBFAKoBJAEoBRACIBtAAwBdRKAAOAe1i4ALrm34NIAB6IATMoBsJABwAWAMwB2AKwAaEAE9EARnt-EncAX1DvNCw8QlIKGnpGFjoYfS4yaQBxWSYhMSk5JTVTHT1DY1MLBHcnEmVLR3cATld-G1cmm3t7bz8EQMtwyIwcAmISAAUwOgAzbTpUCnL8DhEmSQB5ADkBYQ2AWQmAGRyFFXUkEFKDIxNLqud7VxIbLvcbR8dLV1dnR0deohnMpnu1nDVnE0nG4wkMQPhtBA4KYoqNYiVdDcKvdEABaZwvSxeXyIJqOEhNSmU9zOfxuJr+Vw2OGomLjeK0Bj4ZisNgYsq3SqIf4kGGA-r2QYRECssZxKicpLoFJgfT8rF3UBVRz+ZQODqOew2ZT2SFOAEkiVS4bROWTaZzBZLQWXa7LIUIILkxo2NqUpn+Sz2Yl9AbhcJAA */
    return createMachine<any, LonglostCommonStateMachineEvents>({
      states: {
        AcquiringTask: {
          on: {
            TASK_ACQUIRED: 'AcquiringTarget',
          },
        },

        AcquiringTarget: {
          on: {
            TARGET_ACQUIRED: 'PerformAction',
          },
        },

        PerformAction: {
          on: {
            ACTION_COMPLETED: 'AcquiringTarget',
          },
        },
      },

      initial: 'AcquiringTask',
    });
  },
};
