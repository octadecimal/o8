import { cloneDeep } from 'lodash';
import { nanoid } from 'nanoid';
import invariant from 'ts-invariant';
import { Signal } from 'type-signals';
import { IEntity } from '../api/IEntity';
import { IEntityDefinition } from '../api/IEntityDefinition';
import { IRuntimeConfig } from '../api/IRuntimeConfig';
import { IStateMachineDefinition } from '../api/IStateMachineDefinition';
import { Room } from './Room';

let NEXT_ID = 0;

/**
 * The o8 runtime, which manages all entities and their states. The runtime
 * allows for game logic to be managed locally for single player games, or
 * on a server for multiplayer games.
 */
export class Runtime {
  public readonly onEntityCreated: Signal<(room: string, entity: IEntity) => void> = new Signal();
  public readonly onEntityUpdated: Signal<(room: string, entity: IEntity) => void> = new Signal();
  public readonly onEntityDeleted: Signal<(room: string, id: string) => void> = new Signal();

  private readonly _rooms: Map<string, Room> = new Map();
  private readonly _machines: Map<PropertyKey, IStateMachineDefinition> = new Map();
  private readonly _entities: Map<PropertyKey, IEntityDefinition> = new Map();

  private _time: number | undefined;
  private _deltaTime: number | undefined;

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
    for (const room of this._rooms.values()) {
      room.destroy();
    }

    (this._rooms as unknown) = undefined;
    (this._machines as unknown) = undefined;
    (this._entities as unknown) = undefined;
  }

  /**
   * Returns the current time.
   */
  public get time() {
    return this._time;
  }

  /**
   * Returns the current delta time.
   */
  public get deltaTime() {
    return this._deltaTime;
  }

  /**
   * Starts the runtime.
   */
  public start(): void {
    setInterval(this.update.bind(this), 100);
  }

  /**
   * Creates and returns a unique entity id.
   */
  public createEntityId(): string {
    return nanoid(8);
    // return (NEXT_ID++).toString();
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
    invariant(!this._entities.has(definition.type), `Entity definition already registered: ${String(definition.type)}`);
    this._entities.set(definition.type, definition);
  }

  /**
   * Creates and returns a new room.
   * @param id Room id.
   */
  public createRoom(id: string): Room {
    const room = new Room(id, this);
    room.onEntityCreated.add(entity => this.onEntityCreated.dispatch(id, entity));
    room.onEntityUpdated.add(entity => this.onEntityUpdated.dispatch(id, entity));
    room.onEntityDeleted.add(entity => this.onEntityDeleted.dispatch(id, entity));

    this._rooms.set(id, room);

    console.log('[runtime] Room:   ', id);
    return room;
  }

  /**
   * Gets a room. Throws if room does not exist.
   * @param id
   */
  public getRoom(id: string): Room {
    const room = this._rooms.get(id);
    invariant(room, `Cannot get room. Room not found: ${id}`);
    return room;
  }

  /**
   * Creates an entity by type.
   * @param room Room to create entity in.
   * @param type Entity definition type to be create entity from.
   * @param initialState Initial state of entity, useful for re-loading an entity.
   */
  public createEntity<TEntity extends IEntity = IEntity>(room: string, type: PropertyKey, initialState?: Partial<TEntity>): TEntity {
    return this.getRoom(room).createEntity(type, initialState);
  }

  /**
   * Deletes an entity.
   * @param room
   * @param id
   * @returns
   */
  public deleteEntity(room: string, id: string) {
    return this.getRoom(room).deleteEntity(id);
  }

  /**
   * Gets a reference to a concrete entity instance, throwing if none is found.
   * @param entityId  Entity definition tye.
   */
  public getEntity<TEntity extends IEntity = IEntity>(roomId: string, entityId: string): TEntity {
    return this.getRoom(roomId).getEntity(entityId);
  }

  /**
   * Gets a reference to a concrete entity instance, throwing if none is found.
   * @param id  Entity definition tye.
   */
  public getEntityMaybe<TEntity extends IEntity = IEntity>(roomId: string, entityId: string | undefined): TEntity | undefined {
    return this.getRoom(roomId).getEntityMaybe(entityId);
  }

  /**
   *
   * @param entity
   */
  public invalidateEntity(roomId: string, entity: IEntity) {
    this.getRoom(roomId).invalidateEntity(entity);
  }

  /**
   * Gets a reference to an entity definition, throwing if none is found.
   * @param type  Entity definition tye.
   */
  public getEntityDefinition(type: PropertyKey): IEntityDefinition {
    const definition = this._entities.get(type);
    invariant(definition, `Entity definition not found: ${type.toString()}`);
    return definition;
  }

  /**
   * Gets a reference to a state machine definition, throwing if none is found.
   * @param type  Machine definition tye.
   */
  public getStateMachineDefinition(type: PropertyKey): IStateMachineDefinition {
    const definition = this._machines.get(type);
    invariant(definition, `State machine definition not found: ${type.toString()}`);
    return definition;
  }

  /**
   * Sends an event to an entity's state machine.
   * @param entityId Entity ID.
   * @param event  Event to be sent.
   */
  public sendEvent<TEvents extends PropertyKey = any>(roomId: string, entityId: string, event: TEvents) {
    const entity = this.getEntity(roomId, entityId);
    const entityDefinition = this.getEntityDefinition(entity.type);
    const machineDefinition = this.getStateMachineDefinition(entityDefinition.machine.type);

    let originalState = cloneDeep(entity.state);

    // Find global events...
    if (machineDefinition.on) {
      if (machineDefinition.on[event]) {
        entity.state = machineDefinition.on[event];
        this.onEntityUpdated.dispatch(roomId, entity);
      }
    }

    // Find state events...
    for (const stateName of Object.keys(machineDefinition.states)) {
      if (machineDefinition.states[stateName].on?.[event]) {
        entity.state = machineDefinition.states[stateName].on?.[event];
        this.onEntityUpdated.dispatch(roomId, entity);
      }
    }

    // If state transitioned, update again.
    if (originalState !== entity.state) {
      this.update();
    }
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

    // Update all rooms.
    for (const room of this._rooms.values()) {
      room.update(this._deltaTime);
    }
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
}
