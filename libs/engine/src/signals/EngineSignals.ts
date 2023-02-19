import { Signal } from 'type-signals';

export class EngineSignals {
  public readonly onClicked: Signal<(id: PropertyKey) => void> = new Signal();
}
