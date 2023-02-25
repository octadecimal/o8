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

  // public readonly runtime: Runtime;
  private readonly _socket: Socket;

  /**
   * Constructor.
   */
  public constructor() {
    console.log('Connecting...');
    this._socket = connect('http://localhost:3333');
    // this._socket = connect('https://longlost-server.herokuapp.com');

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

    this._socket.on('pong', () => {
      console.log('[latency]');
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
  }

  public get connected() {
    return this._connected;
  }

  public login(user: string) {
    if (this._connected) {
    }
  }
}
