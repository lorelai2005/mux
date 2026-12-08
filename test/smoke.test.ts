import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";

import { USAGE, VERSION, main } from "../src/index.ts";

test("VERSION 与 package.json 一致", () => {
  const raw = readFileSync(new URL("../package.json", import.meta.url), "utf8");
  const pkg = JSON.parse(raw) as { version: string };
  assert.equal(VERSION, pkg.version);
});

test("USAGE 带上当前版本号", () => {
  assert.ok(USAGE.includes(VERSION));
});

test("--version 返回 0", () => {
  assert.equal(main(["--version"]), 0);
});

test("--help 返回 0", () => {
  assert.equal(main(["--help"]), 0);
});

test("未知命令返回 1", () => {
  assert.equal(main(["nope"]), 1);
});
