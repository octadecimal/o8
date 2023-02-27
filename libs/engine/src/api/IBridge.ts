import { IEntity } from '@o8/core';
import { Signal } from 'type-signals';

export interface IBridge {
  readonly onConnected: Signal<() => void>;
  readonly onDisconnected: Signal<() => void>;

  readonly onTimeSync: Signal<(currentTime: number) => void>;

  readonly onEntityCreated: Signal<(entity: IEntity) => void>;
  readonly onEntityUpdated: Signal<(entity: IEntity) => void>;
  readonly onEntityDeleted: Signal<(id: string) => void>;

  readonly connected: boolean;
  readonly time: number;
  readonly latency: number;

  login(user: string): void;
  changeRoom(room: string): void;
}
