import { createStickerLibrary } from "./lib/core.js";
export const name = "wanqing-stickers";
export function apply(ctx = {}, config = {}) {
  const api = { library: createStickerLibrary(config) };
  if (typeof ctx.provide === "function") ctx.provide(name, api);
  return api;
}
export default apply;
