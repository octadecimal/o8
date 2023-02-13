import { IStateMachine } from './IStateMachine';
import { IStateMachineAction } from './IStateMachineAction';
import { IStateMachineDefinition } from './IStateMachineDefinition';

export interface IEntityDefinition<TMachine extends IStateMachine> {
  type: PropertyKey;
  machine: IStateMachineDefinition<TMachine['states'], TMachine['events']>;
  actions: Record<TMachine['states'], (action: IStateMachineAction<TMachine>) => void>;
}
