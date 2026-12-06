// scenes.js — one job: the three scenes and what every hotspot does.
// The puzzle chain: matches + oil + fish in the cottage, feed the cat to find
// the key, open the chest for the wick, oil the lighthouse door, then wick
// and matches light the great lamp. Bram remembers everything along the way.

// A hotspot: a rectangle to click, a marker point, a label, and what happens.
// onUse(selectedItem) runs when the player clicks while holding an item;
// onClick() runs on a plain click. Either may return nothing.
function hotspot(id, x, y, w, h, markerX, markerY, label, hooks) {
  return {
    id: id, x: x, y: y, w: w, h: h,
    markerX: markerX, markerY: markerY, label: label,
    visible: hooks.visible || null,
    onClick: hooks.onClick || null,
    onUse: hooks.onUse || null,
  };
}

// Going somewhere counts as a move.
function travelTo(sceneId, line, speaker) {
  state.scene = sceneId;
  state.selected = null;
  if (line) say(speaker || "Mira", line);
}

const SCENES = {
  cottage: {
    paint: drawCottage,
    hotspots: [
      hotspot("drawer", 300, 320, 170, 180, 385, 330, "Drawer", {
        onClick: function () {
          if (hasItem("matches")) {
            say("Mira", "The drawer is empty now, save for a smell of matches and sea air.");
            return;
          }
          giveItem("matches");
          state.steps += 1;
          pickupSound();
          say("Mira", "A box of matches, dry as bone. A keeper is never without them.");
        },
      }),
      hotspot("shelf", 540, 100, 220, 80, 650, 108, "Oil can", {
        onClick: function () {
          if (hasItem("oil")) {
            say("Mira", "The shelf holds only dust and an old candle stub now.");
            return;
          }
          giveItem("oil");
          state.steps += 1;
          pickupSound();
          say("Mira", "Lamp oil, half a can. Enough to coax the old door — and more.");
        },
      }),
      hotspot("table", 520, 380, 240, 140, 640, 388, "Smoked fish", {
        onClick: function () {
          if (hasItem("fish")) {
            say("Mira", "The plate is empty. Supper is decided, one way or another.");
            return;
          }
          giveItem("fish");
          state.steps += 1;
          pickupSound();
          say("Mira", "Smoked fish — my supper. Though Miso seems to think it is hers.");
        },
      }),
      hotspot("cat", 590, 500, 130, 70, 640, 500, "Miso the cat", {
        onClick: function () { say("Miso", misoLine()); },
        onUse: function (item) {
          if (item === "fish") {
            takeItem("fish");
            state.flags.catFed = true;
            state.steps += 1;
            pickupSound();
            say("Miso", "Miso eats every flake, purrs like a small engine — " +
              "and kneads the rug with her paws. Something glints underneath!");
            return true;
          }
          return false;
        },
      }),
      hotspot("rug", 500, 520, 300, 55, 770, 522, "Loose rug", {
        visible: function () { return state.flags.catFed && !state.flags.keyFound; },
        onClick: function () {
          giveItem("key");
          state.flags.keyFound = true;
          state.steps += 1;
          pickupSound();
          say("Mira", "A brass key, warm from the cat's paws. " +
            "Grandmother hid it under the rug — the sea chest's key, surely.");
        },
      }),
      hotspot("chest", 850, 440, 160, 90, 930, 442, "Sea chest", {
        onClick: function () {
          if (state.flags.chestOpen) {
            say("Mira", "The chest stands open. It gave up its one treasure already.");
            return;
          }
          say("Mira", "The old sea chest, locked tight. The brass key would fit this — if I had it.");
        },
        onUse: function (item) {
          if (item === "key" && !state.flags.chestOpen) {
            takeItem("key");
            state.flags.chestOpen = true;
            state.steps += 1;
            giveItem("wick");
            pickupSound();
            say("Mira", "The key turns! Inside, wrapped in sailcloth: a spare wick, " +
              "fresh and dry. The great lamp can burn again.");
            return true;
          }
          return false;
        },
      }),
      hotspot("door", 1060, 150, 140, 350, 1130, 160, "Door to the cliff", {
        onClick: function () {
          travelTo("cliff",
            "Wind, rain, and the lighthouse standing over it all. Bram is out on the path, as always.");
        },
      }),
      hotspot("window", 80, 110, 170, 180, 165, 270, "Window", {
        onClick: function () { say("Mira", examineLine("window")); },
      }),
      hotspot("fireplace", 60, 330, 170, 230, 145, 340, "Fireplace", {
        onClick: function () { say("Mira", examineLine("fireplace")); },
      }),
    ],
  },

  cliff: {
    paint: drawCliff,
    hotspots: [
      hotspot("bram", 270, 250, 150, 250, 330, 258, "Bram the fisherman", {
        onClick: function () {
          clickSound();
          say("Bram", bramLine());
        },
      }),
      hotspot("door", 940, 410, 80, 90, 980, 412, "Lighthouse door", {
        onClick: function () {
          if (!state.flags.doorOiled) {
            say("Mira", "The lighthouse door won't budge — the hinges have rusted shut. " +
              "Oil would free them.");
            return;
          }
          travelTo("lamp",
            "Up the winding stair, and there it is: the great lamp, dark and waiting.");
        },
        onUse: function (item) {
          if (item === "oil" && !state.flags.doorOiled) {
            state.flags.doorOiled = true;
            state.steps += 1;
            clickSound();
            say("Mira", "Oil on the hinges — the door groans, then swings. " +
              "The way up is open.");
            return true;
          }
          return false;
        },
      }),
      hotspot("cat2", 430, 400, 90, 70, 470, 402, "Miso", {
        visible: function () { return state.flags.catFed; },
        onClick: function () {
          say("Miso", "Miso followed you out into the rain. She sits on the fence, " +
            "drying her paws with great dignity. She is proud of you.");
        },
      }),
      hotspot("sea", 60, 470, 500, 126, 300, 478, "The sea", {
        onClick: function () { say("Mira", examineLine("sea")); },
      }),
      hotspot("clouds", 0, 46, 1280, 160, 640, 60, "Storm clouds", {
        onClick: function () { say("Mira", examineLine("clouds")); },
      }),
      hotspot("fence", 60, 420, 440, 60, 280, 424, "Fence", {
        onClick: function () { say("Mira", examineLine("fence")); },
      }),
    ],
  },

  lamp: {
    paint: drawLampRoom,
    hotspots: [
      hotspot("lamp", 540, 300, 200, 180, 640, 300, "The great lamp", {
        onClick: function () {
          if (state.flags.lampLit) {
            say("Mira", "The great lamp burns steady. Twenty miles of dark water, " +
              "and every ship in it can see us now.");
            return;
          }
          if (!state.flags.wickInstalled) {
            say("Mira", "The great lamp is cold. Its wick is a burnt stub — " +
              "no flame will hold on that. It needs a fresh wick.");
            return;
          }
          say("Mira", "The wick is in and waiting. One match, and the dark gives way.");
        },
        onUse: function (item) {
          if (item === "wick" && !state.flags.wickInstalled) {
            takeItem("wick");
            state.flags.wickInstalled = true;
            state.steps += 1;
            clickSound();
            say("Mira", "The spare wick slides into place, trim and true. " +
              "Now — a flame.");
            return true;
          }
          if (item === "matches" && state.flags.wickInstalled && !state.flags.lampLit) {
            state.steps += 1;
            lampSound();
            lightTheLamp(gameTime);
            return true;
          }
          return false;
        },
      }),
      hotspot("lens", 520, 110, 240, 200, 640, 116, "The great lens", {
        onClick: function () { say("Mira", examineLine("lens")); },
      }),
      hotspot("window2", 90, 90, 260, 260, 220, 330, "Round window", {
        onClick: function () { say("Mira", examineLine("window")); },
      }),
      hotspot("stairs", 1000, 420, 200, 176, 1100, 426, "Stairs down", {
        onClick: function () {
          travelTo("cliff", "Back down to the cliff. The rain has not let up one bit.");
        },
      }),
    ],
  },
};
