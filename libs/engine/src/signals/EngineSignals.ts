import { Signal } from 'type-signals';

export class EngineSignals {
  public readonly onTimeUpdated: Signal<() => void> = new Signal();
  public readonly onConnected: Signal<() => void> = new Signal();
  public readonly onDisconnected: Signal<() => void> = new Signal();
  public readonly onClicked: Signal<(id: PropertyKey) => void> = new Signal();
}
