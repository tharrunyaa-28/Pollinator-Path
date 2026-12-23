import { LOGICAL_HEIGHT, LOGICAL_WIDTH } from "./level.js";

const GRASS_COLORS = ["#9bc879", "#a4ce80", "#94c071", "#add48a"];
const LEAF_COLORS = ["#6e9c5d", "#8caf68", "#c5d68b"];
const PARTICLE_COLORS = ["#fff2b0", "#fffdf1", "#f7c96b"];

function drawHills(context) {
  const sky = context.createLinearGradient(0, 0, 0, LOGICAL_HEIGHT);
  sky.addColorStop(0, "#c8e5a5");
  sky.addColorStop(0.42, "#b7d98f");
  sky.addColorStop(1, "#9dc879");
  context.fillStyle = sky;
  context.fillRect(0, 0, LOGICAL_WIDTH, LOGICAL_HEIGHT);

  context.fillStyle = "#b0d28b";
  context.beginPath();
  context.moveTo(0, 155);
  context.bezierCurveTo(142, 91, 214, 166, 363, 130);
  context.bezierCurveTo(509, 94, 624, 157, 760, 117);
  context.bezierCurveTo(849, 91, 912, 111, LOGICAL_WIDTH, 87);
  context.lineTo(LOGICAL_WIDTH, 277);
  context.lineTo(0, 277);
  context.closePath();
  context.fill();

  context.fillStyle = "rgb(238 244 189 / 17%)";
  context.beginPath();
  context.ellipse(180, 202, 166, 69, -0.08, 0, Math.PI * 2);
  context.ellipse(754, 187, 184, 79, 0.1, 0, Math.PI * 2);
  context.fill();
}

function drawTree(context, tree) {
  const { x, y, scale } = tree;
  context.save();
  context.translate(x, y);
  context.scale(scale, scale);

  context.fillStyle = "rgb(68 88 53 / 14%)";
  context.beginPath();
  context.ellipse(0, 34, 39, 11, 0, 0, Math.PI * 2);
  context.fill();

  context.fillStyle = "#8b6846";
  context.beginPath();
  context.moveTo(-8, 8);
  context.quadraticCurveTo(-5, -12, -9, -34);
  context.lineTo(8, -34);
  context.quadraticCurveTo(4, -10, 10, 11);
  context.closePath();
  context.fill();
  context.strokeStyle = "#a47d52";
  context.lineWidth = 3;
  context.beginPath();
  context.moveTo(0, 1);
  context.lineTo(-1, -28);
  context.moveTo(1, -15);
  context.lineTo(15, -29);
  context.moveTo(-2, -19);
  context.lineTo(-16, -31);
  context.stroke();

  const canopy = context.createRadialGradient(-13, -60, 5, 0, -47, 53);
  canopy.addColorStop(0, "#9cc477");
  canopy.addColorStop(1, "#6f9e61");
  context.fillStyle = canopy;
  for (const puff of [
    [-26, -48, 23], [0, -64, 28], [26, -48, 23], [-12, -35, 25], [17, -34, 23],
  ]) {
    context.beginPath();
    context.arc(puff[0], puff[1], puff[2], 0, Math.PI * 2);
    context.fill();
  }
  context.fillStyle = "rgb(224 237 169 / 24%)";
  context.beginPath();
  context.arc(-15, -61, 8, 0, Math.PI * 2);
  context.arc(11, -48, 5, 0, Math.PI * 2);
  context.fill();
  context.restore();
}

function drawBush(context, bush) {
  context.save();
  context.translate(bush.x, bush.y);
  context.scale(bush.scale, bush.scale);
  context.fillStyle = "rgb(60 83 48 / 12%)";
  context.beginPath();
  context.ellipse(0, 13, 39, 9, 0, 0, Math.PI * 2);
  context.fill();
  for (const puff of [
    [-23, 0, 19, "#78a45f"], [-7, -9, 24, "#83ad66"], [14, -3, 21, "#6e9b5b"], [29, 4, 14, "#8bb66c"],
  ]) {
    context.fillStyle = puff[3];
    context.beginPath();
    context.arc(puff[0], puff[1], puff[2], 0, Math.PI * 2);
    context.fill();
  }
  context.fillStyle = "#dce9ac";
  for (const berry of [[-13, -9], [9, -15], [25, 1]]) {
    context.beginPath();
    context.arc(berry[0], berry[1], 2.2, 0, Math.PI * 2);
    context.fill();
  }
  context.restore();
}

