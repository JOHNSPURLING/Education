// The Science Behind Behaviour: drawing kit (canvas, runs in the browser page). Shared by every episode.
const W=1920,H=1080,C={nv0:'#0a1030',nv1:'#1d2868',panel:'#0d1538',line:'#3a4a92',tq:'#2fe6d6',pu:'#b58cff',co:'#ff6b6b',am:'#ffd76a',mu:'#aebcff',wh:'#ffffff',un0:'#27336e',un1:'#121940'};
let c; // current context
const clamp=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),mix=(a,b,k)=>Array.isArray(a)?a.map((v,i)=>mix(v,b[i],k)):a+(b-a)*k,ez=k=>{k=clamp(k);return k*k*(3-2*k);};
const go=(t,a,d=.6)=>ez((t-a)/d),bet=(t,a,b,d=.5)=>Math.min(go(t,a,d),1-go(t,b,d));
const keys=(t,l)=>{let i=0;while(i+1<l.length&&t>=l[i+1][0])i++;const[s,v,d=.5]=l[i];return i?mix(keys(s,l.slice(0,i)),v,go(t,s,d)):v;};
const rnd=i=>{const x=Math.sin(i*127.1+11.7)*43758.5453;return x-Math.floor(x);};
const at=(x,y,s,f,r=0)=>{c.save();c.translate(x,y);if(r)c.rotate(r);c.scale(s,s);f();c.restore();};
const alpha=(a,f)=>{if(a<=.004)return;c.save();c.globalAlpha*=a;f();c.restore();};
const P2={},path=d=>P2[d]||(P2[d]=new Path2D(d)),fill=(d,col)=>{c.fillStyle=col;c.fill(path(d));},stroke=(d,col,w)=>{c.strokeStyle=col;c.lineWidth=w;c.lineCap=c.lineJoin='round';c.stroke(path(d));};
const lg=(x0,y0,x1,y1,...s)=>{const g=c.createLinearGradient(x0,y0,x1,y1);s.forEach((q,i)=>g.addColorStop(i/(s.length-1),q));return g;};
const rr=(x,y,w,h,r,f,s,lw=3)=>{c.beginPath();c.roundRect(x,y,w,h,r);if(f){c.fillStyle=f;c.fill();}if(s){c.strokeStyle=s;c.lineWidth=lw;c.stroke();}};
const el=(x,y,a,b,f)=>{c.beginPath();c.ellipse(x,y,a,b,0,0,7);c.fillStyle=f;c.fill();};
function text(s,x,y,z,o={}){const k=o.k??1;if(k<=.004)return;c.save();c.globalAlpha*=clamp(k);c.font=`${o.w||700} ${z}px Poppins`;c.textAlign=o.a||'center';c.fillStyle=o.c||C.wh;c.fillText(s,x,y+(1-clamp(k))*16);c.restore();}
const tw=(s,z,w=700)=>{c.font=`${w} ${z}px Poppins`;return c.measureText(s).width;};
// glowing stroke without a blur filter: the same line drawn wide and faint, then thin and bright
function glow(draw,col,w=4,a=1){c.save();c.strokeStyle=col;c.lineCap=c.lineJoin='round';for(const[m,o]of[[6,.07],[3.4,.13],[1.9,.25],[1,1]]){c.globalAlpha=a*o;c.lineWidth=w*m;c.beginPath();draw();c.stroke();}c.restore();}
const gline=(pts,col,w=5,a=1)=>pts.length>1&&glow(()=>pts.forEach((p,i)=>i?c.lineTo(...p):c.moveTo(...p)),col,w,a);
// sound rings: level 0..1 sets how far and how brightly a voice travels
function rings(x,y,level,col,t,o={}){if(level<.02)return;const n=o.n||3,R=(o.r0||36)+(o.r||190)*level,v=o.v||.55;for(let i=0;i<n;i++){const p=((t*v+i/n+(o.ph||0))%1+1)%1,r=mix(o.r0||36,R,p);glow(()=>{c.moveTo(x+r,y);c.arc(x,y,r,0,Math.PI*2);},col,(o.w||4),Math.sin(Math.PI*Math.min(1,p*1.02+.02))**.7*(.3+.65*level)*(o.a??1));}}
// ---------- figures with one lit edge ----------
const cv=(w,h)=>{const q=document.createElement('canvas');q.width=Math.max(1,Math.ceil(w));q.height=Math.max(1,Math.ceil(h));return q;},cache=new Map();
function lit(x,y,s,rim,box,draw,key){const res=Math.max(.2,s*(window.PX||1)),pad=26;let q=key&&cache.get(key+rim+res.toFixed(2));
 if(!q){const w=(box[2]-box[0])*res+pad*2,h=(box[3]-box[1])*res+pad*2,A=cv(w,h),B=cv(w,h),G=cv(w/8,h/8),out=cv(w,h),keep=c;
  c=A.getContext('2d');c.translate(pad-box[0]*res,pad-box[1]*res);c.scale(res,res);draw();c=keep;
  const b=B.getContext('2d');b.drawImage(A,0,0);b.globalCompositeOperation='source-in';b.fillStyle=rim;b.fillRect(0,0,w,h);
  const g=G.getContext('2d');g.imageSmoothingQuality='high';g.drawImage(B,0,0,w/8,h/8);
  const e=clamp(1.5*res,1.6,5);b.globalCompositeOperation='destination-out';b.drawImage(A,e,e*.6);
  const o=out.getContext('2d');o.imageSmoothingQuality='high';o.globalAlpha=.2;for(const d of[-7,0,7])o.drawImage(G,d,d*.5,w,h);o.globalAlpha=1;o.drawImage(A,0,0);o.globalAlpha=.92;o.drawImage(B,0,0);
  q=out;q.pad=pad;if(key)cache.set(key+rim+res.toFixed(2),q);}
 c.drawImage(q,x+box[0]*s-pad*s/res,y+box[1]*s-pad*s/res,q.width*s/res,q.height*s/res);}
