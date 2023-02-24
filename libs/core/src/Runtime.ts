import { cloneDeep } from 'lodash';
import invariant from 'ts-invariant';
import { IEntity } from './api/IEntity';
import { IEntityDefinition } from './api/IEntityDefinition';
import { IRuntimeConfig } from './api/IRuntimeConfig';
import { IStateMachineDefinition } from './api/IStateMachineDefinition';
import { distanceBetween } from './math/distance';

let NEXT_ID = 0;

/**
 * The o8 runtime, which manages all entities and their states. The runtime
 * allows for game logic to be managed locally for single player games, or
 * on a server for multiplayer games.
 */
export class Runtime {
  public onEntityCreated?: (entity: IEntity) => void;
  public onEntityUpdated?: (entity: IEntity) => void;
  public onEntityMerged?: (id: PropertyKey, incoming: Partial<IEntity>) => void;
  public onEntityDeleted?: (id: PropertyKey) => void;

  public readonly entities: Map<PropertyKey, IEntity> = new Map();

  private readonly _machines: Map<PropertyKey, IStateMachineDefinition> = new Map();
  private readonly _entityDefinitions: Map<PropertyKey, IEntityDefinition> = new Map();
  private _time: number | undefined;
  private _deltaTime: number | undefined;

  private _invalidatedEntities: IEntity[] = [];

  /**
   * Constructor.
   */
  public constructor(config: IRuntimeConfig) {
    for (const machine of config.machines) {
      this.registerStateMachine(machine);
    }

    for (const entity of config.entities) {
      this.registerEntity(entity());
    }
  }

  /**
   * Destructor.
   */
  public destroy() {
    (this._machines as unknown) = undefined;
    (this.entities as unknown) = undefined;
    (this._entityDefinitions as unknown) = undefined;
  }

  /**
   * Returns the current time.
   */
  public get time() {
    return this._time;
  }

  /**
   * Registers a state machine definition.
   * @param definition State machine definition to be registered.
   */
  public registerStateMachine(definition: IStateMachineDefinition) {
    console.log('[runtime] Machine:', definition.type);
    invariant(!this._machines.has(definition.type), `Machine definition already registered: ${String(definition.type)}`);
    this._machines.set(definition.type, definition);
  }

  /**
   * Registers an entity definition.
   * @param definition Entity definition to be registered.
   */
  public registerEntity(definition: IEntityDefinition) {
    console.log('[runtime] Entity: ', definition.type);
    invariant(!this._entityDefinitions.has(definition.type), `Entity definition already registered: ${String(definition.type)}`);
    this._entityDefinitions.set(definition.type, definition);
  }

  /**
   * Creates an entity by type.
   * @param type Entity definition type to be create entity from.
   * @param initialState Initial state of entity, useful for re-loading an entity.
   */
  public createEntity<TEntity extends IEntity = IEntity>(type: PropertyKey, initialState?: Partial<TEntity>): TEntity {
    // Get entity definition.
    const definition = this.getEntityDefinition(type);

    // Generate entity id.
    const id = NEXT_ID++;
    // const id = nanoid(8);

    // Create entity.
    const entity: IEntity = {
      id,
      type,
      position: definition.defaults.position ?? { x: 0, y: 0 },
      rotation: definition.defaults.rotation ?? 0,
      state: cloneDeep(definition.initialState),
      ...cloneDeep(definition.defaults),
      ...cloneDeep(initialState),
    };

    // Save entity.
    this.entities.set(id, entity);

    // Notify.
    this.onEntityCreated?.(entity);

    return entity as TEntity;
  }

  public destroyEntity(id: PropertyKey) {
    if (this.entities.has(id)) {
      this.entities.delete(id);
      this.onEntityDeleted?.(id);
    } else {
      console.warn(this.entities.has(id), `Cannot destroy entity. Entity not found: ${String(id)}`);
    }
  }

  public getNearestEntity<TEntity extends IEntity = IEntity>(origin: TEntity, type: string): TEntity | undefined {
    let closestEntity: TEntity | undefined = undefined;
    let closestDistance = Number.POSITIVE_INFINITY;

    for (const entity of this.entities.values()) {
      if (entity.type === type) {
        const distance = distanceBetween(origin.position, entity.position);

        if (distance < closestDistance) {
          closestEntity = entity as TEntity;
          closestDistance = distance;
        }
      }
    }

    return closestEntity;
  }

