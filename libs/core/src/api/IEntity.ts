import { IVector } from './math/IVector';

/**
 * The shape of a unique and individual entity that exists at runtime.
 */
export interface IEntity<TStates extends PropertyKey = any> {
  /**
   * Unique entity id.
   */
  id: string;

  /**
   * The entity type.
   */
  type: PropertyKey;

  /**
   * Current entity state.
   */
  state: TStates;

  /**
   * Optional seed for this entity.
   */
  seed?: any;

  /**
   * Optional id of an entity that is the parent for this entity.
   */
  parent?: string;

  /**
   * Entity position.
   */
  position: IVector;

  /**
   * Entity rotation.
   */
  rotation: number;
}
