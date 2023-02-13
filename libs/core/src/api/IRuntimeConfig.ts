import { IEntityDefinition } from './IEntityDefinition';
import { IStateMachineDefinition } from './IStateMachineDefinition';

export interface IRuntimeConfig {
  machines: IStateMachineDefinition[];
  entities: (() => IEntityDefinition)[];
}
