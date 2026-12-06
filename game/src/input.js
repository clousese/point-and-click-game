// input.js — one job: the mouse. Hover, cursor, inventory selection, and
// dispatching a click to the hotspot or button under it.

// The canvas is drawn at 1280x720 and shown at that size; mouse coordinates
// are scaled from the element's box into game coordinates.
function toGameCoords(canvas, clientX, clientY) {
  const r = canvas.getBoundingClientRect();
  return {
    x: (clientX - r.left) * (VIEW_W / r.width),
    y: (clientY - r.top) * (VIEW_H / r.height),
  };
}

function pointIn(x, y, box) {
  return x >= box.x && x < box.x + box.w && y >= box.y && y < box.y + box.h;
}

// The hotspot under a point, topmost first (later hotspots win ties).
function hotspotAt(x, y) {
  const list = SCENES[state.scene].hotspots;
  for (let i = list.length - 1; i >= 0; i--) {
    const h = list[i];
    if (h.visible && !h.visible()) continue;
    if (pointIn(x, y, h)) return h;
  }
  return null;
}

// The inventory slot under a point, or -1.
function slotAt(x, y) {
  if (y < INV_Y || y > INV_Y + INV_SLOT) return -1;
  for (let i = 0; i < INV_SLOTS; i++) {
    const sx = INV_X + i * (INV_SLOT + INV_GAP);
    if (x >= sx && x < sx + INV_SLOT) return i;
  }
  return -1;
}

// The one click entry point. The self-test drives the game through this
// same function, so a scripted playthrough tests the real click path.
function gameClick(x, y) {
  ensureAudio();
  // While the win overlay is up, only its Play again button answers.
  if (state.flags.won) {
    if (state.winButton && pointIn(x, y, state.winButton)) {
      clickSound();
      resetGame();
    }
    return;
  }
  // Inventory slots: pick an item up, or put it back down.
  const slot = slotAt(x, y);
  if (slot !== -1) {
    const id = state.inventory[slot];
    if (id) {
      state.selected = (state.selected === id) ? null : id;
      clickSound();
    }
    return;
  }
  // A click on the dialogue bar finishes the line (never skips the game).
  if (y >= DIALOGUE_Y) {
    if (!dialogueDone()) finishDialogue();
    return;
  }
  // Hotspots.
  const h = hotspotAt(x, y);
  if (!h) return;
  if (state.selected) {
    const used = h.onUse ? h.onUse(state.selected) : false;
    if (used) {
      state.selected = null;
      return;
    }
    thunkSound();
    say("Mira", useFailLine());
    state.selected = null;
    return;
  }
  if (h.onClick) h.onClick();
}

// Hover: what the cursor is over, for the pointer, labels and tooltips.
function gameHover(canvas, clientX, clientY) {
  const p = toGameCoords(canvas, clientX, clientY);
  state.hover = null;
  if (state.flags.won && state.winButton && pointIn(p.x, p.y, state.winButton)) {
    state.hover = { kind: "button" };
    canvas.style.cursor = "pointer";
    return;
  }
  const slot = slotAt(p.x, p.y);
  if (slot !== -1 && state.inventory[slot]) {
    state.hover = { kind: "item", id: state.inventory[slot], x: p.x, y: p.y };
    canvas.style.cursor = "pointer";
    return;
  }
  const h = hotspotAt(p.x, p.y);
  if (h && p.y < DIALOGUE_Y) {
    state.hover = { kind: "hotspot", id: h.id };
    canvas.style.cursor = "pointer";
    return;
  }
  canvas.style.cursor = "default";
}

function bindInput(canvas) {
  canvas.addEventListener("mousemove", function (e) {
    gameHover(canvas, e.clientX, e.clientY);
  });
  canvas.addEventListener("mouseleave", function () {
    state.hover = null;
    canvas.style.cursor = "default";
  });
  canvas.addEventListener("click", function (e) {
    const p = toGameCoords(canvas, e.clientX, e.clientY);
    gameClick(p.x, p.y);
  });
  // Keyboard: Escape puts the held item away, R restarts after winning.
  window.addEventListener("keydown", function (e) {
    if (e.key === "Escape") state.selected = null;
    if ((e.key === "r" || e.key === "R") && state.flags.won) resetGame();
  });
}
