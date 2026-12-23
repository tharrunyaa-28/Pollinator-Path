import { createFlowerZone } from "./flowers.js";

export const LOGICAL_WIDTH = 960;
export const LOGICAL_HEIGHT = 540;

export function createLevel() {
  return {
    bounds: {
      x: 38,
      y: 38,
      width: LOGICAL_WIDTH - 76,
      height: LOGICAL_HEIGHT - 76,
    },
    hive: { x: 480, y: 270, radius: 25 },
    flowerZone: createFlowerZone([
      { id: "pollen-meadow", x: 164, y: 145, type: "daisy", role: "source", color: "#f5d365", interactionRadius: 28 },
      { id: "rose-tulip", x: 390, y: 106, type: "tulip", role: "source", color: "#e998b5", interactionRadius: 28 },
      { id: "sun-coneflower", x: 753, y: 161, type: "coneflower", role: "source", color: "#f4d36a", interactionRadius: 28 },
      { id: "coral-daisy", x: 286, y: 390, type: "daisy", role: "destination", color: "#f5a46f", interactionRadius: 28 },
      { id: "pink-tulip", x: 684, y: 371, type: "tulip", role: "destination", color: "#e998b5", interactionRadius: 28 },
      { id: "meadow-coneflower", x: 566, y: 412, type: "coneflower", role: "destination", color: "#b495d5", interactionRadius: 28 },
    ]),
    scenery: {
      trees: [
        { x: 85, y: 113, scale: 0.76 },
        { x: 876, y: 121, scale: 0.86 },
        { x: 930, y: 391, scale: 0.56 },
        { x: 36, y: 429, scale: 0.58 },
      ],
      bushes: [
        { x: 217, y: 83, scale: 0.76 },
        { x: 565, y: 97, scale: 0.66 },
        { x: 814, y: 454, scale: 0.88 },
        { x: 419, y: 454, scale: 0.62 },
      ],
      stones: [
        { x: 137, y: 345, width: 14, height: 9, rotation: -0.12 },
        { x: 151, y: 350, width: 9, height: 6, rotation: 0.18, color: "#b8b39a" },
        { x: 578, y: 184, width: 12, height: 8, rotation: 0.17 },
        { x: 594, y: 189, width: 8, height: 6, rotation: -0.2, color: "#b8b39a" },
        { x: 785, y: 327, width: 15, height: 9, rotation: 0.1 },
        { x: 771, y: 332, width: 8, height: 5, rotation: -0.15, color: "#b8b39a" },
        { x: 353, y: 320, width: 10, height: 7, rotation: 0.25 },
      ],
      flowerBeds: [
        { x: 96, y: 217, width: 36, count: 6, colorOffset: 0 },
        { x: 853, y: 204, width: 31, count: 5, colorOffset: 1 },
        { x: 500, y: 435, width: 43, count: 7, colorOffset: 2 },
        { x: 739, y: 91, width: 26, count: 5, colorOffset: 0 },
      ],
    },
    playerStart: { x: 480, y: 270 },
  };
}
