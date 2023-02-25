import { Room } from '../runtime/Room';
import { Runtime } from '../runtime/Runtime';
import { IEntity } from './IEntity';
import { IStateMachine } from './IStateMachine';

/**
 * The action passed to a state action.
 */
export interface IStateMachineAction<TEntity extends IEntity = any, TMachine extends IStateMachine = any> {
  /**
   * The entity which is performing a state action.
   */
  entity: TEntity;

  /**
   * The current room.
   */
  room: Room;

  /**
   * The current time.
   */
  currentTime: number;

  /**
   * Delta time since last frame update.
   */
  deltaTime: number;

  /**
   * Reference to the game runtime.
   */
  runtime: Runtime;

  /**
   * A callback which can be used to send an even to the state machine
   * associated with the current entity.
   */
  send: (event: TMachine['events']) => void;
}
