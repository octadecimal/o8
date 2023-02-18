import { IEntity } from '@o8/core';
import { Container } from 'pixi.js';

export abstract class EntityView<TEntity extends IEntity = IEntity> extends Container {
  protected readonly entity: TEntity;

  /**
   * Constructor.
   * @param entity Entity to visually represent.
   */
  public constructor(entity: TEntity) {
    super();
    this.entity = entity;
  }

  /**
   * Destructor.
   */
  public destroy(): void {
    (this.entity as unknown) = undefined;
  }

  /**
   * Update routine.
   * @param time
   */
  public abstract update(time: number): void;
}