const SK={a:['#f0bd9f','#c58869'],b:['#e9b08c','#b87a58'],c:['#c98f6c','#965f42'],d:['#9a6244','#6a3f2a'],e:['#74482f','#4b2c1c']};
const HEAD='M-22 -312 C-23 -340 -12 -349 0 -349 C12 -349 23 -340 22 -312 C22 -292 17 -284 10 -277 Q0 -271 -10 -277 C-17 -284 -22 -292 -22 -312Z';
const PART='M-23.5 -304 C-26 -341 -12 -354 0 -354 C12 -354 26 -341 23.5 -304 C21 -322 13 -333 2 -338 C-12 -334 -21 -322 -23.5 -304Z';
const HB={long:'M-27 -316 C-30 -346 -16 -358 0 -358 C16 -358 30 -346 27 -316 L32 -250 Q22 -240 12 -248 L12 -290 L-12 -290 L-12 -248 Q-22 -240 -32 -250Z',bob:'M-29 -310 C-31 -346 -15 -359 0 -359 C15 -359 31 -346 29 -310 L28 -276 Q20 -270 12 -276 L-12 -276 Q-20 -270 -28 -276Z',pony:'M12 -346 C42 -350 46 -304 33 -272 C32 -296 28 -312 14 -322Z',afro:'M-34 -318 C-44 -352 -20 -370 0 -370 C20 -370 44 -352 34 -318 C32 -298 22 -292 0 -292 C-22 -292 -32 -298 -34 -318Z',hijab:'M-30 -308 C-33 -346 -16 -360 0 -360 C16 -360 33 -346 30 -308 C30 -282 34 -262 42 -248 Q0 -222 -42 -248 C-34 -262 -30 -282 -30 -308Z'};
const HF={short:'M-24 -306 C-27 -338 -16 -357 1 -357 C17 -357 27 -338 24 -306 C22 -318 20 -325 15 -331 C4 -326 -10 -327 -17 -331 C-21 -325 -22 -317 -24 -306Z',fringe:'M-25 -302 C-30 -340 -16 -359 2 -359 C20 -359 29 -338 25 -302 C23 -313 21 -319 18 -325 C8 -321 -6 -321 -20 -315 C-23 -311 -24 -307 -25 -302Z',long:PART,bob:PART,pony:PART,afro:'M-23 -310 C-25 -341 -12 -351 0 -351 C12 -351 25 -341 23 -310 C20 -326 12 -333 0 -333 C-12 -333 -20 -326 -23 -310Z'};
function hand(x,y,a,type,sk){c.save();c.translate(x,y);c.rotate(a);if(x<0)c.scale(1,-1);const g=lg(0,-8,0,8,sk[0],sk[1]);
 if(type==='open'){c.strokeStyle=g;c.lineCap='round';c.lineWidth=5.2;for(const[i,l]of[[-1.5,22],[-.5,26],[.5,25],[1.5,21]]){c.beginPath();c.moveTo(8,i*5);c.lineTo(l+4,i*6);c.stroke();}c.beginPath();c.moveTo(4,-6);c.lineTo(13,-15);c.stroke();rr(-4,-9.5,18,19,7,g);}
 else if(type==='point'){rr(-4,-8,17,15,7,g);c.strokeStyle=g;c.lineCap='round';c.lineWidth=5;c.beginPath();c.moveTo(10,-4);c.lineTo(28,-5);c.stroke();}
 else{fill('M-4 -8 Q8 -11 19 -6 Q25 -2 20 4 Q8 10 -4 8Z',g);c.strokeStyle=sk[0];c.lineWidth=4.5;c.lineCap='round';c.beginPath();c.moveTo(3,-6);c.lineTo(12,-11);c.stroke();}c.restore();}
