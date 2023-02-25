import { useHookstate } from '@hookstate/core';
import { Engine } from '@o8/engine';
import './App.css';
import { useEngine } from './hooks/useEngine';

interface IAppProps {
  engine: Engine;
}

export function App(props: IAppProps) {
  const engine = useEngine(props.engine);
  const state = useHookstate(engine.state);

  if (!state.connected.value) {
    return <div>connecting...</div>;
  }

  return (
    <div className="App">
      <div style={{ display: 'flex' }}>
        <input className="interactive" placeholder="user" onChange={e => state.user.set(e.currentTarget.value)} value={state.user.value} />
        <button className="interactive">login</button>
      </div>
    </div>
  );
}

export default App;
