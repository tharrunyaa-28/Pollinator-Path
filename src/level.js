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
    flowers: [
      { x: 164, y: 145, radius: 15, color: "#f5d365", collected: false },
      { x: 390, y: 106, radius: 15, color: "#e998b5", collected: false },
      { x: 753, y: 161, radius: 15, color: "#f4d36a", collected: false },
      { x: 286, y: 390, radius: 15, color: "#f5a46f", collected: false },
      { x: 684, y: 371, radius: 15, color: "#e998b5", collected: false },
    ],
    playerStart: { x: 480, y: 270 },
  };
}