function arm(sx,sy,to,col,sk,o){const l1=61,l2=59;let dx=to[0]-sx,dy=to[1]-sy,d=Math.hypot(dx,dy),m=l1+l2-1;if(d>m){dx*=m/d;dy*=m/d;d=m;}const a=Math.atan2(dy,dx),b=Math.acos(clamp((l1*l1+d*d-l2*l2)/(2*l1*d),-1,1));const hx=sx+dx,hy=sy+dy;
 const E1=[sx+l1*Math.cos(a+b),sy+l1*Math.sin(a+b)],E2=[sx+l1*Math.cos(a-b),sy+l1*Math.sin(a-b)],out=Math.abs(E1[0])>Math.abs(E2[0])?E1:E2,low=E1[1]>E2[1]?E1:E2,e=mix(out,low,ez((sy+100-hy)/45));
 const ha=Math.atan2(hy-e[1],hx-e[0]);hand(hx+Math.cos(ha)*5,hy+Math.sin(ha)*5,o.rot??ha,o.hand,sk);c.strokeStyle=col;c.lineCap=c.lineJoin='round';c.lineWidth=o.w||24;c.beginPath();c.moveTo(sx,sy);c.lineTo(...e);c.stroke();c.lineWidth=(o.w||24)*.86;c.beginPath();c.moveTo(...e);c.lineTo(hx,hy);c.stroke();}
