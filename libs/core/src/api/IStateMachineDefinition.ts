/**
 * Definition for a state machine.
 */
export interface IStateMachineDefinition<TStates extends PropertyKey = PropertyKey, TEvents extends PropertyKey = PropertyKey> {
  /**
   * Unique type which identifies this state machine definition.
   */
  type: PropertyKey;

  /**
   * The initial state the state machine should enter.
   */
  // initialState: TStates; // NOTE: Removed, entities should define their own initial state, I think.

  /**
   * Optional global transitions that can be invoked regardless of current state.
   */
  on?: Partial<Record<TEvents, TStates>>;

  /**
   * A map of state transitions.
   */
  states: Record<TStates, { on?: Partial<Record<TEvents, TStates>> }>;
}
