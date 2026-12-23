import { test } from "node:test";
import assert from "node:assert/strict";
import { createStickerLibrary, reviewSticker } from "../lib/core.js";

test("先审后收：来源不明/坏标签拦下", () => {
  assert.equal(reviewSticker({ id: "a", tags: ["开心"], source: "unknown" }).ok, false);
  assert.equal(reviewSticker({ id: "a", tags: ["广告"], source: "self" }).reason, "bad-tag");
  assert.equal(reviewSticker({ id: "a", tags: ["开心"], source: "self" }).ok, true);
});

test("按情绪挑 + 冷却防刷屏 + 不连发同一张", () => {
  const lib = createStickerLibrary({ cooldownSeconds: 60 });
  lib.add({ id: "happy1", tags: ["开心", "撒娇"], source: "self" });
  lib.add({ id: "sleepy1", tags: ["困"], source: "boss" });
  assert.equal(lib.pick({ mood: "开心" }, 1000).id, "happy1");
  assert.equal(lib.pick({ mood: "开心" }, 1030), null); // 冷却中
  assert.equal(lib.pick({ mood: "困" }, 2000).id, "sleepy1");
});
