# Cartoon Short

**Just One Little Light** is a 15-second film about a vampire with a talkative shadow. This download includes the editable story, the illustrated cast and set, the sound effects, seven dialogue tracks and the local Remotion renderer.

[Watch the 15-second demo](https://github.com/Enrilefty/cartoon-short/releases/download/v0.1.0/just-one-little-light.mp4) · [Download the skill ZIP](https://github.com/Enrilefty/cartoon-short/releases/download/v0.1.0/cartoon-short.zip)

[![Just One Little Light cover. A vampire holds a glowing bunny lamp beside his shadow.](media/just-one-little-light.webp)](https://github.com/Enrilefty/cartoon-short/releases/download/v0.1.0/just-one-little-light.mp4)

## Play the example

Use Node.js 22.22.0 or later. Open a terminal in the extracted cartoon-short directory.

```sh
npm ci
npm run check
npm run render
npm run captions
npm run poster
```

Open `out/cartoon.mp4`. The last two commands write `out/cartoon.srt` and `out/poster.png`. The poster artwork and its lettering are specific to this film. Render targets refuse to overwrite earlier files. For a different take, add `-- --out out/take2.mp4` to the render and captions commands. Captions uses the same stem and writes an SRT.

The first install can require internet access for npm packages and the local browser. To use an existing Chrome executable, set the environment variable `CARTOON_BROWSER` to its full path. The renderer uses local assets and requires no generation account or API key.

## Direct your own short

Use the complete folder in a project skill directory or point a coding agent to `SKILL.md`. Give the agent one original premise and a duration. Ask it to save a new story file and render a local MP4. The sample art, acting, lip keys and mix were made for this particular joke. New settings and performances take illustration and animation work.

- For a new story in the castle, see `story.json` and the castle section of `SKILL.md`. Reuse individual performances where they fit. Supply new voices, re-time the mouth keys, and remove the example sound track if the timing changes.
- For a different setting, use the kitchen, street or space format. Earlier examples are preserved at `examples/cookies.json` and `examples/shadow.json`.
- To draw another performance, start in `src/nocturne/castle.ts`. Keep the stage name and validation rules in sync. The actor, room and light designs live alongside it.
- Read `PRODUCTION.md` for the shot plan and audio credits. The original voices are included as audio stems. The voice synthesis environment is separate.

```sh
npm run check -- --story examples/cookies.json
npm run render -- --story examples/cookies.json --out out/cookies.mp4
```

## Credits

Cartoon Short by Enri Oseguera. The package uses Remotion and the bundled fonts under their own terms. See [Remotion licensing](https://www.remotion.dev/docs/license) and the [font notices and licenses](public/fonts/). The dialogue was synthesized locally with [Kokoro-82M](https://huggingface.co/hexgrad/Kokoro-82M). No music is included. Rendering a file leaves it on your computer.
