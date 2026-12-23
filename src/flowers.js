export const FLOWER_STATUS = Object.freeze({
  inactive: "inactive",
  active: "active",
  collected: "collected",
  completed: "completed",
});

const PARTICLE_COLORS = ["#fff0a0", "#f6ca62", "#fff9db"];

export class Flower {
  constructor({
    id,
    x,
    y,
    type,
    role,
    color,
    interactionRadius = 27,
  }) {
    this.id = id;
    this.x = x;
    this.y = y;
    this.type = type;
    this.role = role;
    this.color = color;
    this.interactionRadius = interactionRadius;
    this.status = role === "source" ? FLOWER_STATUS.active : FLOWER_STATUS.inactive;
    this.animationTime = 0;
    this.particles = [];
  }

  isPlayerNearby(player) {
    return Math.hypot(player.x - this.x, player.y - this.y)
      <= this.interactionRadius + player.radius;
  }

  setStatus(status) {
    this.status = status;
  }

  emitPollenBurst() {
    for (let index = 0; index < 12; index += 1) {
      const angle = (index / 12) * Math.PI * 2;
      const speed = 22 + (index % 3) * 7;
      this.particles.push({
        x: this.x,
        y: this.y - 3,
        velocityX: Math.cos(angle) * speed,
        velocityY: Math.sin(angle) * speed - 9,
        life: 0.75 + (index % 3) * 0.1,
        maxLife: 0.75 + (index % 3) * 0.1,
        size: 2 + (index % 2),
        color: PARTICLE_COLORS[index % PARTICLE_COLORS.length],
      });
    }
  }

  update(deltaTime) {
    this.animationTime += deltaTime;
    for (const particle of this.particles) {
      particle.life -= deltaTime;
      particle.x += particle.velocityX * deltaTime;
      particle.y += particle.velocityY * deltaTime;
      particle.velocityY += 24 * deltaTime;
    }
    this.particles = this.particles.filter((particle) => particle.life > 0);
  }

  draw(context) {
    const sway = Math.sin(this.animationTime * 1.8 + this.x * 0.03) * 0.07;
    const isInactive = this.status === FLOWER_STATUS.inactive;
    const isCollected = this.status === FLOWER_STATUS.collected;
    const isCompleted = this.status === FLOWER_STATUS.completed;

    context.save();
    context.translate(this.x, this.y);
    context.rotate(sway);
    this.drawStatusRing(context, isInactive, isCompleted);
    this.drawStem(context);

    if (isCollected) {
      this.drawSeedHead(context);
    } else {
      this.drawBlossom(context, isInactive);
    }

    if (isCollected || isCompleted) this.drawCheckBadge(context);
    if (this.status === FLOWER_STATUS.active) this.drawActiveSparkle(context);
    context.restore();

    this.drawParticles(context);
  }

  drawStatusRing(context, isInactive, isCompleted) {
    context.save();
    context.globalAlpha = isInactive ? 0.4 : isCompleted ? 0.75 : 0.48;
    context.strokeStyle = isInactive
      ? "#82917b"
      : isCompleted
        ? "#f8f3c7"
        : this.role === "source" ? "#f6d57b" : "#b8e3c2";
    context.lineWidth = isCompleted ? 2 : 1.5;
    context.setLineDash(isInactive ? [2, 5] : [3, 5]);
    context.beginPath();
    context.arc(0, 0, this.interactionRadius, 0, Math.PI * 2);
    context.stroke();
    context.restore();
  }

  drawStem(context) {
    context.strokeStyle = this.status === FLOWER_STATUS.inactive ? "#839278" : "#54874d";
    context.lineWidth = 3;
    context.lineCap = "round";
    context.beginPath();
    context.moveTo(0, 5);
    context.quadraticCurveTo(-2, 15, 2, 24);
    context.stroke();

    context.fillStyle = this.status === FLOWER_STATUS.inactive ? "#9aa58d" : "#77a65d";
    context.beginPath();
    context.ellipse(-5, 15, 7, 3, -0.5, 0, Math.PI * 2);
    context.ellipse(5, 19, 6, 2.5, 0.45, 0, Math.PI * 2);
    context.fill();
  }

  drawBlossom(context, isInactive) {
    const scale = 1 + Math.sin(this.animationTime * 2.4 + this.y) * 0.035;
    const color = isInactive ? "#b9bca7" : this.color;
    const centerColor = this.type === "coneflower" ? "#a96e43" : "#f4c94f";

    context.save();
    context.translate(0, -2);
    context.scale(scale, scale);

    if (!isInactive && this.status === FLOWER_STATUS.active) {
      context.globalAlpha = 0.14 + (Math.sin(this.animationTime * 2.5 + this.x) + 1) * 0.035;
      context.fillStyle = this.color;
      context.beginPath();
      context.arc(0, 0, 23, 0, Math.PI * 2);
      context.fill();
      context.globalAlpha = 1;
    }

    if (this.type === "tulip") {
      this.drawTulip(context, color);
    } else {
      const petalCount = this.type === "coneflower" ? 9 : 7;
      for (let petal = 0; petal < petalCount; petal += 1) {
        const angle = (petal / petalCount) * Math.PI * 2;
        context.fillStyle = color;
        context.beginPath();
        context.ellipse(
          Math.cos(angle) * 8,
          Math.sin(angle) * 8,
          6,
          this.type === "coneflower" ? 3.7 : 5,
          angle,
          0,
          Math.PI * 2,
        );
        context.fill();
      }
    }

    context.fillStyle = centerColor;
    context.beginPath();
    context.arc(0, 0, this.type === "coneflower" ? 5 : 4.5, 0, Math.PI * 2);
    context.fill();

    if (this.role === "source" && !isInactive) {
      context.fillStyle = "#fff1a0";
      context.beginPath();
      context.arc(-1.5, -1.5, 1.5, 0, Math.PI * 2);
      context.fill();
    } else if (this.role === "destination" && !isInactive) {
      context.strokeStyle = "#fff9e0";
      context.lineWidth = 1;
      context.beginPath();
      context.arc(0, 0, 2, 0, Math.PI * 2);
      context.stroke();
    }
    context.restore();
  }

