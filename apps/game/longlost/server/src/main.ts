import { Runtime } from '@o8/core';
import { LonglostEntityStateMachine, LonglostStarbase, LonglostWanderer } from '@o8/game/longlost/core';

// Create runtime.
const runtime = new Runtime();

// Register state machines.
runtime.registerStateMachine(LonglostEntityStateMachine);

// Register entities.
runtime.registerEntity(LonglostStarbase());
runtime.registerEntity(LonglostWanderer());

// Start runtime.
runtime.start();

// Create initial test entities.
for (let i = 0; i < 9; i++) {
  // runtime.createEntity('starbase');
  runtime.createEntity('wanderer');
}
