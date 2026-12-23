// 婉清心跳 · 原创纯逻辑核心（无依赖、不联网、不读 Cookie）
// 同一份思路可移植 AstrBot(Python) / DSH(JS)，平台外壳只负责接线。

export function createHeartbeat({ maxLoopSeconds = 180 } = {}) {
  let lastId = "";
  let lastSeenAt = 0;
  let loopCount = 0;
  return {
    // 返回 new=新视频 watch=继续看 next=该划走（防同一条循环）
    check(videoId, nowSeconds = Date.now() / 1000) {
      if (videoId !== lastId) {
        lastId = videoId; lastSeenAt = nowSeconds; loopCount = 0;
        return "new";
      }
      loopCount += 1;
      return nowSeconds - lastSeenAt >= maxLoopSeconds ? "next" : "watch";
    },
    state: () => ({ lastId, loopCount }),
  };
}

// 主动找人闸门：夜间免打扰、未回复多次就停、刚聊过不连环戳
export function proactiveGate({ hour, unanswered = 0, quietHours = 99,
  startHour = 8, endHour = 23, maxUnanswered = 3, minQuietHours = 2 } = {}) {
  if (hour < startHour || hour > endHour) return { ok: false, reason: "night" };
  if (unanswered >= maxUnanswered) return { ok: false, reason: "unanswered" };
  if (quietHours < minQuietHours) return { ok: false, reason: "too-soon" };
  return { ok: true, reason: "ok" };
}

// 情绪随时间慢慢回落（半衰期），不是一夜清零、也不是永远记仇
export function emotionDecay(value, hours, halfLifeHours = 12) {
  if (hours <= 0) return value;
  return value * Math.pow(0.5, hours / halfLifeHours);
}

// 记忆召回打分：重要 + 有情绪 + 常提起 + 还新鲜 = 先想起
export function memoryScore({ importance = 0, emotion = 0, ageDays = 0, mentions = 0 } = {}) {
  const fresh = Math.pow(0.5, Math.max(ageDays, 0) / 30); // 30 天半衰
  return importance * 2 + Math.abs(emotion) + Math.min(mentions, 5) * 0.3 + fresh;
}

// 群聊攒一段再回：攒够条数或静默够久才开口，不抢话、不刷屏
export function createGroupBatch({ minCount = 3, idleSeconds = 20 } = {}) {
  let buf = [];
  let lastAt = 0;
  return {
    push(msg, nowSeconds = Date.now() / 1000) {
      buf.push(msg); lastAt = nowSeconds;
      return buf.length >= minCount ? this.flush() : null;
    },
    tick(nowSeconds = Date.now() / 1000) {
      return buf.length && nowSeconds - lastAt >= idleSeconds ? this.flush() : null;
    },
    flush() { const out = buf; buf = []; return out; },
    size: () => buf.length,
  };
}

// 长话拆短句，像真人一条条打（按标点切，过长再硬切）
export function splitShort(text, maxLen = 28) {
  const parts = String(text).split(/(?<=[。！？!?…])\s*/).filter(Boolean);
  const out = [];
  for (const p of parts.length ? parts : [String(text)]) {
    for (let i = 0; i < p.length; i += maxLen) out.push(p.slice(i, i + maxLen));
  }
  return out.filter((s) => s.trim());
}

// 评论只抓骨架句式，内容自己写，不复制网友原句
export function commentStyle(topic, hook) {
  return `${hook}——这句是骨架。${topic}这事，越想越像生活里的小事。`;
}
