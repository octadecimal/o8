import Rand from 'rand-seed';

export class SeedRandom {
  private _rng: Rand;

  public constructor(seed: string) {
    this._rng = new Rand(seed);
  }

  public float() {
    return this._rng.next();
  }

  public rangeFloat(min: number, max: number) {
    return (max - min) * this.float() + min;
  }

  public rangeInt(min: number, max: number) {
    return Math.floor(this.rangeFloat(min, max));
  }
}
