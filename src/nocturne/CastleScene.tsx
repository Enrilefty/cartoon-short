import React,{useLayoutEffect,useRef,useState} from 'react';
import {Audio} from '@remotion/media';
import {AbsoluteFill,Sequence,staticFile,useCurrentFrame,useDelayRender} from 'remotion';
import {castle, type Take} from './castle';

export const CastleScene=({story}:{story:{shots:Take[],foley?:string}})=>{
 const frame=useCurrentFrame();
 const canvas=useRef<HTMLCanvasElement>(null);
 const {delayRender,continueRender,cancelRender}=useDelayRender();
 const [pending]=useState(()=>delayRender('Loading display type'));
 const [ready,setReady]=useState(false);
 useLayoutEffect(()=>{
   const font=new FontFace('Display','url("'+staticFile('fonts/LondrinaSolid.woff2')+'")');
   font.load().then(()=>{document.fonts.add(font);setReady(true)}).catch(cancelRender);
 },[cancelRender]);
 let start=0;
 const takes=story.shots.map(shot=>{
  const from=start,duration=Math.round(shot.seconds*30);
  start+=duration;
  return {from,shot,duration}
 });
 useLayoutEffect(()=>{
   if(!ready||!canvas.current)return;
   const current=takes.find(t=>t.from<=frame&&frame<t.from+t.duration);
   if(current)castle(canvas.current.getContext('2d')!,current.shot,frame-current.from,frame);
   continueRender(pending);
 },[frame,ready,story,continueRender,pending]);
 return <AbsoluteFill>
  <canvas width={1080} height={1920} ref={canvas} style={{width:'100%',height:'100%'}} />
  {story.foley&&<Audio src={staticFile('sfx/'+story.foley)} />}
  {takes.map(({from,duration,shot})=>shot.voice&&
    <Sequence key={from} from={from+(shot.delay??0)} durationInFrames={duration-(shot.delay??0)} name={shot.stage}>
      <Audio src={staticFile('voice/'+shot.voice)} />
    </Sequence>)}
 </AbsoluteFill>
}
