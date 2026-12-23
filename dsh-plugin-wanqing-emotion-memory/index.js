import * as core from "./lib/core.js";
export const name="wanqing-emotion-memory";
export function apply(ctx={}){ if(typeof ctx.provide==="function")ctx.provide(name,core); return core; }
export default apply;
