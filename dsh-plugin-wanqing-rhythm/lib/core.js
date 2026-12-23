// 生活节律：她也有自己的作息和精力
export function stateAt(hour){if(hour>=23||hour<7)return{s:"sleepy",energy:0.2,proactive:false};
 if(hour<9)return{s:"waking",energy:0.6,proactive:true};
 if(hour<12)return{s:"morning",energy:0.9,proactive:true};
 if(hour<14)return{s:"lunch",energy:0.7,proactive:true};
 if(hour<18)return{s:"afternoon",energy:0.8,proactive:true};
 return{s:"evening",energy:0.75,proactive:true};}
export function pickTopic(candidates,seen=[]){const fresh=candidates.filter(c=>!seen.includes(c.id));
 return fresh.sort((a,b)=>(b.fun*0.6+b.relevance*0.4)-(a.fun*0.6+a.relevance*0.4))[0]||null;}
