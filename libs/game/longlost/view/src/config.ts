import { IEngineConfig } from '@o8/engine';
import { LonglostAsteroidViewDefinition } from './entities/LonglostAsteroidView';
import { LonglostWandererViewDefinition } from './entities/LonglostWandererView';

export const configureView = (): IEngineConfig => {
  return {
    views: [LonglostWandererViewDefinition, LonglostAsteroidViewDefinition],
  };
};