  drawTulip(context, color) {
    context.fillStyle = color;
    context.beginPath();
    context.moveTo(-10, 1);
    context.quadraticCurveTo(-15, -13, -6, -12);
    context.quadraticCurveTo(-2, -10, 0, -6);
    context.quadraticCurveTo(4, -16, 9, -11);
    context.quadraticCurveTo(15, -5, 9, 2);
    context.quadraticCurveTo(1, 8, -10, 1);
    context.fill();
    if (this.status !== FLOWER_STATUS.inactive) {
      context.fillStyle = "rgb(255 246 216 / 45%)";
      context.beginPath();
      context.ellipse(-5, -6, 2, 4, -0.35, 0, Math.PI * 2);
      context.fill();
    }
  }

  drawSeedHead(context) {
    context.fillStyle = "#9c814c";
    context.beginPath();
    context.arc(0, 0, 6, 0, Math.PI * 2);
    context.fill();
    context.fillStyle = "#e7c56d";
    for (let seed = 0; seed < 5; seed += 1) {
      const angle = (seed / 5) * Math.PI * 2;
      context.beginPath();
      context.arc(Math.cos(angle) * 3.5, Math.sin(angle) * 3.5, 1, 0, Math.PI * 2);
      context.fill();
    }
  }

  drawCheckBadge(context) {
    context.fillStyle = this.status === FLOWER_STATUS.completed ? "#4e9872" : "#7c9761";
    context.beginPath();
    context.arc(15, -15, 6, 0, Math.PI * 2);
    context.fill();
    context.strokeStyle = "#fffdf2";
    context.lineWidth = 1.5;
    context.lineCap = "round";
    context.lineJoin = "round";
    context.beginPath();
    context.moveTo(12, -15);
    context.lineTo(14, -13);
    context.lineTo(18, -17);
    context.stroke();
  }

  drawActiveSparkle(context) {
    const pulse = 0.55 + (Math.sin(this.animationTime * 4 + this.x) + 1) * 0.2;
    context.save();
    context.globalAlpha = pulse;
    context.fillStyle = this.role === "source" ? "#fff2a1" : "#effff1";
    context.beginPath();
    context.arc(-16, -14, 1.7, 0, Math.PI * 2);
    context.arc(15, 8, 1.2, 0, Math.PI * 2);
    context.fill();
    context.restore();
  }

  drawParticles(context) {
    for (const particle of this.particles) {
      context.save();
      context.globalAlpha = Math.max(0, particle.life / particle.maxLife);
      context.fillStyle = particle.color;
      context.beginPath();
      context.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
      context.fill();
      context.restore();
    }
  }
}

export class FlowerZone {
  constructor(flowers) {
    this.flowers = flowers.map((flower) => new Flower(flower));
    this.refreshStatuses(0);
  }

  update(deltaTime, pollenCount) {
    for (const flower of this.flowers) flower.update(deltaTime);
    this.refreshStatuses(pollenCount);
  }

  interact(player) {
    if (player.animationState === "delivering") return null;

    const source = this.flowers.find((flower) =>
      flower.role === "source"
      && flower.status === FLOWER_STATUS.active
      && flower.isPlayerNearby(player));

    if (source) {
      source.setStatus(FLOWER_STATUS.collected);
      source.emitPollenBurst();
      player.collectPollen(1);
      this.refreshStatuses(player.pollenCount);
      return { type: "collected", flower: source };
    }

    const destination = this.flowers.find((flower) =>
      flower.role === "destination"
      && flower.status === FLOWER_STATUS.active
      && flower.isPlayerNearby(player));

    if (destination && player.deliverPollen(1)) {
      destination.setStatus(FLOWER_STATUS.completed);
      destination.emitPollenBurst();
      this.refreshStatuses(player.pollenCount);
      return { type: "completed", flower: destination };
    }

    return null;
  }

  refreshStatuses(pollenCount) {
    for (const flower of this.flowers) {
      if (flower.role !== "destination" || flower.status === FLOWER_STATUS.completed) continue;
      flower.setStatus(pollenCount > 0 ? FLOWER_STATUS.active : FLOWER_STATUS.inactive);
    }
  }

  draw(context) {
    for (const flower of this.flowers) flower.draw(context);
  }

  get progressCount() {
    return this.flowers.filter((flower) =>
      flower.status === FLOWER_STATUS.collected
      || flower.status === FLOWER_STATUS.completed).length;
  }

  get totalCount() {
    return this.flowers.length;
  }

  isComplete(player) {
    const sources = this.flowers.filter((flower) => flower.role === "source");
    const destinations = this.flowers.filter((flower) => flower.role === "destination");
    return sources.length > 0
      && destinations.length > 0
      && sources.every((flower) => flower.status === FLOWER_STATUS.collected)
      && destinations.every((flower) => flower.status === FLOWER_STATUS.completed)
      && player.pollenCount === 0
      && player.animationState !== "delivering";
  }
}

export function createFlowerZone(flowers) {
  return new FlowerZone(flowers);
}
