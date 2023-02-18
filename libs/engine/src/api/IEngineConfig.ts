import { IEntityViewModelDefinition } from './IEntityViewDefinition';

export interface IEngineConfig {
  views: (() => IEntityViewModelDefinition)[];
}
