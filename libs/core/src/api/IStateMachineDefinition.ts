export interface IStateMachineDefinition<TStates extends PropertyKey = PropertyKey, TEvents extends PropertyKey = PropertyKey> {
  id: string;
  initialState: TStates;
  on?: Partial<Record<TEvents, TStates>>;
  states: Record<
    TStates,
    {
      on?: Partial<Record<TEvents, TStates>>;
    }
  >;
}