function drawStone(context, stone) {
  context.save();
  context.translate(stone.x, stone.y);
  context.rotate(stone.rotation || 0);
  context.fillStyle = "rgb(68 83 60 / 13%)";
  context.beginPath();
  context.ellipse(2, 7, stone.width * 0.65, stone.height * 0.5, 0, 0, Math.PI * 2);
  context.fill();
  context.fillStyle = stone.color || "#aaa98d";
  context.beginPath();
  context.moveTo(-stone.width, 2);
  context.quadraticCurveTo(-stone.width * 0.85, -stone.height, -stone.width * 0.12, -stone.height * 0.76);
  context.quadraticCurveTo(stone.width * 0.8, -stone.height * 1.05, stone.width, 1);
  context.quadraticCurveTo(stone.width * 0.7, stone.height * 0.55, -stone.width * 0.7, stone.height * 0.4);
  context.closePath();
  context.fill();
  context.fillStyle = "rgb(255 255 226 / 32%)";
  context.beginPath();
  context.ellipse(-stone.width * 0.28, -stone.height * 0.37, stone.width * 0.24, stone.height * 0.14, -0.25, 0, Math.PI * 2);
  context.fill();
  context.restore();
}

function drawGroundCover(context) {
  for (let index = 0; index < 295; index += 1) {
    const column = index % 29;
    const row = Math.floor(index / 29);
    const x = 14 + column * 34 + ((row * 19 + column * 7) % 17);
    const y = 16 + row * 50 + ((column * 13 + row * 11) % 23);
    const length = 4 + ((index * 7) % 6);
    const angle = ((index * 19) % 80 - 40) * Math.PI / 180;
    context.strokeStyle = GRASS_COLORS[index % GRASS_COLORS.length];
    context.globalAlpha = 0.45;
    context.lineWidth = 1.5;
    context.beginPath();
    context.moveTo(x, y);
    context.quadraticCurveTo(x + Math.sin(angle) * 3, y - length / 2, x + Math.sin(angle) * 5, y - length);
    context.stroke();
  }
  context.globalAlpha = 1;
}

function drawPath(context) {
  context.save();
  context.lineCap = "round";
  context.lineJoin = "round";
  context.strokeStyle = "rgb(111 131 75 / 14%)";
  context.lineWidth = 61;
  context.beginPath();
  context.moveTo(67, 292);
  context.bezierCurveTo(218, 269, 224, 214, 351, 238);
  context.bezierCurveTo(492, 265, 541, 329, 672, 290);
  context.bezierCurveTo(783, 257, 832, 237, 898, 252);
  context.stroke();

  context.strokeStyle = "#e9d8a2";
  context.lineWidth = 48;
  context.stroke();
  context.strokeStyle = "rgb(255 247 218 / 30%)";
  context.lineWidth = 2;
  context.setLineDash([3, 12]);
  context.stroke();
  context.restore();
}

function drawHive(context, hive) {
  context.save();
  context.translate(hive.x, hive.y + 21);

  context.fillStyle = "rgb(63 83 48 / 17%)";
  context.beginPath();
  context.ellipse(0, 10, 31, 8, 0, 0, Math.PI * 2);
  context.fill();

  context.fillStyle = "#775d3c";
  context.fillRect(-18, 3, 36, 5);
  context.fillStyle = "#e3bf72";
  context.fillRect(-14, -3, 28, 7);

  context.fillStyle = "#dcae5d";
  context.beginPath();
  context.moveTo(-22, -9);
  context.quadraticCurveTo(-23, -18, -16, -24);
  context.quadraticCurveTo(0, -31, 16, -24);
  context.quadraticCurveTo(23, -18, 22, -9);
  context.quadraticCurveTo(19, 0, 13, 1);
  context.lineTo(-13, 1);
  context.quadraticCurveTo(-19, 0, -22, -9);
  context.closePath();
  context.fill();

  context.strokeStyle = "#bd8f4e";
  context.lineWidth = 2;
  for (const y of [-20, -14, -8]) {
    context.beginPath();
    context.ellipse(0, y, 18 - Math.abs(y + 14) * 0.45, 4, 0, 0, Math.PI);
    context.stroke();
  }

  context.fillStyle = "#493a2b";
  context.beginPath();
  context.ellipse(0, -5, 5, 4, 0, 0, Math.PI * 2);
  context.fill();
  context.fillStyle = "#f4d276";
  context.beginPath();
  context.arc(-1.5, -6.5, 1.2, 0, Math.PI * 2);
  context.fill();
  context.restore();
}

