import {actor, cookie, head, ink, line, oval, path, prop} from "./characters";
import {ease, lerp, ring, smooth} from "./ease";
import {rand} from "./noise";

type C = CanvasRenderingContext2D;
type Beat = {stage?: string, prop: string, seconds: number, focus: string};
const paper="#fff5da";
const dark="#14132d";
const skin="#ffb471";
const red="#fe512d";
const yellow="#ffce45";

// Coordinates are in the 540 x 960 drawing space. The lower band is reserved for dialogue.
function close(c:C,x:number,y:number,s:number,angle:number,expression:string,t:number,speaking:boolean,look:number,ghost=false,adult=false){
  c.save();
  c.translate(x,y);
  c.scale(s,s);
  c.rotate(angle);
  const color=ghost?dark:adult?"#9d70e7":red;
  path(c,"M -43 51 Q -89 44 -98 112 L -114 242 H 104 L 96 131 Q 87 46 38 54 Z",color,ghost?0:5);
  if(!ghost){
    path(c,"M -82 94 Q -67 112 -45 115 L -57 213 H -103 Z",adult?"#692fb0":"#cc3528");
    if(adult){
      path(c,"M -43 99 L 34 95 L 60 235 H -57 Z",paper,4);
      line(c,[-36,105,-50,62],paper,8);
      line(c,[33,100,48,60],paper,8);
    }else{
      path(c,"M -55 54 Q -75 84 -27 90 Q 11 104 51 77 Q 66 50 36 49 Z","#ca3528",5);
      line(c,[-16,90,-21,124],paper,5);
      line(c,[11,89,16,126],paper,5);
      oval(c,40,114,10,10,yellow,3);
      path(c,"M 40 106 L 34 115 L 40 114 L 38 121 L 46 112 L 41 113 Z",ink);
    }
  }
  head(c,ghost,adult,expression,t,speaking,look,!ghost&&!adult);
  c.restore();
}

function hand(c:C,x:number,y:number,angle:number,open:boolean,ghost=false){
  c.save();
  c.translate(x,y);
  c.rotate(angle);
  const color=ghost?dark:skin;
  const edge=ghost?0:4;
  if(open){
    path(c,"M -17 17 Q -31 11 -32 -3 Q -32 -12 -24 -9 L -17 -3 L -22 -30 Q -23 -42 -13 -39 L -4 -17 L -3 -43 Q 0 -54 8 -45 L 10 -20 L 17 -39 Q 25 -44 28 -35 L 23 -14 L 33 -25 Q 43 -27 42 -18 L 30 5 Q 25 25 10 26 L -8 26 Z",color,edge);
    if(!ghost)line(c,[-18,4,-7,0,4,6],ink,2.5);
  }else{
    path(c,"M -17 19 Q -24 -3 -15 -11 Q -8 -17 2 -11 L 3 -42 Q 3 -55 14 -54 Q 21 -54 20 -41 L 18 -11 Q 37 -9 25 16 L 12 25 L -7 26 Z",color,edge);
    if(!ghost)line(c,[-12,-3,2,4,9,0,7,-7],ink,2.4);
  }
  c.restore();
}

function sleeve(c:C,from:number[],to:number[],width:number,color=red){
  const points=[...from,...to];
  line(c,points,ink,width+9);
  line(c,points,color,width);
  line(c,[to[0]-width*.36,to[1],to[0]+width*.36,to[1]],paper,7);
}

function scatter(c:C,x:number,y:number,t:number,chip=false){
  if(t<0)return;
  for(let i=0;i<18;i++){
    const dx=(rand(31,i)-.5)*600;
    const dy=rand(55,i)*340+80;
    c.save();
    c.translate(x+dx*t,y-dy*t+630*t*t);
    c.rotate(t*9+i);
    const r=3+rand(5,i)*(chip?11:6);
    path(c,"M 0 0 L "+r+" 2 L 2 "+r+" L -3 3 Z",chip?paper:i%2?yellow:"#9c4a25",chip?2:1);
    c.restore();
  }
}

function floor(c:C){
  path(c,"M 0 554 Q 265 502 540 554 V 960 H 0 Z","#22284b");
  for(let i=0;i<4;i++)line(c,[0,579+i*60,540,579+i*60],"#161c39",3);
  for(let i=-2;i<=2;i++)line(c,[270+75*i,540,270+235*i,890],"#181f3d",3);
}

