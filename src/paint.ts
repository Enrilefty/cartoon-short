import {stage} from "./stage";
import {ease, lerp, smooth, ring} from "./ease";
import {rand} from "./noise";
import {paintGrain} from "./grain";
import {actor, prop, line, ink, oval, path} from "./characters";
import type {Caption} from "@remotion/captions";

type C = CanvasRenderingContext2D;
type Shot = {stage?:string, seconds:number, focus:string, action:string, prop:string, caption:string, sound:string, accent?:string, voice?:string};
const light="#fff8db";
const yellow="#ffcf42";
const W=540;
const H=960;
const talkingTime:Record<string,number>={"01.wav":2.82,"02.wav":1.01,"03.wav":0.54,"04.wav":0.92,"05.wav":0.92,"06.wav":0.67};

function caption(c:C, words:Caption, seconds:number, t:number){
  const text=words.text.toUpperCase();
  const pieces=text.split(/\s+/);
  let font=47;
  let rows:string[]=[];
  function layout(size:number){
    c.font="800 "+size+"px Display";
    const lines:string[]=[];
    let row="";
    for(const piece of pieces){
      const next=row?row+" "+piece:piece;
      if(c.measureText(next).width>430 && row){
        lines.push(row);
        row=piece;
      }else row=next;
    }
    lines.push(row);
    return lines;
  }
  do{
    rows=layout(font);
    if(rows.length<=3 && rows.every(r=>c.measureText(r).width<=437))break;
    font-=2;
  }while(font>20);
  let word=0;
  const cursor=Math.min(pieces.length-1,Math.floor(t/Math.max(0.45,seconds)*pieces.length));
  const lineHeight=font*1.04;
  const y=821-(rows.length-1)*lineHeight/2;
  c.save();
  c.textAlign="left";c.textBaseline="middle";
  c.translate(0,3*ring(t,4,12));
  rows.forEach((row,i)=>{
    const space=c.measureText(" ").width;
    let x=(W-c.measureText(row).width)/2;
    const ty=y+lineHeight*i;
    for(const s of row.split(" ")){
      c.save();
      c.translate(x,ty);
      const accent=word===cursor;
      c.lineWidth=9;c.strokeStyle=ink;
      c.strokeText(s,1.5,3);
      c.strokeText(s,0,0);
      c.fillStyle=accent?yellow:light;
      c.fillText(s,0,0);
      x+=c.measureText(s).width+space;
      word++;
      c.restore();
    }
  });
  c.restore();
}

function graphic(c:C,text:string,x:number,y:number,angle:number,t:number){
  c.save();
  c.translate(x,y);
  c.rotate(angle+ring(t,3,8)*.09);
  let size=84;
  c.font="900 "+size+"px Display";
  while(c.measureText(text).width>400 && size>24){
    size-=3;
    c.font="900 "+size+"px Display";
  }
  const bump=ease("back",Math.min(1,t*5));
  c.scale(.45+.55*bump,.45+.55*bump);
  c.textAlign="center";c.textBaseline="middle";
  c.lineWidth=14;
  c.strokeStyle=ink;c.strokeText(text,4,6);
  c.strokeStyle=ink;c.strokeText(text,0,0);
  c.fillStyle=yellow;c.fillText(text,0,0);
  c.restore();
}

function dust(c:C,t:number){
  c.save();
  for(let i=0;i<29;i++){
    const x=340+(rand(15,i)-.5)*330+Math.cos(t*(1+rand(8,i))+i)*4;
    const y=120+((rand(16,i)*430+t*11)%430);
    c.globalAlpha=0.19+0.4*rand(17,i);
    oval(c,x,y,1+rand(18,i)*1.2,1.3,"#ffdc78");
  }
  c.restore();
}
function sparks(c:C,x:number,y:number,t:number){
  const progress=smooth(0,.6,t);
  c.save();
  c.translate(x,y);
  c.globalAlpha=1-progress;
  for(let i=0;i<13;i++){
    c.save();
    c.rotate(i*2.4);
    const r=115+progress*(45+rand(52,i)*72);
    line(c,[r,0,r+18,0],i%3===0?light:yellow,5);
    c.restore();
  }
  c.restore();
}

