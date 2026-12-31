# Just One Little Light

**Premise**  What if every time you lied, your shadow told the truth?

A little vampire tries to look fearless. His shadow has been keeping count.

## Exposure sheet

All times are frames at 30 fps. The numbers in the first column include both endpoints.

| Frames | Performance | Sound |
| --- | --- | --- |
| 0–92 | The cape drops. The silhouette opens its eyes and steps out of sync. | Narrator, air, low thump and a glass glint |
| 93–131 | A cape snap propels the vampire into a wide leap. | “I’m a vampire!” |
| 132–185 | He lifts his chin, hits his chest and checks behind him. | “I’m NOT scared of the dark!” |
| 186–248 | The shadow leans in. Two hands lift the glowing rabbit. | “He sleeps with a night-light.” |
| 249–314 | A finger goes up. A pinching gesture shows how tiny. | “It’s ONE tiny night-light!” |
| 315–362 | Six rows switch on. The shadow puts on sunglasses. | A switch, 36 bulb pops and a lens glint |
| 363–407 | He counts the lights. Another pops out of the hair. | “Thirty-seven.” A spring rattles. |
| 408–449 | The shadow peers over its lenses. The vampire gives in with a grin. | “Thirty-eight.” |

## How this version was made

The original sentence was the creative brief. The story, characters, drawings, performances, camera moves, recordings, edit and sound design were built and revised in multiple passes. The skill renders those choices locally. A new sentence still needs someone to write and stage a new story.

The cast and scenery are new Canvas paths assembled in Remotion. Both characters share a head shape. Their eye direction, lids, eyebrows, mouths, hands and capes are animated separately. The base renderer supplies the frame clock, easing, grain, fonts and the three earlier settings. No photograph, existing cartoon character, stock footage or music is used in this film.

The three voices were synthesized offline with Kokoro-82M. The narrator blends af_heart and af_bella. The vampire blends am_fenrir and am_puck. The shadow blends am_onyx and am_michael. Three alternate deliveries of the vampire lines were auditioned. The chosen takes use word timing, pitch changes, saturation and gain adjustment. The shadow has short early reflections. The stereo effects stem uses original filtered noise, programmed pitch sweeps, impulses and decaying resonances. All seven final voice stems and the complete effects track are packaged at 48 kHz. The speech model and the production machine's synthesis tools are unnecessary for rendering.

The last pass put the far sleeve behind the rabbit, improved brow contrast, linked the cast shadow to the floor, and cleared the background behind the spring lamp. The renderer removes the trailing AAC padding packet on the 450-frame sample. The poster is a separate illustration made with the same character rigs.

## Where to edit

- Change the dialogue files, offsets, lip keys and caption cards in `story.json`.
- Edit camera and body poses in `src/nocturne/castle.ts`. Update stage options in `scripts/castle.mjs` if you add a stage.
- Edit expressions in `face.ts`, body poses in `player.ts`, lamps in `lamps.ts`, and the room in `room.ts`, all under `src/nocturne`.
- Draw a different cover in `src/nocturne/poster.ts`.
- Use matching original audio for new lines. If you change the shot order or pace, remove or rebuild the demo effects stem. Retest caption layout and check the entire cut with sound.
