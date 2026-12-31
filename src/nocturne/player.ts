import {c,go,end,box,grad,line,oval,ink,shape,alpha,glow,spark,blue,milk,gold,light} from './draw';
import {Actor,face} from './face';
import {lamp} from './lamps';
const velvet='#a80d40',scarlet='#fe394c',violet='#2b1847',night='#140e2a',skin='#aef6ef';
type Hand='point'|'claw'|'fist'|'palm'|'pinch';
export type Puppet=Actor & {
 spread?:number; tuck?:number; cape?:number; hop?:number; lean?:number;
 left?:[number,number,number,Hand,number?];right?:[number,number,number,Hand,number?];
 carry?:boolean; bunny?:number; light?:number; button?:number; drift?:number; tail?:number;
};
const silhouettes={
 point:'M-31 25 C-54 8 -50 -21 -35 -25 Q-34 -48 -14 -40 L-10 -92 C-8 -118 22 -118 21 -90 L19 -32 C57 -38 60 -14 45 -3 Q46 22 22 31Z',
 palm:'M-29 21 Q-44 11 -70 -21 C-87 -40 -64 -57 -40 -31 L-55 -78 C-59 -102 -30 -105 -25 -83 L-13 -52 L-13 -103 C-13 -127 18 -127 18 -103 L20 -49 L35 -80 C44 -101 69 -89 60 -65 L44 0 Q39 18 22 26Z',
 claw:'M-32 23 C-47 11 -71 -12 -61 -35 Q-52 -54 -37 -51 Q-25 -47 -33 -33 L-26 -21 Q-39 -70 -22 -82 C-9 -97 9 -83 -1 -69 L-1 -46 Q6 -92 31 -86 Q47 -81 38 -67 Q25 -64 23 -35 Q45 -70 62 -50 C69 -39 58 -36 51 -30 Q43 16 20 26Z',
 fist:'M-29 24 Q-61 -13 -36 -27 Q-37 -48 -15 -48 Q-5 -60 15 -50 Q34 -52 40 -33 Q59 -17 43 4 L24 27Z',
 pinch:'M-31 19 Q-55 -5 -38 -25 Q-55 -55 -31 -60 Q-26 -81 -8 -82 Q14 -103 48 -83 Q63 -69 44 -62 L13 -59 L10 -38 Q29 -46 47 -37 C62 -29 61 -13 44 -9 L27 7 Q18 23 6 23Z'
};
function hand(a:Puppet,k:Hand){
 const s=a.shade;
 const path=shape(silhouettes[k],s?night:grad(0,-48,0,23,skin,'#7bd5dc'),7);
 if(!s){
  if(k==='point'||k==='fist'||k==='pinch')line('M-37 -25 Q-24 -31 -20 -14 Q-9 -38 9 -19 Q13 -4 -1 2 Q-13 11 -22 -4','#345071',4);
  if(k==='palm'||k==='claw')line('M-33 -26 Q-5 -25 -9 -1','#497693',4);
  if(k==='fist')line('M11 -18 Q26 -29 36 -17 M-18 -46 L-14 -33 M13 -48 L12 -34',ink,4)
 }else{go();c.clip(path);line('M-38 -23 Q-21 -33 -13 -10 Q7 -26 12 -10','#513354',3);end()}
}
function limb(a:Puppet,i:number,arm:NonNullable<Puppet['left']>,mode=0){
 const s=a.shade,[x,y,angle,h,big=1]=arm;
 const u=80*i,v=237;
 const d='M'+u+' '+v+' Q'+[(u+x)*.5+36*i,Math.max(y,v)+55,x,y].join(' ');
 if(mode!==1){line(d,ink,65);line(d,s?night:'#332353',51);
 if(!s)line('M'+(u+4)+' '+(v+10)+' Q'+[(u+x)*.5+33*i,Math.max(y,v)+66,x+4,y+5].join(' '),'#211534',15);
 }if(mode===2)return;
 go(x,y,big*i,angle,big);
 shape('M-33 2 L-36 41 Q-11 52 33 43 L35 1Z',s?night:grad(-34,0,34,0,'#a6bed8','#fff3d9','#efbabd'),6);
 if(!s)oval(21,26,6,6,gold,3);
 hand(a,h);end()
}
export function player(a:Puppet,x:number,y:number,size:number,rot=0,squash=1){
 const {shade:s,spread=0,tuck=0,cape=0,hop=0,lean=0,bunny=0,drift=0,tail=0}=a;
 const cloth=s?night:grad(0,138,0,440,'#650f3e',velvet,'#ed2c49');
 go(x,y,size/squash,rot,size*squash);
 const wing=172+spread*204+tail*37;
 const drop=380-spread*239+drift;
 for(const i of [-1,1]){
   go(0,0,i,0,1);
   const edge='M0 204 Q'+[108+spread*90,229-spread*42,wing,drop]+' Q'+[wing-69,drop-14,wing*.73,drop+60+spread*27]+' Q'+[wing*.54,drop+11+spread*85,wing*.4,411]+' Q'+[wing*.19,365,0,403]+'Z';
   shape(edge,cloth,9);
   if(!s){
    go();c.clip(new Path2D(edge));shape('M66 207 Q'+[127,268,wing*.88,drop+10]+' Q'+[147,259+drop*.36,95,402]+'Z','#640f4099');
    line('M86 216 Q'+[153+spread*75,249,wing,drop+8],'#ff6264',9);end()
   }
   if(s){end();continue}
   go(43,335,1,hop*(i>0?-.81:-.5)+.12);
   shape('M-30 5 L26 -7 L20 113 H-17Z',s?night:'#251837',8);
   shape('M-21 101 Q0 111 20 94 Q85 79 75 125 Q63 132 -22 128Z',s?night:'#17132c',8);
   if(!s){line('M-15 120 L67 120','#4c335c',6);line('M29 100 Q48 92 59 98','#8c78a5',5)}
   end();end()
 }
 // High, curved, velvet collar and two little lapels.
 shape('M-57 283 Q-117 143 -258 103 Q-197 39 -15 83 Q190 35 260 107 Q108 154 75 283Z',s?night:grad(0,78,0,230,'#f53252','#721039','#390f36'),10);
 if(!s)line('M-242 99 Q-161 62 -87 84 M243 101 Q191 75 127 77','#ff8b78',6);
 shape('M-56 175 Q-84 206 -102 363 L-8 380 L0 357 L19 377 L104 364 Q83 197 64 173Z',s?night:grad(-74,205,58,369,'#523571','#281d4b','#190f2e'),10);
 if(!s){
   shape('M-62 183 L0 286 L57 180','#fff5d9',7);shape('M-75 200 L-59 261 L-42 257 L0 292 L-52 204 M75 200 L58 264 L42 258 L0 292 L52 197','#745088',5);
   for(let j=0;j<3;j++)oval(0,301+j*23,6,6,gold,3);
   shape('M0 208 Q-34 178 -56 188 L-52 241 Q-37 243 0 223 Q40 245 57 240 L54 187 Q29 184 0 208',scarlet,6);
   oval(0,214,26,27,'#e78733',6);oval(0,211,17,18,gold);oval(-2,210,10,12,'#fa3144',3);oval(-5,205,4,5,milk);
 }
 go(lean,-5);
 face(a);end();
 if(tuck>0){
   const k=220-tuck*159;
   shape('M-144 371 Q-123 271 -219 '+k+' Q-83 '+(k+16)+' 77 '+(k+44)+' Q198 '+(k+40)+' 173 '+(k+12)+' Q83 255 130 375Z',cloth,8);
   if(!s){line('M-189 '+(k+12)+' Q-55 '+(k+50)+' 102 '+(k+51),scarlet,9);shape('M-71 289 Q-61 187 90 '+(k+56)+' Q7 260 -11 340Z',velvet)}
 }
 if(bunny>0){
  const u=a.carry?111:83+22*bunny,v=a.carry?256:475-192*bunny;
  limb(a,1,[u+82,v+17,.24,'fist',.84],2);
  go(u,v,a.carry?1.12:1.43,bunny*.12-.2);
  lamp(0,0,1,0,a.light??1,0,true);end();
  if(!s&&a.light){go();alpha(a.light*.45);c.globalCompositeOperation='screen';glow(u,v-55,266,'#ffb224');end()}
  limb(a,1,[u+82,v+17,.24,'fist',.84],1);
  if(a.carry&&a.left)limb(a,-1,a.left);else limb(a,-1,[u-76,v+38,.23,'fist',.9])
 }else{
  if(a.right)limb(a,1,a.right);
  if(a.left)limb(a,-1,a.left);
 }
 end()
}
