// render.js — one job: everything the player sees, drawn on one canvas.
// Painted scenes, characters readable by silhouette, hotspot markers,
// the inventory strip, the dialogue bar, and the win overlay. No images:
// every pixel is drawn in code.

// ---- small drawing helpers -------------------------------------------------
function rr(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

function ellipse(ctx, x, y, rx, ry) {
  ctx.beginPath();
  ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
  ctx.fill();
}

function wrapText(ctx, text, maxW) {
  const words = text.split(" ");
  const lines = [];
  let line = "";
  for (const w of words) {
    const test = line ? line + " " + w : w;
    if (ctx.measureText(test).width > maxW && line) {
      lines.push(line);
      line = w;
    } else {
      line = test;
    }
  }
  if (line) lines.push(line);
  return lines;
}

// A four-point sparkle, the mark of something usable.
function sparkle(ctx, x, y, r, alpha) {
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.fillStyle = PALETTE.accent;
  ctx.beginPath();
  ctx.moveTo(x, y - r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.quadraticCurveTo(x, y, x, y + r);
  ctx.quadraticCurveTo(x, y, x - r, y);
  ctx.quadraticCurveTo(x, y, x, y - r);
  ctx.fill();
  ctx.restore();
}

// ---- characters (silhouette first: coat, scarf, beard, tail) ---------------
function drawMira(ctx, x, y, s) {
  // Standing keeper: teal coat, red scarf, dark bun. Faces right.
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);
  // coat (a bell shape, her clearest silhouette)
  ctx.fillStyle = PALETTE.miraCoat;
  ctx.beginPath();
  ctx.moveTo(-16, -58);
  ctx.quadraticCurveTo(0, -66, 16, -58);
  ctx.lineTo(24, 18);
  ctx.quadraticCurveTo(0, 26, -24, 18);
  ctx.closePath();
  ctx.fill();
  // coat hem stripe
  ctx.fillStyle = "#265a55";
  ctx.fillRect(-24, 10, 48, 8);
  // legs
  ctx.fillStyle = "#2b2118";
  ctx.fillRect(-12, 20, 9, 26);
  ctx.fillRect(4, 20, 9, 26);
  // boots
  ctx.fillStyle = "#1d150e";
  ctx.fillRect(-14, 42, 12, 8);
  ctx.fillRect(3, 42, 12, 8);
  // head
  ctx.fillStyle = PALETTE.miraSkin;
  ellipse(ctx, 0, -72, 13, 14);
  // hair + bun
  ctx.fillStyle = PALETTE.miraHair;
  ctx.beginPath();
  ctx.arc(0, -76, 14, Math.PI, 0);
  ctx.fill();
  ellipse(ctx, 0, -88, 7, 7);
  // red scarf, flying a little in the wind
  ctx.fillStyle = PALETTE.miraScarf;
  ctx.beginPath();
  ctx.moveTo(-13, -58);
  ctx.lineTo(13, -58);
  ctx.lineTo(11, -48);
  ctx.lineTo(-11, -48);
  ctx.closePath();
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(10, -54);
  ctx.quadraticCurveTo(30, -50, 38, -40);
  ctx.lineTo(34, -32);
  ctx.quadraticCurveTo(18, -40, 8, -46);
  ctx.closePath();
  ctx.fill();
  // arm reaching out
  ctx.strokeStyle = PALETTE.miraCoat;
  ctx.lineWidth = 7;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(10, -44);
  ctx.lineTo(26, -28);
  ctx.stroke();
  ctx.restore();
}

function drawBram(ctx, x, y, s) {
  // Old fisherman: bulky yellow oilskin, white beard, flat cap. Faces left.
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);
  // oilskin coat
  ctx.fillStyle = PALETTE.bramCoat;
  ctx.beginPath();
  ctx.moveTo(-20, -62);
  ctx.quadraticCurveTo(0, -70, 20, -62);
  ctx.lineTo(28, 16);
  ctx.quadraticCurveTo(0, 26, -28, 16);
  ctx.closePath();
  ctx.fill();
  // coat buttons
  ctx.fillStyle = "#8a6414";
  ellipse(ctx, 0, -40, 3, 3);
  ellipse(ctx, 0, -22, 3, 3);
  ellipse(ctx, 0, -4, 3, 3);
  // legs + boots
  ctx.fillStyle = "#3a2c1c";
  ctx.fillRect(-13, 20, 10, 24);
  ctx.fillRect(4, 20, 10, 24);
  ctx.fillStyle = "#241a10";
  ctx.fillRect(-15, 40, 13, 8);
  ctx.fillRect(3, 40, 13, 8);
  // head
  ctx.fillStyle = PALETTE.bramSkin;
  ellipse(ctx, 0, -76, 14, 14);
  // white beard, his clearest silhouette
  ctx.fillStyle = PALETTE.bramBeard;
  ctx.beginPath();
  ctx.moveTo(-13, -72);
  ctx.quadraticCurveTo(0, -52, 13, -72);
  ctx.quadraticCurveTo(8, -58, 0, -56);
  ctx.quadraticCurveTo(-8, -58, -13, -72);
  ctx.closePath();
  ctx.fill();
  // cap
  ctx.fillStyle = "#4a3b28";
  ctx.beginPath();
  ctx.arc(0, -84, 14, Math.PI, 0);
  ctx.fill();
  ctx.fillRect(-16, -86, 32, 4);
  // pipe
  ctx.strokeStyle = "#5a3a1a";
  ctx.lineWidth = 4;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(-10, -66);
  ctx.lineTo(-24, -60);
  ctx.stroke();
  // arm resting on a stick
  ctx.strokeStyle = PALETTE.bramCoat;
  ctx.lineWidth = 8;
  ctx.beginPath();
  ctx.moveTo(-14, -46);
  ctx.lineTo(-30, -6);
  ctx.stroke();
  ctx.strokeStyle = "#6b4a26";
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(-30, -6);
  ctx.lineTo(-30, 44);
  ctx.stroke();
  ctx.restore();
}

