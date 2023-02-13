import { IEntity } from './IEntity';
import { IStateMachine } from './IStateMachine';

/**
 * The action passed to a state action.
 */
export interface IStateMachineAction<TEntity extends IEntity, TMachine extends IStateMachine> {
  /**
   * The entity which is performing a state action.
   */
  entity: TEntity;

  /**
   * Delta time since last frame update.
   */
  deltaTime: number;

  /**
   * A callback which can be used to send an even to the state machine
   * associated with the current entity.
   */
  send: (event: TMachine['events']) => void;
}
