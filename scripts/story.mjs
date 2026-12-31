import {validateCastle} from "./castle.mjs";
import {readFileSync, statSync, realpathSync} from "node:fs";
import {resolve, basename} from "node:path";
import {fileURLToPath} from "node:url";

export const root = fileURLToPath(new URL("../", import.meta.url));

const options = {
  setting: ["kitchen", "street", "space"],
  focus: ["kid", "grownup", "shadow", "duo", "prop"],
  action: ["talk", "point", "gasp", "laugh", "shake", "jump", "peek", "idle"],
  prop: ["cookies", "empty", "plate", "ball", "book", "gift", "none"],
  stage: ["sneak","confront","deny","rise","count","plead","aside","bite"],
  sound: ["pop", "boing", "ding", "skid", "slam", "none"],
};

function checkText(value, field, limit) {
  if (typeof value !== "string" || !value.trim() || value.length > limit || /[\r\n\t]/.test(value))
    throw Error(field + " needs one line of 1 to " + limit + " characters.");
}

function checkOption(value, field, prefix) {
  if (!options[field].includes(value))
    throw Error(prefix + field + " must be one of " + options[field].join(", "));
}

export function readStory(filename) {
  const story = JSON.parse(readFileSync(resolve(root, filename), "utf8"));
  checkText(story.title, "title", 60);
  checkText(story.premise, "premise", 110);

  if (!Array.isArray(story.shots) || story.shots.length < 3 || story.shots.length > 8)
    throw Error("Use 3 to 8 shots.");
  if(story.setting==="castle")return validateCastle(root,story);
  checkOption(story.setting, "setting", "");
  let frames = 0;
  for (const [i, shot] of story.shots.entries()) {
    const prefix = "Shot " + (i + 1) + " ";
    if (!shot || typeof shot !== "object") throw Error(prefix + "must be an object.");
    for (const key of Object.keys(shot)) {
      if (!["seconds","focus","action","prop","caption","sound","voice","accent","stage"].includes(key))
        throw Error(prefix + "unknown field " + key);
    }
    if (!Number.isFinite(shot.seconds) || shot.seconds < 1 || shot.seconds > 6 || !Number.isInteger(shot.seconds * 10))
      throw Error(prefix + "seconds must be 1 to 6 in tenths.");
    frames += Math.round(shot.seconds * 30);
    for (const key of ["focus","action","prop","sound"]) checkOption(shot[key], key, prefix);
    if (shot.stage !== undefined) checkOption(shot.stage, "stage", prefix);
    checkText(shot.caption, prefix + "caption", 58);
    if (shot.accent !== undefined) checkText(shot.accent, prefix + "accent", 12);
    if (shot.voice !== undefined) {
      if (typeof shot.voice !== "string" || !/^[a-zA-Z0-9_-]+\.(wav|mp3)$/.test(shot.voice) || basename(shot.voice) !== shot.voice)
        throw Error(prefix + "voice must be a WAV or MP3 filename in public/voice.");
      const path = resolve(root, "public/voice", shot.voice);
      if (!statSync(path, {throwIfNoEntry:false})?.isFile() || realpathSync(path) !== path)
        throw Error(prefix + "voice file is missing or linked elsewhere.");
    }
  }
  if (frames < 240 || frames > 900) throw Error("Total duration must be between 8 and 30 seconds.");
  return {story, frames};
}

export function args() {
  const flags = process.argv.slice(2);
  let story = "story.json";
  let out = "out/cartoon.mp4";
  for (let i = 0; i < flags.length; i += 2) {
    if (flags[i] === "--story" && flags[i+1]) story = flags[i+1];
    else if (flags[i] === "--out" && flags[i+1]) out = flags[i+1];
    else throw Error("Use --story file.json and --out out/name.mp4.");
  }
  if (!/^out\/[a-zA-Z0-9_-]+\.mp4$/.test(out)) throw Error("Choose an MP4 name inside out/.");
  return {story, out};
}
