import { IEntity } from '@o8/core';
import { IBridge } from './api/IBridge';

/**
 *
 */
export class Engine {
  private _bridge: IBridge | undefined;
  private _entityViews: Map<PropertyKey, any> = new Map();

  public constructor() {
    //
  }

  public connect(bridge: IBridge) {
    this._bridge = bridge;
    this._bridge.onEntityCreated = this.onEntityCreated.bind(this);
    this._bridge.onEntityUpdated = this.onEntityUpdated.bind(this);
  }

  private onEntityCreated(entity: IEntity): void {
    // Create view.
    const view = { entity };

    // Save view.
    this._entityViews.set(entity.id, view);
  }

  private onEntityUpdated(entity: IEntity): void {
    //
  }
}
