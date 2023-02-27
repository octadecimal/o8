import { IEntity, IRuntimeConfig, Runtime } from '@o8/core';
import { IBridge } from '../api/IBridge';
import { connect, Socket } from 'socket.io-client';
import { Signal } from 'type-signals';

/**
 * An engine bridge that binds to a remove server.
 */
export class RemoteBridge implements IBridge {
  public readonly onConnected = new Signal<() => void>();
  public readonly onDisconnected = new Signal<() => void>();

  public readonly onTimeSync = new Signal<(currentTime: number) => void>();

  public readonly onEntityCreated = new Signal<(entity: IEntity) => void>();
  public readonly onEntityUpdated = new Signal<(entity: IEntity) => void>();
  public readonly onEntityMerged = new Signal<(id: PropertyKey, incoming: Partial<IEntity>) => void>();
  public readonly onEntityDeleted = new Signal<(id: PropertyKey) => void>();

  private _connected: boolean = false;

  private readonly _socket: Socket<any, any>;

  private _pingTime: number = Date.now();

  private _time: number = 0;
  private _latency: number = 0;

  /**
   * Constructor.
   */
  public constructor(endpoint: string) {
    console.log('Connecting...');
    this._socket = connect(endpoint);

    this._socket.on('connect', () => {
      console.log('Connected.');
      this._socket.send('hello');

      this._connected = true;

      this.onConnected.dispatch();
    });

    this._socket.on('disconnect', () => {
      console.log('Disconnected.');
      this.onDisconnected.dispatch();
    });

    this._socket.on('handshake', (time: number) => {
      console.log('[handshake]', Date.now() - time);
      this.onTimeSync.dispatch(time);
    });

    this._socket.on('pong', (time: number) => {
      this._time = time;
      this._latency = Date.now() - this._pingTime;
      // console.log('[latency]', this._latency);
      // console.log('[sync]', Date.now() - time);

      this.onTimeSync.dispatch(time);
    });

    this._socket.on('create-entity', (entity: IEntity) => {
      this.onEntityCreated.dispatch(entity);
    });

    this._socket.on('update-entity', (entity: IEntity) => {
      this.onEntityUpdated.dispatch(entity);
    });

    this._socket.on('merge-entity', (id: PropertyKey, incoming: Partial<IEntity>) => {
      this.onEntityMerged.dispatch(id, incoming);
    });

    this._socket.on('delete-entity', (id: PropertyKey) => {
      this.onEntityDeleted.dispatch(id);
    });

    setInterval(() => {
      this._pingTime = Date.now();
      this._socket.emit('ping');
    }, 1000);
  }

  public get connected(): boolean {
    return this._connected;
  }

  public get time(): number {
    return this._time;
  }

  public get latency(): number {
    return this._latency;
  }

  public login(user: string): void {
    if (this._connected) {
    }
  }

  public changeRoom(room: string): void {
    this._socket.emit('change-room', room);
  }
}
