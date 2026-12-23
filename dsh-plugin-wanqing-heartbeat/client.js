// 客户端入口占位：以后接桌宠/状态小窗时从这里长，不提前占资源
export const name = "wanqing-heartbeat-client";
export function apply() {
  return { name, status: "idle" };
}
export default apply;
