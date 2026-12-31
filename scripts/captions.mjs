import {writeFileSync,mkdirSync} from "node:fs";
import {resolve} from "node:path";
import {args,readStory,root} from "./story.mjs";

function tc(f){
 const ms=Math.round(f*1000/30);
 return new Date(ms).toISOString().slice(11,23).replace(".",",")
}
const {story:src,out}=args();
const {story}=readStory(src);
let from=0;
const cues=[];
for(const shot of story.shots){
 const end=Math.round(shot.seconds*30);
 const cards=shot.cards??[{at:0,text:shot.caption}];
 cards.forEach((card,i)=>{
   const first=tc(from+card.at),last=tc(from+(card.until??cards[i+1]?.at??end));
   cues.push([String(cues.length+1),first+" --> "+last,card.text.replaceAll("|","\n")].join("\n"));
 });
 from+=end;
}
mkdirSync(resolve(root,"out"),{recursive:true});
const name=out.replace(/\.mp4$/,".srt");
writeFileSync(resolve(root,name),cues.join("\n\n")+"\n",{flag:"wx"});
console.log("Saved "+name);
