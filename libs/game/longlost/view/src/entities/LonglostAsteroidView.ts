import { IEntityViewModelDefinition } from '@o8/engine';
import { ILonglostEntity } from '@o8/game/longlost/core';
import { Graphics } from 'pixi.js';
import { LonglostEntityView } from './LonglostEntityView';

type Entity = ILonglostEntity;

export const LonglostAsteroidViewDefinition = (): IEntityViewModelDefinition<Entity> => {
  return {
    type: 'asteroid',
    view: LonglostAsteroidView,
  };
};

export class LonglostAsteroidView extends LonglostEntityView<Entity> {
  private _shape: Graphics;

  public constructor(entity: Entity) {
    super(entity);

    this._shape = new Graphics();
    this._shape.beginFill(0x484848);
    this._shape.drawCircle(0, 0, entity.size);
    this._shape.endFill();
    this.addChild(this._shape);

    this._shape.eventMode = 'dynamic';
    this._shape.on('pointerup', () => this.onClicked.dispatch(entity.id));
  }

  public update(time: number): void {
    this._shape.x = this.entity.position.x;
    this._shape.y = this.entity.position.y;
  }
}
