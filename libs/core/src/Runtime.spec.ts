import { IEntity } from './api/IEntity';
import { IEntityDefinition } from './api/IEntityDefinition';
import { IStateMachineDefinition } from './api/IStateMachineDefinition';
import { Runtime } from './Runtime';

// prettier-ignore
type EntityStates =
| 'PoweredOn'
| 'PoweredOff'

// prettier-ignore
type EntityEvents =
| 'TURN_OFF'
| 'TURN_ON'
| 'UNPLUG'

const getSimpleStateMachineDefinition = () => {
  const definition: IStateMachineDefinition<EntityStates, EntityEvents> = {
    type: 'test-machine',
    on: {
      UNPLUG: 'PoweredOff',
    },
    states: {
      PoweredOn: {
        on: {
          TURN_OFF: 'PoweredOff',
        },
      },
      PoweredOff: {
        on: {
          TURN_ON: 'PoweredOn',
        },
      },
    },
  };

  return definition;
};

const getSimpleEntityDefinition = (machine: IStateMachineDefinition) => {
  const definition: IEntityDefinition = {
    type: 'test-entity',
    initialState: 'PoweredOff',
    machine: machine,
    actions: {},
  };

  return definition;
};

describe('Runtime', () => {
  let runtime: Runtime;

  beforeEach(() => {
    runtime = new Runtime();
  });

  afterEach(() => {
    runtime.destroy();
  });

  describe('entities', () => {
    let entity: IEntity;

    beforeEach(() => {
      // Create machine definition.
      const machineDefinition = getSimpleStateMachineDefinition();
      runtime.registerStateMachine(machineDefinition);

      // Create entity definition.
      const entityDefinition = getSimpleEntityDefinition(machineDefinition);
      runtime.registerEntity(entityDefinition);

      // Create entity.
      entity = runtime.createEntity('test-entity');
    });

    it('should have an id', () => {
      expect(entity.id).toBeDefined();
    });

    it('should have a type', () => {
      expect(entity.type).toBe('test-entity');
    });

    it('should have correct initial state', () => {
      expect(entity.state).toBe('PoweredOff');
    });
  });

  describe('state', () => {
    let entity: IEntity;

    beforeEach(() => {
      // Create machine definition.
      const machineDefinition = getSimpleStateMachineDefinition();
      runtime.registerStateMachine(machineDefinition);

      // Create entity definition.
      const entityDefinition = getSimpleEntityDefinition(machineDefinition);
      runtime.registerEntity(entityDefinition);

      // Create entity.
      entity = runtime.createEntity('test-entity');
    });

    it('should handle state events', () => {
      // Turn on.
      runtime.sendEvent<EntityEvents>(entity.id, 'TURN_ON');

      // Expect updated state.
      expect(entity.state).toBe('PoweredOn');

      // Turn off.
      runtime.sendEvent<EntityEvents>(entity.id, 'TURN_OFF');

      // Expect updated state.
      expect(entity.state).toBe('PoweredOff');
    });

    it('should handle global events', () => {
      // Turn on.
      runtime.sendEvent<EntityEvents>(entity.id, 'TURN_ON');

      // Expect updated state.
      expect(entity.state).toBe('PoweredOn');

      // Disconnect.
      runtime.sendEvent<EntityEvents>(entity.id, 'UNPLUG');
      expect(entity.state).toBe('PoweredOff');
    });
  });
});