// person, front view, 340 high, 0,0 between the feet
function body(o){const sk=SK[o.skin||'a'],n=o.slim?.84:1,tp=o.top||['#2b3668','#171f45'],ar=o.armCol||tp[0],tu=(o.turn||0)*6,hx=o.hx||0;
 if(!o.seated){fill('M-46 -150 L-40 -4 L-8 -4 L-2 -120 L2 -120 L8 -4 L40 -4 L46 -150Z',o.legs||'#151c3d');fill('M-42 -6 Q-56 0 -52 4 L-8 4 L-8 -6Z M42 -6 Q56 0 52 4 L8 4 L8 -6Z','#0a0f26');}
 const sh=50*n;if(!(o.Lfront))arm(-sh,-236,o.L||[-62,-122],ar,sk,{hand:o.Lh,rot:o.Lr,w:24*n,bend:o.Lb});if(!o.Rfront)arm(sh,-236,o.R||[62,-122],ar,sk,{hand:o.Rh,rot:o.Rr,w:24*n,bend:o.Rb});
 const hd=()=>{c.save();c.translate(hx,-276+(o.hy||0));c.rotate((o.tilt||0)*Math.PI/180);c.translate(0,276);const h=o.hair||'none',hc=o.hc||'#2a1c18',S=o.hs||1;c.translate(0,-276);c.scale(S,S);c.translate(0,276);
  if(HB[h])fill(HB[h],hc);if(h==='hijab')el(tu*.4,-307,18,26,lg(-18,0,18,0,...sk));else{fill(HEAD,lg(-22,0,22,0,...sk));if(h!=='long'&&h!=='bob'){el(-23+tu*.3,-309,4,7,sk[1]);el(23+tu*.3,-309,4,7,sk[1]);}}
  if(HF[h])fill(HF[h],hc);
  const ey=-312,bl=o.blink;for(const q of[-1,1]){const X=q*9.5+tu;c.fillStyle='#1a1430';if(bl){c.fillRect(X-3,ey,6,1.6);}else el(X+(o.look||0)*2,ey+(o.lookY||0)*1.6,2.1,2.7,'#1a1430');if(!o.glasses||o.brow){c.strokeStyle=h==='none'?sk[1]:hc;c.lineWidth=2;c.lineCap='round';c.beginPath();c.moveTo(X-5,ey-9-(o.brow||0)*3-(q>0?0:0));c.lineTo(X+5,ey-9-(o.brow||0)*3);c.stroke();}}
  if(o.glasses){for(const q of[-1,1]){rr(q*10.5+tu-8.4,-319,16.8,12,3,'rgba(223,246,255,.2)','#0c1230',2.3);}c.strokeStyle='#0c1230';c.lineWidth=2.3;c.beginPath();c.moveTo(tu-2.1,-315);c.lineTo(tu+2.1,-315);c.moveTo(-18.9+tu,-315);c.lineTo(-22,-314);c.moveTo(18.9+tu,-315);c.lineTo(22,-314);c.stroke();}
  c.strokeStyle=sk[1];c.lineWidth=1.8;c.beginPath();c.moveTo(tu*1.3-.5,-305);c.quadraticCurveTo(tu*1.3-4,-297,tu*1.3+2,-296.5);c.stroke();
  if(o.tache)fill('M-10 -292 Q0 -298 10 -292 Q4 -288 0 -290 Q-4 -288 -10 -292Z',hc);
  const m=o.mouth||0,my=-287,mx=tu*1.1;if(m>.12){c.fillStyle='#5b2630';c.beginPath();c.ellipse(mx,my,6.2-m*1.2,1.2+m*4.6,0,0,7);c.fill();c.fillStyle='rgba(255,255,255,.75)';c.beginPath();c.ellipse(mx,my-m*2.6,4-m*.6,.9+m*.5,0,0,7);c.fill();}else{c.strokeStyle='#8d5440';if(o.skin==='d'||o.skin==='e')c.strokeStyle='#3a1f16';c.lineWidth=2.1;c.lineCap='round';c.beginPath();c.moveTo(mx-6.5,my-(o.sad?-1:1)*.6);c.quadraticCurveTo(mx,my+(o.sad?-3:(o.smile??.6)*5),mx+6.5,my-(o.sad?-1:1)*.6);c.stroke();}
  c.restore();};
 if(o.hair!=='hijab'||1)fill('M-12 -290 L-12 -248 L12 -248 L12 -290Z',sk[1]);if(o.hair==='hijab')0;
 c.save();c.scale(n,1);fill('M-15 -262 C-30 -254 -54 -254 -61 -234 L-49 -180 L-52 -122 L52 -122 L49 -180 L61 -234 C54 -254 30 -254 15 -262 L0 -250Z',lg(0,-262,0,-122,...tp));c.restore();
 if(o.kind==='pupil'){fill('M-17 -264 L-4 -240 L-1 -249 L1 -249 L4 -240 L17 -264 L0 -254Z','#e9eeff');}
 else if(o.kind==='blouse'){fill('M-14 -262 L0 -222 L14 -262 L0 -252Z','#e9eeff');if(o.lanyard)stroke('M-12 -258 L0 -190 L12 -258',C.am,2.2);}
 else{fill('M-15 -263 L0 -184 L15 -263 L0 -252Z','#e9eeff');fill('M-5 -254 L5 -254 L4 -247 L8 -202 L0 -188 L-8 -202 L-4 -247Z',o.tie||C.co);stroke('M-15 -263 L-27 -240 L-18 -234 L0 -184 M15 -263 L27 -240 L18 -234 L0 -184 L0 -124','#0c1230',2);if(o.lanyard)0;}
 hd();if(o.Lfront)arm(-sh,-236,o.L,ar,sk,{hand:o.Lh,rot:o.Lr,w:24*n,bend:o.Lb});if(o.Rfront)arm(sh,-236,o.R,ar,sk,{hand:o.Rh,rot:o.Rr,w:24*n,bend:o.Rb});}
