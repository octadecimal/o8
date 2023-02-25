import { distanceBetween } from '@o8/core';
import { IEntityViewDefinition } from '@o8/engine';
import { ILonglostEntity } from '@o8/game/longlost/core';
import { Graphics } from 'pixi.js';
import { LonglostEntityView } from './LonglostEntityView';

type Entity = ILonglostEntity;

export const LonglostPlanetViewDefinition = (): IEntityViewDefinition<Entity> => {
  return {
    type: 'planet',
    view: LonglostPlanetView,
  };
};

export class LonglostPlanetView extends LonglostEntityView<Entity> {
  private _orbit: Graphics;
  private _shape: Graphics;

  public constructor(entity: Entity) {
    super(entity);

    this._orbit = new Graphics();
    this.addChild(this._orbit);

    this._shape = new Graphics();
    this.addChild(this._shape);

    this._orbit.lineStyle({ color: 0x353535, width: 1 });
    this._orbit.drawCircle(0, 0, distanceBetween(this.entity.position, { x: 0, y: 0 }));
    this._orbit.endFill();

    this._shape.beginFill(0x0000ff);
    this._shape.drawCircle(0, 0, 10);
    this._shape.endFill();
  }

  public update(time: number): void {
    this._shape.x = this.entity.position.x;
    this._shape.y = this.entity.position.y;

    // this._orbit.x = this.entity.position.x;
    // this._orbit.y = this.entity.position.y;
  }
}
