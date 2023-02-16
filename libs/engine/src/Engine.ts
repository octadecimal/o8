import { IEntity } from '@o8/core';
import { Container } from 'pixi.js';
import invariant from 'ts-invariant';
import { IBridge } from './api/IBridge';
import { IEngineConfig } from './api/IEngineConfig';
import { IEntityViewModelDefinition } from './api/IEntityViewModelDefinition';
import { Renderer } from './renderer/Renderer';

/**
 *
 */
export class Engine {
  private _bridge: IBridge | undefined;
  private _renderer: Renderer;
  private _viewDefinitions: Map<PropertyKey, IEntityViewModelDefinition> = new Map();
  private _views: Map<PropertyKey, Container> = new Map();

  public constructor(config: IEngineConfig) {
    this._renderer = new Renderer();

    for (const entity of config.views) {
      this.registerEntity(entity());
    }

    this.update();
  }

  private update() {
    for (const view of this._views.values()) {
      // console.log('update:', view);
      (view as any).update();
    }

    requestAnimationFrame(this.update.bind(this));
  }

  public registerEntity(definition: IEntityViewModelDefinition) {
    console.log('[engine] Register entity:', definition);
    this._viewDefinitions.set(definition.type, definition);
  }

  public connect(bridge: IBridge) {
    this._bridge = bridge;
    this._bridge.onEntityCreated.add(this.onEntityCreated.bind(this));
    this._bridge.onEntityUpdated.add(this.onEntityUpdated.bind(this));
  }

  private onEntityCreated(entity: IEntity): void {
    console.log('[engine] Creating entity view...');

    // Get definition.
    const definition = this.getEntityDefinition(entity.type);

    // Create view
    const view = new definition.view(entity);

    // Add to stage.
    this._renderer.addEntity(view);

    // Save view.
    this._views.set(entity.id, view);
  }

  private onEntityUpdated(entity: IEntity): void {
    // console.log('[engine] Update:', entity);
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
