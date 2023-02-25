import { lerp } from '@o8/core';
import { DisplayObject, Renderer as PixiRenderer } from 'pixi.js';
import invariant from 'ts-invariant';
import { Stage } from './Stage';

export class Renderer {
  private _pixi: PixiRenderer;
  private _stage: Stage;

  public constructor() {
    const htmlCanvas = document.getElementById('game-canvas') as HTMLCanvasElement;
    invariant(htmlCanvas, 'Could not find game canvas.');

    // Initialize.
    this._pixi = new PixiRenderer({ view: htmlCanvas, antialias: true });
    this._stage = new Stage();

    // Handle window resizes.
    this.onWindowResized();
    window.addEventListener('resize', this.onWindowResized.bind(this));

    // Start rendering.
    this.render();

    // Testing...
    /* htmlCanvas.addEventListener('pointerdown', e => {
      console.log(e.button);
      return console.log('canvas');
    });
    htmlCanvas.addEventListener('contextmenu', e => {
      e.preventDefault();
      return console.log('context');
    }); */
  }

  private render() {
    this._stage.update();

    this._stage.x = lerp(this._stage.x, this._stage.camera.x, 0.05);
    this._stage.y = lerp(this._stage.y, this._stage.camera.y, 0.05);
    this._stage.scale.x = lerp(this._stage.scale.x, this._stage.zoom, 0.05);
    this._stage.scale.y = lerp(this._stage.scale.y, this._stage.zoom, 0.05);

    this._pixi.render(this._stage);

    requestAnimationFrame(this.render.bind(this));
  }

  public addEntity(entity: DisplayObject) {
    this._stage.addChild(entity);
  }

  private onWindowResized() {
    this._pixi.resize(window.innerWidth, window.innerHeight);
  }
}