function speed(c:C,x:number,y:number,t:number){
  if(t<0||t>.46)return;
  c.save();
  c.globalAlpha=1-smooth(0,.46,t);
  for(let i=0;i<42;i++){
    const a=i*2.4;
    const r=235+rand(27,i)*170+100*t;
    const r2=r+rand(62,i)*180+40;
    line(c,[x+Math.cos(a)*r,y+Math.sin(a)*r,x+Math.cos(a)*r2,y+Math.sin(a)*r2],i%3?paper:yellow,4);
  }
  c.restore();
}

export function stage(c:C,shot:Beat,t:number,talking:boolean){
  const progress=t/shot.seconds;
  const pop=ease("back",t*4);
  const jolt=ring(t,5,7);
  const f=shot.stage;
  const food=shot.prop;
  const gaze=1-2*smooth(.62,.75,t);
  c.save();
  if(f==="sneak"){
    const grab=smooth(.05,.57,t);
    const bite=smooth(.64,.74,t);
    const down=ease("inOut",(t-.76)*2);
    const turn=smooth(1.12,1.48,t);
    const reveal=ease("out",(t-1.6)*1.2);
    const x=lerp(271,164,reveal);
    const y=lerp(343,416,reveal);
    const scale=lerp(2.95,1.78,reveal);
    c.translate(x,y);
    c.scale(scale,scale);
    c.rotate(-.10+.18*turn+.045*Math.sin(7*t));
    const tip=lerp(50,14,grab)+down*55;
    const height=lerp(88,37,grab)+down*131;
    if(reveal>0){
      c.save();
      c.translate(128,39);
      c.scale(1,Math.max(.02,reveal));
      path(c,"M -64 169 Q -58 30 -24 18 L 50 33 Q 62 96 47 169 Z",dark);
      head(c,true,false,"point",t,false,-1,false);
      c.restore();
    }
    close(c,0,0,1,0,turn>.7?"worry":bite>.4?"chew":"talk",t,grab>.3&&bite<.4,turn*1.8-.85);
    sleeve(c,[77,129],[tip+9,height+23],28);
    if(bite<1){
      c.save();
      c.translate(tip,height-6);
      c.scale(1-bite,1-bite);
      if(food==="cookies")cookie(c,0,0,23,grab*.5);
      else prop(c,food,0,0,.3,t);
      c.restore();
    }
    oval(c,tip+4,height+12,14,12,skin,4);
    line(c,[tip-5,height+7,tip-4,height+13],ink,2);
    if(bite>0)scatter(c,11,30,t-.65);
  }else if(f==="confront"){
    const step=ease("out",t*3);
    const tilt=-.1+step*.2;
    close(c,270,318+34*(1-step),2.3+.16*progress,tilt,"point",t,talking,.65,false,true);
    c.save();
    c.translate(270,655-125*step);
    c.rotate(-.16+.08*step);
    c.scale(1.83,2.2);
    if(food!=="none")prop(c,food,0,0,1,t);
    for(const d of [-1,1]){
      oval(c,d*83,10,15,18,skin,4);
      line(c,[d*78,5,d*75,11],ink,2.5);
    }
    c.restore();
    // Foreground shoulder and hair give the grown-up a specific target.
    c.save();c.translate(548,644);c.scale(1.45,1.45);
    path(c,"M -87 70 Q -88 -18 -27 -69 L 72 -34 L 68 170 H -104 Z",red,6);
    path(c,"M -78 -49 Q -118 -77 -85 -99 Q -103 -133 -67 -148 Q -72 -185 -26 -186 Q 9 -222 50 -168 L 100 -151 L 86 -41 Q 14 -18 -78 -49 Z",dark,5);
    oval(c,-77,-57,15,23,skin,5);
    c.restore();
  }else if(f==="deny"||f==="plead"){
    const deny=f==="deny";
    const shock=smooth(.53,.72,t);
    const tilt=deny?Math.sin(15*t)*.19*(1-shock):-.12+.09*pop;
    const x=270+(deny?Math.sin(t*15)*32*(1-shock):32);
    const y=347+38*shock-28*pop;
    const s=deny?2.45:2.25;
    close(c,x,y,s,tilt,deny&&shock>.5?"panic":"worry",t,talking,deny?gaze:-.85);
    const lift=pop*(1-.44*shock);
    for(const d of [-1,1]){
      const hx=270+d*(165+15*lift);
      const hy=586-150*lift+20*d;
      sleeve(c,[x+d*106,618],[hx,hy+47],63);
      c.save();c.translate(hx,hy);c.scale(d*1.76,1.76);
      hand(c,0,0,.15,deny||d>0);
      c.restore();
    }
    if(!deny&&food==="cookies")cookie(c,104,333-18*pop,49,-.35);
    if(deny&&shock>0){
      const p=t-.55;
      path(c,"M 445 "+(210+200*p)+" q -42 54 -8 57 q 30 -1 8 -57 Z","#83ebfb",4);
    }
  }else if(f==="rise"){
    floor(c);
    const rise=ease("back",(t-.16)*1.48);
    const recoil=smooth(.42,.7,t);
    const x=193-51*recoil;
    const y=686;
    const h=lerp(39,459,rise);
    path(c,"M "+(x-47)+" 693 Q "+(x+70)+" 639 358 636 L 435 675 Q 330 721 "+(x-47)+" 693 Z",dark);
    c.save();c.translate(385,668);c.scale(1,Math.max(.04,h/460));
    path(c,"M -122 0 Q -70 -123 -72 -230 Q -45 -306 43 -280 Q 70 -129 78 -12 Z",dark);
    c.translate(0,-313);c.scale(1.56,1.56);
    head(c,true,false,"point",t,false,-.95,false);
    c.restore();
    actor(c,x,y,1.32,"kid",recoil>.4?"gasp":"peek",t,false,1,true);
    if(recoil>.1)speed(c,x,394,t-.43);
  }else if(f==="count"){
    const lean=.09-.19*pop;
    close(c,359,364,2.05,lean,"point",t,talking,-1,true);
    line(c,[261,610,214,544,156,460],dark,73);
    c.save();c.translate(149,460);c.scale(1.6,1.6);hand(c,0,0,-.25,false,true);c.restore();
    for(let i=0;i<6;i++){
      const dt=t-.12-i*.095;
      if(dt<0)continue;
      const size=ease("back",dt*6);
      const x=69+103*(i%2);
      const y=148+96*Math.floor(i/2);
      if(food==="cookies")cookie(c,x,y,43*size,.18*i);
      else prop(c,food,x,y,.41*size,dt);
    }
  }else if(f==="aside"){
    const lean=ease("inOut",t*1.4);
    close(c,190-65*lean,424,1.95,-.18,"panic",t,false,1);
    close(c,427-65*lean,295+30*lean,2.22,-.18*lean,"point",t,talking,-1,true);
    line(c,[374,580,306,520,287,455],dark,66);
    c.save();c.translate(286,456);c.scale(1.6,1.6);hand(c,0,0,-.5,false,true);c.restore();
  }else if(f==="bite"){
    const hit=.78;
    const snap=ease("out",(t-hit)*5);
    const grip=smooth(0,.54,t);
    const gulp=smooth(1.23,1.66,t);
    const pull=ease("out",(t-1.8)*1.2);
    const kick=ring(t-hit,5,6);
    const x=270+kick*14-15*pull;
    const y=311-41*grip+53*gulp+5*Math.sin(8*t)*pull;
    c.translate(270,475);
    c.scale(1.12-.4*pull,1.12-.4*pull);
    c.translate(-270,-475);
    close(c,x,y,2.85,-.09+.13*gulp,grip<.95?"gasp":gulp>.5?"panic":"chew",t,false,1-2*gulp+2*smooth(2.1,2.3,t));
    const px=x+53+55*snap;
    const py=y+262-165*grip+179*gulp;
    c.save();c.translate(px,py);c.rotate(.06-.22*snap+.06*pull*Math.sin(t*8));
    sleeve(c,[75,384],[126,43],68);
    c.scale(1.65,2.2);
    prop(c,snap>0&&food==="plate"?"plate":food==="plate"?"empty":food,0,0,1,2);
    oval(c,73,10,16,17,skin,3);
    c.restore();
    if(snap>0)scatter(c,x+7,y+89,t-hit,true);
    speed(c,x,y+74,t-hit);
    if(pull>.01){
      c.save();
      c.translate(621-80*pull,366+13*Math.sin(t*12));
      c.rotate(-.15+.06*Math.sin(t*9));
      c.scale(1.54,1.54);
      head(c,true,false,"laugh",t,false,-1,false);
      c.restore();
    }
  }
  c.restore();
}
