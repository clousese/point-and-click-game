// state.js — one job: the game's mutable state, the inventory, and the flags
// the story remembers. Every puzzle step and every NPC memory lives here.

// The five things Mira can carry. Each has a name and a short label for the
// inventory strip; render.js draws the little icon for each id.
const ITEMS = {
  matches: { name: "Matches", short: "Matches" },
  oil:     { name: "Oil Can", short: "Oil Can" },
  fish:    { name: "Smoked Fish", short: "Smoked Fish" },
  key:     { name: "Brass Key", short: "Brass Key" },
  wick:    { name: "Spare Wick", short: "Spare Wick" },
};

// A fresh game: Mira in her cottage, lamp dark, storm coming, nothing carried.
function newState() {
  return {
    scene: "cottage",       // cottage | cliff | lamp
    inventory: [],          // item ids, in pickup order
    selected: null,         // item id the player is holding up to use, or null
    flags: {
      metBram: false,       // Bram has been spoken to at least once
      catFed: false,        // Miso got the smoked fish
      keyFound: false,      // the brass key under the rug is revealed
      chestOpen: false,     // the old sea chest stands open
      doorOiled: false,     // the lighthouse door hinges are oiled
      wickInstalled: false, // the spare wick sits in the great lamp
      lampLit: false,       // the great lamp burns
      won: false,           // the win overlay is up
    },
    dialogue: { speaker: "", text: "", shown: 0 }, // typewriter state
    objective: "Light the great lamp before the storm hits.",
    steps: 0,               // clicks that changed something, shown at the win
    winAt: 0,               // time (seconds) the lamp was lit
  };
}

// The one live state object; main.js reads it, input.js and scenes.js change it.
let state = newState();

// ---- inventory helpers ----------------------------------------------------
function hasItem(id) { return state.inventory.indexOf(id) !== -1; }

function giveItem(id) {
  if (!hasItem(id)) {
    state.inventory.push(id);
    return true;
  }
  return false;
}

function takeItem(id) {
  const i = state.inventory.indexOf(id);
  if (i !== -1) {
    state.inventory.splice(i, 1);
    if (state.selected === id) state.selected = null;
    return true;
  }
  return false;
}

// ---- dialogue -------------------------------------------------------------
// Put a line in the dialogue bar; the typewriter in render.js reveals it.
function say(speaker, text) {
  state.dialogue = { speaker: speaker, text: text, shown: 0 };
}

// True once the whole line is on screen (a click then advances, never skips).
function dialogueDone() {
  return state.dialogue.shown >= state.dialogue.text.length;
}

function finishDialogue() {
  state.dialogue.shown = state.dialogue.text.length;
}

// ---- win ------------------------------------------------------------------
function lightTheLamp(t) {
  state.flags.lampLit = true;
  state.flags.won = true;
  state.winAt = t;
  state.objective = "The light is lit. The coast is safe tonight.";
  say("Mira", "There she burns! Every ship for miles will see her now.");
}

// ---- reset ----------------------------------------------------------------
function resetGame() {
  const keep = state.dialogue;
  state = newState();
  state.dialogue = keep;
  say("Mira", "Rain on the roof, and the lamp upstairs is dark. Best get moving.");
}
