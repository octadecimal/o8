import { IEntityViewModelDefinition } from '@o8/engine';
import { ILonglostEntity } from '@o8/game/longlost/core';
import { LonglostEntityView } from './LonglostEntityView';

type Entity = ILonglostEntity;

export const LonglostAsteroidViewDefinition = (): IEntityViewModelDefinition<Entity> => {
  return {
    type: 'asteroid',
    view: LonglostAsteroidView,
  };
};

export class LonglostAsteroidView extends LonglostEntityView<Entity> {
  public constructor(entity: Entity) {
    super(entity);
  }

  public update(time: number): void {
    throw new Error('Method not implemented.');
  }
}
