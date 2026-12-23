export function keepPlayerInBounds(player, bounds) {
  const halfWidth = (player.width || player.radius * 2) / 2;
  const halfHeight = (player.height || player.radius * 2) / 2;
  const minX = bounds.x + halfWidth;
  const maxX = bounds.x + bounds.width - halfWidth;
  const minY = bounds.y + halfHeight;
  const maxY = bounds.y + bounds.height - halfHeight;

  if (player.x < minX) {
    player.x = minX;
    if (player.velocityX < 0) player.velocityX = 0;
  } else if (player.x > maxX) {
    player.x = maxX;
    if (player.velocityX > 0) player.velocityX = 0;
  }

  if (player.y < minY) {
    player.y = minY;
    if (player.velocityY < 0) player.velocityY = 0;
  } else if (player.y > maxY) {
    player.y = maxY;
    if (player.velocityY > 0) player.velocityY = 0;
  }
}

export function collectTouchedFlowers(player, flowers) {
  const collected = [];

  for (const flower of flowers) {
    if (flower.collected) continue;

    const distance = Math.hypot(player.x - flower.x, player.y - flower.y);
    if (distance <= player.radius + flower.radius) {
      flower.collected = true;
      collected.push(flower);
    }
  }

  return collected;
}

export function isPlayerAtHive(player, hive) {
  return Math.hypot(player.x - hive.x, player.y - hive.y) <= player.radius + hive.radius;
}
