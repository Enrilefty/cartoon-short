import {c,go,end,shape,oval,ink,line,alpha,glow,grad,spark,milk,light,gold} from './draw';
export const colors=['#ffae37','#fa647a','#36e2df','#ffc043','#f68bd3','#68df94'];
// Tabletop light. Local origin at the cheek line, 122 wide, base at +65.
export function lamp(x:number,y:number,size:number,k:number,on:number,r=0,grin=false){
 go(x,y,size,r);
 const color=colors[k%6],lit=on>.08;
 if(lit){
  go();alpha(on);c.globalCompositeOperation='screen';glow(0,0,153,color);glow(0,0,99,color);end()
 }
 const shell=lit?grad(-15,-55,18,54,'#ffffeb',milk,color):grad(0,-60,0,50,'#686396','#40386c','#332a56');
 const rim=lit?'#fff5ab':'#261b42',face=lit?'#703439':'#292044';
 oval(0,60,49,10,'#170d2e65');
 shape('M-43 35 Q-51 44 -48 56 Q-44 65 0 65 Q42 65 48 56 Q50 37 43 36Z',grad(0,39,0,62,'#bc7372','#683a54','#391c41'),5);
 line('M-35 53 Q-3 60 35 52',lit?gold:'#7b5681',4);
 const bulb=[
  'M-38 -36 C-84 -128 -17 -122 -10 -46 Q0 -48 10 -46 C22 -132 81 -119 38 -34 Q74 -6 50 30 C36 54 -37 54 -54 24 Q-71 -10 -38 -36',
  'M-58 3 L-56 -58 Q-51 -64 -26 -39 Q0 -48 26 -39 Q51 -67 55 -57 L58 1 Q72 52 0 49 Q-67 51 -58 3',
  'M-57 21 Q-61 -53 0 -58 Q60 -53 57 13 Q58 31 70 36 Q55 52 38 40 Q29 50 14 40 Q-3 55 -18 39 Q-32 50 -40 40 Q-54 50 -66 36Z',
  'M-18 -34 Q0 -88 17 -35 Q17 -27 27 -26 Q93 -27 47 9 Q38 13 42 22 Q57 73 7 40 Q1 36 -9 42 Q-52 68 -42 21 Q-39 11 -46 7 Q-92 -24 -28 -26 Q-20 -25 -18 -34Z',
  'M-45 -21 Q-28 -43 -11 -40 Q-21 -65 0 -69 Q19 -69 12 -44 Q64 -40 58 10 Q64 49 0 48 Q-64 50 -58 8Z',
  'M-53 -14 C-87 -50 -36 -81 -23 -40 Q6 -50 24 -39 C43 -81 83 -46 53 -17 Q77 52 0 49 Q-72 49 -53 -14'
 ];
 shape(bulb[k%6],shell,5,rim);
 if(k%6===0)for(const i of [-1,1]) oval(i*31,-66,7,21,lit?'#ff9b6b':'#423258',0,ink,i*.28);
 if(lit){go();alpha(.44);glow(3,1,66,'#fffccc');end()}
 for(const i of [-1,1]){
  oval(i*31,13,10,6,lit?'#ff8964':'#584473');
  if(grin)line('M'+(i*20-6)+' 2 q6 -12 12 0',face,4);else oval(i*20,0,5,7,face);
 }
 if(k%6===4)oval(0,9,14,7,'#f48537',3,face);
 else line('M-7 7 Q0 18 7 7',face,4);
 if(lit)line('M-45 -11 Q-42 -18 -36 -21','#ffffff',5);
 end()
}
