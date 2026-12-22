import { GAME_MODES } from "./state.js";

export function createUI(onAction) {
  const screens = {
    [GAME_MODES.loading]: document.querySelector("#loading-screen"),
    [GAME_MODES.title]: document.querySelector("#title-screen"),
    [GAME_MODES.paused]: document.querySelector("#pause-screen"),
    [GAME_MODES.complete]: document.querySelector("#complete-screen"),
  };
  const hud = document.querySelector("#hud");
  const flowerCount = document.querySelector("#flower-count strong");
  const totalFlowers = document.querySelector("#game-canvas").dataset.flowerTotal;

  document.querySelector("#start-button").addEventListener("click", () => onAction("start"));
  document.querySelector("#resume-button").addEventListener("click", () => onAction("resume"));
  document.querySelector("#restart-button").addEventListener("click", () => onAction("restart"));

  return {
    showMode(mode) {
      for (const [screenMode, screen] of Object.entries(screens)) {
        screen.hidden = screenMode !== mode;
      }
      hud.hidden = mode !== GAME_MODES.playing;
    },

    updateFlowerCount(count, total = totalFlowers) {
      flowerCount.textContent = `${count} / ${total || 0}`;
    },
  };
}
