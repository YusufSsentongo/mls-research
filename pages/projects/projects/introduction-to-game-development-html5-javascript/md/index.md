---
layout: post
is_post: true
kind: project
title: "Introduction to Game Development with HTML5 and JavaScript"
description: "A small playable Canvas demo for learning input, delta-time movement, collisions, restart behaviour and accessible controls."
category: "Example project"
date: 2026-12-27
author: Example content
permalink: /projects/introduction-to-game-development-html5-javascript/
thumbnail: /pages/projects/projects/introduction-to-game-development-html5-javascript/assets/images/game-controller.svg
---

This page accompanies a **small educational demo**, not a claim of a completed research project or measured results. The browser game uses Canvas drawing and plain JavaScript: move a blue square, collect five gold coins, and avoid a red obstacle that follows a smooth path.

<figure class="post-figure">
  <img src="{{ "/pages/projects/projects/introduction-to-game-development-html5-javascript/assets/images/game-controller.svg" | relative_url }}" alt="Simple retro game-controller icon, used as an illustrative thumbnail rather than a screenshot of the demo">
  <figcaption class="image-credit">Illustrative controller icon, not a screenshot of the demo: IDV (edit of Open Clip Art Library artist isaiah658), <a href="https://commons.wikimedia.org/wiki/File:Video-Game-Controller-Icon-IDV-edit.svg">Wikimedia Commons</a>, <a href="https://creativecommons.org/publicdomain/zero/1.0/">CC0 1.0</a>.</figcaption>
</figure>

## Try the demo

[Open Coin Trail, the playable HTML5 demo]({{ "/pages/projects/projects/introduction-to-game-development-html5-javascript/demo/" | relative_url }}) (keyboard: arrow keys or W/A/S/D; touch: on-screen direction buttons). Restart is available on the game page. The game reports score and outcome in text as well as drawing the board.

## What the example demonstrates

- An HTML Canvas drawing surface with game state kept separate from rendering.
- `requestAnimationFrame` as a browser-friendly frame scheduler; elapsed time is converted from milliseconds to seconds and capped after long pauses.
- Movement in pixels per second, held-key input, diagonal normalisation, board boundaries and touch-button pointer handling.
- Circle-versus-rectangle collision checks for coin collection and an obstacle hit; clear win and loss states.
- A live text status, keyboard-operable controls, labels and visible focus styling alongside the visual board.

These are implemented features of the demonstration, not measured outcomes or performance claims. The sample has deliberately simple rules and hand-drawn geometric visuals.

## Files to explore

The downloadable example package contains the standalone source (`index.html`, `game.js`, `style.css`), a README, a concise quick-start PDF and an editable exercise sheet. Use the included files as a teaching starting point: change one rule, run the game again, and note how the state and outcome change. The project downloads are listed below.

## Suggested learning sequence

1. Open `game.js` and find the state objects, `update`, `draw` and `frame` functions.
2. Change the player speed or coin positions; refresh and observe the behaviour.
3. Inspect the collision helper and explain why it clamps the circle centre to the rectangle.
4. Test keyboard and touch controls, losing focus, edge boundaries, collision, winning and restarting.
5. Add one small feature and write down the rule and test cases before implementation.

No external libraries, server or build tools are required. A modern browser is enough to open the standalone example.