export function paint(c:C,background:HTMLImageElement,shot:Shot,words:Caption,frame:number,order:number){
  const t=frame/30;
  const elapsed=t/shot.seconds;
  const focus=shot.focus;
  const double=focus==="duo";
  const closeup=focus==="prop";
  const zoom=shot.stage?1.16+elapsed*.1:(double?1.03:closeup?1.14:1.18)+ease("out",elapsed)*.065;
  const punch=shot.action==="gasp" || shot.action==="shake" || shot.sound==="slam";
  const kick=punch?ring(t,8,7):0;
  const talkTime=shot.voice?(talkingTime[shot.voice]??shot.seconds*.84):shot.seconds*.78;
  const talking=t<talkTime&&(["talk","point","shake","laugh"].includes(shot.action));
  const glide=ease("out",Math.min(1,t*3.6));
  c.resetTransform();
  c.clearRect(0,0,1080,1920);
  c.scale(2,2);
  c.lineCap="round";c.lineJoin="round";
  c.save();
  c.translate(W/2+kick*6,H/2+kick*4);
  c.scale(zoom,zoom);
  c.translate(-W/2+Math.sin(t*.8+order)*4,-H/2);
  c.drawImage(background,0,0,W,H);
  dust(c,t);
  c.restore();
  const vignette=c.createLinearGradient(0,470,0,960);
  vignette.addColorStop(0,"#10172c00");
  vignette.addColorStop(.72,"#10142e91");
  vignette.addColorStop(1,"#0c102aca");
  c.fillStyle=vignette;
  c.fillRect(0,470,W,490);
  c.save();
  c.translate(270,495);c.scale(1+kick*.023,1+kick*.023);c.translate(-270,-495);
  const y=703;
  const slide=(1-glide)*19;
  if(shot.stage){
    stage(c,shot,t,talking);
  }else if(double){
    c.save();
    c.globalAlpha=.95;
    const enter=ease("back",Math.max(0,t-.32)*1.8);
    const x=324+43*enter;
    const sy=672-36*enter;
    const s=.98+.32*enter;
    c.translate(x,sy);
    c.scale(-1,1);
    actor(c,0,0,s,"shadow",t<.45?"idle":shot.action,t,talking,-.7);
    c.restore();
    actor(c,175-slide,y,1.18,"kid",shot.action,t,talking,1,shot.prop==="cookies");
    prop(c,shot.prop,289,650,.91,t);
  }else if(closeup){
    c.save();
    c.translate(270,458);
    c.rotate(-.17+ring(t,4,5)*.08);
    c.scale(1,1.7);
    prop(c,shot.prop,0,0,2.16,t);
    c.restore();
    for(let i=0;i<16;i++){
      const f=rand(28,i)*.42+.4;
      const p=t*f;
      const x=244+rand(115,i)*82-41+(rand(75,i)-.6)*290*p;
      const y=370-290*p+380*p*p;
      if(y>706)continue;
      c.save();c.translate(x,y);c.rotate(t*5+i);
      const size=3+rand(13,i)*7;
      path(c,"M 0 0 l "+size+" 3 l -2 "+size+" l -8 -6 Z",i%2===0?"#fff1ce":"#f2a629",2);
      c.restore();
    }
    sparks(c,270,453,t);
  }else{
    const side=focus==="shadow"?-1:1;
    const hasProp=shot.prop!=="none";
    const adult=focus==="grownup";
    const heroX=hasProp?(side===-1?338:195):270;
    const heroY=hasProp?y+18:741;
    const scale=hasProp?1.47:1.78;
    c.save();c.translate(heroX+slide*side,heroY);c.scale(side,1);
    if(focus==="shadow"){
      c.globalAlpha=.95;
      c.translate(0,-55);
    }
    actor(c,0,0,scale,focus,shot.action,t,talking,adult?.7:hasProp?.8:side*.65,focus==="kid");
    c.restore();
    if(hasProp){
      const px=side===-1?146:386;
      const py=654;
      if(focus==="shadow" && shot.prop==="cookies"){
        c.save();
        c.fillStyle="#fff6cf";c.strokeStyle=ink;c.lineWidth=5;
        c.beginPath();c.ellipse(px,py-80,118,103,-.15,0,Math.PI*2);
        c.fill();c.stroke();
        c.restore();
        prop(c,shot.prop,px,py-59,1.18,t);
      }else prop(c,shot.prop,px,py,1.3,t);
    }
    if(punch)sparks(c,heroX,395,t);
  }
  if(shot.accent)graphic(c,shot.accent,shot.focus==="shadow"?136:270,shot.focus==="shadow"?378:240,-.1,t);
  c.restore();
  if(shot.stage){
    const shade=c.createLinearGradient(0,660,0,935);
    shade.addColorStop(0,"#10142c00");
    shade.addColorStop(.53,"#10142cd9");
    shade.addColorStop(1,"#10142c");
    c.fillStyle=shade;
    c.fillRect(0,660,540,300);
  }
  if(shot.stage!=="bite" || t>=.77)caption(c,words,talkTime,t);
  c.resetTransform();
  paintGrain(c,frame);
}
