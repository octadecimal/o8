import { IRuntimeConfig } from '@o8/core';
import { LonglostStarbase } from './entities/LonglostStarbase';
import { LonglostWanderer } from './entities/LonglostWanderer';
import { LonglostEntityStateMachine } from './states/LonglostEntityStateMachine';
import { LonglostAsteroid } from './entities/LonglostAsteroid';

export const configureCore = (): IRuntimeConfig => {
  return {
    machines: [LonglostEntityStateMachine],
    entities: [LonglostStarbase, LonglostWanderer, LonglostAsteroid],
  };
};
