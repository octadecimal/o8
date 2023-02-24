import { IEntity, Runtime } from '@o8/core';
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
    origin: ['https://longlost.herokuapp.com', 'https://longlost.net', 'https://www.longlost.net', 'http://localhost:4200'],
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

runtime.onEntityMerged = (id, incoming) => {
  for (const client of clients.values()) {
    client.emit('merge-entity', id, incoming);
  }
};

runtime.onEntityDeleted = id => {
  for (const client of clients.values()) {
    client.emit('delete-entity', id);
  }
};

// -------------------------------------------------------------------------------

const VIEW_WIDTH = 1920 / 2;
const VIEW_HEIGHT = 1080 / 2;

// Create asteroids.
for (let i = 0; i < 75; i++) {
  const size = Math.ceil(Math.random() * 5) + 3;
  runtime.createEntity<ILonglostEntity>('asteroid', {
    position: {
      x: Math.random() * VIEW_WIDTH,
      y: Math.random() * VIEW_HEIGHT,
    },
    storage: {
      iron: size,
    },
    size: size,
  });
}

// Create starbase.
for (let i = 0; i < 1; i++) {
  runtime.createEntity<ILonglostEntity>('starbase', {
    position: {
      // x: Math.random() * VIEW_WIDTH,
      // y: Math.random() * VIEW_HEIGHT,
      x: VIEW_WIDTH / 2,
      y: VIEW_HEIGHT / 2,
    },
  });
}

// Create initial test entities.
for (let i = 0; i < 50; i++) {
  runtime.createEntity('wanderer', {
    position: {
      x: Math.random() * VIEW_WIDTH,
      y: Math.random() * VIEW_HEIGHT,
    },
  });
}

for (let i = 0; i < 1; i++) {
  runtime.createEntity('fighter', {
    position: {
      x: Math.random() * VIEW_WIDTH,
      y: Math.random() * VIEW_HEIGHT,
    },
  });
}

setInterval(() => {
  if (runtime.entities.size >= 150) {
    return;
  }

  const size = Math.ceil(Math.random() * 10) + 10;
  runtime.createEntity<ILonglostEntity>('asteroid', {
    position: {
      x: Math.random() * VIEW_WIDTH,
      y: Math.random() * VIEW_HEIGHT,
    },
    storage: {
      iron: size,
    },
    size: size,
  });

  for (let i = 0; i < 7; i++) {
    runtime.createEntity('wanderer', {
      position: {
        x: Math.random() * VIEW_WIDTH,
        y: Math.random() * VIEW_HEIGHT,
      },
    });
  }
}, 10000);

// -- Start

// Start runtime.
runtime.start();
