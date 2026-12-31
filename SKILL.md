---
name: cartoon-short
description: Turn one original sentence into a short animated cartoon by creating a validated story.json for the bundled Remotion renderer. Use when a user wants a small, caption-led cartoon that can be rendered locally; do not use for long-form video, editing, or publishing.
---

# One Sentence → Cartoon Short

Use this skill when the user has an original one-sentence premise and wants a
short cartoon. Deliver a new story file in `stories/` and its rendered MP4
in `out/`. Use the bundled Remotion renderer locally with the included art
and sounds. Keep the output local for the user's review.

## Workflow

1. Read the user's sentence and keep its central joke, question, or turn. Do
   not add private, identifying, or confidential details that the user did not
   request. If the premise is too vague to stage, ask one focused question.
2. Use this skill folder as the working directory for the commands below.
   Create `stories/` if necessary. For each new short, write a new story file
   such as `stories/moon.json`. Use a distinct name for each story.
   Preserve the samples and earlier renders. Choose a unique filename in `out/`.
3. Check the runtime and install the dependencies if they are missing:

   ```text
   node --version       # must be v22.22.0 or newer
   npm ci
   ```

   The first install/render may need internet access for npm packages and
   Remotion's local browser download. No API key or external generation is
   needed. Do not run network installs beyond the project's lockfile or add
   dependencies to solve a story problem.
4. Pick the renderer that fits. For the vampire, shadow and night-lights,
   follow **Castle format** below. For the three other settings, follow
   **Standard format**. A sentence supplies the premise. Plan the actual
   camera moves, acting and timing before writing any shot data.

   Write original captions and a clear visual beat for every shot. Make the
   opening establish the premise, use one or two escalating beats, and end on
   a readable payoff. Prefer short captions that remain legible on a phone.
   For standard stories, the preset focus, action and prop values are the renderer's
   visual vocabulary, not free-form labels.
5. Omit `voice` unless the user supplied a matching audio file in
   `public/voice/`. If used, it must be only that file's basename, ending in
   `.wav` or `.mp3`, with no spaces. Never point a custom story at the bundled
   demo voice filenames. Captions and the preset sound effects are a complete
   valid story without voice.
6. Run the checks and render the requested working copy:

   ```text
   npm run check -- --story stories/moon.json
   npm run render -- --story stories/moon.json --out out/moon.mp4
   ```

   The default output is `out/cartoon.mp4`. To render the preserved sample
   separately, use:

   ```text
   npm run render -- --story examples/shadow.json --out out/shadow.mp4
   ```

7. Confirm the selected MP4 exists and report the path and checks you ran.
   If a visual review is available, inspect the rendered file for caption
   clipping, unreadable contrast, abrupt timing, and a clear final beat. A
   successful render proves the local pipeline worked; it does not prove that
   the joke, voice performance, or real-device playback is ideal.

## Castle format

The included story.json uses this format. Render the demo with
`npm run check` and `npm run render`. Export its SRT with `npm run captions`
and its title artwork with `npm run poster`. The poster is specific to the demo.

Use title (1–60 characters), premise (1–110), setting "castle", and 3–8 shots.
Duration is 8–30 seconds overall, with each shot lasting 1–6 seconds in tenths.
The optional top-level foley file is a local WAV or MP3 basename in public/sfx.
The bundled castle.wav is timed to the demo only.

Each shot requires seconds, stage and cards. Pick a stage by performance.

| Stage | Action |
| --- | --- |
| awakening | A shadow breaks away and the vampire hides in his cape. |
| flourish | The vampire leaps and flings his cape wide. |
| bravado | He thumps his chest in close-up. |
| betrayal | The shadow speaks and the vampire reveals a bunny lamp. |
| insist | He counts on a finger and pinches the air for emphasis. |
| cascade | The camera pulls back and a room full of lights switches on. |
| verdict | The shadow speaks through sunglasses. A hidden lamp pops up. |
| afterthought | The shadow peers over the lenses. The vampire recovers. |

```json
{
  "stage": "bravado",
  "seconds": 1.8,
  "cards": [{"at": 0, "text": "I can handle|a little rain!", "mark": "rain"}],
  "lips": [[0, 0, 0], [6, 0.8, 0.2], [11, 0, 0], [20, 1, 0], [31, 0, 0]]
}
```

At 30 fps, card start frames are local to their shot. Use an empty array
for a visual pause. Use up to four cards in time order. Each text allows
two lines of 22 characters separated by a vertical bar. Mark a single
word for emphasis. Optional until is the exclusive end frame. Otherwise
each card runs to the next card or the cut.

Optional voice uses the local filename rules above. Optional delay is a
whole number of frames before that voice starts. Each optional lips entry
is [frame after the voice starts, openness, rounding]. Use increasing
integer frames and values from 0 to 1. The speaking character follows
the stage. Check the actual waveform, jaw and card timing together.
Body motion scales to shot duration. Lip keys and card frames stay explicit.
Run the validator again after a timing change.

## Standard format

The JSON object has exactly these top-level fields:

```json
{
  "title": "1–60 characters",
  "premise": "1–110 characters",
  "setting": "kitchen | street | space",
  "shots": []
}
```

`shots` contains 3–8 objects. Their `seconds` values are whole tenths from
1–6 seconds and must total 8–30 seconds. Every shot has exactly the following
required fields:

```json
{
  "seconds": 1.5,
  "focus": "kid | grownup | shadow | duo | prop",
  "action": "talk | point | gasp | laugh | shake | jump | peek | idle",
  "prop": "cookies | empty | plate | ball | book | gift | none",
  "caption": "1–58 characters",
  "sound": "pop | boing | ding | skid | slam | none"
}
```

Optional `stage` selects a blocking preset. Use it when the movement fits the
story. Keep `focus` and `action` consistent with the performance below.
Leave it out to use the standard renderer.

- `sneak`: kid raises a prop to their mouth, then notices the shadow.
- `confront`: grown-up displays a prop over the kid's shoulder.
- `deny`: kid shakes their head, raises both hands and freezes.
- `rise`: kid recoils as the shadow rises from the floor.
- `count`: shadow points to six copies of a prop, one at a time.
- `plead`: kid holds up one finger and, with `cookies`, a single cookie.
- `aside`: shadow leans in beside the kid.
- `bite`: kid bites a prop and the shadow laughs. Use `plate` for the
  bite mark and allow at least 2.5 seconds for the reaction.

These presets control framing and poses. The visual effects in `sneak`,
`count` and `bite` include timed sound cues. Set `sound` to `none` to
avoid adding another effect at the start of those shots. See `examples/cookies.json`
for the full example.

Optional `voice` and `accent` may be added only within the rules above. Do not
invent additional fields. Keep each shot's action, prop, caption, and focus
coherent: a `prop` close-up should carry the beat, a `duo` shot should show the
kid and shadow together, and the final shot should provide the payoff rather
than introduce a new premise.

## Boundaries

- Create original story text for the user's premise; do not reuse the demo's
  narration or captions for custom stories.
- Keep secrets, credentials, private paths, client details, and unpublished
  product ideas out of JSON, captions, metadata, and README examples.
- Do not post, publish, deploy, submit, or contact anyone from this skill.
- Do not claim voice, device, or public delivery was tested unless it was
  actually tested and the evidence is available.