function drawMiso(ctx, x, y, s, pose) {
  // Orange cat: curled loaf on the rug, or sitting tall on the fence.
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);
  ctx.fillStyle = PALETTE.misoFur;
  if (pose === "sit") {
    // sitting cat: upright body, tail curled round
    ctx.beginPath();
    ctx.moveTo(-16, 20);
    ctx.quadraticCurveTo(-20, -18, 0, -22);
    ctx.quadraticCurveTo(20, -18, 16, 20);
    ctx.quadraticCurveTo(0, 26, -16, 20);
    ctx.fill();
    // tail
    ctx.strokeStyle = PALETTE.misoFurDark;
    ctx.lineWidth = 6;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(14, 18);
    ctx.quadraticCurveTo(30, 20, 28, 4);
    ctx.stroke();
    // head + ears
    ellipse(ctx, 0, -30, 13, 12);
    ctx.beginPath();
    ctx.moveTo(-11, -38);
    ctx.lineTo(-8, -50);
    ctx.lineTo(-2, -40);
    ctx.closePath();
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(11, -38);
    ctx.lineTo(8, -50);
    ctx.lineTo(2, -40);
    ctx.closePath();
    ctx.fill();
  } else {
    // curled loaf: one smooth mound, tail wrapped round the front
    ctx.beginPath();
    ctx.moveTo(-30, 12);
    ctx.quadraticCurveTo(-30, -14, 0, -16);
    ctx.quadraticCurveTo(30, -14, 30, 12);
    ctx.quadraticCurveTo(0, 20, -30, 12);
    ctx.fill();
    ctx.strokeStyle = PALETTE.misoFurDark;
    ctx.lineWidth = 7;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(26, 10);
    ctx.quadraticCurveTo(34, -2, 18, -8);
    ctx.stroke();
    // head resting on paws
    ellipse(ctx, -16, -12, 12, 10);
    ctx.beginPath();
    ctx.moveTo(-26, -18);
    ctx.lineTo(-23, -28);
    ctx.lineTo(-17, -20);
    ctx.closePath();
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(-8, -20);
    ctx.lineTo(-5, -30);
    ctx.lineTo(0, -21);
    ctx.closePath();
    ctx.fill();
  }
  // stripes
  ctx.strokeStyle = PALETTE.misoFurDark;
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(-6, -14);
  ctx.lineTo(-4, -6);
  ctx.moveTo(4, -14);
  ctx.lineTo(6, -6);
  ctx.stroke();
  ctx.restore();
}