function drawSmallFlower(context, x, y, color, type = 0, scale = 1) {
  context.save();
  context.translate(x, y);
  context.scale(scale, scale);
  context.strokeStyle = "#628e51";
  context.lineWidth = 1.5;
  context.beginPath();
  context.moveTo(0, 2);
  context.quadraticCurveTo(1, 9, -2, 13);
  context.stroke();
  context.fillStyle = "#f4d276";

  if (type === 1) {
    context.fillStyle = color;
    context.beginPath();
    context.moveTo(-5, 0);
    context.quadraticCurveTo(-8, -9, 0, -8);
    context.quadraticCurveTo(8, -9, 5, 0);
    context.quadraticCurveTo(1, 4, 0, 1);
    context.closePath();
    context.fill();
    context.fillStyle = "#f4d276";
    context.beginPath();
    context.arc(0, 0, 2.5, 0, Math.PI * 2);
    context.fill();
  } else {
    context.fillStyle = color;
    for (let petal = 0; petal < 5; petal += 1) {
      const angle = (petal / 5) * Math.PI * 2;
      context.beginPath();
      context.ellipse(Math.cos(angle) * 3.2, Math.sin(angle) * 3.2, 2.6, 2, angle, 0, Math.PI * 2);
      context.fill();
    }
    context.fillStyle = "#f4d276";
    context.beginPath();
    context.arc(0, 0, 1.8, 0, Math.PI * 2);
    context.fill();
  }
  context.restore();
}

function drawGardenBed(context, bed) {
  context.save();
  context.translate(bed.x, bed.y);
  context.fillStyle = "rgb(79 112 57 / 13%)";
  context.beginPath();
  context.ellipse(0, 4, bed.width, 15, 0, 0, Math.PI * 2);
  context.fill();
  for (let index = 0; index < bed.count; index += 1) {
    const x = -bed.width + (index * 27 % (bed.width * 2));
    const y = ((index * 19) % 13) - 6;
    const colorIndex = (index + bed.colorOffset) % 3;
    const colors = ["#f0c85e", "#d98a9c", "#e7a274"];
    drawSmallFlower(context, x, y, colors[colorIndex], index % 2, 0.72 + (index % 3) * 0.08);
  }
  context.restore();
}

function drawStaticGarden(context, level) {
  drawHills(context);
  for (const tree of level.scenery.trees) drawTree(context, tree);
  drawGroundCover(context);
  drawPath(context);
  drawHive(context, level.hive);
  for (const bush of level.scenery.bushes) drawBush(context, bush);
  for (const stone of level.scenery.stones) drawStone(context, stone);
  for (const bed of level.scenery.flowerBeds) drawGardenBed(context, bed);
}

function drawFlower(context, flower, elapsedTime) {
  const sway = Math.sin(elapsedTime * 1.8 + flower.x * 0.03) * 0.08;
  const radius = flower.radius || 15;

  context.save();
  context.translate(flower.x, flower.y);
  context.strokeStyle = "#54874d";
  context.lineWidth = 3;
  context.beginPath();
  context.moveTo(0, 6);
  context.quadraticCurveTo(-2, 15, 2, 24);
  context.stroke();

  context.fillStyle = "#77a65d";
  context.beginPath();
  context.ellipse(-5, 15, 7, 3, -0.5, 0, Math.PI * 2);
  context.ellipse(5, 19, 6, 2.5, 0.45, 0, Math.PI * 2);
  context.fill();
  context.translate(0, -2);
  context.rotate(sway);

  if (!flower.collected) {
    context.globalAlpha = 0.13 + (Math.sin(elapsedTime * 2.4 + flower.y) + 1) * 0.035;
    context.fillStyle = flower.color;
    context.beginPath();
    context.arc(0, 0, radius + 8, 0, Math.PI * 2);
    context.fill();
    context.globalAlpha = 1;

    if (flower.type === "tulip") {
      context.fillStyle = flower.color;
      context.beginPath();
      context.moveTo(-10, 1);
      context.quadraticCurveTo(-15, -13, -6, -12);
      context.quadraticCurveTo(-2, -10, 0, -6);
      context.quadraticCurveTo(4, -16, 9, -11);
      context.quadraticCurveTo(15, -5, 9, 2);
      context.quadraticCurveTo(1, 8, -10, 1);
      context.fill();
      context.fillStyle = "rgb(255 246 216 / 45%)";
      context.beginPath();
      context.ellipse(-5, -6, 2, 4, -0.35, 0, Math.PI * 2);
      context.fill();
    } else {
      const petals = flower.type === "coneflower" ? 9 : 7;
      for (let petal = 0; petal < petals; petal += 1) {
        const angle = (petal / petals) * Math.PI * 2;
        context.fillStyle = flower.color;
        context.beginPath();
        context.ellipse(Math.cos(angle) * 8, Math.sin(angle) * 8, 6, flower.type === "coneflower" ? 3.7 : 5, angle, 0, Math.PI * 2);
        context.fill();
      }
      context.fillStyle = flower.type === "coneflower" ? "#a96e43" : "#f4c94f";
      context.beginPath();
      context.arc(0, 0, flower.type === "coneflower" ? 5 : 4.5, 0, Math.PI * 2);
      context.fill();
      if (flower.type === "coneflower") {
        context.fillStyle = "rgb(255 239 187 / 55%)";
        context.beginPath();
        context.arc(-1.5, -1.5, 1.5, 0, Math.PI * 2);
        context.fill();
      }
    }
  } else {
    context.fillStyle = "#72965a";
    context.beginPath();
    context.arc(0, 0, 4, 0, Math.PI * 2);
    context.fill();
  }
  context.restore();
}

