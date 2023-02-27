import { distanceBetween } from '@o8/core';
import { IEntityViewDefinition } from '@o8/engine';
import { ILonglostEntity } from '@o8/game/longlost/core';
import { Graphics } from 'pixi.js';
import { LonglostEntityView } from './LonglostEntityView';

type Entity = ILonglostEntity;

export const LonglostAsteroidBeltViewDefinition = (): IEntityViewDefinition<Entity> => {
  return {
    type: 'asteroidBelt',
    view: LonglostAsteroidBeltView,
  };
};

export class LonglostAsteroidBeltView extends LonglostEntityView<Entity> {
  private _orbit: Graphics;

  public constructor(entity: Entity) {
    super(entity);

    this._orbit = new Graphics();
    // this.addChild(this._orbit);

    this._orbit.lineStyle({ color: 0x111111, width: 1 });
    this._orbit.drawCircle(0, 0, this.entity.size);
    this._orbit.endFill();
  }

  public update(time: number): void {}
}
