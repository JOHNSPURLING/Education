# The Science Behind Behaviour: series production log

**Working rule:** one episode at a time. John checks each video before the next one begins.

| Episode | Stage | Status |
|---|---|---|
| 1. The Lombard Effect | Complete | **Approved by John**, January 2027. 4K version not made |
| 2. The Asch Conformity Effect | Complete | **Approved by John**, January 2027. 4K version not made |
| 3. Descriptive Norms | 8. Delivery | Script approved. Finished video **waiting for John to check** |
| 4. Shifting Baseline Syndrome | – | Not started |

Episodes 5 to 21 follow the order in the master brief.

## Visual style: “neon documentary” (approved by John, 2 January 2027)

Chosen after John said the cartoon drawing style did not feel right for the series.

- **People:** realistic proportions, smooth shapes, very simple faces, lit from one edge. John has a turquoise edge, pupils purple.
- **John:** bald, dark rectangular glasses, navy suit, white shirt, coral tie. Drawn in code, so he is identical in every episode.
- **Simulations:** seen from above. Solid dot and rings for talking, hollow dot for listening. Meaning never depends on colour alone.
- **Colours:** navy `#0a1030` to `#1d2868`, turquoise `#2fe6d6`, purple `#b58cff`, coral `#ff6b6b`, amber `#ffd76a` for caution labels (“illustrative model”, “hypothesis”), pointers and the thumbnail.
- **Type:** Poppins, bold and semi-bold.

## Voice

JONO 3 on ElevenLabs, voice ID `8uzV8ZDiVwOIoM8unY3S`. Recorded in scene-sized parts. About one credit per character.

## Decisions

- On-screen numbers from simulations always carry “Illustrative model”.
- No pupil is ever labelled by need or shown as “the problem”.
- Script and storyboard come from one file per episode (`scenes.py`), so they always match.
- Drawing kit shared by every episode: `shared/kit.js` (John, pupils, staff, rooms, sound rings, labels). Font in `shared/fonts`. From Episode 2, `shared/stage.js` holds the scene player, staff characters and strategy headings.
- Voice recordings set the scene lengths. Chapters change with a turquoise wipe, other cuts are quick dissolves.
- Classroom chatter is built from John's own narration, cut up, pitch-shifted and layered, so no stock sound needs a licence. The music pad is made in code.
- Subtitles are a separate SRT and a switchable track in the MP4. They are not burned in.
- Loudness target for YouTube: about -14 LUFS, true peak below -1 dB.
- The MP4 is not stored in GitHub. It can be rebuilt with the steps in each episode's README.

- The same pupil (turquoise edge) can carry a story through a whole episode, as in Episode 2. All other pupils stay purple.

## Keeping episodes apart

- **Episode 2 (Asch)** is about one pupil facing a unanimous group, and what visibility and a single ally change.
- **Episode 3 (Descriptive norms)** is about what pupils believe most others do, and how our wording shapes that. It does not cover standards slipping over time (Episode 4) or tipping points (Episode 6).
- **Episode 10 (In-group conformity)** is about belonging to a particular group. Episode 2 does not cover group identity, friendship groups or seating by group.
