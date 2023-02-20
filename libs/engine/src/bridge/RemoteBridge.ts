import { IEntity, IRuntimeConfig, Runtime } from '@o8/core';
import { IBridge } from '../api/IBridge';
import { connect, Socket } from 'socket.io-client';
import { Signal } from 'type-signals';

/**
 * An engine bridge that binds to a remove server.
 */
export class RemoteBridge implements IBridge {
  public readonly onTimeSync = new Signal<(currentTime: number) => void>();
  public readonly onEntityCreated = new Signal<(entity: IEntity) => void>();
  public readonly onEntityUpdated = new Signal<(entity: IEntity) => void>();
  public readonly onDisconnected = new Signal<() => void>();

  // public readonly runtime: Runtime;
  private readonly _socket: Socket;

  /**
   * Constructor.
   */
  public constructor(config: IRuntimeConfig) {
    console.log('Connecting...');
    this._socket = connect('http://localhost:3333');
    // this._socket = connect('https://longlost-server.herokuapp.com');

    this._socket.on('connect', () => {
      console.log('Connected.');
      this._socket.send('hello');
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
      // console.log('[create-entity]', entity);
      this.onEntityCreated.dispatch(entity);
    });

    this._socket.on('update-entity', (entity: IEntity) => {
      // console.log('[update-entity]', entity);
      this.onEntityUpdated.dispatch(entity);
    });

    // this.runtime = new Runtime(config);
    // this.runtime.start();
  }
}
