import { EntityId } from './EntityId';

export interface IEntity {
  type: EntityId;
  id: EntityId;
  currentState: string;
}
