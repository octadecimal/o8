import { EntityView } from '@o8/engine';
import { ILonglostEntity } from '@o8/game/longlost/core';
import { Signal } from 'type-signals';

export abstract class LonglostEntityView<TEntity extends ILonglostEntity> extends EntityView<TEntity> {
  /**
   * Constructor.
   * @param entity Entity to visually represent.
   */
  public constructor(entity: TEntity) {
    super(entity);
  }

  /**
   * Update routine.
   * @param time
   */
  public abstract update(time: number): void;
}