  /**
   * Starts the runtime.
   */
  public start(): void {
    setInterval(this.update.bind(this), 100);
  }

  /**
   * Sends an event to an entity's state machine.
   * @param entityId Entity ID.
   * @param event  Event to be sent.
   */
  public sendEvent<TEvents extends PropertyKey = any>(entityId: PropertyKey, event: TEvents) {
    const entity = this.getEntity(entityId);
    const entityDefinition = this.getEntityDefinition(entity.type);
    const machineDefinition = this.getStateMachineDefinition(entityDefinition.machine.type);

    let originalState = cloneDeep(entity.state);

    // Find global events...
    if (machineDefinition.on) {
      if (machineDefinition.on[event]) {
        entity.state = machineDefinition.on[event];
        this.updateEntity(entity);
        // return;
      }
    }

    // Find state events...
    for (const stateName of Object.keys(machineDefinition.states)) {
      if (machineDefinition.states[stateName].on?.[event]) {
        entity.state = machineDefinition.states[stateName].on?.[event];
        this.updateEntity(entity);
        // return;
      }
    }

    if (originalState !== entity.state) {
      this.update();
    }
  }

  public mergeEntity<TEntity extends IEntity = IEntity>(id: PropertyKey, incoming: Partial<TEntity>) {
    const current = this.getEntity(id);

    this.entities.set(id, { ...current, ...incoming });

    this.onEntityMerged?.(id, incoming);
  }

  private updateEntity(entity: IEntity) {
    this.onEntityUpdated?.(entity);
  }

  /**
   * Update tick.
   */
  private update() {
    // Update time.
    this.updateTime();

    // If a deltaTime has not yet been established, skip this frame.
    if (!this._deltaTime) {
      return;
    }

    // Update all entities.
    for (const entity of this.entities.values()) {
      const definition = this.getEntityDefinition(entity.type);

      // Call entity state action.
      definition.actions[entity.state]({
        entity,
        runtime: this,
        deltaTime: this._deltaTime,
        currentTime: this._time ?? 0,
        send: (event: PropertyKey) => {
          this.sendEvent(entity.id, event);
        },
      });
    }

    // Update invalidated entities.
    for (const entity of this._invalidatedEntities) {
      this.updateEntity(entity);
    }

    this._invalidatedEntities = [];
  }

  /**
   * Updates time for the current tick.
   */
  private updateTime() {
    // Get current time.
    const now = Date.now();

    // If time has been established, calculate delta time.
    if (this._time) {
      this._deltaTime = now - this._time;
    }

    // Save current time.
    this._time = now;

    // Return time information.
    return { now: this._time, dt: this._deltaTime ?? 0 };
  }

  /**
   * Gets a reference to a concrete entity instance, throwing if none is found.
   * @param id  Entity definition tye.
   */
  public getEntity<TEntity extends IEntity = IEntity>(id: PropertyKey): TEntity {
    const entity = this.entities.get(id);
    invariant(entity, `Entity not found: ${id.toString()}`);
    return entity as TEntity;
  }

  /**
   * Gets a reference to a concrete entity instance, throwing if none is found.
   * @param id  Entity definition tye.
   */
  public getEntityMaybe<TEntity extends IEntity = IEntity>(id: PropertyKey | undefined): TEntity | undefined {
    if (id === undefined) {
      return undefined;
    }

    const entity = this.entities.get(id);
    return entity as TEntity;
  }

  /**
   *
   * @param entity
   */
  public invalidateEntity(entity: IEntity) {
    this._invalidatedEntities.push(entity);
  }

  /**
   * Gets a reference to an entity definition, throwing if none is found.
   * @param type  Entity definition tye.
   */
  private getEntityDefinition(type: PropertyKey): IEntityDefinition {
    const definition = this._entityDefinitions.get(type);
    invariant(definition, `Entity definition not found: ${type.toString()}`);
    return definition;
  }

  /**
   * Gets a reference to a state machine definition, throwing if none is found.
   * @param type  Machine definition tye.
   */
  private getStateMachineDefinition(type: PropertyKey): IStateMachineDefinition {
    const definition = this._machines.get(type);
    invariant(definition, `State machine definition not found: ${type.toString()}`);
    return definition;
  }
}
