import { IEntity } from '@o8/core';
import { EntityView } from '../entities/EntityView';

export interface IEntityViewModelDefinition<TEntity extends IEntity = any> {
  /**
   * The unique type that identifies this entity definition.
   */
  type: PropertyKey;

  /**
   * View to be instantiated for this entity type.
   */
  view: { new (entity: TEntity): EntityView<TEntity> };
}
