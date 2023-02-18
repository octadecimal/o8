import { Engine, RemoteBridge, StandaloneBridge } from '@o8/engine';
import { configureCore } from '@o8/game/longlost/core';
import { configureView } from '@o8/game/longlost/view';
import { Sprite } from 'pixi.js';
import { StrictMode } from 'react';
import * as ReactDOM from 'react-dom/client';

import App from './app/App';

const coreConfig = configureCore();
const viewConfig = configureView();

const sprite = new Sprite();
sprite.interactive;

// const bridge = new StandaloneBridge(coreConfig);
const bridge = new RemoteBridge(coreConfig);

const engine = new Engine(viewConfig);

engine.connect(bridge);

for (let i = 0; i < 1000; i++) {
  // bridge.runtime.createEntity('wanderer');
}

const root = ReactDOM.createRoot(document.getElementById('root') as HTMLElement);
root.render(
  <StrictMode>
    <App />
  </StrictMode>
);
