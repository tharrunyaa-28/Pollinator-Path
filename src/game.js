import { collectTouchedFlowers, isPlayerAtHive, keepPlayerInBounds } from "./collision.js";
import { createLevel, LOGICAL_HEIGHT, LOGICAL_WIDTH } from "./level.js";
import { createPlayer, PLAYER_ANIMATIONS } from "./player.js";
import { createSceneRenderer } from "./renderer.js";
import { createGameState, GAME_MODES, setGameMode } from "./state.js";
import { createUI } from "./ui.js";

const KEY_BINDINGS = {
  ArrowUp: "up",
  KeyW: "up",
  ArrowDown: "down",
  KeyS: "down",
  ArrowLeft: "left",
  KeyA: "left",
  ArrowRight: "right",
  KeyD: "right",
};
const NO_INPUT = { up: false, down: false, left: false, right: false };

export function initializeGame() {
  const canvas = document.querySelector("#game-canvas");
  const context = canvas.getContext("2d");
  if (!context) {
    throw new Error("Unable to initialize the game: this browser does not support 2D canvas rendering.");
  }

  const state = createGameState();
  let level = createLevel();
  let player = createPlayer(level.playerStart);
  let renderScene = createSceneRenderer(context, level);
  const input = { up: false, down: false, left: false, right: false };
  const ui = createUI(handleAction);
  let previousFrameTime = 0;

  function handleAction(action) {
    if (action === "start" || action === "resume") {
      setGameMode(state, GAME_MODES.playing);
    } else if (action === "restart") {
      level = createLevel();
      player = createPlayer(level.playerStart);
      renderScene = createSceneRenderer(context, level);
      state.flowersCollected = 0;
      state.elapsedTime = 0;
      setGameMode(state, GAME_MODES.playing);
    }
    ui.updateFlowerCount(state.flowersCollected, level.flowers.length);
    ui.showMode(state.mode);
    if (state.mode === GAME_MODES.playing) {
      canvas.focus();
    }
  }

  function isInteractiveTarget(target) {
    return target instanceof Element
      && target.closest("button, a, input, textarea, select, [contenteditable='true']") !== null;
  }

  function onKeyDown(event) {
    if (event.code === "Escape") {
      if (state.mode === GAME_MODES.playing) {
        setGameMode(state, GAME_MODES.paused);
        Object.keys(input).forEach((key) => { input[key] = false; });
        ui.showMode(state.mode);
        document.querySelector("#resume-button").focus();
        event.preventDefault();
      } else if (state.mode === GAME_MODES.paused) {
        handleAction("resume");
        event.preventDefault();
      }
      return;
    }

    if (isInteractiveTarget(event.target)) return;

    const action = KEY_BINDINGS[event.code];
    if (action && state.mode === GAME_MODES.playing) {
      event.preventDefault();
      input[action] = true;
    }
  }

  function onKeyUp(event) {
    const action = KEY_BINDINGS[event.code];
    if (action) input[action] = false;
  }

  function onWindowBlur() {
    Object.keys(input).forEach((key) => { input[key] = false; });
    if (state.mode === GAME_MODES.playing) {
      setGameMode(state, GAME_MODES.paused);
      ui.showMode(state.mode);
    }
  }

  function resizeCanvas() {
    const shell = document.querySelector(".game-shell");
    const header = document.querySelector(".game-header");
    const footer = document.querySelector(".game-footer");
    const frame = canvas.parentElement;
    const shellStyle = window.getComputedStyle(shell);
    const headerStyle = window.getComputedStyle(header);
    const footerStyle = window.getComputedStyle(footer);
    const frameStyle = window.getComputedStyle(frame);
    const verticalPadding = parseFloat(shellStyle.paddingTop) + parseFloat(shellStyle.paddingBottom);
    const verticalMargins = parseFloat(headerStyle.marginBottom) + parseFloat(footerStyle.marginTop);
    const frameBorders = parseFloat(frameStyle.borderTopWidth) + parseFloat(frameStyle.borderBottomWidth);
    const availableHeight = shell.clientHeight - verticalPadding - header.offsetHeight - footer.offsetHeight - verticalMargins - frameBorders;
    const availableWidth = frame.clientWidth;
    const scale = Math.max(0, Math.min(availableWidth / LOGICAL_WIDTH, availableHeight / LOGICAL_HEIGHT, 1));
    canvas.style.width = `${Math.floor(LOGICAL_WIDTH * scale)}px`;
    canvas.style.height = `${Math.floor(LOGICAL_HEIGHT * scale)}px`;
  }

  function frame(timestamp) {
    const deltaTime = previousFrameTime === 0 ? 0 : Math.min((timestamp - previousFrameTime) / 1000, 0.05);
    previousFrameTime = timestamp;

    state.elapsedTime += deltaTime;
    const isPlaying = state.mode === GAME_MODES.playing;
    if (state.mode !== GAME_MODES.paused && state.mode !== GAME_MODES.complete) {
      player.update(isPlaying ? input : NO_INPUT, deltaTime);
    }

    if (isPlaying) {
      keepPlayerInBounds(player, level.bounds);

      const collected = collectTouchedFlowers(player, level.flowers);
      if (collected.length > 0) {
        player.collectPollen(collected.length);
        state.flowersCollected += collected.length;
        ui.updateFlowerCount(state.flowersCollected, level.flowers.length);
      }

      if (isPlayerAtHive(player, level.hive)) {
        player.deliverPollen();
      }

      if (state.flowersCollected === level.flowers.length
        && player.pollenCount === 0
        && player.animationState !== PLAYER_ANIMATIONS.delivering) {
        setGameMode(state, GAME_MODES.complete);
        ui.showMode(state.mode);
      }
    }

    renderScene(player, state.elapsedTime);
    window.requestAnimationFrame(frame);
  }

  window.addEventListener("keydown", onKeyDown);
  window.addEventListener("keyup", onKeyUp);
  window.addEventListener("blur", onWindowBlur);
  window.addEventListener("resize", resizeCanvas);
  resizeCanvas();
  ui.updateFlowerCount(0, level.flowers.length);

  window.requestAnimationFrame(() => {
    setGameMode(state, GAME_MODES.title);
    ui.showMode(state.mode);
    window.requestAnimationFrame(frame);
  });
}
