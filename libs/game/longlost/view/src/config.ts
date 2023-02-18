import { IEngineConfig } from '@o8/engine';
import { LonglostWandererViewDefinition } from './entities/LonglostWandererView';

export const configureView = (): IEngineConfig => {
  return {
    views: [LonglostWandererViewDefinition],
  };
};
