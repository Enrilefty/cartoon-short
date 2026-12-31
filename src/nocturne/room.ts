import {c,go,end,shape,oval,line,box,glow,light,grad,ink,gold,spark,alpha,keys} from './draw';
import {colors,lamp} from './lamps';
import {rand} from '../noise';
import {clamp,smooth} from '../ease';
function tower(x:number,y:number,s:number){
 go(x,y,s);
 shape('M-62 440 L-58 -32 L-86 -33 Q-25 -119 2 -264 Q19 -134 83 -32 L55 -31 L61 429Z','#30275b');
 shape('M-5 -264 Q35 -298 100 -269 L39 -267 L28 -251 L-3 -252','#31265f');
 for(let j=0;j<5;j++)for(const i of [-1,1]){go(i*24,j*75);
 shape('M-7 27 V7 Q-5 -3 0 -8 Q7 -2 7 7 V27Z',j%3===0?'#ffb667':'#514387');end()}end()
}
function windowArt(x:number,y:number,k:number,t:number){
 go(x,y,k);
 const d='M-172 281 L-172 -90 Q-174 -227 0 -343 Q172 -228 172 -90 V281Z';
 shape(d,'#211337',65,'#513a78');shape(d,null,42,'#281b50');
 go();c.clip(new Path2D(d));
 box(-180,-350,360,650,grad(-45,-325,60,280,'#110f40','#3a4591','#f9a1b1'));
 for(let j=0;j<60;j++)spark(-180+360*rand(4,j),-338+520*rand(3,j),1.8+rand(7,j)*4*(.7+.3*Math.sin(t*.09+j)),'#ccf5f7');
 glow(28,-121,206,'#e3b8b1');
 shape('M-10 -213 C-144 -169 -50 41 81 -68 C9 -53 -57 -138 -10 -213Z','#fff1a8');
 line('M-34 -187 Q-73 -131 -21 -94','#ffdb81',7);
 for(let i=0;i<5;i++){go((t*.43+i*129)%742-372,-59+i*62,1);shape('M-245 0 Q-174 -10 -110 -9 Q-100 -25 -50 -23 Q-11 -55 47 -23 Q93 -25 115 -13 L238 -2 Q-27 11 -245 0','#cbb6e747');end()}
 tower(-93,143,.52);tower(83,160,.75);tower(30,214,.37);
 line('M0 -340 V-214 M-79 -265 Q-133 -147 0 -211 Q127 -146 79 -265 M-99 -199 V288 M99 -199 V288 M-180 -11 H180','#261b48',17);
 end();
 shape(d,null,12,'#100f31');
 line('M-170 192 V-90 Q-175 -220 -7 -338','#877ad4',7);
 shape('M-207 269 H201 L185 297 H-191Z','#76589d',10);
 end()
}
function drape(x:number,y:number,s:number){
 go(x,y,s,0,Math.abs(s));
 shape('M-580 -430 H520 Q456 45 17 528 Q30 1031 269 1585 H-580Z',grad(-165,0,168,100,'#21173f','#601e53','#9a3459','#471841'),11);
 shape('M-34 497 Q190 185 207 -201 H34 Q66 30 -34 497 M49 579 Q57 1048 227 1587 H45Z','#270f368c');
 shape('M-87 495 Q-12 224 -36 -21 Q-95 218 -87 495 M-91 621 Q-46 1117 -67 1334 L-99 1530Z','#bd4257aa');
 line('M495 -390 Q434 40 2 507 Q22 982 242 1576','#c46764',14);
 line('M425 -355 Q374 46 -19 487','#d18764',5);
 shape('M-177 489 Q-82 521 20 487 L29 561 Q-24 593 -195 549Z','#b25e47',8);
 line('M-158 516 Q-73 540 14 510','#f2a057',11);
 oval(12,543,33,40,'#eb8950',9);oval(14,537,17,22,'#ffdb71');line('M29 574 Q91 723 81 791','#8e4847',14);
 shape('M75 750 Q119 788 127 884 Q96 908 49 891 Q33 808 75 750Z','#c37646',8);
 line('M58 791 L98 782','#ffc86f',10);end()
}
export function room(t:number,burn=0,wide=false){
 box(-1800,-1550,4600,5200,grad(-70,-240,720,1740,'#161340','#493470','#59416e','#292044'));
 const lum=light(622,740,1240,'#d596bc','#9b78b1','#62549a','#35265600');
 box(-700,-720,2800,2700,lum);
 for(let i=-3;i<11;i++){
  const y=i*178-10;
  for(let j=-4;j<7;j++){
   const x=j*350+(i%2)*198+rand(i,j)*32;
   go(x,y);const p=rand(71*i,j);
   shape('M3 18 Q10 0 26 2 L315 0 Q332 1 334 18 L328 144 Q327 168 295 166 L25 168 Q4 168 1 149Z',p>.55?'#e6bbe211':'#45366d12');
   line('M1 110 L4 28 Q3 5 24 4 L182 1','#27184517',7);
   line('M30 168 L319 164 Q332 147 333 111','#fbb0da20',6);
   if(p>.55)shape('M192 139 L208 123 L251 122 L223 142Z M270 121 L285 108 L300 114Z','#452c7220');end()
  }
 }
 if(!wide){
  windowArt(66,524,1.24,t);
  drape(1098,166,-1.12);drape(-244,112,.86);
  go(85,560,1,.2);shape('M-218 13 L1782 238 L1711 1143 L-147 206Z',grad(-35,145,850,300,'#9ecaff3a','#e0bddd03'));end()
 }else{
   drape(-108,-40,.64);drape(1198,-40,-.64);
   shape('M-180 0 Q212 245 543 18 Q850 244 1270 0 V-440 H-180Z','#481938',12);
   line('M-68 35 Q196 220 542 8 Q877 220 1131 38','#d28954',13);
 }
 for(const i of [-1,1]){
  go(540,0,i,0,1);
  line('M-1 1473 L1950 1459','#2f214a',120);line('M-1 1420 L1950 1406','#96628d',13);line('M-1 1439 L1950 1423','#462b61',19);end()
 }
 box(-1800,1512,4600,1640,grad(0,1512,0,1950,'#65416a','#2c214c','#191633'));
 for(let i=-7;i<=7;i++)line('M'+[540+170*i,1512]+' l'+[i*260,720],'#1d143b8a',6);
 oval(518,1671,842,151,'#341739',13);oval(518,1646,812,143,'#782445',13);
 oval(518,1646,775,131,null,8,'#cf6d57');oval(518,1646,727,120,null,4,'#bc4f55');
 if(burn>0){go();alpha(burn);box(-1300,-1400,3800,3900,light(520,820,1100,'#ffe3a9','#ffb46eae','#f35e6550'));end()}
 for(let j=0;j<45;j++){
  let a=rand(51,j)*6.28;const x=(1613*rand(62,j)+t*.25)%1600-260,y=(2011*rand(59,j)-t*.61+2260)%2011-90;
  go(x+7*Math.sin(t*.05+a),y);alpha(.3+.23*Math.sin(a+t*.05));oval(0,0,rand(50,j)*4+1,rand(50,j)*4+1,'#fff1a6');end()
 }
}
function ledge(x:number,y:number,w:number){
 go(x,y);shape('M'+[-w/2,0]+' h'+w+' l-12 32 h-'+(w-24)+'Z','#6f3e53',8);
 line('M'+[-w/2+5,4]+' h'+(w-10),'#e88954',7);
 for(const i of [-1,1]){go(i*(w/2-36),33,i,0,1);shape('M-21 0 H20 L15 47 L-15 9Z','#462c45',5);end()}end()
}
export function shelves(f:number){
 // 7+7+6+4+4+8 = 36. The first is in his hands. The last is in his hair.
 const rows=[[333,7,0],[548,7,0],[763,3,1],[991,2,1],[1214,2,1],[1544,8,0]];
 let idx=0;
 for(const [j,[y,n,split]] of rows.entries()){
   for(const side of (split?[-1,1]:[0])){
    const gap=split?135:n===8?132:146,center=side===0?540:540+side*(548-n*gap/2);
    ledge(center,y+64,n*gap+10);
    for(let i=0;i<n;i++){
      const x=center+gap*(i-(n-1)*.5), kind=[4,0,5,1,3,2,0,2,5,1,3,4,0,1][idx%14];
      const u=f-[21,15,10,5,0,26][j]-i*1.15;
      const lit=smooth(0,2.9,u);
      const jump=keys(u,0,0,3,1,8,0,10,.16,14,0);
      const sz=(split?1:1.03)+jump*.09;
      lamp(x,y+61-62*sz-jump*10,sz,kind,lit,Math.sin(idx*3.9)*(.064+jump*.17),idx%3===0);
      if(u>0&&u<12)spark(x+38,y-47-u*4,16*Math.sin(Math.PI*u/12),'#fffbd1',.42);
      idx++
    }
   }
 }
}
export function vignette(str=.6){
 go();alpha(str);box(0,0,1080,1920,light(542,871,1120,'#07062800','#07062800','#090528cf'));end()
}
