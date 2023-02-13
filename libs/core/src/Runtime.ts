import invariant from 'ts-invariant';
import { IEntity } from './api/IEntity';
import { IEntityDefinition } from './api/IEntityDefinition';
import { IStateMachineDefinition } from './api/IStateMachineDefinition';

/**
 * The o8 runtime, which manages all entities and their states. The runtime
 * allows for game logic to be managed locally for single player games, or
 * on a server for multiplayer games.
 */
export class Runtime {
  private _machines: Map<PropertyKey, IStateMachineDefinition> = new Map();
  private _entities: Map<PropertyKey, IEntity> = new Map();
  private _entityDefinitions: Map<PropertyKey, IEntityDefinition> = new Map();

  /**
   * Constructor.
   */
  public constructor() {
    //
  }

  /**
   * Destructor.
   */
  public destroy() {
    (this._machines as unknown) = undefined;
    (this._entities as unknown) = undefined;
    (this._entityDefinitions as unknown) = undefined;
  }

  /**
   * Registers a state machine definition.
   * @param definition State machine definition to be registered.
   */
  public registerStateMachine(definition: IStateMachineDefinition) {
    this._machines.set(definition.type, definition);
  }

  /**
   * Registers an entity definition.
   * @param definition Entity definition to be registered.
   */
  public registerEntity(definition: IEntityDefinition) {
    this._entityDefinitions.set(definition.type, definition);
  }

  /**
   * Creates an entity by type.
   * @param type Entity definition type to be create entity from.
   * @param initialState Initial state of entity, useful for re-loading an entity.
   */
  public createEntity(type: PropertyKey, initialState?: IEntity) {
    const definition = this.getEntityDefinition(type);
    const id = Math.random().toFixed();

    const entity: IEntity = {
      id,
      type,
      state: definition.initialState,
      ...initialState,
    };

    this._entities.set(id, entity);

    return entity;
  }

  /**
   * Starts the runtime.
   */
  public start(): void {
    //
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

    // Find global events...
    if (machineDefinition.on) {
      if (machineDefinition.on[event]) {
        entity.state = machineDefinition.on[event];
        return;
      }
    }

    // Find state events...
    for (const stateName of Object.keys(machineDefinition.states)) {
      if (machineDefinition.states[stateName].on?.[event]) {
        entity.state = machineDefinition.states[stateName].on?.[event];
        return;
      }
    }
  }

  /**
   * Gets a reference to a concrete entity instance, throwing if none is found.
   * @param id  Entity definition tye.
   */
  private getEntity(id: PropertyKey): IEntity {
    const definition = this._entities.get(id);
    invariant(definition, `Entity not found: ${id.toString()}`);
    return definition;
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
