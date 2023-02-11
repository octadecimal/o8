import { IEntity } from './api/IEntity';
import { IEntityDefinition } from './api/IEntityDefinition';
import { IEntityStateMachine } from './api/IEntityStateMachine';
import { EntityStateMachine } from './state/EntityStateMachine';

export class Runtime {
  private _entities: Map<string | number, IEntity> = new Map();
  private _entityDefinitions: Map<string | number, IEntityDefinition> = new Map();
  private _entityMachines: Map<string | number, IEntityStateMachine> = new Map();

  public registerEntity(definition: IEntityDefinition) {
    this._entityDefinitions.set(definition.type, definition);
    console.log('Entity registered:', definition);
  }

  public createEntity<T extends IEntity = IEntity>(type: string | number, state?: Partial<T>) {
    // Get definition for entity type.
    const definition = this.getEntityDefinition(type);

    // Generate unique entity id.
    const id = state?.id ?? Math.random().toFixed(8);

    // Create entity.
    const entity: IEntity = {
      ...state,
      id,
      type,
      currentState: state?.currentState ?? definition.initialState,
    };

    // Create entity state machine.
    const machine = new EntityStateMachine({ create: definition.machine.create }, entity);

    // Save references.
    this._entities.set(id, entity);
    this._entityMachines.set(id, machine);

    console.log('Entity created:', entity);
  }

  public start() {
    setInterval(this.update.bind(this), 1000);
    return this;
  }

  private update() {
    for (const entity of this._entities.values()) {
      // Get current entity definition.
      const definition = this.getEntityDefinition(entity.type);

      // Get current entity state.
      const currentState = entity.currentState;

      // Get current entity state actions.
      const stateActions = definition.stateActions;

      // Get entity state machine.
      const machine = this.getEntityStateMachine(entity.id);

      // Validate state action exists for current entity state.
      if (!stateActions[currentState]) {
        throw new Error(`State action does not exist for entity '${entity.id}': ${currentState}`);
      }

      // Execute current entity state action.
      stateActions[currentState]({ entity, machine, runtime: this });
    }
  }

  private getEntityDefinition(type: string | number): IEntityDefinition {
    // Get current entity definition.
    const entityDefinition = this._entityDefinitions.get(type);

    // Validate definition exists for current entity.
    if (!entityDefinition) {
      throw new Error(`Entity definition not found for entity type: ${type}`);
    }

    return entityDefinition;
  }

  private getEntityStateMachine(id: string | number) {
    // Get current entity definition.
    const entityMachine = this._entityMachines.get(id);

    // Validate machine exists for current entity.
    if (!entityMachine) {
      throw new Error(`Entity machine not found for entity id: ${id}`);
    }

    return entityMachine;
  }
}
