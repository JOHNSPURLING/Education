// Episode 1, scene by scene. t = seconds since the scene's first word. s.at('words') = when those words are spoken.
const RAISE={R:[94,-318],Rh:'open',Rr:-Math.PI/2,Rfront:1},OFFER={R:[116,-222],Rh:'relax',Rfront:1},DOWN=[62,-122];
const raise=(t,a,b=99)=>{const k=bet(t,a,b,.6);return k<.02?{}:{R:mix(DOWN,RAISE.R,k),Rh:k>.55?'open':'relax',Rr:k>.55?-Math.PI/2:undefined,Rfront:k>.3};};
const offer=(t,a,b=99,to=OFFER.R)=>{const k=bet(t,a,b,.55);return k<.02?{}:{R:mix(DOWN,to,k),Rfront:k>.3};};
const offerL=(t,a,b=99,to=[-116,-222])=>{const k=bet(t,a,b,.55);return k<.02?{}:{L:mix([-62,-122],to,k),Lfront:k>.3};};
const two=(t,a,b=99)=>{const k=bet(t,a,b,.55)*(1+.05*Math.sin(t*2));return k<.02?{}:{L:mix([-62,-122],[-84,-196],k),R:mix([62,-122],[84,-196],k),Lfront:k>.3,Rfront:k>.3};};
const BACKS=[[0,170,1130,1.35],[1,560,1150,1.42],[2,980,1140,1.38],[3,1390,1150,1.4],[4,1760,1130,1.34]];
// front of the room, pupils seen from behind
function front(t,o){roomFront();board(860,130,860,440);if(o.board)o.board();rings(640,222,o.me||0,C.tq,t,{r0:84,r:330,n:4,w:5});john(640,850,1.95,t,o.john);
 BACKS.forEach(([i,x,y,s],n)=>rings(x,y-270,typeof o.them==='function'?o.them(n):o.them||0,C.pu,t,{r0:88,r:170,ph:n*.37,w:4}));BACKS.forEach(([i,x,y,s])=>pupilBack(i,x,y,s,t));}
// the class facing us: five pairs. lev(pair) 0..1, o.write(pupil 0..9)
const PAIRS=[[560,560,1.18],[1360,560,1.18],[330,800,1.62],[960,800,1.62],[1590,800,1.62]],WHO=[[3,0],[6,5],[1,2],[7,8],[9,4]];
function klass(t,lev,o={}){roomRear();PAIRS.forEach(([x,y,s],p)=>{const L=lev(p),sep=62*s,wr=o.write?o.write(p):0;
  [0,1].forEach(q=>{const sp=(Math.floor(t/2.3+p*.7)+q)%2===0,X=x+(q?sep:-sep);if(!wr)sp&&rings(X,y-168*s,L,C.pu,t,{r0:38*s,r:150*s,ph:p*.3,w:3.5});});
  [0,1].forEach(q=>{const sp=(Math.floor(t/2.3+p*.7)+q)%2===0,X=x+(q?sep:-sep),lean=L*5*(q?-1:1);pupil(WHO[p][q],X,y+140*s,s,t,{turn:wr?0:(q?-1:1)*1,tilt:wr?0:Math.round(lean),lookY:wr?1.4:0,mouth:sp&&!wr&&L>.02?talk(t,p*2+q)*(.5+L*.5):0,hy:wr?5:0,L:[-40,-140],R:[wr?30:40,-140],Lfront:1,Rfront:1,smile:.6});});
  desk(x,y,s);if(wr)[0,1].forEach(q=>{const X=x+(q?sep:-sep);rr(X-30*s,y-5*s,60*s,7*s,2,'#dfe6ff');});});}
// simulation floor, seen from above
function sim(x,y,w,h,t,o){c.save();c.beginPath();c.rect(x-36,y-26,w+72,h+44);c.clip();const cols=5,rows=3,dx=w/cols,dy=h/rows;for(let i=0;i<15;i++){const X=x+dx*(i%5+.5),Y=y+dy*(Math.floor(i/5)+.5),g=Math.min(dx,dy)*.19,S=g/26;
  rr(X-50*S,Y-46*S,100*S,30*S,6,'#1b2658',C.line,2);[-1,1].forEach((q,n)=>{const id=i*2+n,a=clamp(o.talk(id)),wr=o.write?o.write(id):0,X2=X+q*g;c.fillStyle='#2c3a80';c.beginPath();c.ellipse(X2,Y+6*S,23*S,13*S,0,0,7);c.fill();
   if(a>.05)rings(X2,Y,o.level*a,C.pu,t,{r0:15*S,r:78*S,ph:rnd(id),w:3,v:.7});
   if(a>.5)el(X2,Y,13*S,13*S,C.pu);else{el(X2,Y,13.5*S,13.5*S,C.panel);c.strokeStyle='#a5b3ee';c.lineWidth=4*S;c.beginPath();c.arc(X2,Y,11.5*S,0,7);c.stroke();}
   if(wr>.5){c.strokeStyle=C.wh;c.lineWidth=3.5*S;c.lineCap='round';c.beginPath();const u=X2-12*S,v=Y-30*S;c.moveTo(u,v);c.lineTo(u+(12+8*Math.sin(t*5+id))*S,v);c.stroke();}});}c.restore();}
const legend=(k=1,w)=>alpha(k,()=>{el(112,1021,12,12,C.pu);text('talking',138,1031,28,{a:'left',w:600});c.strokeStyle='#a5b3ee';c.lineWidth=4;c.beginPath();c.arc(290,1021,10.5,0,7);c.stroke();text('listening',314,1031,28,{a:'left',w:600});if(w){c.strokeStyle=C.wh;c.lineWidth=4;c.beginPath();c.moveTo(480,1012);c.lineTo(508,1012);c.moveTo(480,1024);c.lineTo(500,1024);c.stroke();text('writing',524,1031,28,{a:'left',w:600});}});
const LV=[63.6,67.1,67.8,67.9],lvl=db=>clamp((db-58)/14);
const db=(v,x,y,z,col,o={})=>text(Math.round(v)+' dB',x,y,z,{c:col,...o});
function card(x,y,w,h,k,col,f){if(k<.01)return;c.save();c.globalAlpha*=clamp(k);c.translate(0,(1-clamp(k))*24);rr(x,y,w,h,22,C.panel,col,3);f&&f();c.restore();}
// four strategy tiles
const TILES=['Stop competing','Fewer voices','Show the level','Lower the floor'];
function tiles(t,a,o={}){TILES.forEach((n,i)=>{const k=go(t,a+i*.16,.45),x=(o.x||880)+(i%2)*470,y=(o.y||560)+Math.floor(i/2)*190;card(x,y,440,160,k,C.pu,()=>{text(String(i+1),x+40,y+108,76,{a:'left',c:C.pu});if(o.names)text(n,x+112,y+92,34,{a:'left',w:600});else{c.globalAlpha*=.35;rr(x+118,y+68,250,20,10,C.mu);}});});}
const ICON={door(x,y,s,k){at(x,y,s,()=>{rr(-60,-110,120,210,4,'#070b20',C.mu,6);const w=mix(50,116,k);c.fillStyle='#4a5cb4';c.beginPath();c.moveTo(-58,-108);c.lineTo(-58+w,-108+(1-k)*22);c.lineTo(-58+w,98+(1-k)*26);c.lineTo(-58,98);c.fill();el(-58+w-16,0,6,6,C.am);});},
 proj(x,y,s,k){at(x,y,s,()=>{if(k<1){c.globalAlpha=.35*(1-k);c.fillStyle=C.tq;c.beginPath();c.moveTo(-70,10);c.lineTo(-190,-70);c.lineTo(-190,110);c.fill();c.globalAlpha=1;}rr(-80,-40,170,90,14,'#33438a',C.mu,5);el(-58,6,22,22,'#0d1334');el(-58,6,13,13,k<.5?C.tq:'#26347a');el(60,-12,7,7,k<.5?C.tq:C.co);text(k<.5?'on':'off',18,24,34,{w:600});});},
 pair(x,y,s,k){at(x,y,s,()=>{const d=mix(108,52,k);for(const q of[-1,1]){el(q*d,-24,30,34,q<0?'#c98f6c':'#f0bd9f');c.fillStyle='#4a5cb4';c.beginPath();c.ellipse(q*d,76,50,58,0,Math.PI,0);c.fill();}const g=d-36;c.strokeStyle=C.tq;c.lineWidth=5;c.beginPath();c.moveTo(-g,-70);c.lineTo(g,-70);c.stroke();});}};
