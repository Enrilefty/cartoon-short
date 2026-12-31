# Cartoon Short

An agent skill for making short cartoons with Codex or Claude Code. Give the agent a premise and use the included characters, sets, and Remotion renderer to build a short and export it as an MP4.

**[15-second demo (MP4)](https://github.com/Enrilefty/cartoon-short/releases/download/v0.1.0/just-one-little-light.mp4)** · **[Download the skill](https://github.com/Enrilefty/cartoon-short/releases/download/v0.1.0/cartoon-short.zip)** · [Read SKILL.md](SKILL.md)

<a href="https://github.com/Enrilefty/cartoon-short/releases/download/v0.1.0/just-one-little-light.mp4"><img src="media/just-one-little-light.webp" width="220" alt="A vampire and his shadow in Just One Little Light. Select to download the demo."></a>

*Just One Little Light* is the sample story. A little vampire says he’s fearless. His shadow knows how many night-lights he has.

## Run the demo

Download and extract the skill ZIP, or clone this repo. In the `cartoon-short` folder, use Node.js **22.22.0 or newer**:

```sh
npm ci
npm run check
npm run render
```

Open `out/cartoon.mp4`. The first run can download npm dependencies and a browser. Rendering the demo uses local assets and needs no API key. To use an existing Chrome installation, set `CARTOON_BROWSER` to the full path to its executable.

## Make your own short

Open the project in Codex or Claude Code and give it a brief like this:

> Read SKILL.md and make a 12-second cartoon about a gift that refuses to be opened. Use the bundled street set, save the story separately, and render a local MP4.

The skill walks the agent through writing the shots, validating `story.json`, and rendering. The included sets are the castle, kitchen, street, and space. You can build a different story with the bundled props and poses. New character designs or performances need new art or animation code, and new spoken lines need matching audio.

| File | What you’ll find |
| --- | --- |
| [`SKILL.md`](SKILL.md) | Instructions for writing, staging, and checking a short |
| [`story.json`](story.json) | Editable vampire demo, including dialogue timing and shot data |
| [`examples/`](examples/) | Alternative stories using the standard renderer |
| [`PRODUCTION.md`](PRODUCTION.md) | The demo’s shot plan, audio credits, and animation file map |

For the vampire demo, `npm run captions` exports `out/cartoon.srt` and `npm run poster` exports `out/poster.png`. For a separate render, use `npm run render -- --out out/take2.mp4`. The renderer preserves existing output files. The [release](https://github.com/Enrilefty/cartoon-short/releases/tag/v0.1.0) also has the finished MP4.

## Credits

Cartoon Short by Enri Oseguera. Built with [Remotion](https://www.remotion.dev/docs/license). The dialogue was synthesized locally with [Kokoro-82M](https://huggingface.co/hexgrad/Kokoro-82M). Bundled typefaces include their [license notices](public/fonts/).
