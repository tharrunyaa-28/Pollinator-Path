const PLAYER_RADIUS = 13;
const PLAYER_SPEED = 190;

export function createPlayer(start) {
  return { x: start.x, y: start.y, radius: PLAYER_RADIUS };
}

export function movePlayer(player, input, deltaTime) {
  let horizontal = Number(input.right) - Number(input.left);
  let vertical = Number(input.down) - Number(input.up);
  const magnitude = Math.hypot(horizontal, vertical);

  if (magnitude > 0) {
    horizontal /= magnitude;
    vertical /= magnitude;
  }

  player.x += horizontal * PLAYER_SPEED * deltaTime;
  player.y += vertical * PLAYER_SPEED * deltaTime;
}

export function drawPlayer(context, player, elapsedTime) {
  const bob = Math.sin(elapsedTime * 9) * 1.5;
  const x = player.x;
  const y = player.y + bob;

  context.save();
  context.translate(x, y);

  context.fillStyle = "rgb(45 67 44 / 18%)";
  context.beginPath();
  context.ellipse(0, 15, 13, 4, 0, 0, Math.PI * 2);
  context.fill();

  context.fillStyle = "#fff8d8";
  context.beginPath();
  context.ellipse(-5, -8, 5, 3, -0.5, 0, Math.PI * 2);
  context.ellipse(5, -8, 5, 3, 0.5, 0, Math.PI * 2);
  context.fill();

  context.fillStyle = "#e9ad3f";
  context.beginPath();
  context.ellipse(0, 0, 9, 11, 0, 0, Math.PI * 2);
  context.fill();

  context.strokeStyle = "#79542e";
  context.lineWidth = 2.5;
  context.beginPath();
  context.moveTo(-6, -6);
  context.lineTo(6, -6);
  context.moveTo(-8, -1);
  context.lineTo(8, -1);
  context.moveTo(-6, 4);
  context.lineTo(6, 4);
  context.stroke();

  context.fillStyle = "#493d30";
  context.beginPath();
  context.arc(-3, -13, 1, 0, Math.PI * 2);
  context.arc(3, -13, 1, 0, Math.PI * 2);
  context.fill();
  context.restore();
}
