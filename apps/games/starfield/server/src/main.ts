import { Runtime } from '@o8/core';
import { ILonglostEntity, LonglostAsteroid, LonglostStarbase } from '@o8/game/longlost/core';
console.clear();

// Create runtime.
const runtime = new Runtime();

// Register entities.
runtime.registerEntity(LonglostStarbase);
runtime.registerEntity(LonglostAsteroid);

// Start runtime.
runtime.start();

// ---

// Initial test 1.
// 1. Starbase entity
//    - Spawns a worker every 10 seconds
// 2. Asteroid entity
// 3. Worker entity
//    - Finds an asteroid with no worker

// --- Create initial entities.
for (let i = 0; i < 10_000; i++) {
  const starbase = runtime.createEntity<ILonglostEntity>('starbase', {
    x: 100,
    y: 300,
    preferredTask: 'FindAsteroid',
  });
}
