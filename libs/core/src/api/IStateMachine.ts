/**
 * A utility type that houses the types of both a state machine's event and
 * state keys.
 */
export interface IStateMachine<TStates extends PropertyKey = any, TEvents extends PropertyKey = any> {
  /**
   * The state keys of this state machine.
   */
  states: TStates;

  /**
   * The event keys of this state machine.
   */
  events: TEvents;
}
