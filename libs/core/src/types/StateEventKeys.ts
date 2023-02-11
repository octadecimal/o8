import { EventObject } from 'xstate';

/**
 * Utility type that extracts the keys of a state machine event object.
 */
export type StateEventKeys<TEvents extends EventObject> = TEvents['type'] extends infer U ? U : never;
