export const PLAYER_ANIMATIONS = Object.freeze({
  idle: "idle",
  flying: "flying",
  carrying: "carrying",
  delivering: "delivering",
});

const PLAYER_RADIUS = 13;
const PLAYER_WIDTH = 42;
const PLAYER_HEIGHT = 38;
const PLAYER_SPEED = 190;
const MOVEMENT_RESPONSE = 24;
const MOVEMENT_THRESHOLD = 3;
const DELIVERY_DURATION = 0.9;

export class Player {
  constructor(start) {
    this.x = start.x;
    this.y = start.y;
    this.width = PLAYER_WIDTH;
    this.height = PLAYER_HEIGHT;
    this.radius = PLAYER_RADIUS;
    this.speed = PLAYER_SPEED;
    this.velocityX = 0;
    this.velocityY = 0;
    this.facingAngle = 0;
    this.isMoving = false;
    this.pollenCount = 0;
    this.animationState = PLAYER_ANIMATIONS.idle;
    this.animationTime = 0;
    this.stateTime = 0;
    this.deliveryAmount = 0;
  }

  update(input, deltaTime) {
    let horizontal = Number(input.right) - Number(input.left);
    let vertical = Number(input.down) - Number(input.up);
    const magnitude = Math.hypot(horizontal, vertical);

    if (magnitude > 0) {
      horizontal /= magnitude;
      vertical /= magnitude;
    }

    const targetVelocityX = horizontal * this.speed;
    const targetVelocityY = vertical * this.speed;
    const smoothing = 1 - Math.exp(-MOVEMENT_RESPONSE * deltaTime);
    this.velocityX += (targetVelocityX - this.velocityX) * smoothing;
    this.velocityY += (targetVelocityY - this.velocityY) * smoothing;
    this.isMoving = Math.hypot(this.velocityX, this.velocityY) > MOVEMENT_THRESHOLD;
    this.x += this.velocityX * deltaTime;
    this.y += this.velocityY * deltaTime;

    if (magnitude > 0) this.facingAngle = Math.atan2(vertical, horizontal);
    this.animationTime += deltaTime;

    if (this.animationState === PLAYER_ANIMATIONS.delivering) {
      this.stateTime = Math.max(0, this.stateTime - deltaTime);
      if (this.stateTime === 0) {
        this.pollenCount = Math.max(0, this.pollenCount - this.deliveryAmount);
        this.deliveryAmount = 0;
        this.updateMovementAnimation();
      }
    } else {
      this.updateMovementAnimation();
    }
  }

  collectPollen(amount = 1) {
    this.pollenCount += amount;
    this.updateMovementAnimation();
  }

  deliverPollen(amount = this.pollenCount) {
    if (this.pollenCount === 0 || this.animationState === PLAYER_ANIMATIONS.delivering) return false;
    this.deliveryAmount = Math.min(Math.max(1, amount), this.pollenCount);
    this.animationState = PLAYER_ANIMATIONS.delivering;
    this.stateTime = DELIVERY_DURATION;
    return true;
  }

  updateMovementAnimation() {
    if (this.pollenCount > 0) {
      this.animationState = PLAYER_ANIMATIONS.carrying;
    } else {
      this.animationState = this.isMoving ? PLAYER_ANIMATIONS.flying : PLAYER_ANIMATIONS.idle;
    }
  }

  draw(context) {
    const isFlying = this.animationState !== PLAYER_ANIMATIONS.idle;
    const wingBeat = Math.sin(this.animationTime * (isFlying ? 34 : 12));
    const bob = isFlying ? Math.sin(this.animationTime * 8) * 2.4 : Math.sin(this.animationTime * 2.2) * 0.8;
    const tilt = this.isMoving ? Math.max(-0.15, Math.min(0.15, this.velocityY / this.speed * 0.15)) : 0;
    const deliveryProgress = this.animationState === PLAYER_ANIMATIONS.delivering
      ? 1 - this.stateTime / DELIVERY_DURATION
      : 0;

    context.save();
    context.translate(this.x, this.y + bob + (this.animationState === PLAYER_ANIMATIONS.delivering ? Math.sin(deliveryProgress * Math.PI) * 3 : 0));
    context.rotate(this.facingAngle + tilt);

    context.fillStyle = "rgb(43 67 43 / 20%)";
    context.beginPath();
    context.ellipse(0, 17 - bob * 0.35, 18, 5, 0, 0, Math.PI * 2);
    context.fill();

    this.drawWings(context, wingBeat);
    this.drawPollenSack(context);
    this.drawBody(context);
    this.drawFace(context);
    if (this.animationState === PLAYER_ANIMATIONS.delivering) {
      this.drawDeliverySparkles(context, deliveryProgress);
    }
    context.restore();
  }

