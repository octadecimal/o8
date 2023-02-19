import { IEntityViewModelDefinition } from '@o8/engine';
import { ILonglostEntity } from '@o8/game/longlost/core';
import { Graphics, Text } from 'pixi.js';
import { LonglostEntityView } from './LonglostEntityView';

type Entity = ILonglostEntity;

export const LonglostStarbaseViewDefinition = (): IEntityViewModelDefinition<Entity> => {
  return {
    type: 'starbase',
    view: LonglostStarbaseView,
  };
};

export class LonglostStarbaseView extends LonglostEntityView<Entity> {
  private _shape: Graphics;

  public constructor(entity: Entity) {
    super(entity);

    this._shape = new Graphics();
    this._shape.beginFill(0x00ff00);
    this._shape.drawRect(-20, -20, 40, 40);
    this._shape.endFill();
    this.addChild(this._shape);

    this._shape.interactive = true;
    this._shape.on('pointerup', () => this.onClicked.dispatch(entity.id));
  }

  public update(time: number): void {
    this._shape.x = this.entity.position.x;
    this._shape.y = this.entity.position.y;
    this._shape.rotation = time / 10000;
  }
}
