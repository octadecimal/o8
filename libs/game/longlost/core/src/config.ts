import { IRuntimeConfig } from '@o8/core';
import { LonglostAsteroid } from './entities/LonglostAsteroid';
import { LonglostFighter } from './entities/LonglostFighter';
import { LonglostStarbase } from './entities/LonglostStarbase';
import { LonglostSystem } from './entities/LonglostSystem';
import { LonglostWanderer } from './entities/LonglostWanderer';
import { LonglostEntityStateMachine } from './states/LonglostEntityStateMachine';
import { LonglostStaticEntityStateMachine } from './states/LonglostStaticEntityStateMachine';

export const configureCore = (): IRuntimeConfig => {
  return {
    machines: [LonglostEntityStateMachine, LonglostStaticEntityStateMachine],
    entities: [LonglostSystem, LonglostStarbase, LonglostAsteroid, LonglostWanderer, LonglostFighter],
  };
};
