import {readStory,args} from "./story.mjs";
const {story,frames} = readStory(args().story);
console.log(story.title + " | " + story.shots.length + " shots | " + frames/30 + " seconds");
console.log("Story is valid.");
