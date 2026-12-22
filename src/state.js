export const GAME_MODES = Object.freeze({
  loading: "loading",
  title: "title",
  playing: "playing",
  paused: "paused",
  complete: "complete",
});

export function createGameState() {
  return {
    mode: GAME_MODES.loading,
    elapsedTime: 0,
    flowersCollected: 0,
  };
}

export function setGameMode(state, mode) {
  state.mode = mode;
}