// teachers and helpers
const ADULT={lom:{hair:'short',hc:'#2a1c18',skin:'a',tache:1,top:['#3b2f5c','#241c3e'],tie:'#8d7bd0'},pat:{hair:'fringe',hc:'#4a3526',skin:'b',kind:'blouse',top:['#3d5a86','#22385c']},vA:{hair:'bob',hc:'#5a2f1d',skin:'a',kind:'blouse',slim:1,top:['#35688a','#1d3f5c']},vB:{hair:'short',hc:'#171320',skin:'d',kind:'blouse',top:['#5b4a9a','#33285e']},
 s1:{hair:'bob',hc:'#15111a',skin:'e',kind:'blouse',slim:1,lanyard:1,top:['#35688a','#1d3f5c']},s2:{hair:'short',hc:'#6a4024',skin:'a',lanyard:1,top:['#3d4f9e','#232f66'],tie:C.tq},s3:{hair:'long',hc:'#7a4524',skin:'a',kind:'blouse',slim:1,lanyard:1,top:['#5b4a9a','#33285e']}};
const grown=(k,x,y,s,t,o={},rim=C.pu)=>lit(x,y,s,rim,BOX,()=>body({...ADULT[k],blink:blinkAt(t,k.length+x),hy:Math.sin(t*1.7+x)*.7,...o}));
const hands=(t,i)=>({L:[-40,-140],R:[40,-140],Lfront:1,Rfront:1});

