import invariant from 'ts-invariant';
import { IStateMachineDefinition } from './api/IStateMachineDefinition';

export class Runtime {
  private _machines: Map<PropertyKey, IStateMachineDefinition> = new Map();

  public constructor() {}

  public registerStateMachine(machine: IStateMachineDefinition) {
    this._machines.set(machine.id, machine);
  }

  public send(entityId: PropertyKey, event: string) {
    // Get entity state machine.
    const machine = this.getStateMachine(entityId);

    // Send event to machine.
    this.handleEvent(event, machine);
    this.handleEvent(event, machine.states);
  }

  private getStateMachine(id: PropertyKey): IStateMachineDefinition {
    const machine = this._machines.get(id);
    invariant(machine, `State machine not found: ${id.toString()}`);
    return machine;
  }

  /**
   * Handles an incoming event, transitioning to and setting the current state
   * if a state matches the incoming transition event.
   * @param event Event key.
   * @param transitions Transition map.
   */
  private handleEvent(event: any, transitions: Partial<Record<any, any>>) {
    // Loop through each state transition...
    for (const transition of Object.keys(transitions)) {
      // Found matching event for transition...
      if (transition === event) {
        // Transition defines a target state...
        if (transitions[event]) {
          // Update current state.
          return transitions[event];
        }
      }
    }
  }
}
