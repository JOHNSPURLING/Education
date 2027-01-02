"""Builds the soundtrack: narration, class chatter that follows the picture, a quiet pad and soft cues.
python3 audio/soundtrack.py VOICE.f32 OUT.wav   (VOICE.f32 comes from animation/timeline.py)
Everything here is made in code. The chatter is the narration recordings, cut up, pitch-shifted and layered."""
import json,sys,subprocess,numpy as np
SR=48000; d=json.load(open('animation/timeline.json')); sc=d['scenes']; N=round(d['total']*SR)
v=np.fromfile(sys.argv[1],np.float32)[:N]; v=np.pad(v,(0,N-len(v))); rng=np.random.default_rng(8)
def at(n,p):
    f=lambda x:x.lower().strip('“”.,:?!'); s=sc[n-1]; w=[x[0] for x in s['words']]; q=p.split()
    for j in range(len(w)-len(q)+1):
        if all(f(a)==f(b) for a,b in zip(w[j:],q)) and w[j].strip('“')[0]==q[0][0]: return s['voice']+s['words'][j][1]
    raise SystemExit(f'not found {n} {p}')
S=lambda n:sc[n-1]['start']; E=lambda n:sc[n-1]['start']+sc[n-1]['dur']
def band(x,lo,hi):
    f=np.fft.rfft(x); q=np.fft.rfftfreq(len(x),1/SR); g=1/(1+(lo/np.maximum(q,1))**4)/(1+(q/hi)**4); return np.fft.irfft(f*g,len(x)).astype(np.float32)
# --- chatter: 30 s loop of layered voices in stereo
L=30*SR; talk=v[np.abs(v)>0]; loop=np.zeros((2,L),np.float32)
spoken=np.concatenate([v[int((s['voice'])*SR):int((s['voice']+s['words'][-1][2])*SR)] for s in sc])
for k in range(34):
    rate=rng.uniform(1.25,1.85); pan=rng.uniform(.15,.85); g=rng.uniform(.5,1); pos=0
    while pos<L:
        n=int(rng.uniform(1.2,3.5)*SR); a=rng.integers(0,len(spoken)-int(n*rate)-2); x=np.interp(np.arange(n)*rate,np.arange(int(n*rate)+2),spoken[a:a+int(n*rate)+2]).astype(np.float32)
        x*=np.minimum(1,np.minimum(np.arange(n),n-np.arange(n))/(.12*SR))*g; i=(pos+np.arange(n))%L; loop[0,i]+=x*np.sqrt(1-pan); loop[1,i]+=x*np.sqrt(pan); pos+=n+int(rng.uniform(.1,1.4)*SR)
loop=np.stack([band(c,220,2300) for c in loop]); ir=rng.normal(size=(2,int(.5*SR)))*np.exp(-np.arange(int(.5*SR))/(.11*SR)); m=2**21
loop=np.stack([loop[c]+.05*np.fft.irfft(np.fft.rfft(loop[c],m)*np.fft.rfft(ir[c],m),m)[:L] for c in(0,1)]); loop/=np.sqrt((loop**2).mean())
# loudness of the chatter over the film, 0..1, same moments as the picture
pts=[(0,.18),(at(1,'Three confident'),.3),(at(1,'at the back'),.25),(at(1,'looks around'),.12),(E(1),.1),(E(1)+.2,0),
 (S(13)+.5,0),(at(13,'You say'),.15),(at(13,'nobody picks'),.05),(at(13,'Someone makes'),.15),(at(13,'whole table'),.6),(at(13,'wincing'),.4),(at(13,'You ask')-.1,.25),(at(13,'You ask')+.3,0),
 (S(15)+.5,0),(S(15)+1.5,.2),(at(15,'Give ten')-.2,.2),(at(15,'Give ten')+.4,0),
 (S(17)+.3,0),(S(17)+1.5,.15),(at(17,'So crouch'),.12),(at(17,'If somebody\'s'),.08),(E(17),.08),(E(17)+.2,0),
 (at(22,'Next time'),0),(at(22,'Next time')+.8,.3),(sc[21]['voice']+sc[21]['words'][-1][2],.25),(sc[21]['voice']+sc[21]['words'][-1][2]+.6,0),(d['total'],0)]
