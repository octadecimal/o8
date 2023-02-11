/* eslint-disable @typescript-eslint/no-explicit-any */
import { IEntityStateMachineDefinition } from '@o8/core';
import { createMachine } from 'xstate';

export type LonglostSimpleTaskStateMachineEvents = { type: 'TASK_ACQUIRED' | 'TASK_COMPLETED' };

export const LonglostSimpleTaskStateMachine: IEntityStateMachineDefinition<LonglostSimpleTaskStateMachineEvents> = {
  create: () => {
    /** @xstate-layout N4IgpgJg5mDOIC5QAoC2BDAxgCwJYDswBKAOgEFMBHAV1wCcCoAVdWAawGImyBlAaQD6ZAMIBFAKoBJAEoBRACIBtAAwBdRKAAOAe1i4ALrm34NIAB6IAzABYAjCQAcAdmsBOAGyvrDgEzWftq4ANCAAnoi2ygCsJMpxyj4OUe7Ryq4BAL4ZIWhYeISkAApgdABm2nSojCzsXLyCwgDyALKFADKyTAoq6kggOnqGxqYWCO7uDiQprjbW3n4BwWGIPpbuJFHxicmp6VnZIPjaEHCmuTgExKYDBkYmfaO2PiHhCE+xW0kpm+nKTlk5DAXArkKi0Bj4ZisNjXXS3YYPRApF6IVyTTZxbbfNKZA7nfLEEjFMoVKqQmowvo3Ib3UCjKJOHyOFweLy+fyBFEINEbT47H64rJAA */
    return createMachine<any, LonglostSimpleTaskStateMachineEvents>({
      states: {
        AcquiringTask: {
          description: `Attempts to find something to spawn.`,

          on: {
            TASK_ACQUIRED: {
              target: 'PerformingTask',
              description: `A task has been identified.`,
            },
          },
        },

        PerformingTask: {
          description: `Performs the task over time, with a start and finish time.`,

          on: {
            TASK_COMPLETED: {
              target: 'AcquiringTask',
              description: `The task has been completed.`,
            },
          },
        },
      },

      initial: 'AcquiringTask',
    });
  },
};
