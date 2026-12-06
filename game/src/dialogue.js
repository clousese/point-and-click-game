// dialogue.js — one job: the words. Every line the characters speak, including
// the lines that change because an NPC remembers what Mira did.

// ---- Miso, the cottage cat -----------------------------------------------
// She remembers being fed, and she remembers it in every scene she appears in.
function misoLine() {
  if (!state.flags.catFed) {
    return "Miso flicks her tail and stares hard at your supper. " +
      "She has decided the smoked fish is hers by right.";
  }
  return "Miso purrs so loud the rug hums. She will never forget " +
    "the keeper who shared her supper.";
}

// ---- Bram, the old fisherman on the cliff ---------------------------------
// He keeps a running memory: the cat, the door, the lamp. His greeting is
// never the same twice.
function bramLine() {
  const f = state.flags;
  if (f.lampLit) {
    return "Bram laughs into the wind. \"There she burns, keeper! " +
      "I knew your grandmother's light would not go out on your watch.\"";
  }
  if (!f.metBram) {
    state.flags.metBram = true;
    if (f.catFed) {
      return "Bram squints at you. \"Miso told me, in her way — you shared " +
        "your supper with her. A keeper who feeds a cat will feed a coast. " +
        "The great lamp needs a fresh wick and a flame, mind.\"";
    }
    return "Bram squints at you. \"Mira! Storm's coming in fast. " +
      "The great lamp needs a fresh wick and a flame — " +
      "and that old door's hinges haven't moved in years.\"";
  }
  if (f.doorOiled && !f.wickInstalled) {
    return "\"Door moves like a dream now. The lamp still wants " +
      "a wick, though — a burnt stub won't hold a flame.\"";
  }
  if (f.wickInstalled) {
    return "\"Wick's in! Now all she wants is a match. Go on, keeper — " +
      "I'll watch the sea from here.\"";
  }
  if (f.catFed) {
    return "\"Miso followed you out, did she? She only follows " +
      "keepers she trusts. The door, Mira — oil the hinges.\"";
  }
  return "\"The lamp, Mira. Wick and flame. And mind the door — " +
    "those hinges have rusted shut since your grandmother's day.\"";
}

// ---- Mira's own examine lines ---------------------------------------------
function examineLine(what) {
  const lines = {
    window: "Rain hammers the little window. Somewhere out there, ships are " +
      "feeling their way along a dark coast.",
    fireplace: "The fire is warm and the kettle sings, but a cottage fire " +
      "lights no ships. The great lamp is the one that matters.",
    sea: "The sea is grey iron tonight. Without the lamp, the rocks " +
      "below are just a rumour ships hear too late.",
    clouds: "Storm clouds pile up like wet wool. The lamp has to burn " +
      "before the worst of it arrives.",
    fence: "Your grandmother mended this fence every spring. " +
      "It has outlasted three storms and one very determined goat.",
    lens: "The great lens waits, patient as glass. It can throw a flame's " +
      "light twenty miles — if there is a flame to throw.",
    stairs: "The stairs wind down to the cliff door. Bram is out there, " +
      "rain or shine, watching the sea like it owes him money.",
    rug: "A rug your grandmother braided from old sailcloth. " +
      "One corner has come loose, and something glints underneath...",
  };
  return lines[what] || "Nothing new here.";
}

// ---- item-use failures -----------------------------------------------------
// A small rotating set, so a wrong combination still answers at once.
const USE_FAILS = [
  "That won't work here.",
  "No — the story wants something else.",
  "Mira shakes her head. Not like that.",
];
let failIndex = 0;

function useFailLine() {
  const line = USE_FAILS[failIndex % USE_FAILS.length];
  failIndex += 1;
  return line;
}
