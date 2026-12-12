const fs = require("fs");
const path = require("path");

const root = path.resolve(__dirname, "..");
const out = path.join(root, "www");

const files = [
  "index.html",
  // CI159 narrative runtime and presentation
  "narrative-archive.css",
  "narrative-archive.js",
  "narrative-campaign.js",
  "narrative-comms.css",
  "narrative-comms.js",
  "narrative-data.js",
  "narrative-progress.js",
  "narrative-reader.css",
  "narrative-reader.js",
  "narrative-reports.js",
  "narrative-runtime.js",
  "controller.js", "controller-menu.js", "game.js", "eclipse-renderer.js", "eclipse-flight.js", "eclipse-targeting.js", "eclipse-contacts.js", "eclipse-encounters.js", "eclipse-engagement.js", "eclipse-triggers.js", "eclipse-weapons.js", "eclipse-acquisition.js", "eclipse-combat.css", "eclipse-weapon-indicator.js", "eclipse-propulsion.js", "eclipse-rcs.js",
  "eclipse-effects.js", "eclipse-enemy-offense.js", "eclipse-enemy-projectiles.js", "eclipse-integrity.js", "eclipse-ewo.js", "eclipse-durability.js", "eclipse.js", "eclipse.css", "eclipse-contacts.css",
  "styles.css",
  "manifest.webmanifest",
  "sw.js"
];

const directories = [
  "assets",
  "maps",
  "terrain"
];

fs.rmSync(out, { recursive: true, force: true });
fs.mkdirSync(out, { recursive: true });

for (const file of files) {
  fs.copyFileSync(
    path.join(root, file),
    path.join(out, file)
  );
}

for (const directory of directories) {
  fs.cpSync(
    path.join(root, directory),
    path.join(out, directory),
    { recursive: true }
  );
}

console.log("Contact Imminent staged successfully to www/");
