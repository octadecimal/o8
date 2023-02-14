import { IEntityViewModelDefinition } from './IEntityViewModelDefinition';

export interface IEngineConfig {
  views: (() => IEntityViewModelDefinition)[];
}