const BOX=[-175,-392,175,10];
const blinkAt=(t,k=0)=>((t+k*1.37)%3.7)<.13;
// John: the same in every episode
function john(x,y,s,t,o={}){lit(x,y,s,o.rim||C.tq,BOX,()=>body({hair:'none',glasses:1,skin:'a',blink:blinkAt(t),hy:Math.sin(t*1.9)*.7,tilt:Math.sin(t*.8)*1.1,smile:.7,...o}));}
const PUP=[{hair:'long',hc:'#4a2c20',skin:'a',slim:1},{hair:'afro',hc:'#171320',skin:'d'},{hair:'pony',hc:'#8a4326',skin:'a',slim:1},{hair:'short',hc:'#1d1a26',skin:'c'},{hair:'hijab',hc:'#3b4a94',skin:'c',slim:1},{hair:'fringe',hc:'#b98a4a',skin:'a'},{hair:'bob',hc:'#20171a',skin:'b',slim:1},{hair:'short',hc:'#5a3a24',skin:'a',glasses:1},{hair:'long',hc:'#15111a',skin:'e',slim:1},{hair:'fringe',hc:'#2a1c18',skin:'b'}];
function pupil(i,x,y,s,t,o={}){const p=PUP[i%10],q=Math.round((o.mouth||0)*3)/3,b=blinkAt(t,i+1),st={kind:'pupil',seated:1,top:[C.un0,C.un1],hs:1.06,...p,...o,mouth:q,blink:b};const k=o.live?null:'p'+i+JSON.stringify(st);lit(x,y+Math.sin(t*1.7+i)*.8*s,s,o.rim||C.pu,BOX,()=>body(st),k);}
const talk=(t,i=0)=>Math.max(0,Math.sin(t*13+i*2.1)*.5+Math.sin(t*7.3+i)*.5);
const BH={short:'M-44 -165 C-50 -235 -28 -256 0 -256 C28 -256 50 -235 44 -165 Q36 -148 0 -146 Q-36 -148 -44 -165Z',long:'M-46 -180 C-52 -240 -28 -258 0 -258 C28 -258 52 -240 46 -180 L54 -78 Q0 -58 -54 -78Z',pony:'M-44 -172 C-50 -238 -28 -256 0 -256 C28 -256 50 -238 44 -172 Q30 -150 0 -148 Q-30 -150 -44 -172Z M-13 -216 Q-26 -120 -4 -72 Q16 -66 18 -96 Q28 -160 13 -216Z',afro:'M-60 -186 C-70 -250 -34 -280 0 -280 C34 -280 70 -250 60 -186 C54 -152 28 -146 0 -146 C-28 -146 -54 -152 -60 -186Z',hijab:'M-50 -180 C-56 -244 -28 -262 0 -262 C28 -262 56 -244 50 -180 Q54 -130 74 -108 Q0 -78 -74 -108 Q-54 -130 -50 -180Z',bob:'M-48 -180 C-54 -242 -28 -258 0 -258 C28 -258 54 -242 48 -180 L48 -142 Q0 -126 -48 -142Z'};BH.fringe=BH.short;
function pupilBack(i,x,y,s,t,o={}){const p=PUP[i%10],sk=SK[p.skin];lit(x,y+Math.sin(t*1.6+i*2)*1.2,s,o.rim||C.pu,[-122,-290,122,64],()=>{c.fillStyle=sk[1];c.fillRect(-20,-165,40,50);el(0,-198,43,52,sk[0]);el(-47,-190,7,12,sk[1]);el(47,-190,7,12,sk[1]);fill('M-26 -126 C-60 -116 -98 -108 -106 -58 L-116 60 L116 60 L106 -58 C98 -108 60 -116 26 -126Q0 -112 -26 -126Z',lg(0,-126,0,60,C.un0,C.un1));fill('M-28 -128Q0 -108 28 -128L30 -118Q0 -98 -30 -118Z','#dfe6ff');BH[p.hair].split(' M-13').forEach((d,n)=>fill((n?'M-13':'')+d,p.hc));},'b'+i);}
// ---------- places (drawn once, then reused) ----------
function still(key,draw){let q=cache.get(key);if(!q){const S=window.PX||1,k=c;q=cv(W*1.12*S,H*1.12*S);c=q.getContext('2d');c.scale(1.12*S,1.12*S);draw();c=k;cache.set(key,q);}c.drawImage(q,0,0,W,H);}
const windowAt=(x,y,w,h)=>{rr(x,y,w,h,4,lg(0,y,0,y+h,'#31408f','#5a6fd0'),'#33438a',10);c.strokeStyle='#33438a';c.lineWidth=8;c.beginPath();c.moveTo(x+w/2,y);c.lineTo(x+w/2,y+h);c.moveTo(x,y+h/2);c.lineTo(x+w,y+h/2);c.stroke();};
const base=(fl=760)=>{c.fillStyle=lg(0,0,0,H,C.nv0,C.nv1);c.fillRect(0,0,W,H);if(fl<H){c.fillStyle=lg(0,fl,0,H,'#141c4c','#070b20');c.fillRect(0,fl,W,H-fl);c.fillStyle='#3d4f9e';c.fillRect(0,fl,W,3);}};
const vig=()=>{const g=c.createRadialGradient(W/2,H/2,H*.55,W/2,H/2,H*1.1);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(1,'rgba(2,4,16,.6)');c.fillStyle=g;c.fillRect(0,0,W,H);};
const board=(x,y,w,h,col=C.tq)=>{rr(x,y,w,h,14,C.panel);glow(()=>c.roundRect(x,y,w,h,14),col,3);};
const door=(x,fl,open=0)=>{rr(x,fl-430,210,430,4,'#070b20','#33438a',8);const w=mix(206,70,open);c.fillStyle='#26347a';c.beginPath();c.moveTo(x+2,fl-428);c.lineTo(x+w,fl-428+open*26);c.lineTo(x+w,fl+open*30);c.lineTo(x+2,fl);c.fill();el(x+w-18,fl-205,6,6,C.am);};
const roomFront=()=>still('front',()=>{base();windowAt(90,150,330,400);c.globalAlpha=.07;c.fillStyle='#6f8cff';c.beginPath();c.moveTo(90,760);c.lineTo(420,760);c.lineTo(760,1080);c.lineTo(200,1080);c.fill();c.globalAlpha=1;vig();});
const roomRear=()=>still('rear',()=>{base(560);windowAt(70,90,250,300);windowAt(1600,90,250,300);rr(560,110,800,250,10,'#16205a','#33438a',6);const cols=['#26347a','#33408a','#2b6f86','#4a3c86'];for(let i=0;i<8;i++){const x=590+(i%4)*190,y=130+Math.floor(i/4)*112;rr(x,y,160,94,6,cols[(i*3)%4]);c.fillStyle='rgba(255,255,255,.22)';c.fillRect(x+14,y+20,90,7);c.fillRect(x+14,y+38,120,7);c.fillRect(x+14,y+56,70,7);}vig();});
const plain=()=>still('plain',()=>{base(H);const g=c.createRadialGradient(W*.5,H*.5,50,W*.5,H*.5,H*.9);g.addColorStop(0,'rgba(70,92,200,.28)');g.addColorStop(1,'rgba(70,92,200,0)');c.fillStyle=g;c.fillRect(0,0,W,H);vig();});
const grid=()=>still('grid',()=>{base(H);c.strokeStyle='rgba(74,94,190,.22)';c.lineWidth=2;c.beginPath();for(let i=0;i<=W;i+=96){c.moveTo(i,0);c.lineTo(i,H);}for(let i=0;i<=H;i+=96){c.moveTo(0,i);c.lineTo(W,i);}c.stroke();vig();});
const hall=()=>still('hall',()=>{base(520);for(let i=0;i<6;i++)windowAt(60+i*315,70,225,300);vig();});
function desk(x,y,s,w=230){rr(x-w*s/2,y,w*s,16*s,5*s,lg(0,y,0,y+16*s,'#4a5cb4','#33438a'));c.fillStyle=lg(0,y+16*s,0,y+110*s,'#1b2658','#0d1334');c.fillRect(x-(w/2-10)*s,y+16*s,(w-20)*s,92*s);}
function cam(z,x,y,f){c.save();c.translate(W/2,H/2);c.scale(z,z);c.translate(-x,-y);f();c.restore();}
// a small label that always looks the same
const source=(s,k=1)=>text(s,80,1032,28,{a:'left',w:600,c:C.mu,k});
const model=(k=1)=>{if(k<.01)return;alpha(k,()=>{const s='Illustrative model, not research data',w=tw(s,28,600);rr(W-w-116,994,w+48,54,27,'rgba(255,215,106,.12)',C.am,2);text(s,W-w-92,1031,28,{a:'left',w:600,c:C.am});});};
const head=(sm,big,k=1,x=100,y=118)=>{text(sm,x,y,36,{a:'left',w:600,c:C.pu,k});text(big,x-3,y+74,72,{a:'left',k});};
