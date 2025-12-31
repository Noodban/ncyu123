const player = document.getElementById("player");
const game = document.getElementById("game");
const floor = document.getElementById("floor");

let x = 280;
let y = 50;
let velocityY = 0;
let isJumping = false;

const speed = 6;
const gravity = 0.8;
const jumpPower = -14;
const floorY = game.clientHeight - floor.clientHeight - player.clientHeight;

const keys = {};

document.addEventListener("keydown", (e) => {
  keys[e.key.toLowerCase()] = true;

  // 空白鍵跳躍
  if (e.code === "Space" && !isJumping) {
    velocityY = jumpPower;
    isJumping = true;
  }
});

document.addEventListener("keyup", (e) => {
  keys[e.key.toLowerCase()] = false;
});

function update() {
  // A / D 左右移動
  if (keys["a"]) x -= speed;
  if (keys["d"]) x += speed;

  // 重力
  velocityY += gravity;
  y += velocityY;

  // 碰到地板
  if (y >= floorY) {
    y = floorY;
    velocityY = 0;
    isJumping = false;
  }

  // 邊界限制
  x = Math.max(0, Math.min(x, game.clientWidth - player.clientWidth));

  player.style.left = x + "px";
  player.style.top = y + "px";

  requestAnimationFrame(update);
}

update();