import { lerp } from '@o8/core';
import { IEntityViewModelDefinition } from '@o8/engine';
import { ILonglostEntity, ILonglostEntityStateMachine } from '@o8/game/longlost/core';
import { Container, Graphics } from 'pixi.js';

export const LonglostWandererViewModel = (): IEntityViewModelDefinition<ILonglostEntity, ILonglostEntityStateMachine> => {
  return {
    type: 'wanderer',
    view: LonglostWandererView,

    defaults: {
      position: {
        x: 0,
        y: 0,
      },
      rotation: 0,
    },

    enter: {
      AcquiringTask: action => {
        action.view = { ...action.state };
      },

      AcquiringTarget: action => {
        action.view = { ...action.state };
      },

      ApproachingTarget: action => {
        action.view = { ...action.state };
      },

      ChargingAction: action => {
        action.view = { ...action.state };
      },

      PerformingAction: action => {
        action.view = { ...action.state };
      },
    },

    actions: {
      AcquiringTask: action => {
        //
      },

      AcquiringTarget: action => {
        //
      },

      ApproachingTarget: action => {
        //
      },

      ChargingAction: action => {
        //
      },

      PerformingAction: action => {
        //
      },
    },
  };
};

/**
 *
 */
export class LonglostWandererView extends Container {
  private _entity: ILonglostEntity;
  private _shadow: Graphics;
  private _shape: Graphics;

  private _origin: Graphics;
  private _target: Graphics;

  /**
   * Constructor.
   */
  public constructor(entity: ILonglostEntity) {
    super();
    this.entity = this._entity = entity;

    // Origin.
    this._origin = new Graphics();
    this._origin.beginFill(0x00ff00);
    this._origin.drawCircle(0, 0, 1);
    // this.addChild(this._origin);

    // Target.
    this._target = new Graphics();
    this._target.beginFill(0xff0000);
    this._target.drawCircle(0, 0, 1);
    this.addChild(this._target);

    // Shadow.
    this._shadow = new Graphics();
    this._shadow.beginFill(0x333333);
    this._shadow.drawCircle(0, 0, 2);
    // this.addChild(this._shadow);

    // Shape.
    this._shape = new Graphics();
    this._shape.beginFill(this._entity.id === 1 ? 0xff0000 : 0x0000ff);
    this._shape.drawCircle(0, 0, this._entity.id === 1 ? 3 : 3);
    this.addChild(this._shape);

    // Set initial state.
    this._shape.x = entity.position.x;
    this._shape.y = entity.position.y;
    this._shape.rotation = entity.rotation;
    this._shadow.x = entity.position.x;
    this._shadow.y = entity.position.y;
    this._shadow.rotation = entity.rotation;
  }

  public get entity(): ILonglostEntity {
    return this._entity;
  }

  public set entity(v: ILonglostEntity) {
    this._entity = v;
  }

  /**
   * Update tick.
   */
  public update(time: number) {
    if (this._entity.state === 'ApproachingTarget') {
      // Get progress between origin and target.
      const progress = Math.max(0, Math.min(1, (time - this._entity.task.start) / this._entity.task.time));
      // console.log(progress);

      // Lerp from origin to target.
      this._shadow.x = lerp(this._entity.origin.x, this._entity.target.x, progress);
      this._shadow.y = lerp(this._entity.origin.y, this._entity.target.y, progress);

      // Debug
      this._origin.x = this._entity.origin.x;
      this._origin.y = this._entity.origin.y;
      this._target.x = this._entity.target.x;
      this._target.y = this._entity.target.y;
    }

    this._shape.x = lerp(this._shape.x, this._shadow.x, 1);
    this._shape.y = lerp(this._shape.y, this._shadow.y, 1);
  }
}
