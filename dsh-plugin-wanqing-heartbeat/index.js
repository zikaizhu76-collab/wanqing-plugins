// DSH 外壳：只接线，逻辑全在 lib/core.js（方便单测和移植）
import { createHeartbeat, proactiveGate, emotionDecay, memoryScore, createGroupBatch, splitShort } from "./lib/core.js";

export const name = "wanqing-heartbeat";

export function apply(ctx = {}, config = {}) {
  const api = {
    heartbeat: createHeartbeat(config),
    proactiveGate,
    emotionDecay,
    memoryScore,
    groupBatch: createGroupBatch(config),
    splitShort,
  };
  // 平台提供事件总线就挂上；没有也不报错，方便本地测试
  if (typeof ctx.on === "function") {
    ctx.on("wanqing:heartbeat", (id) => api.heartbeat.check(id));
  }
  if (typeof ctx.provide === "function") ctx.provide(name, api);
  return api;
}

export default apply;
