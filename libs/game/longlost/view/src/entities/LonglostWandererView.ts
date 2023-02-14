import { IEntityViewModelDefinition } from '@o8/engine';
import { ILonglostEntity, ILonglostEntityStateMachine } from '@o8/game/longlost/core';
import { Container, Graphics } from 'pixi.js';

export const LonglostWandererViewModel = (): IEntityViewModelDefinition<ILonglostEntity, ILonglostEntityStateMachine> => {
  return {
    type: 'wanderer',
    view: LonglostWandererView,

    defaults: {
      x: 0,
      y: 0,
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
  private _shape: Graphics;
  private _shadow: Graphics;

  /**
   * Constructor.
   */
  public constructor(entity: ILonglostEntity) {
    super();
    this._entity = entity;

    const size = Math.random();

    this._shadow = new Graphics();
    this._shadow.beginFill(0x111111);
    this._shadow.drawCircle(0, 0, 2);
    // this.addChild(this._shadow);

    this._shape = new Graphics();
    this._shape.beginFill(0xffffff, size);
    this._shape.drawCircle(0, 0, size * 1 + 1);
    this.addChild(this._shape);
  }

  /**
   * Update tick.
   * @param dt Delta time.
   */
  public update(dt: number) {
    this._shadow.x = this._entity.x;
    this._shadow.y = this._entity.y;
    this._shadow.rotation = this._entity.r;

    // Lerp towards target.
    const smooth = 0.01;
    this._shape.x = this.lerp(this._shape.x, this._entity.x, smooth);
    this._shape.y = this.lerp(this._shape.y, this._entity.y, smooth);
    this._shape.rotation = this.lerp(this._shape.rotation, this._entity.r, smooth);
  }

  private lerp(start: number, end: number, amt: number) {
    return (1 - amt) * start + amt * end;
  }
}
