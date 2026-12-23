// 群聊读空气：什么时候说话、什么时候闭嘴
export function decide({mentioned=false,secondsSinceLastMsg=0,msgsInLastMinute=0,myLastSpeakAgo=999,topicMatch=0}={}){
 if(mentioned)return{action:"reply",why:"被点名"};
 if(msgsInLastMinute>=20)return{action:"silent",why:"群里太热闹不刷屏"};
 if(myLastSpeakAgo<30)return{action:"silent",why:"刚说过话"};
 if(secondsSinceLastMsg>600&&topicMatch>0.5)return{action:"revive",why:"冷场且话题对口，救场"};
 if(topicMatch>0.8&&secondsSinceLastMsg>20)return{action:"join",why:"话题对口自然接话"};
 return{action:"silent",why:"没必要插话"};}
export function batch(messages,max=5){return messages.slice(-max);}
