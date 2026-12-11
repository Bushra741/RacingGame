import { Player } from "./player.js";
import { Car } from "./car.js";
import { InputManager } from "./input.js";

export class GameManager {
  constructor(targetEl) {
    this.input = new InputManager();
    this.targetEl = targetEl;
    this.deltaTime = 0;
    this.lastTime = null; 
    this.isRunning = true;
    this.frameRequest = null;

    if (document.body.dataset.level === "hard") {
      this.player = new Car(targetEl, this.input);
    } else {
      this.player = new Player(targetEl, this.input);
    }

    this.#init();
  }

  #init() {
    this.start();
  }

  start() {
    this.loop = requestAnimationFrame((t) => this.#gameLoop(t));
  }

  #gameLoop(currentTime) {
    if (!this.isRunning) return;

    if (this.lastTime === null) {
      this.lastTime = currentTime;
    }

    this.deltaTime = (currentTime - this.lastTime) / 1000;
    this.update(this.deltaTime);
    this.draw();
    this.lastTime = currentTime;

    this.loop = requestAnimationFrame((t) => this.#gameLoop(t));
  }

  update(deltaTime) {
    this.player.update(deltaTime);
  }

  draw() {
    this.player.draw();
  }
}