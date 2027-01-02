// Shared helpers and player for episode films (from Episode 2 on). Loaded after kit.js and before the episode's film.js, which defines SCENES, TILES and ADULT extras.
const RAISE={R:[94,-318],Rh:'open',Rr:-Math.PI/2,Rfront:1},OFFER={R:[116,-222],Rh:'relax',Rfront:1},DOWN=[62,-122];
const raise=(t,a,b=99)=>{const k=bet(t,a,b,.6);return k<.02?{}:{R:mix(DOWN,RAISE.R,k),Rh:k>.55?'open':'relax',Rr:k>.55?-Math.PI/2:undefined,Rfront:k>.3};};
const offer=(t,a,b=99,to=OFFER.R)=>{const k=bet(t,a,b,.55);return k<.02?{}:{R:mix(DOWN,to,k),Rfront:k>.3};};
const offerL=(t,a,b=99,to=[-116,-222])=>{const k=bet(t,a,b,.55);return k<.02?{}:{L:mix([-62,-122],to,k),Lfront:k>.3};};
const two=(t,a,b=99)=>{const k=bet(t,a,b,.55)*(1+.05*Math.sin(t*2));return k<.02?{}:{L:mix([-62,-122],[-84,-196],k),R:mix([62,-122],[84,-196],k),Lfront:k>.3,Rfront:k>.3};};
const BACKS=[[0,170,1130,1.35],[1,560,1150,1.42],[2,980,1140,1.38],[3,1390,1150,1.4],[4,1760,1130,1.34]];
const hands=(t,i)=>({L:[-40,-140],R:[40,-140],Lfront:1,Rfront:1});
const grown=(k,x,y,s,t,o={},rim=C.pu)=>lit(x,y,s,rim,BOX,()=>body({...ADULT[k],blink:blinkAt(t,k.length+x),hy:Math.sin(t*1.7+x)*.7,...o}));
function card(x,y,w,h,k,col,f){if(k<.01)return;c.save();c.globalAlpha*=clamp(k);c.translate(0,(1-clamp(k))*24);rr(x,y,w,h,22,C.panel,col,3);f&&f();c.restore();}
const ADULT={lom:{hair:'short',hc:'#2a1c18',skin:'a',tache:1,top:['#3b2f5c','#241c3e'],tie:'#8d7bd0'},pat:{hair:'fringe',hc:'#4a3526',skin:'b',kind:'blouse',top:['#3d5a86','#22385c']},vA:{hair:'bob',hc:'#5a2f1d',skin:'a',kind:'blouse',slim:1,top:['#35688a','#1d3f5c']},vB:{hair:'short',hc:'#171320',skin:'d',kind:'blouse',top:['#5b4a9a','#33285e']},
 s1:{hair:'bob',hc:'#15111a',skin:'e',kind:'blouse',slim:1,lanyard:1,top:['#35688a','#1d3f5c']},s2:{hair:'short',hc:'#6a4024',skin:'a',lanyard:1,top:['#3d4f9e','#232f66'],tie:C.tq},s3:{hair:'long',hc:'#7a4524',skin:'a',kind:'blouse',slim:1,lanyard:1,top:['#5b4a9a','#33285e']}};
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
