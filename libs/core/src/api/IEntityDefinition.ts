import { IStateMachine } from './IStateMachine';
import { IStateMachineAction } from './IStateMachineAction';
import { IStateMachineConfig } from './IStateMachineConfig';

export interface IEntityDefinition<TMachine extends IStateMachine> {
  type: PropertyKey;
  machine: IStateMachineConfig<TMachine['states'], TMachine['events']>;
  actions: Record<TMachine['states'], (action: IStateMachineAction<TMachine>) => void>;
}
