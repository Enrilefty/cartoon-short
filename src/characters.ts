import {ease, smooth, ring, lerp} from "./ease";
import {rand} from "./noise";

type C = CanvasRenderingContext2D;
export const ink="#11132d";
const paper="#fff4cf";
const amber="#ffce45";
const blues="#233974";
const coral="#fe512d";
const hair="#18132c";
const skin="#ffb471";
const blush="#ef7454";
const purple="#9d70e7";
const deep="#692fb0";
const shadowInk="#14132d";

export function fill(c:C,color:string){
  c.fillStyle=color;
  c.fill();
}
export function stroke(c:C,color:string,width:number){
  c.lineWidth=width;
  c.strokeStyle=color;
  c.stroke();
}
export function path(c:C,d:string,color:string,line=0,outline=ink){
  const p=new Path2D(d);
  c.fillStyle=color;
  c.fill(p);
  if(line){c.lineWidth=line;c.strokeStyle=outline;c.stroke(p);}
}
export function oval(c:C,x:number,y:number,rx:number,ry:number,color:string,line=0,rot=0){
  c.beginPath();c.ellipse(x,y,rx,ry,rot,0,Math.PI*2);fill(c,color);
  if(line)stroke(c,ink,line);
}
export function line(c:C,pts:number[],color:string,width:number){
  c.beginPath();
  c.moveTo(pts[0],pts[1]);
  for(let i=2;i<pts.length;i+=2)c.lineTo(pts[i],pts[i+1]);
  stroke(c,color,width);
}
function curve(c:C,x:number,y:number,m:number,n:number,b:number,d:number,color:string,w:number){
  c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(m,n,b,d);stroke(c,color,w);
}
function arm(c:C,x:number,y:number,ex:number,ey:number,hx:number,hy:number,color:string,point:boolean,ghost:boolean){
  const hand=ghost?shadowInk:skin;
  const seg=[x,y,ex,ey,hx,hy];
  if(!ghost)line(c,seg,ink,31);
  line(c,seg,color,ghost?27:23);
  if(!ghost){
    line(c,[ex,ey,hx,hy],color,23);
    line(c,[ex,ey,hx,hy],blush,3);
    line(c,[hx-4,hy-7,hx+4,hy+7],paper,4);
  }
  c.save();c.translate(hx,hy);c.rotate(Math.atan2(hy-ey,hx-ex));
  if(point){
    path(c,"M -5 -9 Q 6 -19 11 -11 L 32 -11 Q 43 -11 39 -4 Q 37 0 17 0 L 16 4 Q 15 16 3 14 L -5 10 Z",hand,ghost?0:4);
    if(!ghost)curve(c,7,0,17,1,13,8,ink,2);
  }else{
    oval(c,0,0,14,13,hand,ghost?0:4);
    if(!ghost)curve(c,2,-6,10,0,4,7,ink,2);
  }
  c.restore();
}
function face(c:C,action:string,seconds:number,talking:boolean,ghost:boolean,adult:boolean,look:number){
  const wink=action==="blink" || (action==="chew" && seconds>.68 && seconds<.79) || (action==="idle" && seconds>.65 && seconds<.77);
  const surprised=action==="gasp" || action==="panic";
  const squint=action==="laugh";
  const color=ghost?paper:ink;
  const blink=wink||squint;
  const grin=action==="laugh"||ghost&&action==="point";
  const pupil=ghost?shadowInk:ink;
  for(let side=-1;side<=1;side+=2){
    const x=side*30;
    const y=-9;
    c.save();c.translate(x,y);
    if(blink)curve(c,-12,2,0,squint?-14:8,12,2,color,5);
    else{
      oval(c,0,0,17,adult?19:21,paper,ghost?0:3);
      oval(c,look*7,0,surprised?4.5:7,surprised?7:11,pupil);
      oval(c,look*7+2,surprised?-3:-5,2,2.3,paper);
    }
    if(adult){
      oval(c,0,1,25,24,"#ffffff00",5);
      line(c,[side*23,-3,side*34,-7],ink,4);
    }
    const angry=adult&&action==="point";
    const height=surprised?-37:-29;
    const slope=angry?-8:ghost?6:action==="worry"?-9:3;
    curve(c,-11,height+side*slope,0,height-5,12,height-side*slope,ghost?amber:ink,5.5);
    c.restore();
  }
  if(adult)curve(c,-6,-7,0,-14,6,-7,ink,4);
  if(!ghost){
    oval(c,-51,23,10,5,blush,0,-0.21);
    oval(c,51,23,10,5,blush,0,0.21);
    curve(c,-4,7,4,2,7,10,ink,3);
  }
  const mouthY=23;
  const syllable=Math.sin(seconds*29)*.5+0.5;
  if(action==="chew"){
    oval(c,13,27,21,15,"#f49767");
    curve(c,-17,26,-4,21,5,28,ink,4);
    curve(c,12,23,18,27,13,32,ink,3);
  }else if(action==="worry" && !talking){
    curve(c,-17,32,1,12,18,31,ink,5);
  }else if(surprised){
    oval(c,1,mouthY+8,11,14,ghost?paper:ink);
    if(!ghost)oval(c,2,mouthY+15,7,4,blush);
  }else if(talking || squint){
    const open=squint?23:5+syllable*17;
    c.save();c.translate(0,mouthY);
    c.scale(1,open/19);
    if(ghost){
      path(c,"M -20 0 Q 0 -6 22 0 Q 18 24 0 21 Q -13 21 -20 0 Z",paper);
      line(c,[-3,0,-3,6],shadowInk,3);
      line(c,[9,0,9,6],shadowInk,3);
    }else if(adult || action==="worry"){
      path(c,"M -20 4 Q -1 -8 20 4 Q 11 17 0 18 Q -12 19 -20 4 Z",ink,3);
      path(c,"M -16 3 Q -1 -4 15 3 L 11 6 L -11 6 Z",paper);
      oval(c,1,14,7,3,blush);
    }else{
      path(c,"M -22 0 Q -1 -5 21 0 Q 18 25 0 23 Q -15 22 -22 0 Z",ink,3);
      path(c,"M -18 0 Q -1 -3 17 0 L 14 6 L -14 6 Z",paper);
      path(c,"M -12 17 Q 0 6 13 17 Q 3 25 -12 17",blush);
    }
    c.restore();
  }else if(grin)curve(c,-18,mouthY,7,mouthY+17,20,mouthY-5,color,5);
  else if(adult)curve(c,-14,mouthY+8,0,mouthY-8,15,mouthY+7,ink,5);
  else curve(c,-15,mouthY,3,mouthY+8,14,mouthY-2,color,4);
}
export function head(c:C,ghost:boolean,adult:boolean,action:string,t:number,speaking:boolean,look:number,crumbs:boolean){
  const color=ghost?shadowInk:skin;
  const border=ghost?0:5;
  if(adult){
    oval(c,21,-72,40,35,hair,5);
    oval(c,23,-73,30,26,"#542956");
    path(c,"M -67 -40 Q -65 -94 0 -92 Q 66 -94 69 -27 L 70 46 L 41 61 L -54 51 Z",hair,5);
  }
  for(const direction of [-1,1]){
    oval(c,direction*67,4,16,20,color,border);
    if(!ghost)oval(c,direction*69,4,7,10,blush);
    if(adult)oval(c,direction*70,24,6,8,amber,3);
  }
  path(c,"M -66 -32 Q -50 -74 0 -69 Q 66 -75 67 -27 L 64 25 Q 54 63 14 65 Q -53 68 -65 29 Z",color,border);
  if(!ghost)path(c,"M -61 -18 Q -60 45 -12 54 Q 11 58 37 48 Q 21 63 -12 61 Q -53 62 -61 22 Z",blush);
  if(adult){
    path(c,"M -67 -18 Q -89 -62 -36 -80 Q 32 -105 58 -62 Q 77 -49 65 -16 L 54 -29 Q 18 -36 3 -56 Q -26 -30 -60 -34 Z",hair,4);
    path(c,"M -44 -65 Q -20 -86 14 -76 Q -18 -73 -44 -55 Z","#765074");
    line(c,[-7,-55,17,-56],"#f2645c",6);
  }else{
    path(c,"M -65 -16 Q -89 -48 -65 -62 Q -82 -91 -40 -84 Q -26 -108 2 -91 Q 31 -114 46 -87 Q 84 -88 74 -58 Q 90 -37 67 -14 L 55 -39 Q 22 -23 28 -44 Q -10 -22 -5 -44 Q -41 -31 -47 -43 Z",ghost?shadowInk:hair,border);
    if(!ghost){
      path(c,"M -53 -68 Q -24 -92 -9 -73 Q -30 -83 -53 -57 Z","#434272");
      path(c,"M 11 -80 Q 39 -96 44 -73 Q 26 -81 12 -67 Z","#55508b");
      curve(c,51,-68,65,-69,61,-55,amber,4);
    }
  }
  face(c,action,t,speaking,ghost,adult,look);
  if(crumbs&&!ghost)for(let i=0;i<6;i++){
    const x=19+rand(31,i)*22;
    const y=23+rand(91,i)*20;
    oval(c,x,y,2.3,2.7,"#6a321f");
  }
}

