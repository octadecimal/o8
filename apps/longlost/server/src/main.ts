import { Runtime } from '@o8/core';
import { configureCore, ILonglostEntity } from '@o8/game/longlost/core';
import cors from 'cors';
import express from 'express';
import * as path from 'path';
import { Server, Socket } from 'socket.io';

// --- Express

const app = express();

app.use(cors());
app.use('/assets', express.static(path.join(__dirname, 'assets')));

app.get('/', (req, res) => {
  res.send({ message: 'Welcome to longlost-server!' });
});

const port = process.env.PORT || 3333;
const server = app.listen(port, () => {
  console.log(`Listening at http://localhost:${port}/api`);
});
server.on('error', console.error);

// --- SocketIO

const clients = new Map<string, Socket>();

const io = new Server(server, {
  cors: {
    origin: ['https://longlost.herokuapp.com', 'https://longlost.net', 'http://localhost:4200'],
    // origin: 'https://longlost.net',
    methods: ['GET', 'POST'],
  },
});

io.on('connection', socket => {
  clients.set(socket.id, socket);

  console.log('Connected:', socket.id);

  socket.emit('handshake', runtime.time);

  socket.on('ping', () => {
    socket.emit('pong', runtime.time);
  });

  socket.on('disconnect', () => {
    console.log('Disconnected:', socket.id);
    clients.delete(socket.id);
  });

  for (const entity of runtime.entities.values()) {
    socket.emit('create-entity', entity);
  }
});

// --- Runtime

// Register game.
const config = configureCore();

// Create runtime.
const runtime = new Runtime(config);

// Start runtime.
runtime.start();

runtime.onEntityCreated = entity => {
  // io.send('entity', entity);

  for (const client of clients.values()) {
    client.emit('create-entity', entity);
  }
};

runtime.onEntityUpdated = entity => {
  for (const client of clients.values()) {
    client.emit('update-entity', entity);
  }
};

// -------------------------------------------------------------------------------

// Create asteroids.
for (let i = 0; i < 1; i++) {
  const asteroid = runtime.createEntity<ILonglostEntity>('asteroid');
  asteroid.position = { x: Math.random() * 800, y: Math.random() * 600 };
}

// Create starbase.
for (let i = 0; i < 1; i++) {
  const starbase = runtime.createEntity<ILonglostEntity>('starbase');
  // starbase.position.x = Math.random() * 800;
  // starbase.position.y = Math.random() * 600;
  starbase.position.x = 1920 / 2;
  starbase.position.y = 1080 / 2;
}

// Create initial test entities.
for (let i = 0; i < 3; i++) {
  const wanderer = runtime.createEntity('wanderer');
  wanderer.position.x = Math.random() * 800;
  wanderer.position.y = Math.random() * 600;
}
