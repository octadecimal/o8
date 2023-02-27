import { Engine, RemoteBridge } from '@o8/engine';
import { configureView } from '@o8/game/longlost/view';
import { StrictMode } from 'react';
import * as ReactDOM from 'react-dom/client';

import App from './app/App';

// const endpoint = 'http://localhost:3333';
const endpoint = 'https://longlost-server.herokuapp.com';

// Create bridge.
// const bridge = new StandaloneBridge(configureCore());
const bridge = new RemoteBridge(endpoint);

// Create engine.
const engine = new Engine(configureView());

// Bridge.
engine.connect(bridge);

// Render.
const root = ReactDOM.createRoot(document.getElementById('game-gui') as HTMLElement);
root.render(
  <StrictMode>
    <App engine={engine} />
  </StrictMode>
);
