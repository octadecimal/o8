import { IEntity } from '@o8/core';
import invariant from 'ts-invariant';
import { IBridge } from './api/IBridge';
import { IEngineConfig } from './api/IEngineConfig';
import { IEntityViewDefinition } from './api/IEntityViewDefinition';
import { EntityView } from './entities/EntityView';
import { Renderer } from './renderer/Renderer';
import { EngineSignals } from './signals/EngineSignals';

/**
 * Handles client-side rendering of entities. The engine is connected to a
 * bridge, which abstracts local-driven and network-driven logic. THe engine
 * is agnostic to whether the game is running locally or over the network.
 */
export class Engine {
  public readonly signals: EngineSignals = new EngineSignals();

  private _renderer: Renderer;
  private _bridge: IBridge | undefined;

  private _views: Map<PropertyKey, EntityView> = new Map();
  private _entities: Map<PropertyKey, IEntity> = new Map();
  private _viewDefinitions: Map<PropertyKey, IEntityViewDefinition> = new Map();

  private _syncTime: number;
  private _time: number;

  /**
   * Constructor.
   * @param config Engine configuration.
   */
  public constructor(config: IEngineConfig) {
    this._renderer = new Renderer();
    this._syncTime = Date.now();
    this._time = Date.now();

    // Register entity view definitions.
    for (const entity of config.views) {
      this.registerEntity(entity());
    }

    // Start updating.
    this.update(Date.now());
  }

  /**
   * Connects the engine to a bridge.
   * @param bridge
   */
  public connect(bridge: IBridge) {
    this._bridge = bridge;
    this._bridge.onConnected.add(this.onConnected.bind(this));
    this._bridge.onDisconnected.add(this.onDisconnected.bind(this));
    this._bridge.onTimeSync.add(this.onTimeSync.bind(this));
    this._bridge.onEntityCreated.add(this.onEntityCreated.bind(this));
    this._bridge.onEntityUpdated.add(this.onEntityUpdated.bind(this));
    this._bridge.onEntityMerged.add(this.onEntityMerged.bind(this));
    this._bridge.onEntityDeleted.add(this.onEntityDeleted.bind(this));
  }

  /**
   * Registers an entity definition.
   * @param definition
   */
  public registerEntity(definition: IEntityViewDefinition) {
    console.log('[engine] Register entity:', definition);
    this._viewDefinitions.set(definition.type, definition);
  }

  /**
   * Engine update tick.
   * @param dt Delta time.
   */
  private update(dt: number) {
    // this._time = this._syncTime + dt;
    this._time = Date.now();

    for (const view of this._views.values()) {
      view.update(this._time);
    }

    requestAnimationFrame(this.update.bind(this));
  }

  /**
   * Bridge connected.
   */
  private onConnected(): void {
    console.log('[Engine] Connected.');

    this.signals.onConnected.dispatch();
  }

  /**
   * Bridge disconnected.
   */
  private onDisconnected(): void {
    console.log('[Engine] Disconnected.');

    for (const view of this._views.values()) {
      view.removeFromParent();
      view.destroy();
    }
    this._views = new Map();

    this.signals.onDisconnected.dispatch();
  }

  /**
   * Bridge provided a time sync.
   * @param currentTime
   */
  private onTimeSync(currentTime: number) {
    console.log('[sync] Time:', currentTime);
    this._syncTime = currentTime;
  }

  /**
   * Bridge notified of an entity creation.
   * @param entity
   */
  private onEntityCreated(entity: IEntity): void {
    console.log('[engine] Creating entity view:', entity.type);

    // Get entity view definition.
    const definition = this.getEntityDefinition(entity.type);

    // Create entity view.
    const view = new definition.view(entity);

    // Add entity to renderer.
    this._renderer.addEntity(view);

    // Listen to entity signals.
    view.onClicked.add(entity => {
      console.log('[ engine ] Clicked:', entity);
      this.signals.onClicked.dispatch(entity);
    });

    // Save.
    this._entities.set(entity.id, entity);
    this._views.set(entity.id, view);
  }

  /**
   * Received entity merge.
   * @param entity
   */
  private onEntityMerged(id: PropertyKey, incoming: Partial<IEntity>): void {
    console.log('[Engine:merge]', id, incoming);

    const entity = this._entities.get(id);

    if (entity) {
      this._entities.set(entity.id, { ...entity, ...incoming });

      const updatedEntity = this._entities.get(id);

      if (updatedEntity) {
        const view = this._views.get(updatedEntity.id);
        view?.updateEntity(updatedEntity);
      }
    }
  }

  /**
   * Received entity updated.
   * @param entity
   */
  private onEntityUpdated(entity: IEntity): void {
    this._entities.set(entity.id, entity);

    const view = this._views.get(entity.id);
    view?.updateEntity(entity);
  }

  /**
   * Received entity deleted.
   * @param id
   */
  private onEntityDeleted(id: PropertyKey): void {
    const view = this._views.get(id);

    if (view) {
      view.removeFromParent();
      view.destroy();
      this._views.delete(id);
    }
  }

  /**
   * Gets a reference to an entity definition, throwing if none is found.
   * @param type  Entity definition tye.
   */
  private getEntityDefinition(type: PropertyKey): IEntityViewDefinition {
    const definition = this._viewDefinitions.get(type);
    invariant(definition, `Entity definition not found: ${type.toString()}`);
    return definition;
  }
}
