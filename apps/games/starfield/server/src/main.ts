import { Runtime } from '@o8/core';
import { Starbase } from '@o8/game/longlost/core';

// console.clear();
console.log('Hello World');

const runtime = new Runtime();

runtime.registerEntity(Starbase);

runtime.start();

runtime.createEntity('starbase');
