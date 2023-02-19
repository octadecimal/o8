import { IEntity } from '@o8/core';
import { Container } from 'pixi.js';
import { Signal } from 'type-signals';

export abstract class EntityView<TEntity extends IEntity = IEntity> extends Container {
  public readonly onClicked: Signal<(id: PropertyKey) => void> = new Signal();

  protected entity: TEntity;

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

  public updateEntity(entity: TEntity): void {
    this.entity = entity;
  }

  /**
   * Update routine.
   * @param time
   */
  public abstract update(time: number): void;
}