function drawLeaf(context, leaf, time) {
  const x = (leaf.x + time * leaf.speed) % (LOGICAL_WIDTH + 50) - 25;
  const y = leaf.y + Math.sin(time * 1.2 + leaf.phase) * 13;
  context.save();
  context.translate(x, y);
  context.rotate(Math.sin(time * 1.7 + leaf.phase) * 0.45);
  context.globalAlpha = 0.68;
  context.fillStyle = leaf.color;
  context.beginPath();
  context.ellipse(0, 0, leaf.size, leaf.size * 0.48, 0, 0, Math.PI * 2);
  context.moveTo(-leaf.size * 0.7, 0);
  context.lineTo(leaf.size * 0.7, 0);
  context.strokeStyle = "rgb(77 112 66 / 45%)";
  context.lineWidth = 0.8;
  context.stroke();
  context.fill();
  context.restore();
}

function drawParticles(context, particles, time) {
  for (const particle of particles) {
    const x = (particle.x + Math.sin(time * 0.55 + particle.phase) * 17 + LOGICAL_WIDTH) % LOGICAL_WIDTH;
    const y = (particle.y - time * particle.speed + LOGICAL_HEIGHT) % LOGICAL_HEIGHT;
    const alpha = 0.24 + (Math.sin(time * 2 + particle.phase) + 1) * 0.18;
    context.globalAlpha = alpha;
    context.fillStyle = particle.color;
    context.beginPath();
    context.arc(x, y, particle.size, 0, Math.PI * 2);
    context.fill();
  }
  context.globalAlpha = 1;
}

function drawForeground(context) {
  context.save();
  context.lineCap = "round";
  for (let index = 0; index < 38; index += 1) {
    const x = index * 26 + 5;
    const height = 8 + (index * 7 % 13);
    context.strokeStyle = index % 3 === 0 ? "#658e53" : "#7ba15e";
    context.lineWidth = 2;
    context.beginPath();
    context.moveTo(x, LOGICAL_HEIGHT);
    context.quadraticCurveTo(x - 4, LOGICAL_HEIGHT - height * 0.55, x + 3, LOGICAL_HEIGHT - height);
    context.stroke();
  }
  context.restore();
}

function createAmbientElements() {
  const leaves = Array.from({ length: 7 }, (_, index) => ({
    x: (index * 173 + 64) % LOGICAL_WIDTH,
    y: 30 + (index * 71) % 250,
    size: 4 + index % 3,
    speed: 5 + (index % 3) * 2,
    phase: index * 1.7,
    color: LEAF_COLORS[index % LEAF_COLORS.length],
  }));
  const particles = Array.from({ length: 22 }, (_, index) => ({
    x: (index * 137 + 43) % LOGICAL_WIDTH,
    y: (index * 97 + 31) % LOGICAL_HEIGHT,
    size: 1 + (index % 3) * 0.45,
    speed: 5 + (index % 4) * 2,
    phase: index * 0.91,
    color: PARTICLE_COLORS[index % PARTICLE_COLORS.length],
  }));
  return { leaves, particles };
}

export function createSceneRenderer(context, level) {
  const background = document.createElement("canvas");
  background.width = LOGICAL_WIDTH;
  background.height = LOGICAL_HEIGHT;
  const backgroundContext = background.getContext("2d");
  if (!backgroundContext) {
    throw new Error("Unable to initialize the garden: offscreen canvas rendering is unavailable.");
  }
  drawStaticGarden(backgroundContext, level);

  const { leaves, particles } = createAmbientElements();
  return function renderScene(player, elapsedTime) {
    context.clearRect(0, 0, LOGICAL_WIDTH, LOGICAL_HEIGHT);
    context.drawImage(background, 0, 0);
    drawParticles(context, particles, elapsedTime);

    for (const flower of level.flowers) {
      drawFlower(context, flower, elapsedTime);
    }
    player.draw(context);
    for (const leaf of leaves) drawLeaf(context, leaf, elapsedTime);
    drawForeground(context);
  };
}
