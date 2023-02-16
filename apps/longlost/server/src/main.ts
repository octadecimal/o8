import { Runtime } from '@o8/core';
import { configureCore } from '@o8/game/longlost/core';
import express from 'express';
import * as path from 'path';
import { Server } from 'socket.io';

// --- Express

const app = express();

app.use('/assets', express.static(path.join(__dirname, 'assets')));

app.get('/api', (req, res) => {
  res.send({ message: 'Welcome to test-server!' });
});

const port = process.env.PORT || 3333;
const server = app.listen(port, () => {
  console.log(`Listening at http://localhost:${port}/api`);
});
server.on('error', console.error);

// --- SocketIO

const io = new Server(server);
io.on('connection', socket => {
  console.log('a user connected');
});

// --- Runtime

// Register game.
const config = configureCore();

// Create runtime.
const runtime = new Runtime(config);

// Start runtime.
runtime.start();

// Create initial test entities.
for (let i = 0; i < 9; i++) {
  // runtime.createEntity('starbase');
  // runtime.createEntity('wanderer');
}
