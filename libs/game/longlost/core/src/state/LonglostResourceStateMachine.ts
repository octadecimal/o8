/* eslint-disable @typescript-eslint/no-explicit-any */
import { IEntityStateMachineDefinition } from '@o8/core';
import { createMachine } from 'xstate';

export type LonglostResourceStateMachineEvents = { type: 'AVAILABLE' | 'DEPLETED' };

export const LonglostResourceStateMachine: IEntityStateMachineDefinition = {
  create: () => {
    /** @xstate-layout N4IgpgJg5mDOIC5QCU4HsCuAnAxmAdAIIBuAhgJYA2pARpWAMQAiAogAoAyLAKi0wNoAGALqJQABzSxyAF3JoAdmJAAPRAEYAbOvwBWACyaAHAHZdAZk3b9JgJwAaEAE9ERwXsGfzgk4PVb1I10AX1DHBTQIOGVUWExcMGVJaTlFZTUEAFpNRxcszXxPIuKSkzCQWPi8IjIqWnokqVl5JSRVRH0AJlzXHWLvX39tIPLK7GqmOBksNCdyBShGlJb0xG8dTRNAu31zXXUTE3MehCM+-u9O9U7bc1tQ0KA */
    return createMachine<any, LonglostResourceStateMachineEvents>({
      states: {
        Available: {
          on: {
            DEPLETED: 'Destroying',
          },
        },

        Destroying: {},
      },

      initial: 'Available',
      id: 'Resource',
    });
  },
};
