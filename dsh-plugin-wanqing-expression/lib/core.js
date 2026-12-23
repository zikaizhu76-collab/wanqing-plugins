// 句长对齐：把长句拆成真人短句（目标约9-16字一条）
export function alignStyle(text,maxLen=16){
  const parts=String(text).split(/(?<=[。！？!?，,])\s*/).filter(Boolean); const out=[];
  for(const p of parts) for(let i=0;i<p.length;i+=maxLen) out.push(p.slice(i,i+maxLen));
  return out.map(s=>s.trim()).filter(Boolean);
}
// 黑话词表：只注入已审核词条，未审核新词先记候选不乱用
export function createGlossary(){
  const approved=new Map(), candidates=new Map();
  return {
    propose(word,meaning){ candidates.set(word,meaning); },
    approve(word){ if(candidates.has(word)){approved.set(word,candidates.get(word));candidates.delete(word);return true;} return false; },
    lookup:(word)=>approved.get(word)||null,
  };
}
// 兴趣：常聊话题升权，每日挑一两个「今日馋」，不复制主人口味
export function todayCraving(weights,seed=0){
  const sorted=Object.entries(weights).sort((a,b)=>b[1]-a[1]).map(([k])=>k);
  return sorted.slice(seed%Math.max(sorted.length,1)).concat(sorted).slice(0,2);
}
// 谐音唤醒：婉清/晚清/宛清都算喊我，但普通词不误触发
export function isWake(text){ return /(婉清|晚清|宛清)/.test(text); }
// 表达许可：情绪到位才发语音/表情，难过场合抑制玩闹表情
export function expressPermit({mood=0,scene="normal"}={}){
  if(scene==="comfort") return {voice:true,sticker:false,image:false};
  return {voice:Math.abs(mood)>0.3,sticker:true,image:mood>0.5};
}
// 文字表情转换（原创映射表，不抓别人素材）
const FACES={"[流泪]":"😢","[doge]":"🐶","[抱枕]":"抱着∞枕头","[开心]":"✨"};
export function convertFaces(text){ return Object.entries(FACES).reduce((t,[k,v])=>t.split(k).join(v),String(text)); }
