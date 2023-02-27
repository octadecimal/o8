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

  private _views: Map<string, EntityView> = new Map();
  private _entities: Map<PropertyKey, IEntity> = new Map();
  private _viewDefinitions: Map<PropertyKey, IEntityViewDefinition> = new Map();

  private _time: number;
  private _syncTime: number;
  private _timeSinceSync: number = 0;

  private _deltaTime: number | undefined;
  private _previousTime: number | undefined;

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
  }

  /**
   * Latency.
   */
  public get latency(): number {
    return this._bridge?.latency ?? 0;
  }

  /**
   * Bridge time.
   */
  public get time(): number {
    return this._bridge?.time ?? 0;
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
    this._bridge.onEntityDeleted.add(this.onEntityDeleted.bind(this));

    // Start updating.
    this.update(this._bridge.time);
  }

  /**
   * Changes the room the current player is in.
   * @param room
   */
  public changeRoom(room: string) {
    this.deleteAllEntities();
    this.getBridge().changeRoom(room);
  }

  /**
   * Engine update tick.
   * @param time Client time.
   */
  private update(time: number) {
    // Skip if time not established.
    if (this._previousTime === undefined) {
      this._previousTime = time;
      requestAnimationFrame(this.update.bind(this));
      return;
    }

    // Delta time.
    this._deltaTime = time - this._previousTime;
    this._previousTime = time;
    this._timeSinceSync += this._deltaTime;

    // Calculate current time.
    this._time = this._syncTime + this._timeSinceSync;

    // Time updated.
    this.signals.onTimeUpdated.dispatch();

    // Update views.
    for (const view of this._views.values()) {
      view.update(this._time);
    }

    // Update.
    requestAnimationFrame(this.update.bind(this));
  }

  /**
   * Deletes an entity by id.
   * @param id
   */
  private deleteEntity(id: string): void {
    const view = this._views.get(id);

    if (view) {
      view.removeFromParent();
      view.destroy();
      this._views.delete(id);
    }
  }

  /**
   * Deletes all entities.
   */
  private deleteAllEntities(): void {
    for (const id of this._views.keys()) {
      this.deleteEntity(id);
    }
    this._views = new Map();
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

    this.deleteAllEntities();

    this.signals.onDisconnected.dispatch();
  }

  /**
   * Bridge provided a time sync.
   * @param serverTime
   */
  private onTimeSync(serverTime: number) {
    const adjustedTime = serverTime + this.getBridge().latency / 2;
    this._syncTime = adjustedTime;
    this._timeSinceSync = 0;
    console.log('[sync]', adjustedTime - this._time);
  }

  /**
   * Bridge notified of an entity creation.
   * @param entity
   */
  private onEntityCreated(entity: IEntity): void {
    // console.log('[engine] Creating entity view:', entity.type);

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
  private onEntityDeleted(id: string): void {
    this.deleteEntity(id);
  }

  /**
   * Gets a reference to the bridge, throwing if it is not yet set.
   */
  private getBridge(): IBridge {
    invariant(this._bridge, 'Cannot get bridge. Bridge not yet set.');
    return this._bridge;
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
