import { Runtime } from '@o8/core';
import { configureCore, ILonglostEntity } from '@o8/game/longlost/core';
import { SocketServer } from '@o8/server';

// Create runtime.
const runtime = new Runtime(configureCore());

// Create server.
const server = new SocketServer(runtime, {
  origin: ['https://longlost.herokuapp.com', 'https://longlost.net', 'https://www.longlost.net', 'http://localhost:4200'],
  methods: ['GET', 'POST'],
});

runtime.onEntityCreated.add((room, entity) => {
  for (const client of server.clients.values()) {
    client.emit('create-entity', entity);
  }
});

runtime.onEntityUpdated.add((room, entity) => {
  for (const client of server.clients.values()) {
    client.emit('update-entity', entity);
  }
});

runtime.onEntityDeleted.add((room, entity) => {
  for (const client of server.clients.values()) {
    client.emit('delete-entity', entity);
  }
});

// -------------------------------------------------------------------------------

const VIEW_WIDTH = 1920 / 2;
const VIEW_HEIGHT = 1080 / 2;

// Create room.
runtime.createRoom('system1');

// Create asteroids.
for (let i = 0; i < 75; i++) {
  const size = Math.ceil(Math.random() * 5) + 3;
  runtime.createEntity<ILonglostEntity>('system1', 'asteroid', {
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
  runtime.createEntity<ILonglostEntity>('system1', 'starbase', {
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
  runtime.createEntity('system1', 'wanderer', {
    position: {
      x: Math.random() * VIEW_WIDTH,
      y: Math.random() * VIEW_HEIGHT,
    },
  });
}

for (let i = 0; i < 1; i++) {
  runtime.createEntity('system1', 'fighter', {
    position: {
      x: Math.random() * VIEW_WIDTH,
      y: Math.random() * VIEW_HEIGHT,
    },
  });
}

setInterval(() => {
  if (runtime.getRoom('system1').entities.size >= 150) {
    return;
  }

  const size = Math.ceil(Math.random() * 10) + 10;
  runtime.createEntity<ILonglostEntity>('system1', 'asteroid', {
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
    runtime.createEntity('system1', 'wanderer', {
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
