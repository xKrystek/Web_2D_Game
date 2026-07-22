import Player from "./player.js";
import InputHandler from "./input.js";
import Background from "./background.js";

let lastTime = 0;
const fps = 60;
const frameInterval = 1000 / fps;

window.addEventListener("load", function () {
  /** @type {HTMLCanvasElement} */
  const canvas = document.getElementById("canvas1");
  const ctx = canvas.getContext("2d");
  canvas.width = 500;
  canvas.height = 500;

  class Game {
    constructor(width, height) {
      this.width = width;
      this.height = height;
      this.groundMargin = 80;
      this.speed = 3;
      this.background = new Background(this);
      this.player = new Player(this);
      this.input = new InputHandler();
    }
    update(deltaTime) {
      this.background.update();
      this.player.update(this.input.keys, deltaTime);
    }
    draw(context) {
      this.background.draw(context);
      this.player.draw(context);
    }
  }

  const game = new Game(canvas.width, canvas.height);
  // console.log(game);

  function animate(timestamp) {
    const deltaTime = timestamp - lastTime;

    if (deltaTime >= frameInterval) {
      lastTime = timestamp;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      game.update(deltaTime);
      game.draw(ctx);
    }

    requestAnimationFrame(animate);
  }
  requestAnimationFrame(animate);
});
