import { LOGICAL_HEIGHT, LOGICAL_WIDTH } from "./level.js";
import { drawPlayer } from "./player.js";

const GRASS_COLORS = ["#9fca7c", "#a9d184", "#96c574", "#afd58a"];

function drawBackground(context) {
  context.fillStyle = "#a5ce7e";
  context.fillRect(0, 0, LOGICAL_WIDTH, LOGICAL_HEIGHT);

  for (let row = 0; row < 18; row += 1) {
    for (let column = 0; column < 32; column += 1) {
      const seed = (row * 17 + column * 31) % GRASS_COLORS.length;
      const x = 14 + column * 31 + (row % 2) * 12;
      const y = 12 + row * 31;
      context.fillStyle = GRASS_COLORS[seed];
      context.globalAlpha = 0.22;
      context.beginPath();
      context.ellipse(x, y, 13, 5, -0.45, 0, Math.PI * 2);
      context.fill();
    }
  }
  context.globalAlpha = 1;
}

function drawPath(context) {
  context.save();
  context.lineCap = "round";
  context.lineJoin = "round";
  context.strokeStyle = "rgb(239 220 166 / 74%)";
  context.lineWidth = 48;
  context.beginPath();
  context.moveTo(76, 286);
  context.bezierCurveTo(215, 260, 211, 210, 348, 234);
  context.bezierCurveTo(486, 258, 540, 332, 671, 287);
  context.bezierCurveTo(769, 253, 818, 233, 888, 250);
  context.stroke();
  context.strokeStyle = "rgb(255 247 216 / 34%)";
  context.lineWidth = 3;
  context.setLineDash([7, 12]);
  context.stroke();
  context.restore();
}

function drawFlower(context, flower, elapsedTime) {
  const sway = Math.sin(elapsedTime * 2 + flower.x) * 1.5;
  const radius = flower.radius || 15;

  context.save();
  context.translate(flower.x, flower.y);
  context.rotate(sway * 0.025);

  context.strokeStyle = "#5b914f";
  context.lineWidth = 3;
  context.beginPath();
  context.moveTo(0, 5);
  context.quadraticCurveTo(-2, 15, 2, 22);
  context.stroke();

  context.fillStyle = "#73a85a";
  context.beginPath();
  context.ellipse(-5, 14, 6, 3, -0.55, 0, Math.PI * 2);
  context.fill();

  if (!flower.collected) {
    context.globalAlpha = 0.16 + (Math.sin(elapsedTime * 3 + flower.y) + 1) * 0.06;
    context.fillStyle = flower.color;
    context.beginPath();
    context.arc(0, 0, radius + 7, 0, Math.PI * 2);
    context.fill();
    context.globalAlpha = 1;

    context.fillStyle = flower.color;
    for (let petal = 0; petal < 6; petal += 1) {
      const angle = (petal / 6) * Math.PI * 2;
      context.beginPath();
      context.arc(Math.cos(angle) * 8, Math.sin(angle) * 8, 6, 0, Math.PI * 2);
      context.fill();
    }
    context.fillStyle = "#f4c94f";
    context.beginPath();
    context.arc(0, 0, 5, 0, Math.PI * 2);
    context.fill();
  } else {
    context.fillStyle = "#668e51";
    context.beginPath();
    context.arc(0, 0, 4, 0, Math.PI * 2);
    context.fill();
  }
  context.restore();
}

export function renderScene(context, level, player, elapsedTime) {
  context.clearRect(0, 0, LOGICAL_WIDTH, LOGICAL_HEIGHT);
  drawBackground(context);
  drawPath(context);

  for (const flower of level.flowers) {
    drawFlower(context, flower, elapsedTime);
  }

  drawPlayer(context, player, elapsedTime);
}
