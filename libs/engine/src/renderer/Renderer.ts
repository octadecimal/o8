import { Container, DisplayObject, Graphics, Renderer as PixiRenderer } from 'pixi.js';
import invariant from 'ts-invariant';

export class Renderer {
  private _pixi: PixiRenderer;
  private _stage: Container;

  public constructor() {
    const htmlCanvas = document.getElementById('game-canvas') as HTMLCanvasElement;
    invariant(htmlCanvas, 'Could not find game canvas.');

    this._pixi = new PixiRenderer({ view: htmlCanvas, antialias: true });

    htmlCanvas.addEventListener('pointerdown', () => console.log('canvas'));

    this._stage = new Container();

    this.onWindowResized();
    window.addEventListener('resize', this.onWindowResized.bind(this));

    this.render();
  }

  private render() {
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
