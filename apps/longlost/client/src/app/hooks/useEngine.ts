import { Engine } from '@o8/engine';
import { hookstate } from '@hookstate/core';
import { useEffect } from 'react';

interface IGameState {
  selectedEntity: PropertyKey | undefined;
}

const state = hookstate<IGameState>({
  selectedEntity: undefined,
});

export const useEngine = (engine: Engine) => {
  useEffect(() => {
    const onEntitySelectedBinding = engine.signals.onClicked.add(id => {
      state.selectedEntity.set(id);
    });

    () => {
      engine.signals.onClicked.detach(onEntitySelectedBinding);
    };
  }, []);

  return { state };
};
