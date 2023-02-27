import { ease, lerp } from '@o8/core';
import { EntityView, IEntityViewDefinition } from '@o8/engine';
import { ILonglostEntity } from '@o8/game/longlost/core';
import { clamp } from 'lodash';
import { Graphics, Text } from 'pixi.js';

export const LonglostWandererViewDefinition = (): IEntityViewDefinition<ILonglostEntity> => {
  return {
    type: 'wanderer',
    view: LonglostWandererView,
  };
};

export class LonglostWandererView extends EntityView<ILonglostEntity> {
  private _shadow: Graphics;
  private _shape: Graphics;

  private _origin: Graphics;
  private _target: Graphics;

  private _progress: Graphics;
  private _progressBG: Graphics;

  /**
   * Constructor.
   */
  public constructor(entity: ILonglostEntity) {
    super(entity);

    // Origin.
    this._origin = new Graphics();
    this._origin.beginFill(0x0000ff);
    this._origin.drawCircle(0, 0, 1);
    // this.addChild(this._origin);

    // Target.
    this._target = new Graphics();
    this._target.beginFill(0x0000ff);
    this._target.drawCircle(0, 0, 1);
    // this.addChild(this._target);

    // Shadow.
    this._shadow = new Graphics();
    this._shadow.beginFill(0xff0000);
    this._shadow.drawCircle(0, 0, 1);
    // this.addChild(this._shadow);

    // Shape.
    this._shape = new Graphics();
    this._shape.beginFill(0xffffff);
    this._shape.drawCircle(0, 0, 1);
    this.addChild(this._shape);

    // Progress.
    this._progressBG = new Graphics();
    this.addChild(this._progressBG);
    this._progress = new Graphics();
    this.addChild(this._progress);

    // Set initial state.
    this._shape.x = entity.position.x;
    this._shape.y = entity.position.y;
    this._shape.rotation = entity.rotation;
    this._shadow.x = entity.position.x;
    this._shadow.y = entity.position.y;
    this._shadow.rotation = entity.rotation;
  }

  /**
   * Update tick.
   */
  public update(time: number) {
    if (this.entity.state === 'ApproachingTarget') {
      // Get progress between origin and target.
      const progress = clamp((time - this.entity.task.start) / this.entity.task.time, 0, 1);

      // Lerp from origin to target.
      const easeProgress = progress;
      this._shadow.x = lerp(this.entity.origin.x, this.entity.target.x, easeProgress);
      this._shadow.y = lerp(this.entity.origin.y, this.entity.target.y, easeProgress);

      // Debug
      this._origin.x = this.entity.origin.x;
      this._origin.y = this.entity.origin.y;
      this._target.x = this.entity.target.x;
      this._target.y = this.entity.target.y;
    }

    // Step towards shadow.
    this._shape.x = lerp(this._shape.x, this._shadow.x, 0.025);
    this._shape.y = lerp(this._shape.y, this._shadow.y, 0.025);

    // Draw action progress.
    this._progressBG.clear();
    this._progress.clear();
    if (this.entity.action) {
      const progress = clamp((time - this.entity.action.start) / this.entity.action.duration, 0, 1);

      this._progressBG.beginFill(0x444444);
      this._progressBG.drawRect(this._shape.x - 5, this._shape.y + 5, 10, 1);
      this._progressBG.endFill();

      this._progress.beginFill(0x00ff00);
      this._progress.drawRect(this._shape.x - 5, this._shape.y + 5, progress * 10, 1);
      this._progress.endFill();
    }
  }
}
