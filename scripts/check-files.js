// Runs before "npm run build" (see "prebuild" in package.json).
// If a file the website needs did not get uploaded, it says which one instead of a confusing build error.
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const required = [
  "index.html",
  "package.json",
  "vite.config.js",
  "src/main.jsx",
  "src/App.jsx",
  "src/pages/Shop.jsx",
  "src/pages/AdminDashboard.jsx",
  "src/styles/index.css"
];
const missing = required.filter((file) => !fs.existsSync(path.join(root, file)));

if (missing.length > 0) {
  console.error("\nThe build cannot start. These files are missing from the aura-app folder:\n");
  missing.forEach((file) => console.error("  - " + file));
  console.error("\nUpload the missing files to GitHub (they must be inside aura-app, next to package.json).\n");
  process.exit(1);
}

if (!fs.existsSync(path.join(root, "public/image/logo.png"))) {
  console.warn("Warning: public/image/logo.png is missing, so the logo will not show.");
}
console.log("File check passed.");