// ---- inventory icons (drawn, never loaded) ---------------------------------
function drawItemIcon(ctx, id, x, y, size) {
  const u = size / 64;
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(u, u);
  if (id === "matches") {
    ctx.fillStyle = "#a93226";
    rr(ctx, 12, 22, 40, 26, 4);
    ctx.fill();
    ctx.fillStyle = "#f4ead8";
    ctx.fillRect(12, 22, 40, 8);
    ctx.strokeStyle = "#f4ead8";
    ctx.lineWidth = 3;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(22, 34);
    ctx.lineTo(30, 16);
    ctx.moveTo(32, 34);
    ctx.lineTo(40, 16);
    ctx.moveTo(42, 34);
    ctx.lineTo(50, 16);
    ctx.stroke();
    ctx.fillStyle = PALETTE.fireCore;
    ellipse(ctx, 30, 14, 3, 3);
    ellipse(ctx, 40, 14, 3, 3);
    ellipse(ctx, 50, 14, 3, 3);
  } else if (id === "oil") {
    ctx.fillStyle = "#2e7d32";
    rr(ctx, 14, 20, 30, 28, 5);
    ctx.fill();
    ctx.fillStyle = "#1b5e20";
    ctx.fillRect(14, 20, 30, 6);
    ctx.fillStyle = "#c8a24a";
    ctx.beginPath();
    ctx.moveTo(40, 24);
    ctx.lineTo(54, 12);
    ctx.lineTo(56, 18);
    ctx.lineTo(44, 30);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = "#f4ead8";
    ellipse(ctx, 29, 34, 8, 6);
    ctx.fillStyle = "#2e7d32";
    ctx.font = "bold 9px sans-serif";
    ctx.textAlign = "center";
    ctx.fillText("OIL", 29, 37);
  } else if (id === "fish") {
    ctx.fillStyle = "#c0c8d0";
    ctx.beginPath();
    ctx.moveTo(8, 32);
    ctx.quadraticCurveTo(28, 14, 46, 32);
    ctx.quadraticCurveTo(28, 50, 8, 32);
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(46, 32);
    ctx.lineTo(58, 22);
    ctx.lineTo(58, 42);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = "#5a6b7a";
    ellipse(ctx, 18, 29, 2, 2);
    ctx.strokeStyle = "#8a97a3";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(28, 20);
    ctx.lineTo(28, 44);
    ctx.moveTo(36, 22);
    ctx.lineTo(36, 42);
    ctx.stroke();
  } else if (id === "key") {
    ctx.strokeStyle = "#d9a441";
    ctx.lineWidth = 5;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.arc(22, 32, 10, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(32, 32);
    ctx.lineTo(54, 32);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(46, 32);
    ctx.lineTo(46, 42);
    ctx.moveTo(53, 32);
    ctx.lineTo(53, 40);
    ctx.stroke();
  } else if (id === "wick") {
    ctx.strokeStyle = "#e8dcc0";
    ctx.lineWidth = 6;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.arc(32, 32, 16, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(32, 32, 8, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(46, 26);
    ctx.quadraticCurveTo(56, 14, 52, 8);
    ctx.stroke();
  }
  ctx.restore();
}

// ---- scene painters ---------------------------------------------------------
function drawCottage(ctx, t) {
  // wall + floor
  const wall = ctx.createLinearGradient(0, 0, 0, SCENE_H);
  wall.addColorStop(0, PALETTE.wallWarm);
  wall.addColorStop(1, PALETTE.wallWarmDark);
  ctx.fillStyle = wall;
  ctx.fillRect(0, 0, VIEW_W, SCENE_H);
  ctx.fillStyle = PALETTE.floorWood;
  ctx.fillRect(0, 470, VIEW_W, SCENE_H - 470);
  ctx.strokeStyle = PALETTE.floorWoodDark;
  ctx.lineWidth = 2;
  for (let y = 490; y < SCENE_H; y += 22) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(VIEW_W, y);
    ctx.stroke();
  }
  // window with rain
  ctx.fillStyle = "#101c30";
  ctx.fillRect(80, 110, 170, 180);
  ctx.strokeStyle = "#8a6f4d";
  ctx.lineWidth = 8;
  ctx.strokeRect(80, 110, 170, 180);
  ctx.strokeStyle = "rgba(180,200,230,0.7)";
  ctx.lineWidth = 2;
  for (let i = 0; i < 9; i++) {
    const rx = 95 + i * 18 + ((t * 30 + i * 47) % 12);
    const ry = 120 + ((t * 220 + i * 61) % 160);
    ctx.beginPath();
    ctx.moveTo(rx, ry);
    ctx.lineTo(rx - 4, ry + 14);
    ctx.stroke();
  }
  ctx.strokeStyle = "#8a6f4d";
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(165, 110);
  ctx.lineTo(165, 290);
  ctx.moveTo(80, 200);
  ctx.lineTo(250, 200);
  ctx.stroke();
  // fireplace, left, with a living fire
  ctx.fillStyle = "#4a3428";
  ctx.fillRect(60, 330, 170, 230);
  ctx.fillStyle = "#241812";
  ctx.fillRect(85, 420, 120, 140);
  const flick = Math.sin(t * 9) * 6 + Math.sin(t * 23) * 3;
  ctx.fillStyle = PALETTE.fireGlow;
  ctx.beginPath();
  ctx.moveTo(115, 555);
  ctx.quadraticCurveTo(125, 500 + flick, 145, 470 + flick);
  ctx.quadraticCurveTo(165, 500 + flick, 175, 555);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = PALETTE.fireCore;
  ctx.beginPath();
  ctx.moveTo(130, 555);
  ctx.quadraticCurveTo(138, 515 + flick, 145, 500 + flick);
  ctx.quadraticCurveTo(152, 515 + flick, 160, 555);
  ctx.closePath();
  ctx.fill();
  // warm light spilling from the fire
  const glow = ctx.createRadialGradient(145, 480, 10, 145, 480, 260);
  glow.addColorStop(0, "rgba(255,150,60,0.20)");
  glow.addColorStop(1, "rgba(255,150,60,0)");
  ctx.fillStyle = glow;
  ctx.fillRect(0, 300, 420, 296);
  // dresser with drawer
  ctx.fillStyle = "#5d3a1e";
  ctx.fillRect(300, 320, 170, 180);
  ctx.fillStyle = "#7a4e28";
  ctx.fillRect(312, 336, 146, 60);
  ctx.fillRect(312, 408, 146, 60);
  ctx.fillStyle = "#d9a441";
  ellipse(ctx, 385, 366, 8, 6);
  ellipse(ctx, 385, 438, 8, 6);
  // shelf with the oil can
  ctx.fillStyle = "#5d3a1e";
  ctx.fillRect(540, 168, 220, 12);
  ctx.fillStyle = "#2e7d32";
  rr(ctx, 610, 118, 46, 50, 6);
  ctx.fill();
  ctx.fillStyle = "#c8a24a";
  ctx.beginPath();
  ctx.moveTo(650, 126);
  ctx.lineTo(668, 108);
  ctx.lineTo(672, 116);
  ctx.lineTo(656, 132);
  ctx.closePath();
  ctx.fill();
  // table with the smoked fish
  ctx.fillStyle = "#5d3a1e";
  ctx.fillRect(520, 430, 240, 16);
  ctx.fillRect(540, 446, 14, 74);
  ctx.fillRect(726, 446, 14, 74);
  ctx.fillStyle = "#e8e2d4";
  ellipse(ctx, 640, 424, 52, 12);
  drawItemIcon(ctx, "fish", 612, 392, 56);
  // rug (loose corner when the cat has been fed)
  ctx.fillStyle = "#8a2f2f";
  rr(ctx, 500, 520, 300, 55, 8);
  ctx.fill();
  ctx.strokeStyle = "#d9a441";
  ctx.lineWidth = 3;
  ctx.strokeRect(514, 530, 272, 35);
  if (state.flags.catFed && !state.flags.keyFound) {
    ctx.fillStyle = "#d9a441";
    ctx.beginPath();
    ctx.moveTo(760, 520);
    ctx.lineTo(790, 528);
    ctx.lineTo(760, 540);
    ctx.closePath();
    ctx.fill();
  }
  // sea chest, open once unlocked
  ctx.fillStyle = "#4a2c14";
  rr(ctx, 850, 440, 160, 90, 8);
  ctx.fill();
  ctx.fillStyle = "#6b4423";
  ctx.fillRect(850, 440, 160, 18);
  if (state.flags.chestOpen) {
    ctx.fillStyle = "#3a2210";
    ctx.fillRect(862, 452, 136, 66);
    ctx.save();
    ctx.translate(930, 440);
    ctx.rotate(-0.5);
    ctx.fillStyle = "#6b4423";
    ctx.fillRect(-80, -34, 160, 30);
    ctx.restore();
  } else {
    ctx.fillStyle = "#d9a441";
    ctx.fillRect(922, 452, 16, 22);
  }
  // door to the cliff
  ctx.fillStyle = "#4a2c14";
  ctx.fillRect(1060, 150, 140, 350);
  ctx.strokeStyle = "#2e1c0c";
  ctx.lineWidth = 3;
  ctx.strokeRect(1072, 164, 116, 322);
  ctx.fillStyle = "#d9a441";
  ellipse(ctx, 1178, 330, 7, 7);
  // Mira, the keeper, standing by the table
  drawMira(ctx, 830, 470, 1.5);
  // Miso curled on the rug
  drawMiso(ctx, 640, 540, 1.1, "loaf");
}

function drawCliff(ctx, t) {
  // storm sky
  const sky = ctx.createLinearGradient(0, 0, 0, 420);
  sky.addColorStop(0, PALETTE.skyStormTop);
  sky.addColorStop(0.6, PALETTE.skyStormMid);
  sky.addColorStop(1, PALETTE.skyStormLow);
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, VIEW_W, 420);
  // drifting storm clouds
  ctx.fillStyle = "rgba(20,26,44,0.85)";
  for (let i = 0; i < 5; i++) {
    const cx = ((i * 340 - t * 14) % 1400 + 1400) % 1400 - 60;
    ellipse(ctx, cx, 70 + i * 26, 150, 30);
    ellipse(ctx, cx + 90, 82 + i * 26, 110, 24);
  }
  // sea, rolling
  ctx.fillStyle = PALETTE.seaDeep;
  ctx.fillRect(0, 400, VIEW_W, SCENE_H - 400);
  ctx.strokeStyle = PALETTE.seaLight;
  ctx.lineWidth = 3;
  for (let i = 0; i < 6; i++) {
    const wy = 430 + i * 26;
    ctx.beginPath();
    for (let x = 0; x <= VIEW_W; x += 20) {
      const yy = wy + Math.sin(x * 0.02 + t * 1.4 + i * 1.7) * 5;
      if (x === 0) ctx.moveTo(x, yy);
      else ctx.lineTo(x, yy);
    }
    ctx.stroke();
  }
  // rocks
  ctx.fillStyle = "#2c3542";
  ctx.beginPath();
  ctx.moveTo(0, 596);
  ctx.lineTo(0, 520);
  ctx.lineTo(90, 470);
  ctx.lineTo(190, 540);
  ctx.lineTo(260, 596);
  ctx.closePath();
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(1080, 596);
  ctx.lineTo(1120, 500);
  ctx.lineTo(1210, 470);
  ctx.lineTo(1280, 530);
  ctx.lineTo(1280, 596);
  ctx.closePath();
  ctx.fill();
  // path
  ctx.fillStyle = "#5a4a36";
  ctx.beginPath();
  ctx.moveTo(120, 596);
  ctx.lineTo(420, 430);
  ctx.lineTo(900, 430);
  ctx.lineTo(1120, 596);
  ctx.closePath();
  ctx.fill();
  // lighthouse tower, red and white bands, lamp room on top
  ctx.fillStyle = PALETTE.towerWhite;
  ctx.beginPath();
  ctx.moveTo(900, 500);
  ctx.lineTo(920, 120);
  ctx.lineTo(1040, 120);
  ctx.lineTo(1060, 500);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = PALETTE.towerRed;
  ctx.fillRect(912, 300, 136, 46);
  ctx.fillRect(906, 400, 148, 40);
  // lamp room
  ctx.fillStyle = "#2c3542";
  ctx.fillRect(906, 66, 148, 56);
  ctx.fillStyle = state.flags.lampLit ? PALETTE.lampGlow : "#3a4a5e";
  ctx.fillRect(918, 74, 124, 40);
  if (state.flags.lampLit) {
    const lg = ctx.createRadialGradient(980, 94, 6, 980, 94, 180);
    lg.addColorStop(0, "rgba(255,233,168,0.55)");
    lg.addColorStop(1, "rgba(255,233,168,0)");
    ctx.fillStyle = lg;
    ctx.fillRect(780, 0, 400, 280);
  }
  ctx.fillStyle = "#1c2438";
  ctx.beginPath();
  ctx.moveTo(900, 66);
  ctx.lineTo(980, 34);
  ctx.lineTo(1060, 66);
  ctx.closePath();
  ctx.fill();
  // lighthouse door at the base
  ctx.fillStyle = state.flags.doorOiled ? "#6b4423" : "#3a2c1c";
  ctx.fillRect(946, 420, 68, 80);
  ctx.strokeStyle = "#241a10";
  ctx.lineWidth = 3;
  ctx.strokeRect(946, 420, 68, 80);
  ctx.fillStyle = "#d9a441";
  ellipse(ctx, 1004, 462, 5, 5);
  // fence
  ctx.strokeStyle = "#4a3b28";
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.moveTo(60, 452);
  ctx.lineTo(520, 452);
  ctx.moveTo(60, 478);
  ctx.lineTo(520, 478);
  ctx.stroke();
  ctx.fillStyle = "#4a3b28";
  for (let x = 70; x <= 510; x += 62) ctx.fillRect(x, 430, 8, 66);
  // Bram on the path
  drawBram(ctx, 330, 470, 1.5);
  // Mira at the near end of the path
  drawMira(ctx, 170, 500, 1.4);
  // Miso follows Mira here, once she has been fed
  if (state.flags.catFed) drawMiso(ctx, 470, 446, 0.9, "sit");
}

function drawLampRoom(ctx, t) {
  // round room, deep blue walls
  const wall = ctx.createRadialGradient(640, 300, 60, 640, 300, 700);
  wall.addColorStop(0, "#2c3a55");
  wall.addColorStop(1, "#141c2e");
  ctx.fillStyle = wall;
  ctx.fillRect(0, 0, VIEW_W, SCENE_H);
  ctx.fillStyle = "#1a2438";
  ctx.fillRect(0, 500, VIEW_W, SCENE_H - 500);
  // round window, storm outside
  ctx.fillStyle = "#0e1626";
  ellipse(ctx, 220, 220, 130, 130);
  ctx.strokeStyle = "#8a6f4d";
  ctx.lineWidth = 10;
  ctx.beginPath();
  ctx.arc(220, 220, 130, 0, Math.PI * 2);
  ctx.stroke();
  ctx.fillStyle = "#33415e";
  ellipse(ctx, 220, 220, 112, 112);
  ctx.fillStyle = "rgba(20,26,44,0.8)";
  ellipse(ctx, 180, 180, 70, 22);
  ellipse(ctx, 260, 250, 80, 24);
  ctx.strokeStyle = "rgba(180,200,230,0.6)";
  ctx.lineWidth = 2;
  for (let i = 0; i < 7; i++) {
    const rx = 140 + i * 24;
    const ry = 130 + ((t * 260 + i * 53) % 170);
    ctx.beginPath();
    ctx.moveTo(rx, ry);
    ctx.lineTo(rx - 4, ry + 14);
    ctx.stroke();
  }
  // the great lamp: brass base, glass, and the lens above
  // Fresnel lens rings
  ctx.strokeStyle = state.flags.lampLit ? PALETTE.lampGlow : "#5a7a9a";
  ctx.lineWidth = 5;
  for (let r = 30; r <= 120; r += 18) {
    ctx.beginPath();
    ctx.arc(640, 250, r, 0, Math.PI * 2);
    ctx.stroke();
  }
  ctx.fillStyle = state.flags.lampLit ? PALETTE.lampGlow : "#22344e";
  ellipse(ctx, 640, 250, 34, 34);
  // lamp housing
  ctx.fillStyle = "#8a6f1d";
  ctx.fillRect(560, 380, 160, 26);
  ctx.fillStyle = "#6b5410";
  ctx.fillRect(600, 406, 80, 60);
  // the flame itself
  if (state.flags.lampLit) {
    const flick = Math.sin(t * 11) * 4;
    ctx.fillStyle = PALETTE.fireGlow;
    ctx.beginPath();
    ctx.moveTo(622, 380);
    ctx.quadraticCurveTo(630, 330 + flick, 640, 312 + flick);
    ctx.quadraticCurveTo(650, 330 + flick, 658, 380);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = PALETTE.fireCore;
    ctx.beginPath();
    ctx.moveTo(630, 380);
    ctx.quadraticCurveTo(636, 345 + flick, 640, 334 + flick);
    ctx.quadraticCurveTo(644, 345 + flick, 650, 380);
    ctx.closePath();
    ctx.fill();
    // the beam sweeping out to sea
    ctx.save();
    ctx.translate(640, 250);
    ctx.rotate(Math.sin(t * 0.5) * 0.5 - 0.4);
    const beam = ctx.createLinearGradient(0, 0, 560, 0);
    beam.addColorStop(0, "rgba(255,233,168,0.5)");
    beam.addColorStop(1, "rgba(255,233,168,0)");
    ctx.fillStyle = beam;
    ctx.beginPath();
    ctx.moveTo(0, -26);
    ctx.lineTo(560, -90);
    ctx.lineTo(560, 90);
    ctx.lineTo(0, 26);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
    const glow = ctx.createRadialGradient(640, 250, 10, 640, 250, 320);
    glow.addColorStop(0, "rgba(255,233,168,0.4)");
    glow.addColorStop(1, "rgba(255,233,168,0)");
    ctx.fillStyle = glow;
    ctx.fillRect(280, 0, 720, 596);
  } else {
    // unlit: a cold stub of a wick
    ctx.fillStyle = "#1c1c1c";
    ctx.fillRect(636, 356, 8, 24);
    if (state.flags.wickInstalled) {
      ctx.fillStyle = "#e8dcc0";
      ctx.fillRect(634, 344, 12, 36);
    }
  }
  // stairs winding down, bottom right
  ctx.fillStyle = "#3a2c1c";
  for (let i = 0; i < 5; i++) {
    ctx.fillRect(1020 + i * 8, 430 + i * 30, 180 - i * 8, 16);
  }
  // Mira, looking up at the lamp
  drawMira(ctx, 420, 500, 1.5);
}

// ---- chrome: top bar, inventory, dialogue, markers, win --------------------
function drawTopBar(ctx) {
  ctx.fillStyle = "rgba(10, 8, 6, 0.85)";
  ctx.fillRect(0, 0, VIEW_W, TOP_BAR_H);
  ctx.fillStyle = PALETTE.accent;
  ctx.font = "bold 20px Georgia, serif";
  ctx.textAlign = "left";
  ctx.textBaseline = "middle";
  ctx.fillText(GAME_TITLE, 16, 24);
  ctx.fillStyle = PALETTE.inkDim;
  ctx.font = "15px Georgia, serif";
  ctx.textAlign = "right";
  ctx.fillText(state.objective, VIEW_W - 16, 24);
  ctx.textAlign = "left";
  ctx.textBaseline = "alphabetic";
}

function drawInventory(ctx) {
  ctx.fillStyle = "rgba(10, 8, 6, 0.72)";
  rr(ctx, INV_X - 8, INV_Y - 8, INV_SLOTS * (INV_SLOT + INV_GAP) + 8, INV_SLOT + 16, 10);
  ctx.fill();
  ctx.fillStyle = PALETTE.inkDim;
  ctx.font = "bold 11px sans-serif";
  ctx.textAlign = "left";
  ctx.fillText("PACK", INV_X, INV_Y - 12);
  for (let i = 0; i < INV_SLOTS; i++) {
    const x = INV_X + i * (INV_SLOT + INV_GAP);
    const y = INV_Y;
    ctx.fillStyle = "rgba(244,234,216,0.10)";
    rr(ctx, x, y, INV_SLOT, INV_SLOT, 8);
    ctx.fill();
    ctx.strokeStyle = PALETTE.panelEdge;
    ctx.lineWidth = 1.5;
    rr(ctx, x, y, INV_SLOT, INV_SLOT, 8);
    ctx.stroke();
    const id = state.inventory[i];
    if (id) {
      drawItemIcon(ctx, id, x, y, INV_SLOT);
      if (state.selected === id) {
        ctx.strokeStyle = PALETTE.accent;
        ctx.lineWidth = 3;
        rr(ctx, x - 2, y - 2, INV_SLOT + 4, INV_SLOT + 4, 10);
        ctx.stroke();
      }
      ctx.fillStyle = PALETTE.ink;
      ctx.font = "11px sans-serif";
      ctx.textAlign = "center";
      ctx.fillText(ITEMS[id].short, x + INV_SLOT / 2, y + INV_SLOT + 12);
      ctx.textAlign = "left";
    }
  }
  // hint while an item is held up
  if (state.selected) {
    ctx.fillStyle = PALETTE.accent;
    ctx.font = "bold 13px sans-serif";
    ctx.fillText("Using: " + ITEMS[state.selected].name + " — click something, or click it again to put it away.",
      INV_X, INV_Y + INV_SLOT + 32);
  }
}

function drawDialogue(ctx, dt) {
  ctx.fillStyle = PALETTE.panel;
  ctx.fillRect(0, DIALOGUE_Y, VIEW_W, DIALOGUE_H);
  ctx.fillStyle = PALETTE.panelEdge;
  ctx.fillRect(0, DIALOGUE_Y, VIEW_W, 2);
  const d = state.dialogue;
  if (!d.text) return;
  // advance the typewriter
  d.shown = Math.min(d.text.length, d.shown + dt * TYPE_SPEED);
  const shownText = d.text.slice(0, Math.floor(d.shown));
  ctx.fillStyle = PALETTE.accent;
  ctx.font = "bold 16px Georgia, serif";
  ctx.fillText(d.speaker, 28, DIALOGUE_Y + 30);
  ctx.fillStyle = PALETTE.ink;
  ctx.font = "19px Georgia, serif";
  const lines = wrapText(ctx, shownText, VIEW_W - 56);
  for (let i = 0; i < lines.length; i++) {
    ctx.fillText(lines[i], 28, DIALOGUE_Y + 62 + i * 26);
  }
  if (dialogueDone()) {
    ctx.fillStyle = PALETTE.inkDim;
    ctx.font = "13px sans-serif";
    ctx.textAlign = "right";
    ctx.fillText("click to continue  ▼", VIEW_W - 28, DIALOGUE_Y + DIALOGUE_H - 14);
    ctx.textAlign = "left";
  }
}

function drawHotspotMarkers(ctx, t, hotspots) {
  const pulse = 0.55 + 0.45 * Math.sin(t / MARKER_PULSE);
  for (const h of hotspots) {
    if (h.visible && !h.visible()) continue;
    const mx = h.markerX;
    const my = h.markerY;
    ctx.strokeStyle = "rgba(255,207,94," + (0.35 + 0.4 * pulse) + ")";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(mx, my, MARKER_R + 4 * pulse, 0, Math.PI * 2);
    ctx.stroke();
    sparkle(ctx, mx, my, 8, 0.75 + 0.25 * pulse);
    // hover label
    if (state.hover && state.hover.id === h.id) {
      ctx.font = "bold 14px sans-serif";
      const w = ctx.measureText(h.label).width + 20;
      ctx.fillStyle = "rgba(10, 8, 6, 0.85)";
      rr(ctx, mx + 16, my - 16, w, 26, 6);
      ctx.fill();
      ctx.fillStyle = PALETTE.accent;
      ctx.fillText(h.label, mx + 26, my + 3);
    }
  }
}

function drawWinOverlay(ctx, t) {
  if (!state.flags.won) return;
  // let the beam play a beat before the overlay lands
  const since = t - state.winAt;
  if (since < 1.0) return;
  const a = Math.min(1, since - 1.0);
  ctx.fillStyle = "rgba(8, 6, 4," + (0.72 * a) + ")";
  ctx.fillRect(0, 0, VIEW_W, VIEW_H);
  const bw = 640;
  const bh = 300;
  const bx = (VIEW_W - bw) / 2;
  const by = (VIEW_H - bh) / 2 - 20;
  ctx.fillStyle = "rgba(20, 14, 8, 0.96)";
  rr(ctx, bx, by, bw, bh, 16);
  ctx.fill();
  ctx.strokeStyle = PALETTE.accent;
  ctx.lineWidth = 2;
  rr(ctx, bx, by, bw, bh, 16);
  ctx.stroke();
  // little stars
  for (let i = 0; i < 12; i++) {
    const sx = bx + 40 + (i * 53) % (bw - 80);
    const sy = by + 34 + ((i * 37) % 40);
    sparkle(ctx, sx, sy, 5 + (i % 3), 0.5 + 0.4 * Math.sin(t * 2 + i));
  }
  ctx.fillStyle = PALETTE.accent;
  ctx.font = "bold 44px Georgia, serif";
  ctx.textAlign = "center";
  ctx.fillText("THE LIGHT IS LIT", VIEW_W / 2, by + 108);
  ctx.fillStyle = PALETTE.ink;
  ctx.font = "19px Georgia, serif";
  ctx.fillText("The beam sweeps out over the black water,", VIEW_W / 2, by + 158);
  ctx.fillText("and somewhere out there, a ship turns for home.", VIEW_W / 2, by + 186);
  ctx.fillStyle = PALETTE.inkDim;
  ctx.font = "15px Georgia, serif";
  ctx.fillText("Mira kept the light in " + state.steps + " moves. " +
    "Miso never doubted her for a second.", VIEW_W / 2, by + 224);
  // Play again button (input.js reads state.winButton to click it)
  const btnW = 180;
  const btnH = 44;
  const btnX = VIEW_W / 2 - btnW / 2;
  const btnY = by + bh - 62;
  state.winButton = { x: btnX, y: btnY, w: btnW, h: btnH };
  ctx.fillStyle = PALETTE.accent;
  rr(ctx, btnX, btnY, btnW, btnH, 10);
  ctx.fill();
  ctx.fillStyle = "#241a10";
  ctx.font = "bold 18px Georgia, serif";
  ctx.fillText("Play again", VIEW_W / 2, btnY + 29);
  ctx.textAlign = "left";
}

// ---- the one frame ----------------------------------------------------------
function drawFrame(ctx, t, dt) {
  const scene = SCENES[state.scene];
  scene.paint(ctx, t);
  drawHotspotMarkers(ctx, t, scene.hotspots);
  drawTopBar(ctx);
  drawInventory(ctx);
  drawDialogue(ctx, dt);
  drawWinOverlay(ctx, t);
  // hover tooltip for inventory items
  if (state.hover && state.hover.kind === "item") {
    ctx.font = "bold 13px sans-serif";
    const label = ITEMS[state.hover.id].name;
    const w = ctx.measureText(label).width + 20;
    ctx.fillStyle = "rgba(10, 8, 6, 0.85)";
    rr(ctx, state.hover.x + 14, state.hover.y - 12, w, 24, 6);
    ctx.fill();
    ctx.fillStyle = PALETTE.accent;
    ctx.fillText(label, state.hover.x + 24, state.hover.y + 5);
  }
}
