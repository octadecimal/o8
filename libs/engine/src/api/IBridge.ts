import { IEntity } from '@o8/core';

export interface IBridge {
  onEntityCreated?: (entity: IEntity) => void;
  onEntityUpdated?: (entity: IEntity) => void;
}
