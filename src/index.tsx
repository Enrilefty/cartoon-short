import React, {useLayoutEffect, useRef, useState} from "react";
import {AbsoluteFill, Composition, Sequence, registerRoot, useCurrentFrame, useDelayRender, staticFile} from "remotion";
import {Audio} from "@remotion/media";
import type {Caption} from "@remotion/captions";
import {paint} from "./paint";
import {CastleScene} from './nocturne/CastleScene';
import type {Take} from './nocturne/castle';
import demo from "../story.json";

type Shot = {stage?:string, seconds:number, focus:string, action:string, prop:string, caption:string, sound:string, accent?:string, voice?:string};
type Story = {title:string, premise:string, setting:string, shots:Shot[]};
type Film=Story|{title:string,premise:string,setting:"castle",shots:Take[],foley?:string};
const duration = (shot: {seconds:number}) => Math.round(shot.seconds * 30);
const length = (story: Film) => story.shots.reduce((n,s) => n + duration(s), 0);

const Scene = ({shot, setting, order}:{shot:Shot, setting:string, order:number}) => {
  const ref=useRef<HTMLCanvasElement>(null);
  const frame=useCurrentFrame();
  const {delayRender,continueRender,cancelRender}=useDelayRender();
  const [pending]=useState(()=>delayRender("Loading cartoon artwork"));
  const [background,setBackground]=useState<HTMLImageElement|null>(null);
  useLayoutEffect(()=>{
    const image=new Image();
    image.src=staticFile(setting+".png");
    const fonts=[["Display","LondrinaSolid"],["Dialogue","Grandstander"]].map(async ([family,path])=>{
      const font=await new FontFace(family,'url("'+staticFile("fonts/"+path+".woff2")+'")').load();
      document.fonts.add(font);
    });
    Promise.all([image.decode(),...fonts]).then(()=>setBackground(image)).catch(cancelRender);
  },[setting,cancelRender]);
  useLayoutEffect(()=>{
    if (!background || !ref.current) return;
    const context=ref.current.getContext("2d")!;
    const caption:Caption = {text:shot.caption,startMs:0,endMs:shot.seconds*1000,timestampMs:null,confidence:null};
    paint(context,background,shot,caption,frame,order);
    continueRender(pending);
  },[background,frame,shot,order,continueRender,pending]);
  return <AbsoluteFill>
    <canvas ref={ref} width={1080} height={1920} style={{width:"100%",height:"100%"}} />
    {shot.stage==="sneak" && <Sequence from={20}><Audio src={staticFile("sfx/pop.wav")} volume={0.32}/></Sequence>}
    {shot.stage==="count" && [4,7,10,13,16,19].map(start=><Sequence key={start} from={start}><Audio src={staticFile("sfx/pop.wav")} volume={0.17}/></Sequence>)}
    {shot.stage==="bite" && <Sequence from={23}><Audio src={staticFile("sfx/slam.wav")} volume={0.52}/></Sequence>}
    {shot.voice && <Audio src={staticFile("voice/"+shot.voice)} volume={0.92}/>}
    {shot.sound!=="none" && <Audio src={staticFile("sfx/"+shot.sound+".wav")} volume={shot.voice?0.23:0.55} />}
  </AbsoluteFill>;
};

const Cartoon = (props:{story:Film}) => {
  if (props.story.setting==="castle") return <CastleScene story={props.story as {shots:Take[]}}/>;
  const story=props.story as Story;
  let from=0;
  return <AbsoluteFill style={{backgroundColor:"#11142c"}}>
    {story.shots.map((shot,i)=>{
      const start=from;
      from+=duration(shot);
      return <Sequence key={i} from={start} durationInFrames={duration(shot)} name={shot.focus+" · "+shot.action}>
        <Scene shot={shot} setting={story.setting} order={i} />
      </Sequence>;
    })}
  </AbsoluteFill>;
};

const Root = () => <Composition id="Cartoon" component={Cartoon} width={1080} height={1920} fps={30}
  durationInFrames={length(demo as Film)} defaultProps={{story:demo as Film}}
  calculateMetadata={({props})=>({durationInFrames:length(props.story)})} />;
registerRoot(Root);
