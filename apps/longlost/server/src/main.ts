import { Runtime } from '@o8/core';
import { configureCore, ILonglostEntity } from '@o8/game/longlost/core';
import { SocketServer } from '@o8/server';
import { nanoid } from 'nanoid';

// Create runtime.
const runtime = new Runtime(configureCore());

// Create server.
const server = new SocketServer(runtime, {
  origin: ['https://longlost.herokuapp.com', 'https://longlost.net', 'https://www.longlost.net', 'http://localhost:4200'],
  methods: ['GET', 'POST'],
});

// -------------------------------------------------------------------------------

const VIEW_WIDTH = 1920 / 1;
const VIEW_HEIGHT = 1080 / 1;

export const createSystem = (id: string) => {
  // Create room for system.
  const room = runtime.createRoom(id);

  // Create system entity.
  const system = room.createEntity<ILonglostEntity>('system', {
    // seed: nanoid(16),
    seed: id,
  });
};

createSystem('test1');
createSystem('test2');
createSystem('test3');
createSystem('test4');

export const setupRoom = (room: string) => {
  runtime.createRoom(room);

  // Create asteroids.
  for (let i = 0; i < 75; i++) {
    const size = Math.ceil(Math.random() * 5) + 3;
    runtime.createEntity<ILonglostEntity>(room, 'asteroid', {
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
    runtime.createEntity<ILonglostEntity>(room, 'starbase', {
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
    runtime.createEntity(room, 'wanderer', {
      position: {
        x: Math.random() * VIEW_WIDTH,
        y: Math.random() * VIEW_HEIGHT,
      },
    });
  }

  for (let i = 0; i < 1; i++) {
    runtime.createEntity(room, 'fighter', {
      position: {
        x: Math.random() * VIEW_WIDTH,
        y: Math.random() * VIEW_HEIGHT,
      },
    });
  }

  setInterval(() => {
    if (runtime.getRoom(room).entities.size >= 150) {
      return;
    }

    if (Math.random() <= 0.5) {
      const size = Math.ceil(Math.random() * 10) + 10;
      runtime.createEntity<ILonglostEntity>(room, 'asteroid', {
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

    for (let i = 0; i < 7; i++) {
      runtime.createEntity(room, 'wanderer', {
        position: {
          x: Math.random() * VIEW_WIDTH,
          y: Math.random() * VIEW_HEIGHT,
        },
      });
    }
  }, 10000);
};

// -- Start
setupRoom('system1');
setupRoom('system2');
setupRoom('system3');

// Start runtime.
runtime.start();
