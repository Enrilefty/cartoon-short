import {spawnSync} from "node:child_process";
import {mkdirSync,existsSync,writeFileSync,unlinkSync,readdirSync} from "node:fs";
import {resolve} from "node:path";
import {args,readStory,root} from "./story.mjs";

const {story:filename,out} = args();
const {story,frames} = readStory(filename);
const output = resolve(root,out);
if (existsSync(output)) throw Error("Output already exists. Use --out out/another-name.mp4.");
mkdirSync(resolve(root,"out"),{recursive:true});
const props = resolve(root,"out","props-"+process.pid+".json");
writeFileSync(props,JSON.stringify({story}),{flag:"wx"});
const cli = resolve(root,"node_modules/@remotion/cli/remotion-cli.js");
const demoCut=story.setting==="castle" && frames===450 && story.foley==="castle.wav";
const raw=demoCut?resolve(root,"out","mux-"+process.pid+".mp4"):output;
if(demoCut&&existsSync(raw)) throw Error("Temporary output already exists.");
const flags = ["render","src/index.tsx","Cartoon",raw,"--props="+props,
  "--codec=h264","--crf=18","--image-format=png","--audio-bitrate=192k","--concurrency=5","--timeout=120000","--log=warn"];
if (process.env.CARTOON_BROWSER) flags.push("--browser-executable="+process.env.CARTOON_BROWSER);
console.log("Rendering "+story.title+" ("+frames/30+" seconds)");
try {
  const result=spawnSync(process.execPath,[cli,...flags],{cwd:root,stdio:"inherit"});
  if (result.error) throw result.error;
  if (result.status!==0 || !existsSync(raw)) throw Error("Render did not finish. Check the message above.");
  if(demoCut){
    // At 48 kHz one last padded AAC packet starts at 14.997 s.
    // Stream copy keeps all 450 pictures and the final audible sample.
    const scope=resolve(root,"node_modules","@remotion");
    const exe=process.platform==="win32"?"ffmpeg.exe":"ffmpeg";
    const bin=readdirSync(scope).filter(x=>x.startsWith("compositor-"))
      .map(x=>resolve(scope,x,exe)).find(x=>existsSync(x));
    const mux=spawnSync(bin??exe,["-nostdin","-v","error","-n","-i",raw,"-map","0","-c","copy","-t","14.995","-movflags","+faststart",output],{stdio:"inherit"});
    if(mux.error||mux.status!==0||!existsSync(output))throw Error("Remux failed. Raw render retained at "+raw);
    unlinkSync(raw);
  }
  console.log("Saved "+out);
} finally {
  unlinkSync(props);
}
