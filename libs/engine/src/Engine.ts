import { IEntity } from '@o8/core';
import { Container } from 'pixi.js';
import invariant from 'ts-invariant';
import { IBridge } from './api/IBridge';
import { IEngineConfig } from './api/IEngineConfig';
import { IEntityViewModelDefinition } from './api/IEntityViewModelDefinition';

/**
 *
 */
export class Engine {
  private _bridge: IBridge | undefined;
  private _viewDefinitions: Map<PropertyKey, IEntityViewModelDefinition> = new Map();
  private _views: Map<PropertyKey, Container> = new Map();

  public constructor(config: IEngineConfig) {
    console.log('[engine] Config:', config);

    for (const entity of config.views) {
      this.registerEntity(entity());
    }
  }

  public registerEntity(definition: IEntityViewModelDefinition) {
    console.log('[engine] Register entity:', definition);
    this._viewDefinitions.set(definition.type, definition);
  }

  public connect(bridge: IBridge) {
    this._bridge = bridge;
    this._bridge.onEntityCreated = this.onEntityCreated.bind(this);
    this._bridge.onEntityUpdated = this.onEntityUpdated.bind(this);
  }

  private onEntityCreated(entity: IEntity): void {
    // Get definition.
    const definition = this.getEntityDefinition(entity.type);

    // Create view
    const view = new definition.view();

    // Save view.
    this._views.set(entity.id, view);
  }

  private onEntityUpdated(entity: IEntity): void {
    console.log('[engine] Update:', entity);
  }

  /**
   * Gets a reference to an entity definition, throwing if none is found.
   * @param type  Entity definition tye.
   */
  private getEntityDefinition(type: PropertyKey): IEntityViewModelDefinition {
    const definition = this._viewDefinitions.get(type);
    invariant(definition, `Entity definition not found: ${type.toString()}`);
    return definition;
  }
}
