"""Joins the voice recordings, works out scene times, mouth shapes and subtitles. Run from the episode folder."""
import json,subprocess,sys,numpy as np
sys.path.insert(0,'.'); from scenes import SCENES
GAPS={3:("It's",2.7)}; TAIL={3:.8}   # a thinking pause inside scene 3
LEAD=.45; SR=48000; words={w['scene']:w for w in json.load(open('audio/word-timings.json'))}
t=0; out=[]; parts=[]; cues=[]
for i,s in enumerate(SCENES,1):
    a=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',f'audio/voice/scene-{i:02d}.mp3','-af','highpass=f=70','-ar',str(SR),'-ac','1','-f','f32le','-'],capture_output=True,check=True).stdout,np.float32)
    if i in GAPS:
        g=GAPS[i]; W0=words[i]['words']; j=next(k for k,w in enumerate(W0) if w[0]==g[0]); q=int((W0[j][1]-.12)*SR); a=np.concatenate([a[:q],np.zeros(int(g[1]*SR),np.float32),a[q:]]); words[i]['words']=W0[:j]+[[w[0],w[1]+g[1],w[2]+g[1]] for w in W0[j:]]
    tail=TAIL.get(i,s['pause'])+(6 if i==len(SCENES) else 0); dur=round((LEAD+len(a)/SR+tail)*30)/30
    out.append(dict(start=round(t,4),voice=round(t+LEAD,4),dur=round(dur,4),chapter=s['chapter'],title=s['title'],words=words[i]['words']))
    seg=np.zeros(round(dur*SR),np.float32); o=round(LEAD*SR); seg[o:o+len(a)]=a; parts.append(seg)
    # subtitles: whole sentences where they fit, long ones split evenly, near a comma if possible
    W=words[i]['words']; J=lambda q:' '.join(x[0] for x in q); sent=[]; cur=[]
    for w in W:
        cur.append(w)
        if w[0].rstrip('”')[-1] in '.?!': sent.append(cur); cur=[]
    if cur: sent.append(cur)
    def halve(q):
        if len(J(q))<=80: return [q]
        k=min(range(2,len(q)-1),key=lambda k:abs(len(J(q[:k]))-len(J(q[k:])))-(22 if q[k-1][0][-1] in ',:' else 0)); return halve(q[:k])+halve(q[k:])
    done=[]
    for q in sent:
        for h in halve(q):
            if done and len(J(done[-1]+h))<=62 and (len(J(h))<20 or len(J(done[-1]))<20): done[-1]=done[-1]+h
            else: done.append(h)
    cues+=[[t+LEAD+q[0][1],t+LEAD+q[-1][2],J(q)] for q in done]; t+=dur
v=np.concatenate(parts); n=SR//30; fr=v[:len(v)//n*n].reshape(-1,n); rms=np.sqrt((fr**2).mean(1)); m=np.clip(rms/np.percentile(rms[rms>.005],88),0,1)**.8; m[m<.14]=0; m=.5*m+.25*np.roll(m,1)+.25*np.roll(m,-1)
json.dump(dict(total=round(t,4),scenes=out,mouth=[round(float(x),2) for x in m]),open('animation/timeline.json','w'),ensure_ascii=False)
v.tofile(sys.argv[1] if len(sys.argv)>1 else '/tmp/voice.f32')
def wrap(s):
    if len(s)<=42: return s
    w=s.split(); best=min(range(1,len(w)),key=lambda k:abs(len(' '.join(w[:k]))-len(' '.join(w[k:])))); return ' '.join(w[:best])+'\n'+' '.join(w[best:])
ts=lambda x:f"{int(x//3600):02d}:{int(x%3600//60):02d}:{int(x%60):02d},{int(round(x%1*1000))%1000:03d}"
merged=[]
for a,b,x in cues:
    merged.append([a,b,x])
with open('subtitles.srt','w') as f:
    for k,(a,b,x) in enumerate(merged,1):
        nx=merged[k][0] if k<len(merged) else t; b=min(max(b+.15,a+1.1),nx-.04); f.write(f"{k}\n{ts(a)} --> {ts(b)}\n{wrap(x)}\n\n")
print('total',round(t,2),f'{int(t//60)}:{t%60:04.1f}','cues',len(merged),'longest line',max(len(l) for c in merged for l in wrap(c[2]).split('\n')))
