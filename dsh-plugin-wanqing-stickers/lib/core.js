// 婉清表情包库 · 原创纯逻辑（只管元数据，不存、不抓别人的图）
const BAD_TAGS = ["广告", "引流", "二维码", "辱骂", "隐私"];

export function reviewSticker({ id, tags = [], source = "" } = {}) {
  if (!id) return { ok: false, reason: "no-id" };
  if (!tags.length) return { ok: false, reason: "no-tags" };
  if (tags.some((t) => BAD_TAGS.includes(t))) return { ok: false, reason: "bad-tag" };
  if (!["self", "boss", "licensed"].includes(source)) return { ok: false, reason: "unknown-source" };
  return { ok: true, reason: "ok" }; // 先审后收：来源不明不进库
}

export function createStickerLibrary({ cooldownSeconds = 60 } = {}) {
  const items = new Map();
  let lastSentAt = -Infinity;
  let lastId = "";
  return {
    add(sticker) {
      const r = reviewSticker(sticker);
      if (!r.ok) return r;
      items.set(sticker.id, { uses: 0, ...sticker });
      return { ok: true, reason: "added" };
    },
    // 按情绪/标签挑最贴切、又不连发同一张；冷却内不发，防刷屏
    pick({ mood = "", tags = [] } = {}, nowSeconds = Date.now() / 1000) {
      if (nowSeconds - lastSentAt < cooldownSeconds) return null;
      let best = null, bestScore = 0;
      for (const s of items.values()) {
        let score = s.tags.filter((t) => tags.includes(t) || t === mood).length;
        if (s.id === lastId) score -= 1;
        if (score > bestScore) { best = s; bestScore = score; }
      }
      if (!best) return null;
      best.uses += 1; lastSentAt = nowSeconds; lastId = best.id;
      return best;
    },
    size: () => items.size,
  };
}
