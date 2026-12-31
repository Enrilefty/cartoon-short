import React,{useLayoutEffect,useRef,useState} from "react";
import {AbsoluteFill,Composition,registerRoot,staticFile,useDelayRender} from "remotion";
import {poster} from "./nocturne/poster";
const Cover=()=>{
 const surface=useRef<HTMLCanvasElement>(null);
 const {delayRender,continueRender,cancelRender}=useDelayRender();
 const [pending]=useState(()=>delayRender("Loading display type"));
 useLayoutEffect(()=>{
   const font=new FontFace("Display",'url("'+staticFile("fonts/LondrinaSolid.woff2")+'")');
   font.load().then(()=>{
     document.fonts.add(font);
     poster(surface.current!.getContext("2d")!);
     continueRender(pending)
   }).catch(cancelRender);
 },[pending,continueRender,cancelRender]);
 return <AbsoluteFill><canvas width={1080} height={1920} ref={surface}/></AbsoluteFill>
};
registerRoot(()=><Composition id="Poster" component={Cover} durationInFrames={1} width={1080} height={1920} fps={30}/>);