const SCENES=[
// 1 hook
{draw(t,s){const A=s.at('louder you speak'),B=s.at('louder your classroom'),R=s.at('raise your voice'),Q=s.at('chatter rises'),F=s.at('Five minutes'),P=s.at('page twelve');
 const me=keys(t,[[0,.16],[A,.42,.5],[R,.62,.5],[F,.9,1.2]]),th=keys(t,[[0,.14],[B,.4,.7],[Q,.66,.7],[F+.6,1,1.6]]),cut=t>P-.05;
 cam(1+.0075*Math.max(0,t),960-4*t,540-2*t,()=>front(t,{me:cut?0:me*.9,them:cut?0:n=>th*(.85+.3*rnd(n)),john:{mouth:s.m,brow:cut?0:go(t,R),...offer(t,R-.3,P+.3)},board(){text('Turn to page'+'.'.repeat(1+Math.floor(t*2)%3),1040,370,64,{a:'left',w:600,c:C.mu,k:cut?0:1});if(cut){text('Page 12',1290,360,120,{k:go(t,P,.3)});text('Questions 1 to 6',1290,440,46,{w:600,c:C.mu,k:go(t,P+.35,.3)});}}}));}},
// 2 title
{draw(t,s){plain();const D=s.at('defiance,'),F=s.at('reflex'),O=s.at('over a century'),Y=s.at('including you'),H=s.at("here's how"),Q=s.at('four things');const a=.35+.65*go(t,F);
 alpha(.5,()=>gline(Array.from({length:97},(_,i)=>{const x=i*20;return[x,700+Math.sin(i*.45+t*4)*Math.sin(i*.09+t)*80*a]}),C.tq,4,.5));
 cam(1,960,540,()=>john(470,1420,3.5,t,{mouth:s.m,...two(t,D-.3,F),...offer(t,H-.2,Q+2,[112,-216])}));
 text('The Lombard Effect',840,330,92,{a:'left',k:go(t,F-.1)});text('The Science Behind Behaviour',844,400,40,{a:'left',w:600,c:C.tq,k:go(t,F+.3)});
 const k=go(t,O)*(1-go(t,Q-.3));text('First described in 1911',844,520,44,{a:'left',w:600,c:C.mu,k});
 card(840,830,480,110,bet(t,.3,F-.3),C.tq,()=>{text('John Spurling',870,880,38,{a:'left'});text('Teacher and senior leader',870,920,26,{a:'left',w:600,c:C.mu});});
 tiles(t,Q-.1,{x:840,y:500});}},
// 3 Year 8
{draw(t,s){const a=s.at('one pair speaks'),b=s.at('pair behind'),d=s.at('next pair'),n=s.at('Nobody'),f=s.at('But three'),w=s.at('wondering');
 const on=[b,d,d+.9,a,d+1.5],lev=p=>keys(t,[[0,.16],[on[p],.62,.8],[n,.8,1.4]]);
 if(t<f-.1){cam(1.04+.004*t,960+14*Math.sin(t*.16),540,()=>klass(t,lev));const sec=keys(t,[[0,0],[2.5,60,5],[a,110,3],[n,165,8]]),m=Math.floor(sec/60);rr(820,38,280,96,48,C.panel,C.tq,3);text(`${m}:${String(Math.floor(sec%60)).padStart(2,'0')}`,960,108,62);text('Year 8, period five',100,104,40,{a:'left',w:600,k:bet(t,.1,6)});}
 else cam(1.12,900,520,()=>front(t,{me:0,them:p=>.85+.15*rnd(p),board(){text('3:00',1290,390,130);},john:{mouth:0,smile:-.1,brow:go(t,w),look:Math.sin(t*2.2),...two(t,w-.2)}}));}},
// 4 Lombard
{draw(t,s){still('consult',()=>{base(800);rr(140,90,300,420,6,'#1b1740','#3b2f6a',10);for(let i=0;i<4;i++){c.fillStyle='#3b2f6a';c.fillRect(150,185+i*100,280,8);for(let j=0;j<9;j++){c.fillStyle=['#4a3c86','#33408a','#5b4a9a'][(i+j)%3];c.fillRect(160+j*29,(125+i*100)+((i*j)%3)*8,22,60-((i*j)%3)*8);}}windowAt(1500,110,280,380);vig();});
 const O=s.at('something odd'),N=s.at('noise came on'),U=s.at('got louder'),X=s.at('it stopped'),Z=s.at('dropped back'),F=s.at('Doctors'),I=s.at('if your voice'),K=s.at('must be');const noise=bet(t,N,X,.25),v=keys(t,[[0,.25],[N+.5,.85,1.1],[X+.1,.25,.8]]);
 const end=go(t,F-.15,.5);
 alpha(1-end,()=>{rings(1290,425,t>O?v*.8:.2,C.tq,t,{r0:90,r:230});grown('lom',640,1030,2.25,t,{turn:1,look:1,...(()=>{const k=bet(t,N-.5,99,.4);return{R:mix([70,-150],[120,-118],k),Rh:'point',Rfront:1}})()});grown('pat',1290,1030,2.25,t,{turn:-.6,mouth:t>1?talk(t)*(.4+v*.6):0,L:[-50,-120],R:[50,-120]},C.tq);
  rr(0,800,W,280,0,lg(0,800,0,1080,'#2a2358','#100d28'));c.fillStyle='#5b4a9a';c.fillRect(0,800,W,5);rr(870,720,190,92,12,'#3b2f6a',C.mu,4);el(915,766,22,22,noise>.5?C.pu:'#1b1740');text(noise>.5?'on':'off',1000,780,36,{w:600});
  c.strokeStyle='#8d7bd0';c.lineWidth=7;c.beginPath();c.moveTo(1058,750);c.bezierCurveTo(1130,660,1150,500,1236,452);c.stroke();el(1238,452,13,16,'#8d7bd0');
  if(noise>0)alpha(noise,()=>{for(let i=0;i<5;i++){const p=(t*1.1+i/5)%1,x=(1-p)**2*1058+2*p*(1-p)*1130+p*p*1236,y=(1-p)**2*750+2*p*(1-p)*590+p*p*452;el(x,y,7,7,C.pu);}});
  text('Étienne Lombard',640,905,44,{k:go(t,s.at('Étienne')),w:700});text('ear specialist, around 1909',640,950,30,{k:go(t,s.at('Étienne')+.2),w:600,c:C.mu});text(noise>.5?'Noise on: voice rises':t>X?'Noise off: voice drops':'',1290,920,44,{w:700,k:t>N?1:0});});
 if(end>0)alpha(end,()=>{plain();const T=t-F,x0=260,w=1400,L=q=>q<.3?.18:q<.38?mix(.18,.8,ez((q-.3)/.08)):q<.72?.8:q<.8?mix(.8,.18,ez((q-.72)/.08)):.18,pr=clamp(T/3.2);c.fillStyle='rgba(181,140,255,.16)';if(pr>.3)c.fillRect(x0+w*.3,250,w*Math.min(.42,pr-.3),460);text('Noise on',x0+w*.51,310,40,{c:C.pu,k:go(pr,.34,.1)});
  gline(Array.from({length:Math.floor(pr*100)+1},(_,i)=>[x0+w*i/100,690-L(i/100)*380]),C.tq,8);text('Voice',x0,600,40,{a:'left',c:C.tq});if(pr>=1){const z=(T*.35)%1;alpha(Math.min(1,z*8,(1-z)*8),()=>{rings(x0+w*z,690-L(z)*380,L(z),C.tq,t,{r0:14,r:90,w:3});el(x0+w*z,690-L(z)*380,14,14,C.wh);});}c.fillStyle=C.line;c.fillRect(x0,710,w,3);text('If the voice rises, the noise was heard.',960,860,56,{k:go(t,I)});});
 source('Lombard (1911); Lane and Tranel (1971)');}},
// 5 loop
{draw(t,s){plain();const B=s.at('background'),U=s.at('turns the volume'),M=s.at('mostly'),R=s.at('two things'),A1=s.at('partly automatic'),A2=s.at('partly an effort');const k=go(t,R-.4),v=keys(t,[[0,.25],[U,.85,.9]]),ns=go(t,B,1);
 cam(1,960,540,()=>{const X=mix(960,960,k);rings(X,470,v*.75,C.tq,t,{r0:110,r:170});pupil(3,X,1468,3.2,t,{mouth:talk(t)*(.4+v*.6),live:1,kind:'pupil'},C.tq);
  alpha(1-k,()=>{const N=[['1','You speak',420,330,0],['2','You hear yourself',1500,330,s.at('listening')],['3','Noise covers it',1500,770,B],['4','Voice turns up',420,770,U]];
   N.forEach(([n,w,x,y,a],i)=>card(x-230,y-70,460,140,go(t,a),i===2?C.pu:C.tq,()=>{text(n,x-195,y+22,60,{a:'left',c:i===2?C.pu:C.tq});text(w,x-135,y+14,36,{a:'left',w:600});}));
   if(t>U){const g=(a,b,c1,d)=>{const q=((t-U)*.5)%1;el(mix(a,c1,q),mix(b,d,q),11,11,C.am);};[[650,330,1270,330],[1500,410,1500,690],[1270,770,650,770],[420,690,420,410]].forEach((z,i)=>{glow(()=>{c.moveTo(z[0],z[1]);c.lineTo(z[2],z[3]);},C.tq,3,.6*go(t,U+i*.15));g(...z);});}});
  card(140,390,500,230,go(t,A1),C.tq,()=>{text('Automatic',390,490,56);text('It happens by itself',390,555,32,{w:600,c:C.mu});});card(1280,390,500,230,go(t,A2),C.pu,()=>{text('To be understood',1530,490,48);text('So others can follow you',1530,555,32,{w:600,c:C.mu});});
  if(ns>0&&k<1)alpha(ns*(1-k)*.8,()=>{for(let i=0;i<26;i++){const x=960+Math.cos(i*2.4)*(300-i*3)*(1-.25*Math.sin(t+i)),y=470+Math.sin(i*2.4)*(230);el(x,y,4+3*rnd(i),4+3*rnd(i),C.pu);}});});
 source('Garnier and colleagues (2010)',go(t,R));}},
// 6 dials
{draw(t,s){plain();const E=s.at('Estimates'),F=s.at('fifth of'),X=s.at('every extra'),A=s.at('Some studies'),Z=s.at('sounds like'),G=s.at("But you've");const z=go(t,G-.1,1);
 const dial=(x,y,r,v,col)=>{c.lineCap='round';c.strokeStyle='#26347a';c.lineWidth=r*.2;c.beginPath();c.arc(x,y,r,Math.PI*.8,Math.PI*2.2);c.stroke();glow(()=>c.arc(x,y,r,Math.PI*.8,Math.PI*(.8+1.4*clamp(v,.02,1))),col,r*.13);};
 if(z<1)alpha(1-z,()=>{const n=go(t,X,.8),q=go(t,X+.9,.8);text('Noise',600,250,48,{c:C.pu});text('Voice',1320,250,48,{c:C.tq});const vary=bet(t,E-.1,F-.2,.5),live=.012*Math.sin(t*3.1);dial(600,520,190,.3+.45*n+live,C.pu);dial(1320,520,190,.3+.09*q+live*.5+vary*(.12+.14*Math.sin(t*2.6)),C.tq);text('?',1320,565,120,{k:vary});text('+1 dB',600,545,84,{k:go(t,X)});text('+0.2 dB',1320,545,76,{k:go(t,X+.7)});gline([[850,520],[1070,520]],C.mu,5,.8);gline([[1045,498],[1070,520],[1045,542]],C.mu,5,.8);text('One estimate, primary-age children',960,830,40,{w:600,c:C.mu,k:go(t,F)});text('How strong is it?',960,150,64,{k:bet(t,-.3,F)});text('Some adult studies: more than twice that',960,895,40,{w:600,c:C.am,k:go(t,A)});});
 if(z>0)alpha(z,()=>{for(let i=0;i<30;i++){const x=330+(i%10)*140,y=330+Math.floor(i/10)*180;dial(x,y,48,.3+.5*go(t,G+.5+i*.035,.7),C.tq);}text('× 30',960,880,120,{k:go(t,G+.5)});});
 source('Whitlock and Dodd (2008); Cipriano and colleagues (2017)',go(t,F));}},
// 7 sim loop
{draw(t,s){grid();const P=s.at('Fifteen pairs'),O=s.at('reflex switched'),F=s.at('sixty-four'),N=s.at('Now switch'),E=s.at('Every voice'),L=s.at('room gets louder'),G=s.at('reacts again'),W2=s.at('sixty-eight');
 const v=keys(t,[[0,63.6],[E+.2,67.1,1],[L+.4,67.8,1],[G,67.9,1]]),pan=(x,col,name,db1,lv,k,pts)=>card(x,150,830,790,k,col,()=>{text(name,x+40,216,44,{a:'left'});sim(x+40,250,750,470,t,{talk:i=>i%2?0:1,level:lv});if(pts)gline(pts,col,7);db1!==null&&text(Math.round(db1)+' dB',x+790,888,100,{a:'right',c:col});});
 const two=go(t,N-.1,.8),sx=mix(545,100,two);text('Fifteen pairs, one person talking in each',960,98,50,{k:go(t,P)});
 const fl=Array.from({length:30},(_,i)=>[sx+50+i*12,862]).filter((_,i)=>i/29<=go(t,F-.3,1.2));
 pan(sx,C.tq,t>O?'Reflex off':'The class',t>F-.3?63.6:null,.24,go(t,.2),t>F-.3?fl:null);
 const ys=[63.6,...[E+.2,L+.4,G].map((q,i)=>mix([63.6,67.1,67.8][i],[67.1,67.8,67.9][i],go(t,q,1)))],n=t<E+.2?1:t<L+.4?2:t<G?3:4,pts=ys.slice(0,n).map((y,i)=>[1040+i*105,862-(y-63.6)*17]);if(t>G+.8)pts.push([1040+4*105,862-4.3*17]);
 if(two>0)pan(990,C.pu,'Reflex on',v,.24+(v-63.6)/4.3*.72,two,pts);legend(go(t,P));model();}},
// 8 sim climb
{draw(t,s){grid();const L=s.at('levels off'),Wy=s.at('So why'),J=s.at('more people join'),F=s.at('feels safer'),G=s.at('fifteen voices'),Z=s.at('seventy-two'),Y=s.at("That's a hypothesis");const n=t<J?0:15*go(t,J,Z-J),v=mix(67.9,71.6,go(t,J+.5,Z-J)),order=i=>Math.floor(rnd(i*3+5)*15);
 const rank=Array.from({length:15},(_,i)=>i).sort((a,b)=>rnd(a+3)-rnd(b+3));
 cam(1,960,540,()=>{card(80,110,960,830,1,C.pu,()=>{sim(110,140,900,770,t,{talk:i=>i%2?clamp(n-rank[(i-1)/2]):1,level:.8+.2*go(t,J,5)});});
 const x0=1160,x1=1820,y0=800,Yy=d=>y0-(d-60)*36;c.fillStyle=C.line;c.fillRect(x0,y0,x1-x0,3);[60,65,70].forEach(d=>{text(String(d),x0-18,Yy(d)+10,28,{a:'right',w:600,c:C.mu});c.globalAlpha=.3;c.fillRect(x0,Yy(d),x1-x0,2);c.globalAlpha=1;});text('Room level (dB)',x0-60,350,30,{a:'left',w:600,c:C.mu});
 const pr=Math.min(1,t<J?.55*go(t,-.5,3):.55+.45*go(t,J,Z-J)),f=q=>q<.05?63.6:q<.2?mix(63.6,67.9,1-(1-(q-.05)/.15)**3):q<.55?67.9:mix(67.9,71.6,ez((q-.55)/.45)),m=Math.max(2,Math.floor(pr*120));gline(Array.from({length:m},(_,i)=>[x0+(x1-x0)*i/120,Yy(f(i/120))]),C.pu,8);
 text('Levels off',x0+220,Yy(67.9)-34,36,{w:600,c:C.tq,k:bet(t,L,J+.5)});text(`${Math.round(15+n)} voices`,x0-60,190,60,{a:'left'});text(Math.round(v)+' dB',x0-60,275,80,{a:'left',c:C.pu});
 card(1100,845,720,96,go(t,Y),C.am,()=>text('Hypothesis: more people join in',1460,906,38,{w:600,c:C.am}));});legend();model();}},
// 9 learning
{draw(t,s){plain();const R=s.at('English secondary'),A=s.at('sixty-four'),N=s.at('nearly a thousand'),S=s.at('seventy decibels'),Q=s.at('fewer questions'),Ac=s.at('less accurate'),O=s.at('sixty-four, the'),D=s.at('harder to'),Ol=s.at('older pupils');
 const k1=go(t,N-.2),hi=t>O?0:1,lv=t>O?.55:t>S?1:.2;
 alpha(1-k1,()=>{const x=[250,1670],yy=620,X=d=>x[0]+(d-40)/40*(x[1]-x[0]);rr(x[0],yy-16,x[1]-x[0],32,16,'#26347a');const q=go(t,A-.4,1),m=mix(52+7*Math.sin(t*1.7)+2*Math.sin(t*4.3),64.2+.25*Math.sin(t*3),q);alpha(1-q,()=>gline(Array.from({length:72},(_,i)=>[x[0]+i*20,470+Math.sin(i*.55+t*5)*Math.sin(i*.13+t*1.3)*(20+(m-45)*3.2)]),C.pu,5));rr(x[0],yy-16,X(m)-x[0],32,16,C.tq);[40,50,60,70,80].forEach(d=>text(d+' dB',X(d),yy+80,32,{w:600,c:C.mu}));el(X(m),yy,30,30,C.wh);text('64 dB',X(64),yy-80,130,{k:go(t,A)});text('Average noise in secondary lessons, England',960,300,48,{w:600,k:go(t,.1)});});
 if(k1>0)alpha(k1,()=>{const lapt=(x,i)=>{rings(x,560,lv,C.pu,t,{r0:120,r:120,ph:i*.4});pupil(i?7:0,x,1010,2.0,t,{lookY:1.3,hy:3,...hands()});desk(x,735,2,170);rr(x-100,632,200,112,8,'#26347a',C.mu,4);rr(x-120,742,240,12,4,C.mu);};lapt(300,0);lapt(730,1);
  text('976 pupils, aged 11 to 16',1080,190,48,{a:'left'});text('reading in classroom noise',1080,240,36,{a:'left',w:600,c:C.mu});
  const mark=(y,w,k,ok)=>alpha(k,()=>{c.strokeStyle=ok?C.am:C.co;c.lineWidth=8;c.lineCap='round';c.beginPath();c.moveTo(1100,y-26);c.lineTo(1126,y);c.moveTo(1126,y-26);c.lineTo(1100,y);if(ok){c.beginPath();c.moveTo(1098,y-13);c.lineTo(1128,y-13);}c.stroke();text(w,1152,y,37,{a:'left',w:600});});
  card(1060,290,760,290,go(t,S),C.pu,()=>{text('At 70 dB, all ages',1096,360,50,{a:'left'});mark(440,'Fewer questions attempted',go(t,Q));mark(510,'Less accurate on factual ones',go(t,Ac));});
  card(1060,620,760,290,go(t,O),C.tq,()=>{text('At 64 dB',1096,690,50,{a:'left'});mark(770,'Harder to detect',go(t,D),1);mark(840,'Still seen in older pupils',go(t,Ol));});});
 source(t<N?'Shield and colleagues (2015)':'Connolly and colleagues (2019)');}},
// 10 not equal
{draw(t,s){roomRear();const B=s.at('babble'),H=s.at('hearing loss'),L=s.at('second language'),Q=s.at('So a noisy');const X=[330,750,1170,1590],who=[1,0,5,4],nz=go(t,1.2,1.5);
 const cut=[0,go(t,B-.6),go(t,L-.5),go(t,H-.5)];
 X.forEach((x,i)=>{rings(x+200,600,nz*.5,C.pu,t,{r0:20,r:150,ph:i*.3,w:3});});
 X.forEach((x,i)=>{pupil(who[i],x,1010,1.85,t,{look:0,lookY:-.6,brow:cut[i]>.5?1:0,tilt:Math.round(cut[i]*4),smile:mix(.7,.1,cut[i]),...hands()});desk(x,745,1.85,190);
  // the same sentence reaching each pupil: solid = heard, dashed = lost
  const WD=[70,110,54,92,60,104],LOST=[1,3,4],T0=3.4,cy=t%T0,f=Math.min(1,(T0-cy)*3);let wx=x-148,wy=800;WD.forEach((w,j)=>{if(j===3){wx=x-148;wy=848;}const k=go(cy,.25+j*.33,.2)*f,lost=LOST.includes(j)&&cut[i]>.5;alpha(k,()=>{if(lost){c.setLineDash([8,8]);rr(wx,wy,w,26,9,null,C.mu,3);c.setLineDash([]);}else rr(wx,wy,w,26,9,C.tq);});wx+=w+18;});});
 alpha(go(t,Q),()=>{rr(460,26,1000,170,24,C.panel,C.tq,3);text('Same noise. Different impact.',960,132,60);});
 text('The teacher’s words: solid is heard, dashed is missed',960,972,36,{w:600,k:go(t,.3)});
 source('Dockrell and Shield (2006); Mealings and Buchholz (2024)',go(t,1.5));}},
// 11 you too
{draw(t,s){const R=s.at('You raise'),P=s.at('one more noise'),Y=s.at('works on you'),M=s.at('When researchers');const me=keys(t,[[0,.2],[R,.75,.6]]),th=keys(t,[[0,.45],[P-.3,.85,.8]]);
 cam(1+.007*t,960-4*t,540-2*t,()=>{front(t,{me,them:n=>th*(.85+.3*rnd(n)),john:{mouth:t<s.end?s.m:0,...offer(t,R-.2,M)},board(){text('Page 12',1290,390,110,{c:C.mu,k:1-go(t,P-.5,.4)});text('The loop',1290,250,56,{k:go(t,P)});text('includes you',1290,320,56,{k:go(t,Y),c:C.tq});const k=go(t,P),k2=go(t,Y),q=(t*.45)%1;text('Your voice',1040,475,34,{w:600,c:C.tq,k});text('Theirs',1540,475,34,{w:600,c:C.pu,k});
   if(k>0){glow(()=>{c.moveTo(1040,425);c.quadraticCurveTo(1290,340,1540,425);},C.tq,4,k);el(mix(1040,1540,q),425-85*2*q*(1-q),11,11,C.am);}if(k2>0){glow(()=>{c.moveTo(1540,505);c.quadraticCurveTo(1290,590,1040,505);},C.pu,4,k2);el(mix(1540,1040,q),505+85*2*q*(1-q),11,11,C.am);}}});});
 alpha(go(t,M+.3),()=>{rr(56,986,620,66,18,'rgba(13,21,56,.9)');source('Nusseck and colleagues (2022)');});}},
// 12 told / shown
{draw(t,s){const L=s.at('laboratory'),T1=s.at('told to resist'),I=s.at('instructions alone'),S=s.at('shown a display'),H=s.at('hold it back'),K=s.at('kept doing'),R=s.at('was removed'),J=s.at('That was a lab'),B=s.at('But it may'),P=s.at("Pupils can't");
 if(t<L-.4||t>=J-.15){roomFront();rr(70,130,370,440,0,'rgba(0,0,0,0)');if(t>J){c.save();c.beginPath();c.rect(95,155,320,390);c.clip();c.strokeStyle='rgba(190,205,255,.55)';c.lineWidth=2.5;for(let i=0;i<46;i++){const x=90+(i*71)%340,y=150+((t*560+i*97)%430);c.beginPath();c.moveTo(x,y);c.lineTo(x-5,y+24);c.stroke();}c.restore();}
  john(660,1290,2.9,t,{mouth:s.m,...(t<L?two(t,.2,L-.8):{...offer(t,B,P-.2),...two(t,P,99)})});if(t<L)text('“Keep the noise down.”',1000,420,64,{a:'left',k:go(t,s.at('tell them'))});else{const wet=s.at('noise down')-.7;text('That was a lab.',1060,360,64,{a:'left',k:bet(t,J+.1,wet,.4)});text('Not 8B on a wet Thursday.',1060,440,54,{a:'left',c:C.mu,k:bet(t,J+1,wet,.4)});text('Keep the noise',1060,360,70,{a:'left',k:go(t,s.at('noise down')-.2)});text('down',1060,450,70,{a:'left',k:go(t,s.at('noise down')-.2)*mix(1,.25,go(t,s.at('wears off'),1.2))});text('Hard to control what',1060,640,48,{a:'left',w:600,c:C.tq,k:go(t,P)});text('you can’t easily notice',1060,702,48,{a:'left',w:600,c:C.tq,k:go(t,P+.3)});}return;}
 plain();const half=(x,col,name,who,k,f,t0,t1,disp)=>card(x,70,850,870,k,col,()=>{text(name,x+50,152,64,{a:'left',c:col});const on=t>t0-.3;rings(x+425,452,on?f(1)*.8:.25,col,t,{r0:105,r:170});c.save();c.beginPath();c.rect(x+4,160,842,480);c.clip();grown(who,x+425,940,2.05,t,{mouth:talk(t,x)*.8,look:disp>.5?1:0,L:[-62,-122],R:[62,-122]},col);c.restore();
   rr(x+30,640,790,270,14,'#0a1030');text('Noise',x+60,700,28,{a:'left',w:600,c:C.mu});c.save();c.setLineDash([14,12]);c.strokeStyle=C.mu;c.lineWidth=4;c.beginPath();c.moveTo(x+60,860);c.lineTo(x+260,860);c.lineTo(x+330,720);c.lineTo(x+790,720);c.stroke();c.restore();const pr=clamp((t-t0)/(t1-t0));if(on)gline(Array.from({length:Math.floor(pr*80)+1},(_,i)=>[x+60+730*i/80,880-f(i/80)*190]),col,8);text('Voice',x+60,830,28,{a:'left',w:600,c:col});
   if(disp>.01)alpha(disp,()=>{rr(x+620,210,170,300,14,C.panel,C.wh,4);for(let i=0;i<7;i++)rr(x+645,465-i*38,120,26,6,i<3?col:'#26347a');text('display',x+705,550,28,{w:600});});});
 half(90,C.co,'Told','vA',go(t,L-.3),q=>q<.28?.12:mix(.12,.72,ez((q-.28)/.25)),T1,I+2.2,0);half(980,C.tq,'Shown','vB',go(t,S-.8),q=>q<.28?.12:.12+.1*Math.exp(-((q-.36)**2)/.003),S,R+.6,go(t,S-.1)*(1-go(t,R-.2)));
 text('Display gone. Still holding.',1040,800,38,{a:'left',w:600,k:go(t,R+.1)});source('Pick and colleagues (1989). Schematic, not plotted data.');}},
// 13 strategy 1
{draw(t,s){const O=s.at('One: stop'),S=s.at('Stand in'),H=s.at('raise a hand'),Wt=s.at('and wait'),Q=s.at("When it's"),N=s.at("There's now"),P=s.at('Practise'),V=s.at('something they can'),G=s.at('If one or two'),D=s.at("Don't broadcast");
 if(t<O-.1){plain();john(420,1420,3.5,t,{mouth:s.m,...offer(t,.3,99)});tiles(t,.2,{x:860,y:380,names:1});return;}
 if(t<G-.15){const calm=i=>keys(t,[[0,.75],[Wt+.1+i*.22,0,.8]]);cam(1.02,960,545,()=>front(t,{me:t<Q?0:.16*go(t,Q+.4)*(1-go(t,N+2)),them:i=>calm(i),john:{mouth:t>H-.2&&t<Q+.6?0:s.m,...raise(t,H-.3,Q+.4)},board(){const z=(w,sub,y,k)=>{alpha(k,()=>{glow(()=>{c.moveTo(905,y-40);c.lineTo(905,y+28);},C.tq,6);});text(w,935,y-4,50,{a:'left',k});text(sub,935,y+34,29,{a:'left',w:600,c:C.mu,k});};if(t<P-.1){text('Don’t join the race',1290,375,64,{k:bet(t,O+.3,S-.4,.4)});z('Signal','Same spot. Raise a hand.',235,go(t,S));z('Wait','Let it travel.',360,go(t,Wt));z('Start lower','Quieter than feels natural.',485,go(t,Q+.5));}else{z('Practise it calm','Before you need it.',270,go(t,P));z('See it and hear it','A spoken signal won’t reach everyone.',430,go(t,V));}}}));}
 else{roomRear();cam(1.06,960,560,()=>{const k=go(t,D);john(470,1120,2.2,t,{mouth:s.m*.6,turn:1,look:1,tilt:5,rim:C.tq,...offer(t,G+.6,99,[112,-196])});rings(470,440,.1,C.tq,t,{r0:75,r:160,w:3});[[1,1090],[5,1400]].forEach(([i,x])=>pupil(i,x,1060,2.05,t,{turn:-1,look:-1,smile:.5,...hands()}));desk(1245,775,2.05,310);});card(1060,60,700,120,go(t,s.at('go to them')),C.tq,()=>text('Go to them, quietly',1410,140,56));}
 if(t>O)head2(1,'Stop competing',t,O,P);}},
// 14 strategy 2
{draw(t,s){const H=s.at('Half the class'),Sw=s.at('Then swap'),M=s.at('In our model'),F=s.at('fifteen voices'),E=s.at('eight'),Th=s.at('more than three'),C0=s.at('It costs'),A=s.at('And in pairs'),As=s.at('A speaks'),Bl=s.at('B listens'),Z=s.at('then switch');
 if(t<M-.2){grid();const sw=go(t,Sw+.1,.6);card(300,210,1320,740,1,C.pu,()=>sim(330,240,1260,680,t,{talk:i=>{const left=i%10<5?1:0,lf=Math.floor(i/2)%5<2.5&&1,col=Math.floor(i/2)%5,row=Math.floor(i/10),g=(col+row)%2,base=i%2?0:1,act=t<H?1:(t<Sw?g===0:(sw>.5?g===1:g===0));return act?base:0;},write:i=>{const g=(Math.floor(i/2)%5+Math.floor(i/10))%2;return t<H?0:(t<Sw?g===1:(sw>.5?g===0:g===1))?1:0;},level:t<H?.85:.5}));text(t<H?'Everyone talks':t<Sw?'Half talk, half write':'Swap',1870,120,50,{a:'right',w:600,c:C.tq});legend(1,1);}
 else if(t<C0-.2){grid();const k2=go(t,E-.3);const pn=(x,col,n,d,nn,k)=>card(x,210,830,730,k,col,()=>{text(nn,x+40,276,44,{a:'left'});sim(x+40,300,750,440,t,{talk:i=>i%2?0:n===15||Math.floor(i/2)%2===0?1:0,write:i=>n===15?0:Math.floor(i/2)%2,level:n===15?.96:.45});text(d,x+790,898,100,{a:'right',c:col});});pn(100,C.pu,15,'68 dB','15 voices',go(t,M-.1));pn(990,C.tq,8,'64.5 dB','8 voices',k2);text('3.4 dB quieter',1870,120,50,{a:'right',c:C.tq,k:go(t,Th)});legend(1,1);model();}
 else{roomRear();const b=t>Z+.1,on=t>As-.1;cam(1.05,960,560,()=>{[[6,690,'A'],[7,1230,'B']].forEach(([i,x,n],q)=>{const sp=on&&(q?b:!b);rings(x,435,sp?.5:0,C.pu,t,{r0:95,r:190});});[[6,690,'A'],[7,1230,'B']].forEach(([i,x,n],q)=>{const sp=on&&(q?b:!b);pupil(i,x,1070,2.35,t,{turn:q?-1:1,mouth:sp?talk(t,q):0,smile:.8,...hands()});});desk(960,745,2.35,430);[[690,'A'],[1230,'B']].forEach(([x,n],q)=>{const sp=on&&(q?b:!b);card(x-150,815,300,104,go(t,A),sp?C.pu:C.mu,()=>{text(n,x-118,887,60,{a:'left',c:sp?C.pu:C.mu});on&&text(sp?'speaks':'listens',x-52,882,38,{a:'left',w:600});});});});}
 head2(2,'Fewer voices',t,0,99);}},
// 15 strategy 3
{draw(t,s){const L=s.at('“Level one'),B=s.at('Put it on'),Pt=s.at('pointer you can'),I=s.at('In one small'),Av=s.at('one point four'),T3=s.at('thirty-three'),T4=s.at('twenty-four'),M=s.at("That's modest"),F=s.at('Some classes'),Y=s.at('so a pointer');
 const scale=(t,p,x=880,y=150)=>{const N=[['0','Silent'],['1','Partner'],['2','Group'],['3','Whole class']];board(x,y,880,520);N.forEach(([n,w],i)=>{const Y0=y+78+i*122,on=Math.round(p)===i;rr(x+150,Y0-50,690,102,16,on?'rgba(47,230,214,.16)':'rgba(58,74,146,.25)',on?C.tq:C.line,on?4:2);text(n,x+190,Y0+20,60,{a:'left',c:on?C.tq:C.mu});text(w,x+270,Y0+17,46,{a:'left',w:600,c:on?C.wh:C.mu});});const yy=y+78+p*122;c.fillStyle=C.am;c.beginPath();c.moveTo(x+130,yy);c.lineTo(x+62,yy-34);c.lineTo(x+62,yy+34);c.fill();};
 if(t<I-.2||t>=F-.1){roomFront();const u=t<I?t:t,p=t<I?keys(t,[[0,0],[L,1,.5],[Pt+.2,2,.7],[Pt+2,1,.7]]):keys(t,[[0,1],[Y,2,.7],[Y+1.5,1,.7]]);const reach=t<I?bet(t,Pt-.2,Pt+2.8):go(t,Y-.3);john(560,1030,2.2,t,{mouth:s.m,turn:reach*.5,...(reach>.02?{R:mix(DOWN,[118,-232-(-p+1)*14],reach),Rfront:reach>.3,Rh:'point'}:offer(t,L-.2,B-.2))});
  if(t>=F&&t<Y){card(880,230,880,360,go(t,F),C.co,()=>{text('Watch out',930,320,40,{a:'left',w:600,c:C.co});text('Some classes will set',930,410,54,{a:'left'});text('a noise meter off for fun',930,480,54,{a:'left'});});}else scale(t,p);if(t>=L&&t<B)text('Only your partner can hear you',1320,770,44,{w:600,c:C.tq,k:go(t,L+.8)});if(t>=Y)text('A pointer you control',1320,770,46,{c:C.tq,k:go(t,Y)});}
 else{plain();alpha(go(t,I-.1),()=>{const n=.5+.42*Math.sin((t-I)*1.15-1.2),on=n>.72?0:n>.4?1:2,X=1715;rings(X,372+on*170,.35+n*.5,[C.co,C.am,C.tq][on],t,{r0:78,r:130,w:3});rr(X-95,270,190,545,40,'#0d1334',C.mu,4);[C.co,C.am,C.tq].forEach((q,i)=>{el(X,372+i*170,66,66,i===on?q:'#1b2658');if(i===on)text(['loud','rising','fine'][i],X,384+i*170,32,{c:'#0a1030'});});text('noise light',X,870,34,{w:600,c:C.mu});});text('1.4 dB quieter on average',1870,150,46,{a:'right',c:C.tq,k:go(t,Av)});text('Time spent above 70 dB',300,330,48,{a:'left',k:go(t,I)});const bar=(y,n,v,k,col)=>{text(n,300,y-26,36,{a:'left',w:600,c:C.mu,k:go(t,I+.3)});rr(300,y,1000,84,12,'#1b2658');if(k>0)rr(300,y,Math.max(14,1000*v/100*k),84,12,col);text(v+'%',1340,y+66,72,{a:'left',k});};bar(420,'Without the light',33,go(t,T3-.2,.8),C.pu);bar(620,'With the light',24,go(t,T4-.2,.8),C.tq);text('Bars show share of all lesson time, out of 100%',300,760,30,{a:'left',w:600,c:C.mu,k:go(t,T4)});text('Three classes, aged about 6 to 9.',300,880,44,{a:'left',w:600,k:go(t,I+.3)});text('Promising, not proof.',1080,880,44,{a:'left',w:600,c:C.am,k:go(t,M)});source('Van Tonder and colleagues (2015)');}
 head2(3,'Show the level',t,0,99);}},
// 16 strategy 4
{draw(t,s){const S=s.at('In that survey'),K=s.at('linked'),D=s.at('So shut'),Sw=s.at('Switch off'),P=s.at('Sit partners'),R=s.at("Then don't"),F=s.at('At the first'),Ps=s.at('pause for'),G=s.at('and start');
 if(t<R-.15){plain();const k=[go(t,D+.4,.5),go(t,Sw+.5,.5),go(t,P+.6,.7)],fl=.62-.14*(k[0]+k[1]+k[2]);
  const on=t>D-.3;if(!on){const x0=300,w=1320;const e=.5+.5*Math.sin(t*.9)*go(t,K-1.5);rr(x0,780-e*190,w,160+e*190-60,10,'rgba(74,92,180,.55)');gline(Array.from({length:67},(_,i)=>[x0+i*20,780-e*190-8*Math.sin(i*.8+t*4)*Math.sin(i*.21-t*1.2)-4]),C.mu,5);text('The empty room',960,830,44,{w:600,k:go(t,.3)});gline(Array.from({length:67},(_,i)=>[x0+i*20,560-e*190-30*Math.sin(i*.5+t*3)*(.6+.4*Math.sin(i*.17))]),C.pu,6,go(t,S+.6));text('The lesson on top',960,360-e*100,44,{w:600,c:C.pu,k:go(t,S+.8)});}
  else{[['Shut the door',ICON.door,D,k[0]],['Switch things off',ICON.proj,Sw,k[1]],['Sit closer',ICON.pair,P,k[2]]].forEach(([n,f,a,q],i)=>{const x=150+i*420;card(x,260,390,440,go(t,a-.2),C.tq,()=>{f(x+195,450,1.1,q);text(n,x+195,655,36,{w:600});});});
   const x=1460,h=560;rr(x,260,330,640,18,C.panel,C.line,3);const y=900-h*fl;rr(x+10,y,310,890-y,12,'#33438a');text('room',x+165,870,32,{w:600});const vy=y-150-14*Math.sin(t*3);rr(x+10,vy,310,y-vy-8,12,'rgba(181,140,255,.55)');text('voices',x+165,y-62,32,{w:600});text('Illustration',x+165,310,26,{w:600,c:C.am});}
  source('Shield and colleagues (2015): a link, not proof of cause',go(t,K));}
 else{const on=t>=Ps-.1&&t<G;cam(1.03,960,560,()=>klass(t,p=>t<F?mix(.2,.4,go(t,R,F-R)):on||t>=Ps-.1&&t<G+.4?0:t<Ps?.4:.16));
  rr(1200,26,660,210,20,'rgba(13,21,56,.94)',C.tq,3);const Lf=q=>q<.45?mix(.25,.5,ez(q/.45)):q<.52?mix(.5,.08,ez((q-.45)/.07)):q<.72?.08:mix(.08,.25,ez((q-.72)/.1)),pr=clamp((t-R)/(s.end-R+.6));c.setLineDash([10,10]);c.strokeStyle=C.co;c.lineWidth=3;c.beginPath();c.moveTo(1230,70);c.lineTo(1830,70);c.stroke();c.setLineDash([]);text('the roar',1822,58,24,{a:'right',w:600,c:C.co});gline(Array.from({length:Math.floor(pr*90)+1},(_,i)=>[1230+600*i/90,215-Lf(i/90)*190]),C.tq,6);if(on)text('Pause',960,500,0,{});card(770,275,380,112,bet(t,Ps,G,.25),C.tq,()=>text('10 seconds',960,350,54));}
 head2(4,'Lower the floor, reset early',t,0,99,t>=R-.15);}},
// 17 replay
{draw(t,s){const P=s.at('Partners'),D=s.at("The door's"),L=s.at('Level one'),H=s.at('Half the room'),T2=s.at('Two minutes'),R=s.at('You raise'),Wt=s.at('You wait'),S=s.at('“Good'),Sw=s.at('Swap'),B=s.at('And back'),N=s.at("You haven't");
 const sec=keys(t,[[0,0],[P,90,T2-P],[T2,120,2],[R,135,5],[B,180,4]]),lb=p=>keys(t,[[0,.15],[P+p*1.3,.6,2],[T2,.95,2.5]]),la=p=>{const act=(t<Sw+.4)?p%2===0:p%2===1;return act?keys(t,[[0,.14],[T2,.42,1.4],[Wt-.2,0,.6],[Sw+.8,.14,.7]]):0;},wr=p=>t>H&&((t<Sw+.4)?p%2===1:p%2===0);
 const wide=go(t,S-.35,.7)*(1-go(t,B-.1,.7)),spl=mix(960,0,wide);
 const pane=(x,w,f)=>{if(w<2)return;c.save();c.beginPath();c.rect(x,0,w,H_);c.clip();f();c.restore();},H_=1080;
 pane(0,spl,()=>cam(.58,960,540,()=>{c.save();c.translate(-828,0);klass(t,lb);c.restore();}));
 pane(spl,1920-spl,()=>{const z=mix(.58,1.02,wide);cam(z,960,mix(540,545,wide),()=>{c.save();c.translate(mix(828,0,wide),0);klass(t,la,{write:wr});c.restore();});});
 const ck=`${Math.floor(sec/60)}:${String(Math.floor(sec%60)).padStart(2,'0')}`;c.fillStyle=C.tq;if(spl>4)c.fillRect(spl-3,0,6,1080);
 alpha(1-wide,()=>{rr(0,0,W,150,0,'rgba(10,16,48,.86)');text('Before',80,98,60,{a:'left',c:C.pu});text('After',1040,98,60,{a:'left',c:C.tq});text(ck,880,98,54,{a:'right'});text(ck,1840,98,54,{a:'right'});});
 if(wide>.02)alpha(wide,()=>{john(960,1085,2.2,t,{mouth:s.m*.8,...raise(t,R-.3,S+.4)});rings(960,395,.12,C.tq,t,{r0:80,r:180,w:3});card(1180,150,620,120,go(t,S),C.tq,()=>text(t<Sw?'“Level one again.”':'“Swap.”',1490,230,54));});
 const on=[Wt,H,L,P];rr(0,930,W,150,0,'rgba(10,16,48,.9)');['Stop competing','Fewer voices','Show the level','Lower the floor'].forEach((n,i)=>{const k=go(t,on[i]-.1,.3),x=70+i*345;rr(x,958,325,58,29,k>.5?'rgba(47,230,214,.2)':'rgba(58,74,146,.25)',k>.5?C.tq:C.line,3);text((i+1)+'  '+n,x+162,997,28,{w:600,c:k>.5?C.wh:C.mu});});text('Illustration only',1850,997,28,{a:'right',w:600,c:C.am});
 card(1180,166,520,84,go(t,N),C.tq,()=>text('Voice never raised',1440,222,42));}},
// 18 caveats
{draw(t,s){const A=s.at('Some noise'),P=s.at('behaviour policy'),E=s.at('excitement'),X=s.at('anxiety'),G=s.at('stay regulated'),H=s.at('hearing loss'),Y=s.at('You know'),D=s.at('Is this defiance'),R=s.at('Or is this');const k=go(t,Y-.1);
 roomFront();c.fillStyle='rgba(6,9,28,.45)';c.fillRect(0,0,W,1080);const x=mix(520,960,go(t,Y-.2,1.4));john(x,mix(1180,1330,k),mix(2.6,3,k),t,{mouth:s.m,...two(t,A,P),...offer(t,E-.3,Y-.3),...(t>D-.3?(t<R-.2?offerL(t,D-.3,R-.1):offer(t,R-.2)):{})});
 const L=[['A choice: use your policy, calmly',A+.4],['Excitement',E],['Anxiety',X],['Staying regulated',G-.3],['Hearing loss',H]];alpha(1-k,()=>L.forEach(([w,a],i)=>{const y=250+i*126;card(960,y-60,820,104,go(t,a),i?C.pu:C.tq,()=>text(w,1000,y+8,42,{a:'left',w:600}));}));
 text('Defiance?',360,420,84,{k:go(t,D)});text('Or the room?',1560,420,84,{c:C.tq,k:go(t,R)});}},
// 19 whole school
{draw(t,s){const Wn=s.at('When we shout'),C1=s.at('Consistency'),E=s.at('one signal'),V=s.at('one low'),A=s.at('every adult'),I=s.at('If you lead'),K=s.at('count how');const calm=go(t,E-.2,1.2),sh=keys(t,[[0,.35],[Wn,.95,.6]])*(1-calm);
 cam(1.0+.003*t,960,545,()=>{hall();
  const tb=(x,y,s1)=>{rr(x-190*s1,y,380*s1,26*s1,10,'#4a5cb4');rr(x-170*s1,y+26*s1,340*s1,60*s1,4,'#121a45');};[[300,600],[760,600],[1180,600],[1640,600]].forEach(([x,y],i)=>tb(x,y,.9));
  const st=[['s1',250,t2=>t2],['s2',690],['j',1160],['s3',1630]];st.forEach(([k,x],i)=>rings(x,420,sh*(.8+.2*rnd(i)),C.tq,t,{r0:70,r:260,ph:i*.27,v:.5+i*.08}));st.forEach(([k,x],i)=>{const o={mouth:calm<.4&&t>Wn-.2?talk(t,i)*1.1:0,brow:calm<.4?1:0,smile:.6,...raise(t,E-.2+i*.12)};if(k==='j')john(x,910,1.62,t,o);else grown(k,x,910,1.55,t,o,C.tq);});
  for(let i=0;i<9;i++){const x=90+i*220;rings(x,1000,keys(t,[[0,.5],[Wn+.3,.9,.8]])*(1-go(t,E+.3+i*.1,.8)),C.pu,t,{r0:62,r:120,ph:i*.31,w:3});}for(let i=0;i<9;i++)pupilBack((i*3+1)%10,90+i*220,1180,1.0,t);});
 card(1010,46,830,150,bet(t,C1,E-.2),C.pu,()=>{text('“Consistency is key”',1050,112,48,{a:'left'});text('EEF, Improving Behaviour in Schools',1050,164,32,{a:'left',w:600,c:C.mu});});
 alpha(go(t,E)*(1-go(t,I-.1)),()=>{rr(330,40,1260,150,24,C.panel,C.tq,3);});text('One signal.',570,136,54,{k:bet(t,E,I-.1)});text('One low voice.',940,136,54,{k:bet(t,V,I-.1),c:C.tq});text('Every adult.',1340,136,54,{k:bet(t,A,I-.1)});
 card(410,40,1100,150,go(t,K-.3),C.am,()=>text('This week: count the adults shouting',960,133,50));}},
// 20 remember
{draw(t,s){const P=s.at('people raise'),Q=s.at('start with a'),N=s.at('Next lesson'),F=s.at('The first time'),S=s.at('Stop.'),G=s.at('Signal.'),Wt=s.at('Wait.'),L=s.at('start again');
 const nz=keys(t,[[0,.1],[F,.6,1],[G+.2,0,1.2]]);roomFront();cam(1+.004*t,900,560,()=>{rings(560,330,t<N?.2:0,C.tq,t,{r0:130,r:260});john(560,1290,2.9,t,{mouth:t>S-.2&&t<L?0:s.m,...(t<N?offer(t,P,N-.3):raise(t,G-.3,L+.2))});});
 [3,1,8].forEach((i,n)=>rings(1040+n*330,950,nz,C.pu,t,{r0:76,r:190,ph:n*.3}));[3,1,8].forEach((i,n)=>pupilBack(i,1040+n*330,1180,1.15,t));
 if(t<N-.1){text('People raise their voices',1060,370,56,{a:'left',k:go(t,P)});text('to match the room.',1060,442,56,{a:'left',k:go(t,P+.4)});text('Start with a quieter room.',1060,590,56,{a:'left',c:C.tq,k:go(t,Q)});}
 else{text('Your next lesson',1000,240,40,{a:'left',w:600,c:C.pu,k:go(t,N)});[['Stop',S],['Signal',G],['Wait',Wt],['Start lower',L]].forEach(([w,a],i)=>{const k=go(t,a-.05,.25),y=350+i*128;alpha(k,()=>glow(()=>{c.moveTo(1004,y-62);c.lineTo(1004,y+14);},C.tq,7));text(w,1040,y,88,{a:'left',k});});}}},
// 21 over to you
{draw(t,s){const T=s.at('Tell me'),L=s.at('give it a like'),Sb=s.at('subscribe'),Sh=s.at('share it'),N=s.at('Next time'),K=s.at('right answer'),G=s.at('go along');plain();
 if(t<N-.15){john(470,1340,3.1,t,{mouth:s.m,...two(t,0,T-.3),...offer(t,L-.3,N-.4)});text('What’s your best',840,330,76,{a:'left',k:go(t,.1)});text('silent signal?',840,420,76,{a:'left',c:C.tq,k:go(t,.4)});text('Tell me in the comments',844,500,42,{a:'left',w:600,c:C.mu,k:go(t,T)});
  const ic=[(x,y)=>{fill2(x,y,()=>{rr(-44,-6,22,54,5,C.tq);c.beginPath();c.moveTo(-14,48);c.lineTo(-14,0);c.lineTo(8,-46);c.quadraticCurveTo(24,-46,20,-22);c.lineTo(16,-6);c.lineTo(42,-6);c.quadraticCurveTo(54,-4,50,12);c.lineTo(42,40);c.quadraticCurveTo(38,48,28,48);c.closePath();c.fillStyle=C.tq;c.fill();});},(x,y)=>fill2(x,y,()=>{el(0,-38,8,8,C.tq);c.beginPath();c.moveTo(-40,26);c.quadraticCurveTo(-28,14,-28,-8);c.bezierCurveTo(-28,-46,28,-46,28,-8);c.quadraticCurveTo(28,14,40,26);c.closePath();c.fillStyle=C.tq;c.fill();el(0,38,11,10,C.tq);}),(x,y)=>fill2(x,y,()=>{gline([[-26,0],[26,-30]],C.tq,6);gline([[-26,0],[26,30]],C.tq,6);el(-28,0,15,15,C.tq);el(28,-31,15,15,C.tq);el(28,31,15,15,C.tq);})];
  [['Like',L],['Subscribe',Sb],['Share',Sh]].forEach(([w,a],i)=>{const x=840+i*300;card(x,620,275,230,go(t,a-.1),C.tq,()=>{ic[i](x+137,710);text(w,x+137,815,36,{w:600});});});}
 else{const e=go(t,s.end+.1,.5);roomFront();c.fillStyle='rgba(6,9,28,.35)';c.fillRect(0,0,W,H);const X=[250,600,950,1300,1660],W2=[7,2,1,6,5];alpha(1-e,()=>{X.forEach((x,i)=>{const a=i<4?N+.5+i*.45:G+.2,k=go(t,a,.5),last=i===4;pupil(W2[i],x,1120,2.0,t,{live:k>0&&k<1,turn:0,look:last&&t<G+.3?-1:0,smile:last?.1:.6,brow:last?1:0,tilt:last?3:0,L:[-50,-130],...(k>.02?{R:mix([50,-130],[92,-318],k),Rh:k>.5?'open':'relax',Rr:k>.5?-Math.PI/2:undefined,Rfront:1}:{R:[50,-130]})});});desk(960,850,2,860);text('Next: The Asch Conformity Effect',960,210,68,{k:go(t,N+.2)});text('Why would they go along with the wrong answer?',960,280,38,{w:600,c:C.mu,k:go(t,K)});});
  if(e>0)alpha(e,()=>{plain();john(400,1290,2.9,t,{...offer(t,s.end+.3)});rr(880,230,900,506,20,C.panel,C.tq,4);text('Next: The Asch Conformity Effect',1330,500,44,{w:600});c.strokeStyle=C.pu;c.lineWidth=5;c.beginPath();c.arc(1330,880,92,0,7);c.stroke();text('Subscribe',1330,892,32,{w:600});});}}},
];
const fill2=(x,y,f)=>at(x,y,1,f);
// strategy heading in the top left, with a plate behind it when the picture is busy
function head2(n,name,t,a,b,plate=1){const k=go(t,a+.05,.4),w=tw(name,54)+150;if(k<.01)return;alpha(k,()=>{rr(56,40,w+28,100,26,'rgba(13,21,56,.92)',C.pu,3);text(String(n),88,112,64,{a:'left',c:C.pu});text(name,150,109,54,{a:'left'});});}

