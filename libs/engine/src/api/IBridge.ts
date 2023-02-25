import { IEntity } from '@o8/core';
import { Signal } from 'type-signals';

export interface IBridge {
  readonly onConnected: Signal<() => void>;
  readonly onDisconnected: Signal<() => void>;

  readonly onTimeSync: Signal<(currentTime: number) => void>;

  readonly onEntityCreated: Signal<(entity: IEntity) => void>;
  readonly onEntityUpdated: Signal<(entity: IEntity) => void>;
  readonly onEntityMerged: Signal<(id: PropertyKey, incoming: Partial<IEntity>) => void>;
  readonly onEntityDeleted: Signal<(id: PropertyKey) => void>;

  readonly connected: boolean;

  login(user: string): void;
}