export function actor(c:C,x:number,y:number,scale:number,who:string,action:string,t:number,speech:boolean,look:number,crumbs=false){
  const ghost=who==="shadow";
  const adult=who==="grownup";
  const front=adult?purple:coral;
  const body=ghost?shadowInk:front;
  const border=ghost?0:5;
  const point=action==="point";
  const jump=action==="jump"?Math.abs(Math.sin(t*5.4))*50:0;
  const inhale=Math.sin(t*4.5)*2;
  const anticipation=ease("out",t*4);
  const recoil=ring(t,2.5,7);
  const lean=action==="peek"?-0.15:action==="shake"?Math.sin(t*13)*0.095:point?0.08:0;
  const lift=point?ease("back",t*3):0;
  const shock=action==="gasp"?ease("back",t*4):0;
  c.save();c.translate(x,y);c.scale(scale,scale);
  if(!ghost)oval(c,0,-2,90,12,"#0a0c20aa");
  c.translate(0,-jump);
  if(ghost){
    path(c,"M -76 -38 Q -46 -8 -5 -7 Q 38 -10 88 -22 Q 72 4 1 7 Q -77 3 -88 -19 Z",shadowInk);
  }
  for(const side of [-1,1]){
    const base=side*31;
    const foot=base+side*(12+jump*.2);
    line(c,[base,-76,base,-39,foot,-15],ghost?shadowInk:ink,ghost?33:38);
    if(!ghost)line(c,[base,-76,base,-39,foot,-15],adult?deep:blues,29);
    c.save();c.translate(foot,-12);c.scale(side,1);
    path(c,"M -21 -15 Q -5 -14 10 -11 Q 38 -16 39 1 L 36 9 L -23 9 Z",ghost?body:adult?purple:paper,border);
    if(!ghost){
      line(c,[-17,5,34,5],ink,3);
      line(c,[14,-9,16,-1],ink,3);
      line(c,[7,-9,9,-1],ink,3);
    }
    c.restore();
  }
  c.translate(0,inhale);
  if(ghost)c.transform(1,0,0.11,1,0,0);
  c.rotate(lean*0.42);
  const swing=5*Math.sin(t*4);
  const shake=action==="shake"?Math.sin(t*9)*10:0;
  const raised=point?lift:shock;
  const shrug=action==="shake"?Math.sin(t*8)*11:0;
  arm(c,-44,-139,-64,-107+swing,-75-shake,-78+swing-shrug,body,false,ghost);
  arm(c,44,-139,70+raised*12,-110-raised*32,75+raised*40,-74-raised*93+swing+shrug,body,point,ghost);
  path(c,"M -43 -147 Q -35 -167 2 -164 Q 45 -164 52 -142 L 55 -90 Q 64 -76 54 -66 L -55 -66 Q -65 -79 -57 -90 Z",body,border);
  if(!ghost){
    path(c,"M -54 -133 Q -38 -107 -43 -80 L 42 -81 L 49 -71 L -54 -70 Z",adult?deep:"#c4322b");
    path(c,"M -42 -152 Q -36 -125 0 -134 Q 35 -124 40 -150 L 24 -157 L -23 -155 Z",adult?deep:"#d53826",3);
    if(adult){
      path(c,"M -27 -127 Q 0 -138 28 -127 L 34 -73 L -34 -73 Z",paper,4);
      line(c,[-22,-125,-28,-151],paper,6);
      line(c,[21,-125,27,-151],paper,6);
      path(c,"M -18 -113 L 16 -113 L 16 -96 Q 1 -79 -17 -96 Z","#91d1dd",3);
    }else{
      line(c,[-12,-132,-16,-113],paper,4);
      line(c,[10,-132,13,-108],paper,4);
      path(c,"M -21 -94 L 24 -94 L 32 -79 L -30 -79 Z","#e34426",3);
      oval(c,26,-121,8,8,amber,2);
      path(c,"M 25 -125 L 22 -119 L 26 -118 L 25 -114 L 31 -121 L 27 -121 Z",ink);
    }
  }
  c.save();
  c.translate(0,-217-shock*14+inhale);
  const sway=action==="shake"?Math.sin(t*13)*.14:0;
  c.rotate(lean+sway+recoil*.065);
  const squeeze=1+0.05*recoil;
  c.scale(squeeze,1/squeeze);
  if(action==="peek")c.translate(12*(1-anticipation),0);
  head(c,ghost,adult,action,t,speech,look,crumbs);
  c.restore();
  c.restore();
}

