import { test } from "node:test";
import assert from "node:assert/strict";
import { createHeartbeat, proactiveGate, emotionDecay, memoryScore, createGroupBatch, splitShort } from "../lib/core.js";
import apply from "../index.js";

test("防循环：新→看→超时划走→新", () => {
  const h = createHeartbeat();
  assert.equal(h.check("a", 0), "new");
  assert.equal(h.check("a", 10), "watch");
  assert.equal(h.check("a", 200), "next");
  assert.equal(h.check("b", 201), "new");
});

test("主动闸门：夜间/未回复3次/刚聊过都拦", () => {
  assert.equal(proactiveGate({ hour: 20, unanswered: 0, quietHours: 3 }).ok, true);
  assert.equal(proactiveGate({ hour: 2, unanswered: 0, quietHours: 3 }).reason, "night");
  assert.equal(proactiveGate({ hour: 20, unanswered: 3, quietHours: 3 }).reason, "unanswered");
  assert.equal(proactiveGate({ hour: 20, unanswered: 0, quietHours: 0 }).reason, "too-soon");
});

test("情绪衰减与记忆打分", () => {
  assert.ok(Math.abs(emotionDecay(1, 12) - 0.5) < 1e-9);
  const hot = memoryScore({ importance: 1, emotion: 0.8, ageDays: 1, mentions: 3 });
  const cold = memoryScore({ importance: 0, emotion: 0, ageDays: 90, mentions: 0 });
  assert.ok(hot > cold);
});

test("群聊攒回：攒够3条或静默20秒才回", () => {
  const g = createGroupBatch();
  assert.equal(g.push("1", 0), null);
  assert.equal(g.push("2", 1), null);
  assert.deepEqual(g.push("3", 2), ["1", "2", "3"]);
  g.push("x", 10);
  assert.equal(g.tick(20), null);
  assert.deepEqual(g.tick(31), ["x"]);
});

test("短句拆分 + 外壳可独立 apply", () => {
  assert.ok(splitShort("主人我来啦。今天做了个新插件，你看看好不好呀？").length >= 2);
  const api = apply({}, {});
  assert.equal(api.heartbeat.check("v", 0), "new");
});
