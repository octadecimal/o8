import { IEntity } from './IEntity';
import { IStateMachine } from './IStateMachine';
import { IStateMachineAction } from './IStateMachineAction';
import { IStateMachineDefinition } from './IStateMachineDefinition';

/**
 * The shape of an entity definition, which defines a particular type of entity
 * that can be created at runtime.
 */
export interface IEntityDefinition<TEntity extends IEntity = any, TMachine extends IStateMachine = any> {
  /**
   * The unique type that identifies this entity definition.
   */
  type: PropertyKey;

  /**
   * The state machine definition to be used for this entity type.
   */
  machine: IStateMachineDefinition<TMachine['states'], TMachine['events']>;

  /**
   * The initial state of this entity.
   */
  initialState: TMachine['states'];

  /**
   * Defaults
   */
  defaults: Partial<TEntity>;

  /**
   * The state actions which are called during the lifetime of a particular
   * state on this entity.
   */
  actions: Record<TMachine['states'], (action: IStateMachineAction<TEntity, TMachine>) => void>;
}
