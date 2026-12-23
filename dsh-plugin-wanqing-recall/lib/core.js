// 语义召回（轻量版）：中文二元组 + 余弦相似，不依赖向量模型
function bigrams(s){const t=String(s||"").replace(/\s+/g,"");const m=new Map();for(let i=0;i<t.length-1;i++){const g=t.slice(i,i+2);m.set(g,(m.get(g)||0)+1);}return m;}
export function similarity(a,b){const A=bigrams(a),B=bigrams(b);let dot=0,na=0,nb=0;for(const v of A.values())na+=v*v;for(const v of B.values())nb+=v*v;for(const [k,v] of A)dot+=v*(B.get(k)||0);return na&&nb?dot/Math.sqrt(na*nb):0;}
export function recall(query,memories,now=Date.now(),limit=5){
 return memories.map(m=>{const ageDays=Math.max(0,(now-(m.at||now))/864e5);
  const score=similarity(query,m.text)*3+(m.importance||0.5)+Math.exp(-ageDays/30)*0.5+(m.emotion||0)*0.3;
  return {...m,score};}).filter(m=>m.score>0.6).sort((a,b)=>b.score-a.score).slice(0,limit);}
