// shots.js — one job: the four staged states the screenshots are taken from.
// Each preset puts the game in a real, reachable state — inventory earned the
// honest way — and leaves a dialogue line on screen. main.js applies one when
// the page opens with ?shot=N. Nothing here is reachable from a plain play.

// Shot 1 (the cover): the cottage, two objects in the pack, Mira mid-thought.
function shotCottage() {
  state.inventory = ["oil", "matches"];
  state.selected = null;
  say("Mira", "Rain on the roof, and the lamp upstairs is dark. " +
    "Matches, oil — and Miso eyeing my supper. Best get moving.");
  finishDialogue();
}

// Shot 2: the cliff, Bram remembering the fed cat, Miso on the fence.
function shotCliff() {
  state.scene = "cliff";
  state.inventory = ["oil", "wick"];
  state.flags.catFed = true;
  state.flags.keyFound = true;
  state.flags.chestOpen = true;
  say("Bram", "You fed Miso? That cat never forgets a kindness. " +
    "The lamp needs a fresh wick and a flame, mind.");
  finishDialogue();
}

// Shot 3: the lamp room, wick in, match in hand, the lamp about to catch.
function shotLamp() {
  state.scene = "lamp";
  state.inventory = ["oil", "matches"];
  state.selected = "matches";
  state.flags.catFed = true;
  state.flags.keyFound = true;
  state.flags.chestOpen = true;
  state.flags.doorOiled = true;
  state.flags.wickInstalled = true;
  say("Mira", "The wick is in and waiting. One match, and the dark gives way.");
  finishDialogue();
}

// Shot 4: the win — beam sweeping, overlay up, cat and keeper vindicated.
function shotWin() {
  state.scene = "lamp";
  state.inventory = ["oil", "matches"];
  state.flags.catFed = true;
  state.flags.keyFound = true;
  state.flags.chestOpen = true;
  state.flags.doorOiled = true;
  state.flags.wickInstalled = true;
  state.steps = 9;
  lightTheLamp(0);
  state.winAt = -2.0; // overlay already landed
  finishDialogue(); // the whole line shows, never mid-typewriter
}

const SHOTS = { 1: shotCottage, 2: shotCliff, 3: shotLamp, 4: shotWin };

function applyShot(n) {
  const fn = SHOTS[n];
  if (fn) fn();
}
