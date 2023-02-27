import { hookstate, useHookstate } from '@hookstate/core';
import { Engine } from '@o8/engine';
import { useCallback, useEffect, useMemo } from 'react';

interface IGameState {
  connected: boolean;
  time: number;
  latency: number;
  selectedEntity: PropertyKey | undefined;
  user: string;
  room: string;
}

const state = hookstate<IGameState>({
  connected: false,
  time: 0,
  latency: 0,
  selectedEntity: undefined,
  user: '',
  room: '',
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

    // Time updated.
    const onTimeUpdated = engine.signals.onTimeUpdated.add(() => {
      state.latency.set(engine.latency);
    });

    // Entity selected.
    const onEntitySelected = engine.signals.onClicked.add(id => {
      state.selectedEntity.set(id);
    });

    // Dispose.
    () => {
      engine.signals.onConnected.detach(onConnected);
      engine.signals.onDisconnected.detach(onDisconnected);
      engine.signals.onTimeUpdated.detach(onTimeUpdated);
      engine.signals.onClicked.detach(onEntitySelected);
    };
  }, []);

  const actions = {
    changeRoom: (room: string) => {
      if (room) {
        engine.changeRoom(room);
      }

      state.room.set(room);
    },
  };

  return { state: useHookstate(state), actions };
};
