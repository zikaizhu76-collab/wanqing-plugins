// 情绪三层：当下情绪(快衰减) / 心境(慢) / 牵挂(跨天)；主人永不淡忘
export function createEmotion(){
  let mood=0, heart=0; const cares=new Map();
  const decay=(v,h,half)=>v*Math.pow(0.5,h/half);
  return {
    feel(delta){ mood=Math.max(-1,Math.min(1,mood+delta)); heart=Math.max(-1,Math.min(1,heart+delta*0.2)); },
    tick(hours){ mood=decay(mood,hours,3); heart=decay(heart,hours,72); },
    care(who,level){ cares.set(who,level); },
    state:()=>({mood,heart,cares:Object.fromEntries(cares)}),
    // 共情闸门：对方难过时先接住，不急着办事/开玩笑
    empathyGate(text){ return /难过|累|哭|烦|害怕|生气/.test(text)?"comfort-first":"normal"; },
  };
}
// 记忆：带证据与置信度，会过期会遗忘；主人相关永不过期；按会话隔离不串账
export function createMemory(){
  const items=[];
  return {
    add({text,session="boss",confidence=0.8,expiresAt=null,aboutBoss=false}){
      if(confidence<0.3) return {ok:false,reason:"low-confidence"};
      const m={text,session,confidence,expiresAt:aboutBoss?null:expiresAt,aboutBoss}; items.push(m); return {ok:true,m};
    },
    recall(session,now=Date.now()){
      return items.filter(m=>m.session===session&&(!m.expiresAt||now<m.expiresAt))
                  .sort((a,b)=>b.confidence-a.confidence);
    },
    forget(text){ const i=items.findIndex(m=>m.text===text); if(i>=0)items.splice(i,1); return i>=0; },
  };
}
// 社交距离：熟人随便、陌生人礼貌；认人靠稳定 id，不靠昵称猜
export function socialTone({known=false,interactions=0}={}){
  if(known||interactions>=20) return "familiar";
  if(interactions>=3) return "friendly";
  return "polite";
}
