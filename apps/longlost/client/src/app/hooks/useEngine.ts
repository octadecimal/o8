import { hookstate } from '@hookstate/core';
import { Engine } from '@o8/engine';
import { useEffect } from 'react';

interface IGameState {
  connected: boolean;
  selectedEntity: PropertyKey | undefined;
  user: string;
}

const state = hookstate<IGameState>({
  connected: false,
  selectedEntity: undefined,
  user: '',
});

export const useEngine = (engine: Engine) => {
  useEffect(() => {
    // Connected.
    const onConnected = engine.signals.onConnected.add(() => {
      state.connected.set(true);
    });

    // Disconnected.
    const onDisconnected = engine.signals.onDisconnected.add(() => {
      state.connected.set(false);
    });

    // Entity selected.
    const onEntitySelected = engine.signals.onClicked.add(id => {
      state.selectedEntity.set(id);
    });

    // Dispose.
    () => {
      engine.signals.onConnected.detach(onConnected);
      engine.signals.onDisconnected.detach(onDisconnected);
      engine.signals.onClicked.detach(onEntitySelected);
    };
  }, []);

  return { state };
};