export function cookie(c:C,x:number,y:number,r:number,tilt:number){
  c.save();c.translate(x,y);c.rotate(tilt);c.scale(r/24,r/24);
  oval(c,1,5,24,23,"#bf6031",4);
  oval(c,-1,-2,24,23,"#f7b442",3);
  oval(c,-3,-5,19,18,"#ffda75");
  for(let i=0;i<8;i++){
    const a=i*2.4;
    const d=7+rand(289,i)*11;
    oval(c,Math.cos(a)*d,Math.sin(a)*d,3.8,3.2,"#623129");
  }
  c.restore();
}

export function prop(c:C,type:string,x:number,y:number,scale:number,t:number){
  if(type==="none")return;
  c.save();c.translate(x,y);
  const arrive=ease("back",t*4);
  c.scale(scale*(.88+.12*arrive),scale*(.88+.12*arrive));
  c.rotate(0.035*ring(t,2.5,4));
  if(type==="cookies"||type==="empty"||type==="plate"){
    if(type==="plate"){
      c.beginPath();
      c.rect(-130,-130,260,260);
      for(const [a,b,r] of [[-61,-24,22],[-39,-22,17],[-22,-33,21]]){
        c.moveTo(a+r,b);
        c.arc(a,b,r,0,Math.PI*2);
      }
      c.clip("evenodd");
    }
    oval(c,0,13,88,25,"#234477",5);
    oval(c,0,2,88,25,"#fff5da",5);
    oval(c,0,1,60,13,"#acd2db",3);
    if(type==="cookies"){
      for(let i=0;i<6;i++)cookie(c,(i%3-1)*36+(i>2?9:0),-14-Math.floor(i/3)*24,21,-0.28+i*.23);
    }else{
      for(let i=0;i<7;i++)oval(c,-38+rand(99,i)*76,-3+rand(98,i)*10,3,2,"#a95227");
    }
    if(type==="plate")line(c,[-73,-6,-62,-2,-55,-8,-45,-6,-36,-5,-29,-10,-18,-13,-9,-21],ink,3.5);
  }else if(type==="ball"){
    oval(c,0,-16,44,44,coral,6);
    curve(c,-40,-27,7,-68,32,8,paper,10);
    curve(c,-18,22,-7,-17,13,-54,ink,4);
    oval(c,-20,-39,6,5,paper);
  }else if(type==="book"){
    path(c,"M -58 -35 L 41 -44 L 58 -19 L 59 24 L -47 32 L -58 17 Z",purple,5);
    path(c,"M -45 -15 L 58 -24 L 58 21 L -45 29 Z",paper,4);
    path(c,"M -54 -38 L 44 -46 L 55 -23 L -47 -15 Z",blues,4);
    line(c,[-28,-31,21,-35],amber,6);
    line(c,[-37,3,51,-6],blues,2);
  }else{
    path(c,"M -56 -54 H 56 V 38 H -56 Z",coral,5);
    path(c,"M -66 -68 H 66 V -45 H -66 Z",amber,5);
    path(c,"M -12 -69 H 12 V 38 H -12 Z",paper,4);
    path(c,"M 0 -68 Q -60 -110 -43 -82 Q -32 -63 0 -68 Q 54 -109 43 -84 Q 31 -64 0 -68",paper,4);
  }
  c.restore();
}
