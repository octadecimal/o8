import { IEngineConfig } from '@o8/engine';
import { LonglostAsteroidViewDefinition } from './entities/LonglostAsteroidView';
import { LonglostFighterViewDefinition } from './entities/LonglostFighterView';
import { LonglostStarbaseViewDefinition } from './entities/LonglostStarbaseView';
import { LonglostSystemViewDefinition } from './entities/LonglostSystemView';
import { LonglostWandererViewDefinition } from './entities/LonglostWandererView';

export const configureView = (): IEngineConfig => {
  return {
    views: [
      LonglostSystemViewDefinition,
      LonglostWandererViewDefinition,
      LonglostAsteroidViewDefinition,
      LonglostStarbaseViewDefinition,
      LonglostFighterViewDefinition,
    ],
  };
};
