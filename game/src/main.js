// main.js — one job: start the game and keep it running.
// Boots the canvas, runs the frame loop, applies ?shot=N presets, and drives
// the ?selftest=1 playthrough that clicks the whole puzzle chain for real.

// Seconds since the page loaded; scenes read it for animation and the win time.
let gameTime = 0;

function startGame() {
  const canvas = document.getElementById("game");
  const ctx = canvas.getContext("2d");
  canvas.width = VIEW_W;
  canvas.height = VIEW_H;
  window.__gameCtx = ctx; // test hook: lets the self-test paint one frame
  bindInput(canvas);

  const params = new URLSearchParams(window.location.search);
  const shot = parseInt(params.get("shot") || "0", 10);
  if (shot) {
    applyShot(shot);
  } else {
    say("Mira", "Rain on the roof, and the lamp upstairs is dark. Best get moving.");
  }

  let last = performance.now();
  function frame(now) {
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    gameTime += dt;
    drawFrame(ctx, gameTime, dt);
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);

  if (params.get("selftest") === "1") runSelfTest();
}

// ---- self-test --------------------------------------------------------------
// Clicks the whole puzzle chain through gameClick, the same entry point the
// mouse uses, then reports PASS or FAIL into the page for headless checking.
function runSelfTest() {
  const results = [];
  function check(name, ok) {
    results.push((ok ? "PASS " : "FAIL ") + name);
  }
  // Give the page a beat to paint once, then run the chain.
  setTimeout(function () {
    try {
      gameClick(385, 366);   // drawer -> matches
      check("drawer gives matches", hasItem("matches"));
      gameClick(650, 140);   // shelf -> oil
      check("shelf gives oil", hasItem("oil"));
      gameClick(640, 424);   // table -> fish
      check("table gives fish", hasItem("fish"));
      gameClick(16 + 2 * (INV_SLOT + INV_GAP) + 20, INV_Y + 20); // select fish
      check("fish selected", state.selected === "fish");
      gameClick(640, 530);   // give fish to Miso
      check("cat fed", state.flags.catFed === true);
      gameClick(770, 540);   // rug -> key
      check("rug gives key", hasItem("key"));
      // select the key (inventory order: matches, oil, key)
      gameClick(16 + 2 * (INV_SLOT + INV_GAP) + 20, INV_Y + 20);
      check("key selected", state.selected === "key");
      gameClick(930, 480);   // key on chest -> wick
      check("chest opens with wick", state.flags.chestOpen && hasItem("wick"));
      gameClick(1130, 330);  // door -> cliff
      check("travel to cliff", state.scene === "cliff");
      gameClick(330, 350);   // talk to Bram: he should remember the fed cat
      check("bram remembers cat", state.dialogue.text.indexOf("Miso") !== -1);
      // select the oil (inventory order: matches, oil, wick)
      gameClick(16 + 1 * (INV_SLOT + INV_GAP) + 20, INV_Y + 20);
      check("oil selected", state.selected === "oil");
      gameClick(980, 460);   // oil on lighthouse door
      check("door oiled", state.flags.doorOiled === true);
      gameClick(980, 460);   // door -> lamp room
      check("travel to lamp room", state.scene === "lamp");
      // select the wick (inventory order: matches, oil, wick)
      gameClick(16 + 2 * (INV_SLOT + INV_GAP) + 20, INV_Y + 20);
      check("wick selected", state.selected === "wick");
      gameClick(640, 380);   // wick into lamp
      check("wick installed", state.flags.wickInstalled === true);
      // select the matches (inventory order: matches, oil)
      gameClick(16 + 0 * (INV_SLOT + INV_GAP) + 20, INV_Y + 20);
      check("matches selected", state.selected === "matches");
      gameClick(640, 380);   // matches on lamp
      check("lamp lit", state.flags.lampLit === true);
      check("win state", state.flags.won === true);
    } catch (e) {
      results.push("FAIL exception: " + e.message);
    }
    // The win overlay lands a second after the lamp catches. Force the clock
    // past that beat, paint one frame by hand (so the test never depends on
    // how fast the browser schedules animation frames), then click Play again.
    setTimeout(function () {
      try {
        gameTime = state.winAt + 2;
        drawFrame(window.__gameCtx, gameTime, 0.016);
        check("win overlay button exists", !!state.winButton);
        gameClick(640, 450); // Play again
        check("restart resets scene", state.scene === "cottage");
        check("restart empties pack", state.inventory.length === 0);
        check("restart clears flags", state.flags.lampLit === false);
      } catch (e) {
        results.push("FAIL exception: " + e.message);
      }
      finishSelfTest(results);
    }, 1200);
  }, 600);
}

function finishSelfTest(results) {
    const failed = results.filter(function (r) { return r.indexOf("FAIL") === 0; });
    const verdict = failed.length === 0
      ? "SELFTEST PASS (" + results.length + " checks)"
      : "SELFTEST FAIL (" + failed.length + " of " + results.length + ")";
    document.title = verdict;
    const el = document.getElementById("selftest");
    if (el) el.textContent = verdict + " | " + results.join(" | ");
    // Also leave the verdict on the console for headless log capture.
    console.log(verdict);
    console.log(results.join("\n"));
}

window.addEventListener("DOMContentLoaded", startGame);
