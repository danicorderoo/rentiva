#!/usr/bin/env node
import { readFileSync, writeFileSync } from "fs";
import { execSync } from "child_process";
import inquirer from "inquirer";

let newVersion = null;
// Comprobar si se ejecuta en modo automático

const args = process.argv.slice(2);
const auto = args.includes("--auto");
const type = args.includes("--minor")
  ? "minor"
  : args.includes("--mid")
  ? "mid"
  : args.includes("--major")
  ? "major"
  : null;

// Leer package.json
const pkg = JSON.parse(readFileSync("./package.json", "utf-8"));

// Mostrar versión actual
console.log(`\nVersión actual: ${pkg.version}`);

const [major, mid, minor] = pkg.version.split(".").map(Number);

const options = [
  { name: `Mantener (${pkg.version})`, value: "none" },
  { name: `Minor → ${major}.${mid}.${minor + 1}`, value: "minor" },
  { name: `Mid → ${major}.${mid + 1}.0`, value: "mid" },
  { name: `Major → ${major + 1}.0.0`, value: "major" },
];

console.log({ auto, type });

if (auto && type) {
  const [major, mid, minor] = pkg.version.split(".").map(Number);
  if (type === "minor") newVersion = `${major}.${mid}.${minor + 1}`;
  if (type === "mid") newVersion = `${major}.${mid + 1}.0`;
  if (type === "major") newVersion = `${major + 1}.0.0`;

  if (newVersion !== pkg.version) {
    pkg.version = newVersion;
    writeFileSync("./package.json", JSON.stringify(pkg, null, 2));
    console.log(`✅ Versión actualizada a: ${newVersion}`);
    execSync("git add package.json");
  } else {
    console.log("ℹ️ Versión mantenida");
  }
} else {
  inquirer
    .prompt([
      {
        type: "list",
        name: "updateType",
        message: "Selecciona tipo de update:",
        choices: options,
      },
    ])
    .then(({ updateType }) => {
      let newVersion = pkg.version;

      switch (updateType) {
        case "minor":
          newVersion = `${major}.${mid}.${minor + 1}`;
          break;
        case "mid":
          newVersion = `${major}.${mid + 1}.0`;
          break;
        case "major":
          newVersion = `${major + 1}.0.0`;
          break;
      }

      if (newVersion !== pkg.version) {
        pkg.version = newVersion;
        writeFileSync("./package.json", JSON.stringify(pkg, null, 2));
        console.log(`✅ Versión actualizada a: ${newVersion}`);
        execSync("git add package.json");
      } else {
        console.log("ℹ️ Versión mantenida");
      }
    });
}
