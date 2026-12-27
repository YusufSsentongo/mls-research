---
layout: post
title: "Introduction to Game Development with HTML5 and JavaScript"
category: "Web development"
topics: [game, html5, javascript]
description: "A practical introduction to Canvas, animation timing, input, collision checks, testing and accessible controls in a small browser game."
is_post: true
kind: writing
date: 2026-12-27 00:00:00 +0300
permalink: /nio/introduction-to-game-development-html5-javascript/
thumbnail: /pages/projects/projects/introduction-to-game-development-html5-javascript/assets/images/game-controller.svg
---

A small browser game can teach a surprising amount of software engineering. A player on a canvas needs a position, a way to receive input, rules for motion, and a reliable way to tell when objects meet. HTML provides the document, CSS shapes the page, and JavaScript updates the game world.

This introduction follows a modest example: steer a square around a board, collect five coins and avoid a moving circular obstacle. The [playable demo]({{ '/pages/projects/projects/introduction-to-game-development-html5-javascript/demo/' | relative_url }}) and its [project description]({{ '/projects/introduction-to-game-development-html5-javascript/' | relative_url }}) accompany the discussion. It is a teaching demonstration, not a report of research findings or a claim of commercial game production.

<figure class="post-figure">
  <img src="{{ '/pages/projects/projects/introduction-to-game-development-html5-javascript/assets/images/game-controller.svg' | relative_url }}" alt="Simple retro game-controller icon, used as an illustrative thumbnail rather than a screenshot of the demo">
  <figcaption class="image-credit">Illustrative controller icon, not a screenshot of the demo: IDV (edit of Open Clip Art Library artist isaiah658), <a href="https://commons.wikimedia.org/wiki/File:Video-Game-Controller-Icon-IDV-edit.svg">Wikimedia Commons</a>, <a href="https://creativecommons.org/publicdomain/zero/1.0/">CC0 1.0</a>.</figcaption>
</figure>

## 1. Give the browser a drawing surface

The HTML `<canvas>` element is a rectangular drawing surface. JavaScript obtains a two-dimensional context and issues drawing commands. Its `width` and `height` attributes set the internal coordinate system; CSS can scale that surface to fit a phone or desktop without changing the game coordinates.

```html
<canvas id="game" width="640" height="360"
        aria-label="Game board: collect coins and avoid an obstacle"></canvas>
```

```js
const canvas = document.querySelector("#game");
const ctx = canvas.getContext("2d");
ctx.fillStyle = "#17252f";
ctx.fillRect(0, 0, canvas.width, canvas.height);
```

The example draws the player and board with simple shapes, so there are no image-loading or animation-sprite dependencies. In a larger game, a responsive CSS size may differ from the canvas's internal coordinate dimensions; account for that when translating pointer coordinates or rendering on high-density displays.

## 2. Separate state, update and drawing

Treat the game state as data: player position and speed, obstacle position, remaining coins and whether play has ended. An update step changes that state according to rules. A drawing step renders the current state. Keeping those jobs separate makes it easier to test the rules without confusing them with paint commands.

For a simple player, state might include `x`, `y` and a speed measured in pixels per second. A coin can store its centre and whether it has already been collected. Explicit state avoids trying to infer game logic from pixels already drawn on the canvas.

## 3. Build a frame loop with `requestAnimationFrame`

The browser's `requestAnimationFrame` schedules a callback near the next display refresh. Rather than choosing a fixed delay with `setInterval`, use the timestamp supplied by the browser to estimate elapsed time since the previous frame:

```js
function frame(now) {
  const dt = previousTime === null ? 0 : (now - previousTime) / 1000;
  previousTime = now;
  update(Math.min(dt, 0.05));
  draw();
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
```

The timestamp is in milliseconds, so dividing by 1,000 converts it to seconds. The small cap prevents a long pause—such as switching tabs—from producing one enormous movement step. It is a practical safeguard, not a substitute for a fixed-step simulation when a game needs deterministic physics.

Use units consistently. If speed is 220 pixels per second and `dt` is 0.016 seconds, displacement is about 3.52 pixels. Moving a fixed number of pixels every frame would make the game depend on the display's frame rate. With elapsed time, intended distance is approximately `speed × dt`.

## 4. Read input as a state, not a one-time nudge

Keyboard events occur when a key is pressed or released. For continuous movement, keep track of which keys are currently held, then inspect that set in each update. Listen for `keyup` on the window and clear held keys if the window loses focus; otherwise a key released outside the page can appear stuck.

Convert horizontal and vertical directions into components. If both axes are active, normalise the diagonal direction (multiply each component by approximately 0.707) so moving diagonally is not faster. On touch screens, provide visible movement buttons with accessible names; pointer-down starts movement and pointer-up or cancellation stops it. Avoid relying on hover or keyboard alone.

## 5. Make collision rules explicit

For two axis-aligned rectangles, overlap occurs when their horizontal intervals overlap and their vertical intervals overlap. For a circle and a rectangle, clamp the circle centre to the rectangle's nearest point and compare squared distance with squared radius. Squared distances avoid an unnecessary square root:

```js
const nearestX = Math.max(left, Math.min(circleX, right));
const nearestY = Math.max(top, Math.min(circleY, bottom));
const hit = (circleX - nearestX) ** 2 + (circleY - nearestY) ** 2 <= radius ** 2;
```

A collision check detects contact; the game still needs a response. This demo ends the round when the moving obstacle touches the player and ends with a win after all coins are collected. In a platform game, the response might instead prevent penetration or reverse velocity. Keep detection and response conceptually distinct.

## 6. Test behaviour, not just whether it draws

Try a short checklist after every change:

- Does the first frame render with no console error?
- Do arrow keys and W/A/S/D move the player in the expected direction?
- Does diagonal motion stay within the board and at the same speed as straight motion?
- Does movement stop after releasing keys, losing focus or ending a touch press?
- Do coins count once each, and does contact with the obstacle end play?
- Does the game remain usable after resizing, refreshing and restarting?
- Can a keyboard user reach every button and see focus? Does the status announce score and outcome to assistive technology?

Boundary tests matter: move against each edge, collide at a corner, press two directions together and change tabs during motion. Test with more than one browser and viewport when possible. If controls feel wrong, inspect state and units before adding complexity.

## 7. Make the experience accessible

A canvas has little semantic structure by itself. Add a concise accessible name and fallback text, then provide real HTML controls outside it. Give each touch button a clear accessible name and visible keyboard focus. Keep score and end-state messages in a text element with a polite live region, so important changes are not conveyed only by colour or motion. State the controls in text, and make buttons large enough to tap comfortably.

Do not make colour the only way to distinguish a coin from a hazard: shape, labels or a textual status can reinforce meaning. Respect reduced-motion preferences when decorative movement is optional; essential gameplay may need a pause or reduced-motion mode rather than simply disappearing. Accessibility is a design requirement to check, not a final coat of polish. The introductory demo adds labelled controls and textual status, but it is not a claim of full accessibility certification.

## 8. Grow the game in small steps

Once movement and collisions work, add one feature at a time: a start screen, increasing difficulty, sound with a mute control, levels or a saved best score. Before adding each feature, decide what state it introduces and how you will test it. Keep the demo small enough that its rules remain inspectable.

The central loop is simple: read input, advance state by elapsed time, resolve collisions, draw, and repeat. Understanding that loop gives beginners a foundation for exploring richer HTML5 games without pretending a handful of lines is a full engine.
