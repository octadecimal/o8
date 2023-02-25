import { IVector } from '@o8/core';
import { Container } from 'pixi.js';

export class Stage extends Container {
  public zoom = 1;
  public readonly camera: IVector = { x: 0, y: 0 };

  private _downKeys: Map<string, boolean> = new Map();

  public constructor() {
    super();

    this.bindControls();
  }

  public update() {
    if (this._downKeys.get('w')) {
      this.camera.y += 2;
    }

    if (this._downKeys.get('s')) {
      this.camera.y -= 2;
    }

    if (this._downKeys.get('a')) {
      this.camera.x += 2;
    }

    if (this._downKeys.get('d')) {
      this.camera.x -= 2;
    }

    if (this._downKeys.get('q')) {
      this.zoom -= 0.01;
    }

    if (this._downKeys.get('e')) {
      this.zoom += 0.01;
    }

    if (this._downKeys.get('x')) {
      this.zoom = 1;
      this.camera.x = 0;
      this.camera.y = 0;
    }
  }

  private bindControls() {
    window.addEventListener('keydown', e => {
      e.preventDefault();
      this._downKeys.set(e.key, true);
    });

    window.addEventListener('keyup', e => {
      e.preventDefault();
      this._downKeys.set(e.key, false);
    });
  }

  private unbindControls() {}
}
