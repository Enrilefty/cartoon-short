import {clamp,smooth} from '../ease';
export type Paint=string|CanvasGradient;
export const ink='#15102e', gold='#ffce55', milk='#fff8ce', blue='#96f1ef';
export let c: CanvasRenderingContext2D;
export const set=(ctx:CanvasRenderingContext2D)=>{c=ctx;c.lineJoin='round';c.lineCap='round'};
export const go=(x=0,y=0,s=1,r=0,h=s)=>{c.save();c.translate(x,y);c.rotate(r);c.scale(s,h)};
export const end=()=>c.restore();
export const alpha=(v:number)=>{c.globalAlpha*=clamp(v)};
export const grad=(x:number,y:number,u:number,v:number,...colors:string[])=>{
 const g=c.createLinearGradient(x,y,u,v);colors.forEach((a,i)=>g.addColorStop(i/(colors.length-1),a));return g};
export const light=(x:number,y:number,r:number,...colors:string[])=>{
 const g=c.createRadialGradient(x,y,0,x,y,r);colors.forEach((a,i)=>g.addColorStop(i/(colors.length-1),a));return g};
export function shape(d:Path2D|string,a?:Paint|null,w=0,b:Paint=ink){
 const p=typeof d==='string'?new Path2D(d):d;
 if(a){c.fillStyle=a;c.fill(p)} if(w){c.lineWidth=w;c.strokeStyle=b;c.stroke(p)}
 return p;
}
export const line=(d:string,col:Paint=ink,w=5)=>shape(d,null,w,col);
export function oval(x:number,y:number,u:number,v:number,a?:Paint|null,w=0,b:Paint=ink,r=0){
 const d=new Path2D();d.ellipse(x,y,u,v,r,0,Math.PI*2);return shape(d,a,w,b)
}
export const box=(x:number,y:number,u:number,v:number,col:Paint)=>{c.fillStyle=col;c.fillRect(x,y,u,v)};
export const glow=(x:number,y:number,r:number,col:string)=>box(x-r,y-r,2*r,2*r,light(x,y,r,col+'bf',col+'52',col+'00'));
export function spark(x:number,y:number,s:number,col:Paint=milk,r=0){
 go(x,y,s,r);shape('M-1 0 Q-.15 -.08 0 -1.5 Q.08 -.14 1 0 Q.1 .1 0 1.5 Q-.12 .1 -1 0',col);end()
}
export function keys(f:number,...v:number[]){
 for(let j=2;j<v.length;j+=2) if(f<=v[j])return v[j-1]+(v[j+1]-v[j-1])*smooth(v[j-2],v[j],f);
 return v[v.length-1]
}
export function accent(x:number,y:number,f:number,angle:number,col=gold) {
 const t=clamp(f/15);if(!t||t===1)return;
 go(x,y,1,angle);
 for(let i=-1;i<=1;i++){go(0,0,1,i*.47);const q=22+85*t;const z=67*(i===0?1.25:.9)*Math.sin(t*Math.PI);
 shape('M'+q+' 0 l'+z+' -14 q16 12 0 24Z',col,4);end()}end()
}
