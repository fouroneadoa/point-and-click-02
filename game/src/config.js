// config.js — tuning, prices, story text and the stage layout for
// THE LIGHTHOUSE THAT ATE THE TIDE. One job: constants + copy.
// The economy is the v1 economy, unchanged: every LIGHT banks 400
// coins, every memory kept banks 100, so BURN the last name is
// 1,200 coins and 7 boats home, KEEP it is 900 coins and 4 boats.
export const GAME = {
  title: "THE LIGHTHOUSE THAT ATE THE TIDE",
  width: 1280,
  height: 800,
  dawnMinutes: 48,          // one night: 48 game-minutes to dawn
  actionCostMin: 4,         // walk + use costs 4 minutes
  lookCostMin: 1,
  talkCostMin: 2,
  lightCoinValue: 400,      // each LIGHT banked at dawn
  memoryKeepValue: 100,     // each memory kept at dawn
  boatsTotal: 7,
  stormPercent: 78,
};

export const PRICES = {
  burnJarLight: 1,          // each memory jar burns for +1 LIGHT
  boatsAtLight: [0, 2, 4, 7], // LIGHT 0..3 -> boats that make it home
};

// The three memory jars on the shelf. The last one left is the
// priced decision: burn it for the third LIGHT or keep the name.
export const JARS = [
  { id: "anna", name: "ANNA", note: "She taught you the Tide Verse." },
  { id: "tom", name: "TOM", note: "He built this lamp with his own hands." },
  { id: "ella", name: "ELLA", note: "Your daughter. She is seven. She is waiting." },
];

export const VERSE =
  "Read it slow, the way Anna taught you: " +
  "\u201CLamp, drink the sea. Sea, spare the town.\u201D";

export const OBJECTIVE = "LIGHT THE LAMP 3/3 BEFORE DAWN";

export const HELP =
  "Click a glowing hotspot, or press 1-6. ENTER uses it. " +
  "Carry a jar to the lamp to burn it. Click the clock (or press W) " +
  "to wait 8 minutes. The tide does not wait.";

// Stage bands, in canvas pixels. The dialogue band is tall on
// purpose: it holds a LARGE painted portrait of whoever speaks.
export const LAYOUT = {
  hudH: 56,
  sceneTop: 56,
  sceneBottom: 560,
  dialogueTop: 560,
  dialogueH: 140,
  inventoryTop: 700,
  floorY: 560,              // where Mara's and Bram's feet stand
  walkMinX: 150,
  walkMaxX: 1150,
  portraitW: 128,           // large dialogue portrait, square
  portraitH: 128,
};
