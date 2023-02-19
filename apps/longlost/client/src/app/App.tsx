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

  return (
    <div>
      <button className="interactive" onClick={() => console.log('debug gui')}>
        test
      </button>
      <div>Selection: {state.selectedEntity.value?.toString()}</div>
    </div>
  );
}

export default App;
