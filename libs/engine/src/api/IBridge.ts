import { IEntity } from '@o8/core';
import { Signal } from 'type-signals';

export interface IBridge {
  // onEntityCreated?: (entity: IEntity) => void;
  // onEntityUpdated?: (entity: IEntity) => void;

  readonly onEntityCreated: Signal<(entity: IEntity) => void>;
  readonly onEntityUpdated: Signal<(entity: IEntity) => void>;
}
