import { Constructor, IEntity, IStateMachine, IStateMachineAction } from '@o8/core';
import { IViewAction } from './IViewAction';

export interface IEntityViewModelDefinition<TEntity extends IEntity = any, TMachine extends IStateMachine = any> {
  /**
   * The unique type that identifies this entity definition.
   */
  type: PropertyKey;

  /**
   * View to be instantiated for this entity type.
   */
  // view: Constructor<LonglostWandererView>;
  view: Constructor;

  /**
   * Defaults.
   */
  defaults: Partial<TEntity>;

  /**
   * Invoked when a state has been entered.
   */
  enter: Record<TMachine['states'], (action: IViewAction<TEntity>) => void>;

  /**
   * The state actions which are called during the lifetime of a particular
   * state on this entity. Only applies in multiplayer games; in single-player,
   * this is fed directly by the runtime over the bridge.
   */
  actions: Record<TMachine['states'], (action: IStateMachineAction<TEntity, TMachine>) => void>;
}
