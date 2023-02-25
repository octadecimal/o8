import { IRuntimeConfig } from '@o8/core';
import { LonglostAsteroid } from './entities/LonglostAsteroid';
import { LonglostAsteroidBelt } from './entities/LonglostAsteroidBelt';
import { LonglostFighter } from './entities/LonglostFighter';
import { LonglostPlanet } from './entities/LonglostPlanet';
import { LonglostStar } from './entities/LonglostStar';
import { LonglostStarbase } from './entities/LonglostStarbase';
import { LonglostSystem } from './entities/LonglostSystem';
import { LonglostWanderer } from './entities/LonglostWanderer';
import { LonglostEntityStateMachine } from './states/LonglostEntityStateMachine';
import { LonglostStaticEntityStateMachine } from './states/LonglostStaticEntityStateMachine';

export const configureCore = (): IRuntimeConfig => {
  return {
    machines: [LonglostEntityStateMachine, LonglostStaticEntityStateMachine],
    entities: [LonglostSystem, LonglostStar, LonglostPlanet, LonglostAsteroidBelt, LonglostStarbase, LonglostAsteroid, LonglostWanderer, LonglostFighter],
  };
};
