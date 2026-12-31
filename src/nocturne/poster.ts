import {set,c,box,grad,shape,go,end,light,ink,glow,oval,spark,line} from './draw';
import {room,vignette} from './room';
import {player} from './player';
import {paintGrain} from '../grain';
export function poster(ctx:CanvasRenderingContext2D){
 set(ctx);go();
 go(0,0,1.04,-.03);room(31);end();
 box(0,0,1080,1920,grad(0,0,0,821,'#180e37ed','#2c144e7f','#00000000'));
 shape('M319 1765 Q665 1398 629 1063 L881 1024 Q922 1564 530 1752Z','#140e2a');
 player({shade:true,mood:'sly',tilt:-.21,gaze:-.62,look:.46,turn:-.4,left:[-185,237,-.6,'point'],right:[147,276,.49,'fist']},724,818,1.38,-.01);
 oval(424,1764,302,51,'#1e1029a2');
 player({mood:'panic',gaze:.89,look:-.79,blush:.78,tilt:-.17,turn:.43,sweat:.49,bunny:1,light:1,ears:.21},374,1158,1.3,-.03);
 function title(str:string,y:number,size:number,angle:number,top:string,bottom:string){
   go(540,y,1,angle);c.font=size+'px Display';c.textAlign='center';c.textBaseline='middle';
   const w=c.measureText(str).width;
   c.scale(Math.min(1,898/w),1);
   c.lineWidth=38;c.strokeStyle=ink;c.strokeText(str,4,15);c.strokeText(str,0,0);
   c.lineWidth=14;c.strokeStyle='#9c3451';c.strokeText(str,0,6);
   c.lineWidth=7;c.strokeStyle=top;c.strokeText(str,0,0);
   c.fillStyle=grad(0,-size*.3,0,size*.4,top,bottom);c.fillText(str,0,0);end()
 }
 title('JUST ONE',206,163,-.065,'#ffffea','#ffebc8');
 title('LITTLE LIGHT',385,184,-.065,'#fff596','#ff9c1b');
 for(const [x,y,k] of [[144,188,27],[194,147,13],[881,127,34],[948,177,15],[243,687,34],[912,1248,29],[835,1360,19],[736,1540,14],[170,831,13]]){
   glow(x,y,k*2.3,'#ffb233');spark(x,y,k,'#fff6ac',.17)
 }
 spark(569,1409,25,'#fff',-.32);vignette(.19);end();paintGrain(ctx,0)
}
export const test=poster;
