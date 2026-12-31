import {c,go,end,shape,oval,light,line,ink,box,grad,alpha,glow,spark,blue,milk,gold} from './draw';
import {clamp} from '../ease';
export type Actor={
  shade?:boolean; awake?:number; gaze?:number; look?:number; turn?:number; blink?:number;
  mood?:'regal'|'shock'|'panic'|'flat'|'guilty'|'angry'|'plead'|'beaming'|'sly';
  jaw?:number; round?:number; tilt?:number; ears?:number; blush?:number; sweat?:number;
  specs?:number; glint?:number; hair?:number; brow?:number; bite?:boolean
};
const purple='#221638',hot='#ff4e60', dark='#140e2a',frost='#ccffed',rose='#d482a3';
const cheek='M-164 -83 C-180 -18 -153 5 -176 49 C-209 122 -96 177 1 175 C100 171 207 114 172 46 C154 8 180 -64 145 -111 Q75 -182 -64 -163Z';
const coif='M-148 37 C-172 23 -202 -33 -192 -95 Q-203 -79 -216 -80 Q-191 -93 -186 -135 Q-175 -204 -98 -212 Q-137 -231 -172 -204 Q-166 -249 -80 -238 Q-48 -233 -28 -239 C38 -264 155 -295 182 -232 Q194 -196 151 -181 Q201 -173 203 -112 Q202 -72 219 -64 Q196 -66 187 -82 Q184 -7 145 32 L132 -44 Q122 -112 68 -114 Q19 -114 -3 -59 Q-35 -126 -100 -110 Q-132 -102 -137 -44Z';
function ear(a:Actor,i:number){
 const s=a.shade;
 go(i*138,0,i,a.ears!*i||0,1);
 const shell='M6 -32 C57 -20 85 -76 126 -79 Q112 -46 118 -21 C123 17 91 79 24 78 Q-4 64 6 -32Z';
 shape(shell,s?dark:grad(60,-65,58,81,frost,blue,'#5582b7'),9);
 if(!s){
  shape('M34 3 Q68 0 102 -45 Q93 -14 96 4 Q91 48 47 55 Q69 32 54 21 L32 18Z',grad(30,7,100,20,'#864997','#ed87a5'),5,'#3a2755');
  line('M55 22 Q62 12 73 14','#42244d',4);
  line('M33 -18 Q69 -21 96 -50',frost,6);
 }
 end()
}
function eye(a:Actor,i:number){
 const {shade:s,mood:m='regal',blink=0,gaze=0,look=0,turn=0,awake=1,brow=0}=a;
 const alarm=m==='shock'||m==='panic',stern=m==='angry',worry=m==='guilty'||m==='plead'||m==='panic',smug=m==='regal'||m==='sly',flat=m==='flat';
 const w=(alarm?69:63)*(1+turn*i*.075);
 const h=alarm?78:m==='plead'?74:67;
 const lid=flat?.84:smug?(i>0?.85:.57):stern?.48:0;
 const slant=stern?-.44:smug?-.17:worry?.16:0;
 const pupil=s&&a.specs!==undefined&&a.specs>16?35:alarm?(m==='shock'?18:25):m==='plead'?42:smug?28:32;
 const by=flat?-24:smug?(i>0?-32:-61):stern?-48:worry?-74:-87;
 go(i*69,-6+(i===1&&smug?4:0),i,0,1);
 if(s&&awake<=0){end();return}
 const op=(1-clamp(blink))*(s?awake:1);
 if(op>.43){
   go(0,lid*h*.21,1,(smug?.02:0),op);
   if(s)glow(0,0,116,'#d94b21');
   const d=new Path2D();d.ellipse(0,0,w,h,-.09,0,Math.PI*2);
   go();c.clip(d);
   box(-85,-88,170,176,s?grad(0,-46,0,75,'#ffad31','#ffe369','#fffab4'):grad(0,-71,0,58,'#adb5ce','#fffbea','#fffdf0'));
   const x=-7+i*gaze*(w-pupil-14)+i*turn*3,y=(s&&a.specs!==undefined&&a.specs>16)?-33:look*(h-pupil-12)+lid*10+3;
   go(x,y,pupil/32);
   if(!s){
    oval(0,0,31,39,grad(0,-34,0,38,'#6a204a','#e63554','#ff9b4f'),5);
    oval(0,-3,22,30,ink);
    line('M-16 26 Q-2 37 13 29','#ffc879',4);
    oval(-11*i,-18,10,12,'white');
    oval(10*i,6,4,5,'#fffbd7');
    if(m==='plead')spark(11*i,17,8,'#fff');
   }else oval(0,3,15,31,dark);
   end();end();
   if(!s)shape(d,null,7);
   if(lid>0){
     const ly=-h+h*lid;
     go();c.clip(d);
     go(0,ly,1,slant);
     box(-91,-170,182,170,s?dark:grad(0,-79,0,0,'#5174a3','#84ccda'));
     line('M-82 0 Q0 5 85 0',ink,9);end();end();
     if(!s)shape(d,null,6.5);
   }
   if(!s&&!lid)line('M-59 42 Q-41 73 -11 75','#5f8baa',3);
   end();
 }else line(a.mood==='beaming'?'M-49 16 Q-1 -32 52 15':'M-48 0 Q-8 30 56 9',s?gold:ink,10);
 go(0,by-brow*9+blink*11,1,slant*1.7);
 const b='M-56 6 Q-55 -13 -30 -16 Q31 -26 60 4 Q16 -9 -36 12 Q-53 20 -56 6Z';
 if(!s&&by<-56)shape(b,null,8,'#96bde7');shape(b,s?gold:purple,s?0:4); end();end()
}
function mouth(a:Actor){
 const {shade:s,mood:m='regal',jaw=0,round=0,bite=false}=a;
 const frown=m==='panic'||m==='guilty'||m==='plead'||m==='angry',smirk=m==='regal'||m==='sly'||m==='beaming',flat=m==='flat';
 const o=clamp(jaw);
 go((m==='sly'?-8:m==='guilty'?14:0),93+o*6,1,m==='sly'?-.1:m==='guilty'?.09:0);
 const white=s?'#ffdd5e':'#ffffe6';
 if(s&&o>.06){
    const w=(flat?55:72)*(1-.45*round)*(.63+.49*o),h=9+o*45;
    go(0,6);const p=oval(0,6,w,h,gold);go();c.clip(p);
    oval(0,9,w*.81,h*.64,dark);
    if(!flat&&o>.36)for(const i of [-1,1]){go(i*w*.57,-h*.39,i,0,1);shape('M-9 -5 L0 20 L9 -5',gold);end()}
    end();end()
 }else if(o<.065&&!bite){
   if(smirk){
    shape('M-78 -7 Q-42 11 -6 13 Q40 16 80 -15 Q58 38 10 40 Q-43 40 -78 -7',white,6);
    line('M-88 -4 Q-80 -11 -72 -10 M74 -20 Q84 -20 89 -11',s?white:ink,6);
    shape('M-59 8 L-43 48 Q-33 41 -28 22 M35 20 Q50 50 53 41 L64 6',white,5);
    line('M-57 6 Q0 24 66 3',s?'#b77938':'#c8c3c4',3);
   }else if(m==='shock')oval(2,12,18,22,s?gold:'#541833',6);
   else{
    line(flat?'M-51 14 Q-2 10 52 11':m==='panic'?'M-57 22 Q-49 4 -37 10 T-12 8 T16 5 T43 8 L56 14':'M-51 22 Q-13 -7 44 9',s?gold:ink,8);
    if(!s)shape('M19 6 Q27 30 34 32 L39 9',white,4);
   }
 }else{
   const w=(smirk?85:flat?50:67)*(1-.55*round)*(1+o*.09),h=(bite?31:14+o*55)*(1+round*.08);
   const y=smirk?6:frown?-8:0;
   const path=frown&&!bite?'M'+(-w)+' 17 Q0 '+(-h*.93)+' '+w+' 17 C'+[w+8,h+15,w*.25,h*.57,0,h*.63]+' C'+[-w*.41,h*.61,-w-3,h+16,-w,17]+'Z':'M'+(-w)+' '+(-y)+' C'+[-w-10,-h*.39-y,w+5,-h*.45-y,w,-y]+' Q'+[w*.92,h+8,1,h]+' Q'+[-w*1.03,h+8,-w,-y]+'Z';
   const p=shape(path,s?'#f6a339':'#490f33',6);
   go();c.clip(p);
   if(s){box(-120,-50,240,155,gold);oval(0,26,w*.82,h*.48,dark)}
   else {oval(-4,h+4,w*.81,h*.51,'#f84769',4,'#98204c');oval(-17,h*.8,16,4,'#ff9a86')}
   const teeth='M-100 -61 H100 V-8 Q0 '+(o<.4?18:9)+' -102 -8Z';
   shape(teeth,white,4);
   if(bite||o<.3)shape('M-110 69 V12 Q-1 22 108 8 V84Z',white,3);
   end();
   if(round<.64&&w>43&&(!frown||o>.45)){
    for(const i of [-1,1]){
     go(w*.64*i,-3-y*.76,i,0,1);
     shape('M-11 0 L0 28 Q7 25 13 -3',white,4);
     end()
    }
   }
 }
 end()
}
function shades(f:number){
 go(0,f,1,0,f>10?.83:1);
 line('M-41 2 Q0 -22 40 2',gold,15);
 for(const i of [-1,1]){
   go(77*i,0,i,0,1);
   const lens=shape('M-67 -27 Q-42 -40 78 -33 Q86 -22 79 -13 Q72 -8 68 18 Q62 60 15 60 Q-45 65 -56 25Z','#0a0b25',8,gold);
   go();c.clip(lens);
   shape('M-68 75 L14 -53 L45 -50 L-36 75Z M-16 75 L61 -44 H74 L-1 75Z','#565181');
   end();end();
 }
 end()
}
export function face(a:Actor){
 const {tilt=0,turn=0,shade:s,awake=1}=a;
 go(0,0,1,tilt);
 ear(a,-1);ear(a,1);
 const mask=shape(cheek,s?dark:grad(-120,-134,78,183,'#91c5e3','#aef6ef','#82d2df'),9);
 if(!s){
   go();c.clip(mask);
   shape('M-169 -160 H184 V53 Q170 128 133 135 Q172 93 142 65 L119 -46 Q25 -106 1 -28 Q-65 -106 -115 -60 L-147 50 Q-204 86 -73 160 L-200 123Z','#5c7bb16b');
   line('M-171 42 Q-210 136 -30 167 Q123 176 173 86','#ffe5a5',12);
   end()
 }
 go(0,-49,1,0,1+(a.hair||0)*.16);c.translate(0,49);
 shape(coif,s?dark:grad(100,-234,50,-49,'#3a347a','#262051','#181032'),9);
 if(!s){
   shape('M-180 -143 Q-162 -218 -74 -205 Q-7 -201 57 -237 Q126 -270 161 -225 Q165 -201 127 -196 Q154 -233 75 -206 Q0 -172 -79 -183 Q-145 -198 -180 -143','#5755a3');
   shape('M-151 -161 Q-125 -187 -65 -169 Q-10 -161 41 -184 Q-26 -136 -83 -153 Q-127 -165 -151 -148Z M106 -159 Q171 -181 183 -107 Q157 -155 106 -159','#443e82');
   line('M-178 -140 Q-167 -207 -107 -208 M-4 -241 Q134 -292 167 -242','#8da2fa',7);
   line('M99 -205 Q115 -212 132 -211 M-143 -181 L-130 -190 M-131 -177 L-115 -189','#808fe9',6);
   line('M24 -88 Q65 -143 113 -95 M148 -130 Q172 -99 157 -43','#110f2d',5);
 }
 end();
 if(s&&awake<=0){end();return}
 go(31*turn,0,1-Math.abs(turn)*.04);
 if(!s){
  for(const i of [-1,1]){
   go(118*i,78,i,-i*.21,1);
   oval(0,0,39,18,'#ee84a6a6');
   if(a.blush){go();alpha(a.blush);oval(0,0,65,41,light(0,0,69,'#ff5944','#ff736f96','#ff4c7100'));end()}
   line('M-13 -6 L-18 4 M0 -6 L-5 4 M13 -6 L8 5','#bc5e88',3);end()
  }
 }
 eye(a,-1);eye(a,1);
 if(!s){
  go(10*turn,57,1+Math.abs(turn)*.24);
  shape('M-13 0 Q-10 -12 2 -8 L15 0 Q14 13 -10 12Z','#79a9ca');line('M-10 6 Q5 12 13 2',purple,4);line('M-6 -4 L1 -6',frost,4);end();
 }
 go();alpha(s?awake:1);mouth(a);
 if(a.specs!==undefined&&a.specs>-220){
   shades(a.specs);
   if(a.glint)spark(120,a.specs-26,31*a.glint,'white',.3);
 }
 end();end();
 if(!s&&a.sweat&&a.sweat>0){go(-148,1+75*a.sweat,1,-.08);
  shape('M-2 -34 Q26 1 12 13 C-5 27 -23 11 -14 -5Z','#67edff',5);oval(-5,2,4,7,'white');end()}
 end()
}
