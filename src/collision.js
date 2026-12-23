export function keepPlayerInBounds(player, bounds) {
  player.x = Math.max(bounds.x + player.radius, Math.min(bounds.x + bounds.width - player.radius, player.x));
  player.y = Math.max(bounds.y + player.radius, Math.min(bounds.y + bounds.height - player.radius, player.y));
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
