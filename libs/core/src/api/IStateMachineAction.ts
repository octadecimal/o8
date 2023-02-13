import { IStateMachine } from './IStateMachine';

export interface IStateMachineAction<TMachine extends IStateMachine> {
  send: (event: TMachine['events']) => void;
}