  drawWings(context, wingBeat) {
    const flap = wingBeat * 0.7;
    context.save();
    context.globalAlpha = 0.88;

    context.fillStyle = "#d9f3ea";
    context.strokeStyle = "#78aaa0";
    context.lineWidth = 1.4;
    context.beginPath();
    context.ellipse(-5, -12 - Math.max(0, flap) * 3, 8, 4.5 + Math.abs(flap) * 2, -0.5 - flap * 0.5, 0, Math.PI * 2);
    context.fill();
    context.stroke();

    context.fillStyle = "#effbf1";
    context.beginPath();
    context.ellipse(5, -13 + Math.min(0, flap) * 3, 8, 4.2 + Math.abs(flap) * 2, 0.45 + flap * 0.5, 0, Math.PI * 2);
    context.fill();
    context.stroke();

    context.globalAlpha = 0.55;
    context.strokeStyle = "#fffdf1";
    context.lineWidth = 1;
    context.beginPath();
    context.moveTo(-10, -13);
    context.quadraticCurveTo(-5, -17 - Math.abs(flap) * 2, -1, -14);
    context.moveTo(1, -14);
    context.quadraticCurveTo(6, -18 - Math.abs(flap) * 2, 10, -14);
    context.stroke();
    context.restore();
  }

  drawPollenSack(context) {
    if (this.pollenCount === 0) return;

    const bob = Math.sin(this.animationTime * 9) * 1.1;
    context.strokeStyle = "#765b3b";
    context.lineWidth = 1.6;
    context.beginPath();
    context.moveTo(-11, 5);
    context.quadraticCurveTo(-13, 9, -15, 11);
    context.stroke();

    context.fillStyle = "#dcae4e";
    context.beginPath();
    context.ellipse(-18, 14 + bob, 5.2, 6.4, -0.25, 0, Math.PI * 2);
    context.fill();
    context.fillStyle = "#f4d276";
    context.beginPath();
    context.arc(-19, 12 + bob, 1.5, 0, Math.PI * 2);
    context.fill();
    context.fillStyle = "#fff2a1";
    context.beginPath();
    context.arc(-16, 5 + bob, 2.2, 0, Math.PI * 2);
    context.fill();
    context.fillStyle = "#f8dfa0";
    context.beginPath();
    context.arc(-21, 2 + bob, 1.5, 0, Math.PI * 2);
    context.fill();
  }

  drawBody(context) {
    context.fillStyle = "#efb93f";
    context.beginPath();
    context.ellipse(-2, 1, 15, 10, 0, 0, Math.PI * 2);
    context.fill();

    context.save();
    context.beginPath();
    context.ellipse(-2, 1, 14.5, 9.5, 0, 0, Math.PI * 2);
    context.clip();

    context.fillStyle = "#4b4235";
    for (const stripe of [-10, -3, 4]) {
      context.beginPath();
      context.ellipse(stripe, 1, 2.8, 12, -0.16, 0, Math.PI * 2);
      context.fill();
    }
    context.restore();

    context.fillStyle = "#f8cc62";
    context.beginPath();
    context.ellipse(-10, -3, 4.2, 2.2, -0.5, 0, Math.PI * 2);
    context.fill();

    context.strokeStyle = "#6e5636";
    context.lineWidth = 1.3;
    context.lineCap = "round";
    context.beginPath();
    context.moveTo(-7, 9);
    context.quadraticCurveTo(-9, 13, -11, 13);
    context.moveTo(-1, 10);
    context.quadraticCurveTo(-1, 14, -3, 14);
    context.stroke();
  }

  drawFace(context) {
    context.strokeStyle = "#725535";
    context.lineWidth = 1.2;
    context.lineCap = "round";
    context.beginPath();
    context.moveTo(8, -8);
    context.quadraticCurveTo(6, -13, 9, -14);
    context.moveTo(12, -8);
    context.quadraticCurveTo(13, -13, 16, -12);
    context.stroke();

    context.fillStyle = "#f4c64e";
    context.beginPath();
    context.arc(9, -1, 7.3, 0, Math.PI * 2);
    context.fill();
    context.fillStyle = "#f9d879";
    context.beginPath();
    context.arc(12, -4, 3.2, 0, Math.PI * 2);
    context.fill();

    context.fillStyle = "#382f2a";
    context.beginPath();
    context.arc(12, -3, 1.35, 0, Math.PI * 2);
    context.fill();
    context.fillStyle = "#fffdf0";
    context.beginPath();
    context.arc(12.4, -3.5, 0.48, 0, Math.PI * 2);
    context.fill();

    context.strokeStyle = "#79552f";
    context.lineWidth = 1;
    context.beginPath();
    context.moveTo(14, 3);
    context.quadraticCurveTo(16.5, 5.2, 18, 2.7);
    context.stroke();
    context.fillStyle = "rgb(229 127 111 / 68%)";
    context.beginPath();
    context.ellipse(15.6, 1, 1.6, 1, 0, 0, Math.PI * 2);
    context.fill();
  }

  drawDeliverySparkles(context, progress) {
    const distance = Math.min(progress * 23, 18);
    const alpha = Math.sin(progress * Math.PI);
    context.save();
    context.globalAlpha = alpha;
    context.fillStyle = "#fff1a0";
    for (const [x, y, size] of [[-21 - distance, -2, 2.4], [-17 - distance * 0.8, -8, 1.7], [-25 - distance * 0.6, 4, 1.5]]) {
      context.beginPath();
      context.arc(x, y, size, 0, Math.PI * 2);
      context.fill();
    }
    context.restore();
  }
}

export function createPlayer(start) {
  return new Player(start);
}
