import { Signal } from 'type-signals';

export class EngineClock {
  public onTick: Signal<(time: number) => void> = new Signal();

  private _time: DOMHighResTimeStamp;

  private _syncTime: DOMHighResTimeStamp | undefined;
  private _timeSinceSync: DOMHighResTimeStamp = 0;

  private _deltaTime: DOMHighResTimeStamp | undefined;
  private _previousTime: DOMHighResTimeStamp | undefined;

  /**
   * Constructor.
   * @param time
   */
  public constructor(time = Date.now()) {
    this._time = time;
  }

  /**
   * Returns the current clock time.
   */
  public get time(): number {
    return this._time;
  }

  /**
   * Starts the clock.
   */
  public start() {
    requestAnimationFrame(this.tick.bind(this));
  }

  /**
   * Syncs the clock.
   * @param time
   * @param latency
   */
  public sync(time: DOMHighResTimeStamp, latency: number) {
    this._syncTime = time + latency / 2;
    this._timeSinceSync = 0;
  }

  /**
   * Ticks the clock.
   * @param time The time since the application started.
   */
  public tick(time: DOMHighResTimeStamp) {
    // Recurse.
    requestAnimationFrame(this.tick.bind(this));

    // Settle first tick.
    if (!this._previousTime || !this._syncTime) {
      this._previousTime = time;
      return;
    }

    // Calculate delta time.
    this._deltaTime = time - this._previousTime;
    this._previousTime = time;

    // Step timeSinceSync forward by delta time.
    this._timeSinceSync += this._deltaTime;

    // Calculate current time.
    this._time = this._syncTime + this._timeSinceSync;

    // Update next tick.

    // Broadcast tick.
    this.onTick.dispatch(this._time);
  }
}
