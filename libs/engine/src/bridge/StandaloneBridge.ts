import { IEntity, IRuntimeConfig, Runtime } from '@o8/core';
import { Signal } from 'type-signals';
import { IBridge } from '../api/IBridge';

/**
 * An engine bridge that handles local, standalone client-side logic.
 */
export class StandaloneBridge implements IBridge {
  public readonly runtime: Runtime;

  public readonly onEntityCreated = new Signal<(entity: IEntity) => void>();
  public readonly onEntityUpdated = new Signal<(entity: IEntity) => void>();

  /**
   * Constructor.
   */
  public constructor(config: IRuntimeConfig) {
    this.runtime = new Runtime(config);
    this.runtime.start();

    this.runtime.onEntityCreated = this.onEntityCreated.dispatch;
    this.runtime.onEntityUpdated = this.onEntityCreated.dispatch;
  }
}
