# Episode 2: The Asch Conformity Effect

| File | What it is |
|---|---|
| `script.md`, `storyboard.md`, `research.md` | Words, scenes and sources |
| `subtitles.srt` | Subtitles for YouTube |
| `audio/voice/` | JONO 3 recordings, one for each scene (sent to John, kept out of GitHub while it is public) |
| `youtube/` | Thumbnail and everything to paste into YouTube |
| `animation/film.js` | The pictures, scene by scene (edit this to change a scene) |
| `scenes.py` | Script and storyboard text |

## Rebuild the video

Needs Python with numpy, ffmpeg, and Node with Playwright. Run from this folder.

```
python3 build_docs.py                                  # script and storyboard
python3 animation/timeline.py voice.f32                # timings and subtitles
python3 audio/soundtrack.py voice.f32 mix.wav          # sound
node animation/render.cjs still test.png 42.5          # one picture, at 42.5 seconds
node animation/render.cjs part film.mp4 0 14823        # all frames (SCALE=2 before node gives 4K)
ffmpeg -i mix.wav -af "acompressor=threshold=-24dB:ratio=2.5:attack=10:release=160:makeup=2,volume=6.8dB,alimiter=limit=0.8:attack=4:release=60:level=disabled" -ar 48000 master.wav
ffmpeg -i film.mp4 -i master.wav -i subtitles.srt -map 0:v -map 1:a -map 2:s -c:v copy -c:a aac -b:a 256k -c:s mov_text -metadata:s:s:0 language=eng -movflags +faststart episode-02.mp4
```
