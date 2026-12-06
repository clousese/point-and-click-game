// config.js — one job: the fixed numbers and palette of "The Keeper's Last Light".
// A complete original point-and-click adventure: Mira, the young lighthouse
// keeper, must light the great lamp before the storm swallows the coast.
// Classic script: its top-level consts are visible to the scripts loaded after it.

const GAME_TITLE = "The Keeper's Last Light";
const GAME_SUBTITLE = "a point-and-click tale in three scenes";

// Canvas size: the game is drawn at exactly this size, 16:9.
const VIEW_W = 1280;
const VIEW_H = 720;

// Layout bands on the canvas.
const TOP_BAR_H = 46;        // title + objective strip
const DIALOGUE_Y = 596;      // dialogue bar top
const DIALOGUE_H = 124;      // dialogue bar height
const SCENE_H = DIALOGUE_Y;  // painted scene height

// Inventory strip: a horizontal row of slots, top-left under the title bar.
const INV_X = 16;
const INV_Y = 58;
const INV_SLOT = 64;
const INV_GAP = 8;
const INV_SLOTS = 6;

// Hotspot marker pulse.
const MARKER_R = 13;
const MARKER_PULSE = 0.35; // seconds per half pulse

// Typewriter speed for dialogue (characters per second).
const TYPE_SPEED = 55;

// Warm cottage palette / cold storm palette, kept in one place.
const PALETTE = {
  // cottage
  wallWarm: "#7a4a2b",
  wallWarmDark: "#5d3620",
  floorWood: "#6b4423",
  floorWoodDark: "#54341b",
  fireGlow: "#ff9a3c",
  fireCore: "#ffd23c",
  // storm
  skyStormTop: "#1c2438",
  skyStormMid: "#33415e",
  skyStormLow: "#5a6b8a",
  seaDeep: "#16283d",
  seaLight: "#2e4d6b",
  // lighthouse
  towerWhite: "#f2ead8",
  towerRed: "#b03a2e",
  lampGlow: "#ffe9a8",
  // characters
  miraCoat: "#2f6f6a",
  miraScarf: "#c0392b",
  miraHair: "#3a2417",
  miraSkin: "#f2c9a0",
  bramCoat: "#d9a441",
  bramBeard: "#e8e2d4",
  bramSkin: "#e0aa7a",
  misoFur: "#d97b2f",
  misoFurDark: "#b25a1d",
  // ui
  ink: "#f4ead8",
  inkDim: "#cbbfa5",
  panel: "rgba(16, 12, 8, 0.82)",
  panelEdge: "#8a6f4d",
  accent: "#ffcf5e",
};
