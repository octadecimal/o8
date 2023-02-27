import { Server, Socket } from 'socket.io';
import express from 'express';
import cors from 'cors';
import path from 'path';
import { Runtime } from '@o8/core';

export class SocketServer {
  private _runtime: Runtime;
  private _io: Server;
  private _clients = new Map<string, Socket>();
  private _clientRooms = new Map<string, string>();

  public constructor(runtime: Runtime, corsOptions: cors.CorsOptions) {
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
      cors: corsOptions,
    });

    // Socket events.
    this._io.on('connection', this.onSocketConnected.bind(this));

    // Runtime events.
    runtime.onEntityCreated.add((room, entity) => this.sendToRoom(room, 'create-entity', entity));
    runtime.onEntityUpdated.add((room, entity) => this.sendToRoom(room, 'update-entity', entity));
    runtime.onEntityDeleted.add((room, entity) => this.sendToRoom(room, 'delete-entity', entity));
  }

  public get clients() {
    return this._clients;
  }

  public sendToRoom(room: string, event: string, data: any): void {
    this._io.to(room).emit(event, data);
  }

  private onSocketConnected(socket: Socket) {
    // Save client socket.
    this._clients.set(socket.id, socket);

    // Join lobby.
    this._clientRooms.set(socket.id, 'lobby');

    // Disconnected.
    socket.on('disconnect', () => {
      this._clients.delete(socket.id);
    });

    // Ping.
    socket.on('ping', () => {
      socket.emit('pong', Date.now());
    });

    // Change room.
    socket.on('change-room', room => {
      // Leave current room.
      const currentRoom = this._clientRooms.get(socket.id);
      if (currentRoom) {
        socket.leave(currentRoom);
      }

      // Join new room.
      socket.join(room);
      this._clientRooms.set(socket.id, room);

      // Create room entities.
      for (const entity of this._runtime.getRoom(room).entities.values()) {
        socket.emit('create-entity', entity);
      }
    });

    // Handshake.
    socket.emit('handshake', Date.now());
  }
}