let DATA,ctx;
window.setup=async(data,w,h)=>{DATA=data;window.PX=w/W;const q=document.getElementById('v');q.width=w;q.height=h;ctx=q.getContext('2d',{willReadFrequently:false});await document.fonts.load('700 40px Poppins');await document.fonts.load('600 40px Poppins');
 const nm=x=>x.toLowerCase().replace(/[“”.,:?!]/g,'');DATA.scenes.forEach((s,i)=>{const w=s.words.map(x=>nm(x[0])),ca={};s.end=s.words[s.words.length-1][2];s.at=p=>{if(p in ca)return ca[p];const raw=p.split(' '),n=raw.map(nm);for(let j=0;j<=w.length-n.length;j++)if(n.every((z,k)=>w[j+k]===z||(k===0&&w[j].endsWith(z))))if(!/[A-Z]/.test(p[0])||s.words[j][0].replace('“','')[0]===p.replace('“','')[0])return ca[p]=s.words[j][1];throw new Error(`scene ${i+1}: words not found: ${p}`);};});
 return DATA.total;};
function one(i,T,buf){const s=DATA.scenes[i],t=T-s.voice;s.m=clamp((DATA.mouth[Math.round(T*30)]||0));c=buf;c.save();c.setTransform(window.PX,0,0,window.PX,0,0);c.globalAlpha=1;c.fillStyle=C.nv0;c.fillRect(0,0,W,H);SCENES[i].draw(t,s);c.restore();}
let tmp;
window.frame=T=>{let i=DATA.scenes.findIndex(s=>T<s.start+s.dur-1e-6);if(i<0)i=DATA.scenes.length-1;const s=DATA.scenes[i],q=T-s.start,d=i&&s.chapter!==DATA.scenes[i-1].chapter?.45:.2;
 if(i&&q<d){one(i-1,s.start-.001,ctx);if(!tmp){tmp=document.createElement('canvas');tmp.width=ctx.canvas.width;tmp.height=ctx.canvas.height;}one(i,T,tmp.getContext('2d'));const k=ez(q/d),x=Math.round(k*ctx.canvas.width);ctx.save();ctx.setTransform(1,0,0,1,0,0);
  const chap=s.chapter!==DATA.scenes[i-1].chapter;if(chap){if(x>0)ctx.drawImage(tmp,0,0,x,tmp.height,0,0,x,tmp.height);ctx.setTransform(window.PX,0,0,window.PX,0,0);c=ctx;gline([[x/window.PX,-20],[x/window.PX,H+20]],C.tq,7);}else{ctx.globalAlpha=k;ctx.drawImage(tmp,0,0);}ctx.restore();}
 else one(i,T,ctx);
 const fin=go(T,DATA.total-.7,.6);if(fin>0){ctx.save();ctx.setTransform(1,0,0,1,0,0);ctx.globalAlpha=fin;ctx.fillStyle=C.nv0;ctx.fillRect(0,0,ctx.canvas.width,ctx.canvas.height);ctx.restore();}};
