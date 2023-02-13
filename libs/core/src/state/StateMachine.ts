import { IStateMachineDefinition } from '../api/IStateMachineDefinition';

/**
 * A simple state machine which handles state transitions from passed events.
 */
export class StateMachine<TStates extends PropertyKey, TEvents extends PropertyKey> {
  /**
   * The current state this machine is in.
   */
  public currentState: TStates;

  // State machine configuration.
  private _config: IStateMachineDefinition<TStates, TEvents>;

  /**
   * Constructor.
   * @param config State machine configuration.
   */
  public constructor(config: IStateMachineDefinition<TStates, TEvents>) {
    this._config = config;
    this.currentState = config.initialState;
  }

  /**
   * Sends an event to this state machine, causing a state transition if a
   * state transition exists for the current state.
   * @param event State event.
   */
  public send(event: TEvents) {
    // Handle global transitions.
    if (this._config.on) {
      this.handleEvent(event, this._config.on);
    }

    // Get current state.
    const currentState = this._config.states[this.currentState];

    // Handle state transitions.
    if (currentState.on) {
      this.handleEvent(event, currentState.on);
    }
  }

  /**
   * Handles an incoming event, transitioning to and setting the current state
   * if a state matches the incoming transition event.
   * @param event Event key.
   * @param transitions Transition map.
   */
  private handleEvent(event: TEvents, transitions: Partial<Record<TEvents, TStates>>) {
    // Loop through each state transition...
    for (const transition of Object.keys(transitions)) {
      // Found matching event for transition...
      if (transition === event) {
        // Transition defines a target state...
        if (transitions[event]) {
          // Update current state.
          this.currentState = transitions[event] as TStates;
          return;
        }
      }
    }
  }
}
