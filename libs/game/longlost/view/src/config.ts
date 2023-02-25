import { IEngineConfig } from '@o8/engine';
import { LonglostAsteroidViewDefinition } from './entities/LonglostAsteroidView';
import { LonglostFighterViewDefinition } from './entities/LonglostFighterView';
import { LonglostPlanetViewDefinition } from './entities/LonglostPlanetView';
import { LonglostStarbaseViewDefinition } from './entities/LonglostStarbaseView';
import { LonglostStarViewDefinition } from './entities/LonglostStarView';
import { LonglostSystemViewDefinition } from './entities/LonglostSystemView';
import { LonglostWandererViewDefinition } from './entities/LonglostWandererView';

export const configureView = (): IEngineConfig => {
  return {
    views: [
      LonglostSystemViewDefinition,
      LonglostStarViewDefinition,
      LonglostPlanetViewDefinition,
      LonglostWandererViewDefinition,
      LonglostAsteroidViewDefinition,
      LonglostStarbaseViewDefinition,
      LonglostFighterViewDefinition,
    ],
  };
};
