import { IEntityViewDefinition } from '@o8/engine';
import { ILonglostEntity } from '@o8/game/longlost/core';
import { Graphics } from 'pixi.js';
import { LonglostEntityView } from './LonglostEntityView';

type Entity = ILonglostEntity;

export const LonglostStarViewDefinition = (): IEntityViewDefinition<Entity> => {
  return {
    type: 'star',
    view: LonglostStarView,
  };
};

export class LonglostStarView extends LonglostEntityView<Entity> {
  private _shape: Graphics;

  public constructor(entity: Entity) {
    super(entity);

    this._shape = new Graphics();
    this.addChild(this._shape);

    this._shape.beginFill(0xaa1166);
    this._shape.drawCircle(0, 0, 30);
    this._shape.endFill();
  }

  public update(time: number): void {
    //
  }
}
