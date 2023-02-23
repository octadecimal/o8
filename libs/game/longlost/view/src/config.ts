import { IEngineConfig } from '@o8/engine';
import { LonglostAsteroidViewDefinition } from './entities/LonglostAsteroidView';
import { LonglostFighterViewDefinition } from './entities/LonglostFighterView';
import { LonglostStarbaseViewDefinition } from './entities/LonglostStarbaseView';
import { LonglostWandererViewDefinition } from './entities/LonglostWandererView';

export const configureView = (): IEngineConfig => {
  return {
    views: [LonglostWandererViewDefinition, LonglostAsteroidViewDefinition, LonglostStarbaseViewDefinition, LonglostFighterViewDefinition],
  };
};
