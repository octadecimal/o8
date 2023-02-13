export interface IStateMachine<TStates extends PropertyKey = any, TEvents extends PropertyKey = any> {
  states: TStates;
  events: TEvents;
}
