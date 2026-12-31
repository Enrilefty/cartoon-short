import {realpathSync,statSync} from "node:fs";
import {resolve} from "node:path";
const stages=["awakening","flourish","bravado","betrayal","insist","cascade","verdict","afterthought"];
function fields(object,allowed){
  if(!object||typeof object!=="object"||Array.isArray(object))throw Error("Expected a JSON object.");
  for(const key of Object.keys(object)) if(!allowed.includes(key))throw Error("Unknown castle field "+key);
}
function clip(root,folder,file){
  if(typeof file!=="string"||!/^[A-Za-z0-9_-]+\.(wav|mp3)$/.test(file))throw Error("Expected a local WAV or MP3 basename.");
  const p=resolve(root,"public",folder,file);
  if(!statSync(p,{throwIfNoEntry:false})?.isFile()||realpathSync(p)!==p)throw Error("Missing or linked audio file "+file);
}
const frame=(n,max)=>Number.isInteger(n)&&n>=0&&n<max;
export function validateCastle(root,story){
  fields(story,["title","premise","setting","foley","shots"]);
  if(story.foley!==undefined)clip(root,"sfx",story.foley);
  let frames=0;
  for(const shot of story.shots){
    fields(shot,["stage","seconds","voice","delay","cards","lips"]);
    if(!stages.includes(shot.stage))throw Error("Unknown castle stage.");
    if(!Number.isInteger(shot.seconds*10)||shot.seconds<1||shot.seconds>6)throw Error("Use 1–6 seconds in tenths.");
    const d=Math.round(shot.seconds*30);
    frames+=d;
    if(shot.voice!==undefined)clip(root,"voice",shot.voice);
    if(shot.delay!==undefined&&(!shot.voice||!frame(shot.delay,d)))throw Error("Invalid voice delay.");
    if(!Array.isArray(shot.cards)||shot.cards.length>4)throw Error("Use 0–4 caption cards per shot.");
    let prev=-1;
    for(const card of shot.cards){
      fields(card,["at","text","mark","until"]);
      if(!frame(card.at,d)||card.at<=prev)throw Error("Check caption order.");
      if(card.until!==undefined&&(!frame(card.until,d+1)||card.until<=card.at))throw Error("Check caption end.");
      prev=(card.until??(card.at+1))-1;
      const rows=typeof card.text==="string"?card.text.split("|"):[];
      if(rows.length<1||rows.length>2||rows.some(row=>!row.trim()||row.length>22||/[\r\n\t]/.test(row)))throw Error("Use one or two lines, up to 22 characters each.");
      if(card.mark!==undefined&&(typeof card.mark!=="string"||!card.mark.trim()||!card.text.toLowerCase().includes(card.mark.toLowerCase())))throw Error("Caption emphasis must appear in text.");
    }
    prev=-1;
    if(shot.lips!==undefined){
      if(!Array.isArray(shot.lips))throw Error("Expected an array of lip keys.");
      for(const k of shot.lips){
        if(!Array.isArray(k)||k.length!==3||!frame(k[0],d-(shot.delay??0))||k[0]<=prev||k.slice(1).some(x=>!Number.isFinite(x)||x<0||x>1))throw Error("Check lip keys.");
        prev=k[0];
      }
    }
  }
  if(frames<240||frames>900)throw Error("Total duration must be between 8 and 30 seconds.");
  return {story,frames};
}
