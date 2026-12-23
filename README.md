# Pollinator Path

A small, browser-based nature puzzle game built with HTML, CSS, and vanilla JavaScript modules.

## Run locally

Because the game uses JavaScript modules, serve the project through a local web server rather than opening `index.html` directly. For example, from this folder:

```powershell
python -m http.server 8000
```

Then open [http://localhost:8000](http://localhost:8000).

## Controls

- Move with **WASD** or the **arrow keys**.
- Visit active source flowers to collect pollen, then deliver it to glowing destination flowers.
- Press **Escape** to pause or resume.

## Project structure

```text
index.html
styles.css
src/
  main.js          # Browser entry point
  game.js          # Initialization, input, resize, and animation loop
  state.js         # Game state and transitions
  level.js         # Level data and world bounds
  player.js        # Reusable bee player, movement, and animation states
  flowers.js       # Reusable source/destination flower zones and pollination states
  collision.js     # World-boundary collision checks
  renderer.js      # Cached garden layers and ambient scene animation
  ui.js            # Loading, title, pause, and completion screens
```

The canvas uses a fixed logical resolution of 960 × 540; its display size adapts to the available viewport while preserving its aspect ratio.