T=np.arange(0,N)/SR; xs,ys=zip(*pts); assert all(b>=a for a,b in zip(xs,xs[1:])),[(a,b) for a,b in zip(xs,xs[1:]) if b<a]
env=np.interp(T,xs,ys); vr=np.sqrt(np.convolve(v[::480]**2,np.ones(20)/20,'same')); duck=1-.45*np.clip(np.interp(T,np.arange(len(vr))/100,vr)/.05,0,1)
chat=np.tile(loop,(1,N//L+1))[:,:N]*(env**1.3*duck*.027)
# --- pad: four slow chords
pad=np.zeros((2,N),np.float32); ch=[[110,164.8,220,261.6,329.6],[87.3,130.8,220,261.6,349.2],[130.8,196,246.9,329.6,392],[98,146.8,196,246.9,293.7]]; D=8
for i in range(int(d['total']//D)+1):
    a=max(0,int((i*D-1.5)*SR)); b=min(N,int(((i+1)*D+1.5)*SR)); 
    if b<=a: break
    t=np.arange(a,b)/SR; r=t-i*D; e=np.clip((r+1.5)/3,0,1)*np.clip((D+1.5-r)/3,0,1); e=np.sin(e*np.pi/2)**2
    for k,f in enumerate(ch[i%4]):
        for c,dt in((0,-.25),(1,.25)):
            pad[c,a:b]+=(e*(np.sin(2*np.pi*(f+dt)*t+k)+.25*np.sin(2*np.pi*2*(f-dt)*t))*(.5+.5*np.sin(t*.23+k*1.7+c))/(1+k*.5)).astype(np.float32)
hush=np.interp(T,*zip((0,0),(S(2),0),(S(2)+2,1),(at(13,'whole table')-.3,1),(at(13,'whole table')+.4,.4),(at(13,'You ask'),.4),(at(13,'You ask')+.4,.15),(at(13,'Each pupil')+1,1),(d['total']-3.5,1),(d['total']-.2,0)))
pad*=hush*(1+.9*np.interp(T,[sc[-1]['voice']+sc[-1]['words'][-1][2],sc[-1]['voice']+sc[-1]['words'][-1][2]+1],[0,1]))*.011
fx=np.zeros((2,N),np.float32)
def put(x,t,g,pan=.5):
    i=int(t*SR); x=x[:max(0,N-i)]; fx[0,i:i+len(x)]+=x*g*np.sqrt(1-pan); fx[1,i:i+len(x)]+=x*g*np.sqrt(pan)
n=int(.7*SR); w=band(rng.normal(size=n),300,1800)*np.sin(np.linspace(0,np.pi,n))**2
for a,b in zip(sc,sc[1:]):
    if a['chapter']!=b['chapter']: put(w,b['start']-.1,.05,.5)
def ping(f,l=.5): t=np.arange(int(l*SR))/SR; return (np.sin(2*np.pi*f*t)+.3*np.sin(4*np.pi*f*t))*np.exp(-t*9)*np.minimum(1,t*200)
q0=sc[2]['voice']+sc[2]['words'][[w[0].lower().strip('.,?') for w in sc[2]['words']].index('c')][2]+.35; q1=at(3,"It's")
for k in range(3): put(ping(392,.35),q0+(q1-.1-q0)*k/3,.03)
for t,f in [(at(2,'Asch conformity'),440),(q1+.1,587),(at(12,'Make just')+.8,523),(at(14,'One: commit'),440),(at(14,'three two'),392),(at(14,'two one'),392),(at(14,'one show'),392),(at(14,'show me'),587),
 (S(15)+.3,494),(S(16)+.3,523),(S(17)+.3,587),(at(18,'Three two'),392),(at(18,'two one'),392),(at(18,'one show'),392),(at(18,'show me'),587),(at(18,'And the pupil'),523)]: put(ping(f),t,.035)
for k in range(4): put(ping(247,.5),at(4,'B.')*(k==0)+at(4,'The second')*(k==1)+at(4,'the third')*(k==2)+at(4,'the fourth')*(k==3)+(.95 if k==1 else .2 if k else 0),.03,.25+.13*k)
bed=chat+pad+fx; r=lambda x:20*np.log10(np.sqrt((x**2).mean())+1e-9); print('voice',r(v),'chatter',r(chat),'pad',r(pad))
mix=(bed+v*.7).T.astype(np.float32); p=subprocess.Popen(['ffmpeg','-v','error','-y','-f','f32le','-ar',str(SR),'-ac','2','-i','-','-c:a','pcm_f32le',sys.argv[2]],stdin=subprocess.PIPE); p.communicate(mix.tobytes())
