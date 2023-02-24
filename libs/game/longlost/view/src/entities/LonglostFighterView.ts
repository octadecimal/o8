import { lerp } from '@o8/core';
import { EntityView, IEntityViewDefinition } from '@o8/engine';
import { ILonglostEntity } from '@o8/game/longlost/core';
import { clamp } from 'lodash';
import { Graphics } from 'pixi.js';

export const LonglostFighterViewDefinition = (): IEntityViewDefinition<ILonglostEntity> => {
  return {
    type: 'fighter',
    view: LonglostFighterView,
  };
};

export class LonglostFighterView extends EntityView<ILonglostEntity> {
  private _shadow: Graphics;
  private _shape: Graphics;

  private _origin: Graphics;
  private _target: Graphics;

  public constructor(entity: ILonglostEntity) {
    super(entity);

    // Origin.
    this._origin = new Graphics();
    this._origin.beginFill(0x00ff00);
    this._origin.drawCircle(0, 0, 1);
    // this.addChild(this._origin);

    // Target.
    this._target = new Graphics();
    this._target.beginFill(0x00ff00);
    this._target.drawCircle(0, 0, 1);
    // this.addChild(this._target);

    // Shadow.
    this._shadow = new Graphics();
    this._shadow.beginFill(0x333333);
    this._shadow.drawRect(-2, -2, 4, 1);
    this._shadow.endFill();
    // this.addChild(this._shadow);

    // Shape.
    this._shape = new Graphics();
    this._shape.beginFill(0xff0000);
    this._shape.drawRect(-2, -2, 4, 4);
    this._shape.endFill();
    this.addChild(this._shape);

    // Set initial state.
    this._shape.x = entity.position.x;
    this._shape.y = entity.position.y;
    this._shape.rotation = entity.rotation;
    this._shadow.x = entity.position.x;
    this._shadow.y = entity.position.y;
    this._shadow.rotation = entity.rotation;
  }

  public update(time: number) {
    if (!this.entity.target) {
      return;
    }

    if (this.entity.state === 'ApproachingTarget') {
      // Get progress between origin and target.
      const progress = clamp((time - this.entity.task.start) / this.entity.task.time, 0, 1);

      // Lerp from origin to target.
      this._shadow.x = lerp(this.entity.origin.x, this.entity.target.x, progress);
      this._shadow.y = lerp(this.entity.origin.y, this.entity.target.y, progress);
    }

    // Step towards shadow.
    this._shape.x = lerp(this._shape.x, this._shadow.x, 0.01);
    this._shape.y = lerp(this._shape.y, this._shadow.y, 0.01);

    // Debug
    this._origin.x = this.entity.origin.x;
    this._origin.y = this.entity.origin.y;
    this._target.x = this.entity.target.x;
    this._target.y = this.entity.target.y;
  }
}
