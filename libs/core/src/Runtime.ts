import { interpret, Interpreter, StateMachine } from 'xstate';
import { EntityId } from './api/EntityId';
import { IEntity } from './api/IEntity';
import { IEntityDefinition } from './api/IEntityDefinition';

export class Runtime {
  private _entities: Map<EntityId, IEntity> = new Map();
  private _entityMachines: Map<EntityId, StateMachine<any, any, any>> = new Map();
  private _entityServices: Map<EntityId, Interpreter<any, any, any>> = new Map();
  private _entityDefinitions: Map<EntityId, IEntityDefinition> = new Map();

  private _time: number | undefined;
  private _deltaTime: number | undefined;

  public registerEntityDefinition(definition: IEntityDefinition) {
    this._entityDefinitions.set(definition.type, definition);
  }

  public createEntity(type: EntityId, initialState?: Partial<IEntity>) {
    // Get definition for entity type.
    const definition = this.getEntityDefinition(type);

    // Generate unique entity id.
    const id = initialState?.id ?? Math.random().toFixed(8);

    // Create entity.
    const entity: IEntity = {
      ...initialState,
      id,
      type,
      currentState: initialState?.currentState ?? definition.initialState,
    };

    // Create entity state machine.
    const machine = definition.createStateMachine();
    const service = interpret(machine);

    // Listen for entity state changes, finding the current state action.
    service.subscribe(state => {
      for (const stateAction of Object.keys(definition.stateActions)) {
        if (state.matches(stateAction)) {
          entity.currentState = stateAction;
          return;
        }
      }
      throw new Error(`Unhandled state for entity ${id}: ${JSON.stringify(state.value)}`);
    });

    // Start state service.
    service.start();

    // Save references.
    this._entities.set(entity.id, entity);
    this._entityMachines.set(entity.id, machine);
    this._entityServices.set(entity.id, service);
  }

  public start() {
    setInterval(this.update.bind(this), 1000);
    return this;
  }

  private update() {
    const time = this.updateTime();

    if (!this._deltaTime) {
      console.log('[skip] Establishing time...');
      return;
    }

    console.log();
    console.log('[update]', this._time, this._deltaTime, this._entities.size);
    console.log('----------------------------------------------------------');

    for (const entity of this._entities.values()) {
      // Get current entity definition.
      const definition = this.getEntityDefinition(entity.type);

      // Get current entity state.
      const currentState = entity.currentState;

      // Get current entity state actions.
      const stateActions = definition.stateActions;

      // Validate state action exists for current entity state.
      if (!stateActions[currentState]) {
        throw new Error(`State action does not exist for entity '${entity.id}': ${currentState} \n ${JSON.stringify({ entity, definition }, null, 2)}`);
      }

      // Get machine service.
      const service = this.getEntityService(entity.id);

      // Execute current entity state action.
      stateActions[currentState]({ entity, service, runtime: this, deltaTime: time.dt, time: time.now });
    }
  }

  private updateTime() {
    // Get current time.
    const now = Date.now();

    // If time was already set, calculate delta time.
    if (this._time) {
      this._deltaTime = now - this._time;
    }

    // Save current time.
    this._time = now;

    // Return time information.
    return { now: this._time, dt: this._deltaTime ?? 0 };
  }

  private getEntityDefinition(type: EntityId): IEntityDefinition {
    // Get current entity definition.
    const entityDefinition = this._entityDefinitions.get(type);

    // Validate definition exists for current entity.
    if (!entityDefinition) {
      throw new Error(`Entity definition not found for entity type: ${type}`);
    }

    return entityDefinition;
  }

  private getEntityService(id: string | number) {
    // Get entity service.
    const entityService = this._entityServices.get(id);

    // Validate service exists for current entity.
    if (!entityService) {
      throw new Error(`Entity service not found for entity id: ${id}`);
    }

    return entityService;
  }
}
