import { IEntity, IRuntimeConfig, Runtime } from '@o8/core';
import { IBridge } from '../api/IBridge';

/**
 * An engine bridge that handles local, standalone client-side logic.
 */
export class StandaloneBridge implements IBridge {
  public readonly runtime: Runtime;

  /**
   * Constructor.
   */
  public constructor(config: IRuntimeConfig) {
    this.runtime = new Runtime(config);
    this.runtime.start();
  }

  public get onEntityCreated(): ((entity: IEntity) => void) | undefined {
    return this.runtime.onEntityCreated;
  }

  public set onEntityCreated(value: ((entity: IEntity) => void) | undefined) {
    this.runtime.onEntityCreated = value;
  }

  public get onEntityUpdated(): ((entity: IEntity) => void) | undefined {
    return this.runtime.onEntityUpdated;
  }

  public set onEntityUpdated(value: ((entity: IEntity) => void) | undefined) {
    this.runtime.onEntityUpdated = value;
  }
}
