import { IEntityViewModelDefinition } from '@o8/engine';
import { ILonglostEntity, ILonglostEntityStateMachine } from '@o8/game/longlost/core';
import { Container } from 'pixi.js';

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

  /**
   * Constructor.
   */
  public constructor(entity: ILonglostEntity) {
    super();
    this._entity = entity;
  }

  /**
   * Update tick.
   * @param dt Delta time.
   */
  private update(dt: number) {
    // Lerp towards target.
    this.x = this._entity.x;
    this.y = this._entity.y;
  }
}
