/* eslint-disable @typescript-eslint/no-explicit-any */

import { EventObject, interpret, Interpreter, StateMachine } from 'xstate';
import { IEntity } from '../api/IEntity';
import { IEntityStateMachine } from '../api/IEntityStateMachine';
import { IEntityStateMachineDefinition } from '../api/IEntityStateMachineDefinition';
import { StateEventKeys } from '../types/StateEventKeys';

/**
 * State machine which handles inferred types.
 */
export class EntityStateMachine<TEvents extends EventObject> implements IEntityStateMachine<TEvents> {
  private readonly machine: StateMachine<any, any, TEvents>;
  private readonly _interpreter: Interpreter<any, any, TEvents>;

  /**
   * Constructor.
   */
  public constructor(definition: IEntityStateMachineDefinition<TEvents>, entity: IEntity) {
    this.machine = definition.create();
    this._interpreter = interpret<any, any, TEvents>(this.machine as any);
    this._interpreter.start();

    this._interpreter.onTransition(state => {
      entity.currentState = state.value.toString();
    });
  }

  /**
   * Sends a state machine event.
   * @param event
   */
  public send<TKeys extends StateEventKeys<TEvents>>(event: TKeys): void {
    this._interpreter.send(event as any);
    console.log('SEND:', event);
  }
}
