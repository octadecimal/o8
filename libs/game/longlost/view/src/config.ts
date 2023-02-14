import { IEngineConfig } from '@o8/engine';
import { LonglostWandererViewModel } from './entities/LonglostWandererView';

export const configureView = (): IEngineConfig => {
  return {
    views: [LonglostWandererViewModel],
  };
};
