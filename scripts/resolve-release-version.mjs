#!/usr/bin/env node
import { readFileSync } from "node:fs";

const reference = process.argv[2] ?? "";
const requested = process.argv[3] ?? "";
const version = (requested || reference).replace(/^v/, "");
const packageVersion = JSON.parse(readFileSync(new URL("../package.json", import.meta.url))).version;

if (!version || version !== packageVersion) {
  console.error(`Release version ${version || "is missing"}; package.json is ${packageVersion}.`);
  process.exit(1);
}

console.log(version);
