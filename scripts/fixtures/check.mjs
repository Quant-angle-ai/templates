#!/usr/bin/env node
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import path from "node:path";
import { fileURLToPath } from "node:url";

const scriptDir = path.dirname(fileURLToPath(import.meta.url));
const repoDir = path.resolve(scriptDir, "../..");
const validator = path.join(repoDir, "scripts/validate.mjs");
const fixtures = scriptDir;

function runValidator(strict) {
  const args = [validator, fixtures, ...(strict ? ["--strict"] : [])];
  const result = spawnSync(process.execPath, args, { cwd: repoDir, encoding: "utf8" });
  if (result.error) throw result.error;
  return result;
}

const normal = runValidator(false);
assert.equal(normal.status, 0, normal.stderr || normal.stdout);
assert.match(normal.stderr, /WARNING: description-warning\/description-warning\.json/);
assert.doesNotMatch(normal.stderr, /description-pass\/description-pass\.json/);
assert.match(normal.stdout, /OK: 2 template pack file\(s\) valid/);

const strict = runValidator(true);
assert.equal(strict.status, 1, strict.stderr || strict.stdout);
assert.match(strict.stderr, /ERROR: description-warning\/description-warning\.json/);
assert.doesNotMatch(strict.stderr, /ERROR: description-pass\/description-pass\.json/);

console.log("Description warning fixtures and --strict exit behavior passed");
