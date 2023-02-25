import { Server, Socket } from 'socket.io';
import express from 'express';
import cors from 'cors';
import path from 'path';
import { Runtime } from '@o8/core';

export class SocketServer {
  private _runtime: Runtime;
  private _io: Server;
  private _clients = new Map<string, Socket>();
  private _rooms: string[] = [];

  public constructor(runtime: Runtime) {
    this._runtime = runtime;

    // Configure express.
    const app = express();
    app.use(cors());
    app.use('/assets', express.static(path.join(__dirname, 'assets')));
    app.get('/', (req, res) => res.send({ result: 'ok' }));

    // Start express.
    const port = process.env.PORT || 3333;
    const server = app.listen(port, () => console.log(`Express listening on port: ${port}`));
    server.on('error', console.error);

    // Start socket io.
    this._io = new Server(server, {
      cors: {
        origin: ['https://longlost.herokuapp.com', 'https://longlost.net', 'https://www.longlost.net', 'http://localhost:4200'],
        methods: ['GET', 'POST'],
      },
    });

    // Socket events.
    this._io.on('connection', this.onSocketConnected.bind(this));
  }

  public get clients() {
    return this._clients;
  }

  private onSocketConnected(socket: Socket) {
    // Save client socket.
    this._clients.set(socket.id, socket);

    // Create initial entities.
    // TODO: This should be moved.
    for (const entity of this._runtime.entities.values()) {
      socket.emit('create-entity', entity);
    }

    // Disconnected.
    socket.on('disconnect', () => {
      this._clients.delete(socket.id);
    });

    // Ping.
    socket.on('ping', () => {
      socket.emit('pong', this._runtime.time);
    });
  }
}
