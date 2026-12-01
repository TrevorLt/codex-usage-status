import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import test from "node:test";
import { fileURLToPath } from "node:url";
import { readFileSync } from "node:fs";

const script = fileURLToPath(new URL("../scripts/resolve-release-version.mjs", import.meta.url));
const version = JSON.parse(readFileSync(new URL("../package.json", import.meta.url))).version;

function resolveVersion(reference, requested = "") {
  return spawnSync(process.execPath, [script, reference, requested], { encoding: "utf8" });
}

test("release versions come from the tag or explicit manual input", () => {
  for (const result of [resolveVersion(`v${version}`), resolveVersion("main", version)]) {
    assert.equal(result.status, 0, result.stderr);
    assert.equal(result.stdout.trim(), version);
  }
});

test("release versions must match package.json", () => {
  const result = resolveVersion("v99.0.0");
  assert.equal(result.status, 1);
  assert.ok(result.stderr.includes(`package.json is ${version}`));
});

test("release workflow stops when version validation fails", () => {
  const workflow = readFileSync(new URL("../.github/workflows/release.yml", import.meta.url), "utf8");
  const commands = workflow.match(/name: Resolve release version\n\s+run: \|\n([\s\S]*?)\n        env:/)[1];
  for (const [reference, expected] of [[`v${version}`, 0], ["v99.0.0", 1]]) {
    const result = spawnSync("bash", ["-e", "-c", commands], {
      cwd: fileURLToPath(new URL("../", import.meta.url)),
      env: { ...process.env, GITHUB_REF_NAME: reference, MANUAL_VERSION: "", GITHUB_ENV: "/dev/null" },
      encoding: "utf8"
    });
    assert.equal(result.status, expected, result.stderr);
  }
});
