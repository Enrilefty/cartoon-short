import {c,set,go,end,box,grad,line,oval,ink,shape,alpha,glow,spark,blue,milk,gold,light,accent,keys} from './draw';
import {clamp,ease,lerp,smooth,ring} from '../ease';
import {player,Puppet} from './player';
import {lamp} from './lamps';
import {room,vignette,shelves} from './room';
import {paintGrain} from '../grain';
import {rand} from '../noise';
import type {Caption} from '@remotion/captions';
export type Panel={at:number,text:string,mark?:string,until?:number};
export type Take={stage:string,seconds:number,voice?:string,delay?:number,cards:Panel[],lips?:number[][]};
const bl=(f:number,...centers:number[])=>Math.max(0,...centers.map(k=>1-smooth(0,2.45,Math.abs(f-k))));
const bounce=(f:number,t:number,d=9)=>ease('back',(f-t)/d);
const wave=(t:number)=>Math.sin(t*.16);
function speech(a:Take,f:number){
 const v=f-(a.delay??0),arr=a.lips;
 if(!arr)return {jaw:0,round:0};
 function channel(n:number){return keys(v,...arr!.flatMap(r=>[r[0],r[n]]))}
 return {jaw:channel(1),round:channel(2)};
}
function streaks(x:number,y:number,f:number,intensity:number){
 if(intensity<=0)return;
 go(x,y);alpha(intensity);
 for(let j=0;j<54;j++){
  go(0,0,1,j*.116);
  const k=rand(411,j)*240+(j%2?413:588)+f%4*19;
  shape('M'+k+' 0 L1420 -26 L1420 23Z',j%3?'#ffc77449':'#fff1a182');
  end()
 }end()
}
function backdrop(f:number,x=0,y=0,k=1,r=0,b=0){
 go(540,860,k,r);c.translate(-540+x,-860+y);room(f,b);end()
}
function wake(f:number){
 const p=keys(f,0,.98,6,1.03,25,1,33,.96,47,1.02,92,1.08);
 const up=keys(f,0,.22,12,.05,24,.05,28,0,37,1.14,46,.96,57,1);
 const retreat=keys(f,0,0,39,0,44,-.11,50,1.11,56,.89,64,1);
 const peek=keys(f,0,0,57,0,66,1.12,75,.96,86,1);
 const rise=keys(f,0,.7,5,-.1,12,0,34,0,40,-.08,46,.91,53,.78,63,.82,69,1,77,.92);
 const flash=keys(f,0,.38,4,0,28,0,32,.8,37,0);
 backdrop(f,-30+30*retreat,35,1.06,-.035);
 go();alpha(flash);box(0,0,1080,1920,'#bebfff82');end();
 go(540,900,p);c.translate(-540,-900);
 const awake=smooth(26,33,f);
 const a:Puppet={mood:f<34?'regal':f<60?'shock':'panic',tilt:keys(f,0,-.23,8,.06,16,-.08,35,-.1,44,.06,49,-.27,55,-.06,63,-.13,77,-.19,91,-.15),
  gaze:keys(f,0,.2,10,0,32,0,35,.98),look:-smooth(31,35,f)*.7,blink:bl(f,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,42,62),
  turn:-.22+.84*smooth(38,47,f),ears:.09+rise*.23-.31*retreat,hair:wave(f)*.18+retreat*.27,
  tuck:rise,left:[-172,229-126*rise,-.14,'fist'],right:[156,259-129*rise,.18,'fist'],sweat:clamp((f-57)/29),drift:wave(f)*24};
 const wiggle=retreat*2.8*Math.sin(f*1.76);
 // A shadow starts in lockstep and then strikes an independent pose.
 const sx=676+up*46-18*peek,sy=666-up*115+38*peek+7*wave(f);
 const shadow:Puppet={...a,shade:true,awake,blink:f<29?0:bl(f,49,74),turn:-.18-.4*peek,tilt:-.09-.15*peek,look:.38-.44*peek,gaze:-.81+.84*peek,
  mood:f<52?'sly':'regal',tuck:0,left:f<32?a.left:[-149,311,-.4,'fist'],right:f<32?a.right:[168+34*peek,257-145*peek,.43+.29*Math.sin(f*.58)*peek,'palm']};
 // Cast shadow joins the body below the frame.
 shape('M448 1624 Q493 1085 626 854 L859 883 Q863 1461 684 1687Z','#140e2a');
 player(shadow,sx,sy,1.46+.12*up,.04,1+keys(f,21,0,28,-.12,34,.11,41,-.03,49,0));
 const j=keys(f,0,65,5,-29,11,5,23,0,43,0,48,-68,56,43,62,0);
 player(a,412-65*retreat+wiggle,981+retreat*93+j+wave(f)*7,1.63-.24*retreat,-.05-.04*retreat,1+keys(f,0,-.09,5,.04,12,0,41,0,44,-.09,49,.14,56,-.06,62,0));
 if(f>25&&f<47)accent(452,363,f-25,-2.2);
 if(f>43)accent(204,798,f-43,-2.41,'#fff5ae');
 if(f>67){const size=keys(f,68,0,74,1.1,81,0);spark(736,786,31*size,'#ffffd9',.26)}
 end()
}
function flourish(f:number,m:ReturnType<typeof speech>){
 const launch=bounce(f,5,12),height=keys(f,0,0,5,-45,15,164,20,179,31,-26,38,0);
 const scale=keys(f,0,1.89,5,2.03,13,1.25,19,1.27,31,1.33,38,1.44);
 const fold=keys(f,0,.68,4,.87,10,.03,13,0);
 const flutter=keys(f,0,.16,5,-.19,10,.22,15,-.05,20,0,28,.08,31,-.18,36,.035,39,0);
 backdrop(f+90,68,-28,1.05,-.058);
 streaks(532,871,f,keys(f,4,0,10,.98,26,.15,33,0));
 oval(540,1572,257-height*.4,56-height*.1,'#2310338c');
 const a:Puppet={...m,mood:f<7?'angry':f<31?'beaming':'regal',blink:bl(f,4,5,6,31),spread:launch,
  turn:.14,tilt:keys(f,0,.13,5,.2,13,-.12,20,-.08,28,.02,32,.14,38,0),hair:wave(f),ears:-.16*wave(f),hop:clamp(height/160),drift:47*wave(f-10),
  tuck:fold,gaze:.23,look:-.16,left:[-168-156*launch,161-57*launch,-.23-.6*launch,f<8?'fist':'claw'],right:[168+156*launch,170-87*launch,.29+.63*launch,f<8?'fist':'claw']};
 const x=523+18*launch,y=940-height;
 player({...a,shade:true,awake:0},x+161,y-178,scale*1.08,.07,1+flutter);
 player(a,x,y,scale,-.027,1+flutter);
 for(const i of [-1,1]){
   go(540,685,i,0,1);

   const v=keys(f,8,0,14,1,23,0);if(v){go();alpha(v);line('M273 596 Q478 545 506 333 M330 606 Q421 573 441 548','#ffc681',6);end()}
   end()
 }
}
function boast(f:number,m:ReturnType<typeof speech>){
 const hit=keys(f,0,0,4,-.29,8,1.08,14,.76,23,.65,28,.45,33,1.28,40,1.1,52,1);
 const chin=keys(f,0,0,6,.04,10,-.2,17,-.11,25,.14,32,-.13,43,-.07,52,.03);
 backdrop(f+132,22*hit,0,1.16+.08*hit,chin*.33);
 player({shade:true,awake:0,tilt:chin},811,622,2.15,.04);
 const a:Puppet={...m,mood:f<7?'regal':f<24?'angry':f<42?'regal':'sly',gaze:keys(f,0,.26,5,-.2,10,.15,26,.1,32,-.14,46,-.1,50,.9),
   blink:bl(f,5,6,27,28,47),turn:.37*Math.sin(f*.208),tilt:chin,ears:.1*wave(f),hair:.6*wave(f+4),
   left:[-136+hit*43,307-87*hit,-.02+hit*.49,'fist',1.17],right:[146,293,.5,'fist'],spread:.21,tail:wave(f)};
 player(a,534+31*Math.sin(f*.19),867-hit*62,1.91+.22*hit,.02,1+.05*wave(f));
 if(f>5&&f<25)accent(164,584,f-5,-2.24);
 if(f>34){const k=keys(f,34,0,39,1,45,0);spark(649,1023,k*34,'#fffdf0',f*.05)}
}
function expose(f:number,m:ReturnType<typeof speech>){
 const jump=keys(f,0,0,3,-.1,10,1.12,17,.93,23,1);
 const show=keys(f,0,0,25,0,29,-.08,36,1.1,42,.93,48,1);
 const pop=bounce(f,30,10),gem=smooth(31,34,f);
 backdrop(f+186,76-54*show,59,1.1,.042);
 const s:Puppet={...m,shade:true,mood:f<26?'flat':'sly',tilt:-.12+.12*wave(f),gaze:keys(f,0,-.2,9,0,20,-.1,26,-.66,46,-.72,52,0),look:.6*smooth(17,22,f),
   blink:bl(f,24,53),turn:-.3-.35*show,hair:wave(f)*.26,brow:wave(f),left:[-174-19*show,205+45*show,-1.37-1.1*show,'point',1.04],right:[141,303,.5,'fist']};
 const y=349+205*jump-68*show;
 shape('M368 1681 Q707 1239 598 780 L875 779 Q921 1458 520 1681Z','#140e2a');
 player(s,752-93*jump+93*show,y,1.68-.43*show,-.19+.17*show,1+keys(f,0,.09,9,-.07,14,.02,18,0));
 const a:Puppet={mood:f<7?'regal':f<30?'shock':'panic',blink:bl(f,6,31,32,56),sweat:clamp((f-12)/36),
   gaze:keys(f,0,.72,22,.96,30,.94,34,.61,46,.38,53,.89),look:keys(f,0,0,7,-.9,27,-.83,35,.86,48,.68,54,-.74),
   turn:.45,tilt:keys(f,0,.12,8,-.17,17,-.12,28,-.23,35,.19,45,.04,53,-.16,62,-.11),
   blush:show,ears:.15*show,drift:wave(f)*20,bunny:Math.max(.01,pop),light:gem};
 const x=266+129*show,y2=1205-259*show;
 go();alpha(show*.87);oval(396,1480,240,34,'#2b183e');end();
 player(a,x+2*Math.sin(f*1.6),y2+keys(f,0,0,6,8,11,-63,16,0,28,0,33,60,39,-16,46,0),1.47-.32*show,-.025,1+keys(f,3,0,9,.09,15,0,32,-.08,40,.027,48,0));
 if(f>30){accent(658,1172,f-30,-.52);spark(563,1119,29*keys(f,33,0,39,1,48,0),'white',.4)}
}
function insist(f:number,m:ReturnType<typeof speech>){
 const finger=bounce(f,4,9);
 const pinch=smooth(20,26,f);
 const b=keys(f,0,0,5,-.23,11,1.14,18,.8,23,.69,29,1,37,.76,45,1.33,53,1.11,60,.71,65,.36);
 backdrop(f+249,24*b,10,1.17,.018-.051*b);
 player({shade:true,awake:0},898,602,1.97);
 const a:Puppet={...m,mood:f<7?'panic':f<24?'angry':f<40?'plead':f<54?'angry':'guilty',turn:keys(f,0,.61,8,.12,17,-.07,27,-.57,39,-.21,44,.03,56,.11,64,.33),
   gaze:keys(f,0,.8,11,0,20,-.2,24,-.89,35,-.69,40,0,56,0,61,.84),look:.07,blink:bl(f,6,7,24,42,43,57),
   ears:wave(f)*.11,hair:wave(f-9)*.72,blush:.74,sweat:clamp((f-35)/27),tilt:keys(f,0,-.17,6,.11,13,-.09,21,.06,28,-.21,39,.09,44,.15,50,.04,65,-.09),
   left:[-123-67*finger-8*pinch,306-211*finger+16*pinch,-.43+.33*finger+.15*pinch,f<7?'fist':f<24?'point':f<43?'pinch':'fist',1.12+finger*.19],
   right:[139,306,.35,'fist'],bunny:1,light:1,carry:true};
 player(a,551+45*finger,867-68*b,1.64+.18*b,.025,1+.045*wave(f));
 if(f>6)accent(183,807,f-6,-1.97);
}
function reveal(f:number){
 const pull=ease('out',(f-1)/23),lights=smooth(3,35,f);
 const k=1.965-.965*pull+keys(f,19,0,24,-.043,30,.018,38,0);
 go(540,928,k,.053*(1-pull));c.translate(-471-69*pull,-1053+125*pull);
 room(f+315,lights,true);shelves(f);
 oval(502,1454,202,32,'#3a183ca3');
 shape('M409 1458 Q612 1340 611 1024 L771 1095 Q762 1382 551 1462Z','#140e2a');
 const specs=keys(f,0,-256,16,-256,23,17,27,-5,31,0);
 player({shade:true,mood:'flat',tilt:-.14,gaze:-.45,specs,glint:keys(f,29,0,33,1,40,0),
  left:[-118,287,-.3,'fist'],right:[161,266,.53,'fist']},642,820+wave(f)*6,.78,.02);
 player({mood:f<11?'guilty':f<30?'panic':'plead',gaze:keys(f,0,.94,6,-.86,15,-.82,18,.94,26,.6,31,-.09,38,.21),look:-.39,blush:1,
   blink:bl(f,11,12,30,31,32,33),turn:.46*Math.sin(.25*f),tilt:wave(f)*.17,sweat:clamp(f/25),bunny:1,light:1,ears:.04*f/30},
   461,1040+wave(f+2)*7,.874,0,1-.04*wave(f));
 end();streaks(482,1041,f,keys(f,0,0,5,.62,19,0))
}
function coda(f:number,m:ReturnType<typeof speech>){
 const found=bounce(f,31,11);
 const glass=keys(f,0,0,36,0,41,38,46,22,49,28,73,28,80,0);
 const push=keys(f,0,1.07,7,.98,15,1,27,1,34,.96,45,1.01,53,1.055,68,1.08,75,1.02,86,1.04);
 go(540,829,push);c.translate(-540,-829);
 backdrop(f+363,-157,100,1.18,.04,.59);
 for(const i of [-1,1])for(let j=0;j<5;j++){
   const x=540+i*(518+Math.sin(j*5)*53),y=240+j*322;
   if(i<0&&j===1||i>0&&j===0) continue;
   glow(x,y,245,j%2?'#ffd547':'#ff9a96');
   lamp(x,y,1.73,j+i+2,1,.09*i,true);
 }
 shape('M322 1603 Q689 1369 623 895 L861 856 Q898 1518 455 1627Z','#140e2a');
 const tilt=keys(f,0,.03,7,-.11,19,-.03,28,-.08,34,.09,41,-.23,53,-.16,67,-.13,76,-.08,86,.03);
 player({...m,shade:true,mood:f>36&&f<75?'shock':'flat',specs:glass,tilt,turn:-.35,blink:bl(f,39,48,73),look:-.2,gaze:f>35?-.87:0,
    glint:keys(f,0,0,9,1,14,0,78,0,82,1,86,0),left:[-111,314,-.4,'fist'],right:[124,292,.3,'fist']},
    748,613+wave(f)*9+keys(f,31,0,36,18,42,-35,50,0),1.37,-.04);
 const a:Puppet={mood:f<32?'guilty':f<49?'shock':f<70?'panic':'sly',gaze:keys(f,0,.77,16,.48,21,-.52,32,-.41,37,.06,47,.04,52,.89,67,.8,73,0),look:keys(f,0,-.63,13,-.6,20,.64,33,.54,37,-1,54,-.65,69,-.7,74,.1),
   blush:1,sweat:clamp((f-12)/36),bunny:1,light:1,turn:keys(f,0,.46,21,.13,39,.06,56,.43,73,.11),tilt:keys(f,0,-.12,20,.07,32,-.08,38,.13,46,-.06,56,-.14,68,-.11,74,.11,86,.06),
   blink:bl(f,18,32,33,50,69,70,71),ears:keys(f,32,.12,38,-.2,43,.21,52,.13,71,.14,76,-.18,84,-.08),hair:wave(f)*.11};
 const x=366+18*wave(f),y=1093+keys(f,0,0,22,36,31,42,35,76,42,5,48,16,69,19,76,-20,82,0)+6*wave(f);
 player(a,x,y,1.25,-.02);
 if(found>0){
   const u=x-64,v=y-219-289*found;
   go(u,y-270);alpha(clamp(found));
   for(let i=0;i<5;i++){const t=(v-y+343)/5;
    if(t<0)oval(0,i*t,24,-t*.81,null,7,i%2?'#49254e':'#f6ad48',-.14)}
   end();
   go(u,v,1.43*found,.16*Math.sin((f-41)*.43)*Math.exp(-.055*Math.max(0,f-41)));
   lamp(0,0,1,4,1,0,f>45);end();
   if(f<56)accent(u-80,v-10,f-34,-2.57);
   spark(u+84,v-63,28*keys(f,37,0,43,1,50,0),'#fffbea',.3)
 }
 end()
}
function subtitle(panel:Panel,f:number,duration:number){
 const cap:Caption={startMs:panel.at*1000/30,endMs:duration*1000/30,text:panel.text.replaceAll('|','\n'),timestampMs:null,confidence:null};
 const lines=cap.text.toUpperCase().split('\n');
 let fs=lines.length===1?112:104;
 do{c.font=fs+'px Display';if(lines.every(x=>c.measureText(x).width<850))break;fs-=2}while(fs>30);
 const t=f-panel.at,pop=keys(t,0,.94,3,1.03,7,1);
 const y=lines.length===1?1540:1559;
 const hi=(x:string)=>x.toLowerCase().replace(/[^a-z0-9-]/g,'');
 go(540,y,pop,-.015);
 c.textBaseline='middle';c.textAlign='left';
 lines.forEach((l,j)=>{
  let x=-c.measureText(l).width/2;
  const v=(j-(lines.length-1)/2)*fs*1.01;
  const width=c.measureText(' ').width;
  for(const word of l.split(' ')){
   c.lineWidth=20;c.strokeStyle='#100a24';c.strokeText(word,x+3,v+8);c.strokeText(word,x,v);
   c.fillStyle=hi(word)===hi(panel.mark||'')?'#ffdb49':'#fff9de';c.fillText(word,x,v);
   x+=c.measureText(word).width+width;
  }
 });
 end()
}
export function castle(ctx:CanvasRenderingContext2D,shot:Take,local:number,global:number){
 set(ctx);go();box(0,0,1080,1920,ink);
 const d=Math.round(shot.seconds*30);
 const k:Record<string,number>={awakening:93,flourish:39,bravado:54,betrayal:63,insist:66,cascade:48,verdict:45,afterthought:42};
 const f=local*k[shot.stage]/d,m=speech(shot,local);
 switch(shot.stage){
   case 'awakening':wake(f);break;
   case 'flourish':flourish(f,m);break;
   case 'bravado':boast(f,m);break;
   case 'betrayal':expose(f,m);break;
   case 'insist':insist(f,m);break;
   case 'cascade':reveal(f);break;
   case 'verdict':coda(f,m);break;
   case 'afterthought':coda(f+45,m);break;
 }
 vignette(.5);
 const panel=shot.cards.filter(p=>p.at<=local&&local<(p.until??d)).at(-1);
 if(panel){
   box(0,1285,1080,635,grad(0,1285,0,1920,'#130c2800','#160d2b4f','#100720e0'));
   subtitle(panel,local,d)
 }
 end();paintGrain(ctx,global)
}
