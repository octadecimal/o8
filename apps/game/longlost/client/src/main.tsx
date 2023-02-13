import { Engine, StandaloneBridge } from '@o8/engine';
import { StrictMode } from 'react';
import * as ReactDOM from 'react-dom/client';
import App from './app/App';

const bridge = new StandaloneBridge();
const engine = new Engine();

engine.connect(bridge);

/* const root = ReactDOM.createRoot(document.getElementById('root') as HTMLElement);
root.render(
  <StrictMode>
    <App />
  </StrictMode>
); */
