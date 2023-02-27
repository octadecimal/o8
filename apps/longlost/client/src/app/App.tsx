import { Engine } from '@o8/engine';
import './App.css';
import { useEngine } from './hooks/useEngine';

interface IAppProps {
  engine: Engine;
}

export function App(props: IAppProps) {
  const { state, actions } = useEngine(props.engine);

  if (!state.connected.value) {
    return <div>connecting...</div>;
  }

  return (
    <div className="App">
      <div style={{ display: 'flex' }}>
        {/* <input
          className="interactive"
          placeholder="user"
          onChange={e => state.user.set(e.currentTarget.value)}
          value={state.user.value}
        /> */}
        {/* <button className="interactive">login</button> */}
        <select
          className="interactive"
          value={state.room.value}
          onChange={e => actions.changeRoom(e.currentTarget.value)}
        >
          <option></option>
          <option>system1</option>
          <option>system2</option>
          <option>system3</option>
          <option>test1</option>
          <option>test2</option>
          <option>test3</option>
          <option>test4</option>
        </select>
        <span> </span>
        <span style={{ fontSize: 'small' }}>{state.latency.value + 'ms'}</span>
      </div>
    </div>
  );
}

export default App;
