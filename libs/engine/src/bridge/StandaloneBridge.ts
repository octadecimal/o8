import { IEntity, IRuntimeConfig, Runtime } from '@o8/core';
import { IBridge } from '../api/IBridge';

/**
 * An engine bridge that handles local, standalone client-side logic.
 */
export class StandaloneBridge implements IBridge {
  public onEntityCreated?: (entity: IEntity) => void;
  public onEntityUpdated?: (entity: IEntity) => void;

  private _runtime: Runtime;

  /**
   * Constructor.
   */
  public constructor(config: IRuntimeConfig) {
    this._runtime = new Runtime(config);
    this._runtime.onEntityCreated = this.onEntityCreated;
    this._runtime.onEntityUpdated = this.onEntityUpdated;
    this._runtime.start();

    this._runtime.createEntity('wanderer');
  }
}
