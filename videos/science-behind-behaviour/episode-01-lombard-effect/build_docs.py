"""Writes script.md, storyboard.md and narration.txt from scenes.py."""
from scenes import SCENES, WPS
def mmss(s): s=int(round(s)); return f"{s//60}:{s%60:02d}"
t=0; rows=[]
for i,s in enumerate(SCENES,1):
    d=len(s["narration"].split())/WPS+s["pause"]; rows.append((i,s,t,d)); t+=d
words=sum(len(s["narration"].split()) for s in SCENES)
head=f"{words} spoken words. About {mmss(t)} at {WPS} words a second, including {sum(s['pause'] for s in SCENES):.0f} seconds of pauses. Real timings come from the JONO 3 recording."
T="# Episode 1: The Lombard Effect\n\n**Why Your Classroom Keeps Getting Louder**\n\n"
with open("script.md","w") as f:
    f.write(T+"Narration script for approval. Voice: JONO 3.\n\n"+head+"\n"); last=None
    for i,s,a,d in rows:
        if s["chapter"]!=last: last=s["chapter"]; f.write(f"\n## {last} ({mmss(a)})\n")
        f.write(f"\n**[{i}]** {s['narration']}\n")
with open("storyboard.md","w") as f:
    f.write(T+f"Storyboard for approval: {len(rows)} scenes. "+head+"\n\nReference numbers point to the source list in `research.md`. “Model file” is `simulation/noise_model.py`.\n")
    for i,s,a,d in rows:
        f.write(f"\n## Scene {i}: {s['title']}\n\n**{mmss(a)} to {mmss(a+d)}** (about {d:.0f} seconds)\n\n> {s['narration']}\n\n")
        for k,l in [("characters","Characters"),("background","Background"),("action","Visual action"),("animation","Animation"),("text","On-screen text"),("camera","Camera"),("transition","Transition out"),("refs","Research references")]:
            f.write(f"- **{l}:** {s[k]}\n")
open("narration.txt","w").write("\n\n".join(s["narration"] for s in SCENES)+"\n")
print(head)
