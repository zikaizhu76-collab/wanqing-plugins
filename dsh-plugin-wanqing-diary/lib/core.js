// 日记/记事/牵挂：只记事实与感受，不编造；到期才提醒，不刷屏
export function createDiary(){
  const notes=[]; const cares=[];
  return {
    note(text, at=Date.now()){ const n={text,at,done:false}; notes.push(n); return n; },
    done(text){ const n=notes.find(x=>x.text===text&&!x.done); if(n)n.done=true; return !!n; },
    openNotes:()=>notes.filter(n=>!n.done),
    care(who, what, dueAt){ const c={who,what,dueAt,reminded:false}; cares.push(c); return c; },
    dueCares(now=Date.now()){ return cares.filter(c=>!c.reminded&&now>=c.dueAt).map(c=>{c.reminded=true;return c;}); },
    // 睡前整理：把今天的记事拼成日记骨架，感受由婉清自己写，不代写假经历
    diarySkeleton(dayNotes){ return dayNotes.map(n=>`- ${n.text}`).join("\n"); },
  };
}
