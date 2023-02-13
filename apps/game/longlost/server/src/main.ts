import { Runtime } from '@o8/core';
import { configure } from '@o8/game/longlost/core';

// Register game.
const config = configure();

// Create runtime.
const runtime = new Runtime(config);

// Start runtime.
runtime.start();

// Create initial test entities.
for (let i = 0; i < 9; i++) {
  // runtime.createEntity('starbase');
  runtime.createEntity('wanderer');
}
