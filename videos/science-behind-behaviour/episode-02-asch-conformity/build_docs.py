"""Writes script.md, storyboard.md and narration.txt from scenes.py and the recorded timings."""
import json
from scenes import SCENES
def mmss(s): s=int(s); return f"{s//60}:{s%60:02d}"
L=json.load(open("animation/timeline.json"))
rows=[(i,s,l["start"],l["dur"]) for i,(s,l) in enumerate(zip(SCENES,L["scenes"]),1)]
words=sum(len(s["narration"].split()) for s in SCENES)
head=f"{words} spoken words. Finished film: {mmss(L['total'])}. Times come from the JONO 3 recording."
T="# Episode 2: The Asch Conformity Effect\n\n**Why Pupils Who Know the Answer Still Get It Wrong**\n\n"
with open("script.md","w") as f:
    f.write(T+"Approved narration script. Voice: JONO 3.\n\n"+head+"\n"); last=None
    for i,s,a,d in rows:
        if s["chapter"]!=last: last=s["chapter"]; f.write(f"\n## {last} ({mmss(a)})\n")
        f.write(f"\n**[{i}]** {s['narration']}\n")
with open("storyboard.md","w") as f:
    f.write(T+f"Approved storyboard: {len(rows)} scenes. "+head+"\n\nReference numbers point to the source list in `research.md`. “Model file” is `simulation/hands_up_model.py`. Some details were simplified in the finished film.\n")
    for i,s,a,d in rows:
        f.write(f"\n## Scene {i}: {s['title']}\n\n**{mmss(a)} to {mmss(a+d)}** (about {d:.0f} seconds)\n\n> {s['narration']}\n\n")
        for k,l in [("characters","Characters"),("background","Background"),("action","Visual action"),("animation","Animation"),("text","On-screen text"),("camera","Camera"),("transition","Transition out"),("refs","Research references")]:
            f.write(f"- **{l}:** {s[k]}\n")
open("narration.txt","w").write("\n\n".join(s["narration"] for s in SCENES)+"\n")
print(head)
