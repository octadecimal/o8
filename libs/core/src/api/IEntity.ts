export interface IEntity {
  /**
   * Entity metadata which describes this entity and is serializable.
   */
  // meta: {
  id: string;
  type: string | number;
  currentState: string;
  // };

  /**
   * Entity implementation which contains non-serializable routines.
   */
  // impl: {
  //
  // };
}
