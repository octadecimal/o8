import { IVector } from './math/IVector';

/**
 * The shape of a unique and individual entity that exists at runtime.
 */
export interface IEntity<TStates extends PropertyKey = any> {
  /**
   * Unique entity id.
   */
  id: PropertyKey;

  /**
   * The entity type.
   */
  type: PropertyKey;

  /**
   * Current entity state.
   */
  state: TStates;

  /**
   * Entity position.
   */
  position: IVector;

  /**
   * Entity rotation.
   */
  rotation: number;
}
