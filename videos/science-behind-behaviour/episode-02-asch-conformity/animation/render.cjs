// node animation/render.cjs thumb OUT.png | still OUT.png 12.5 | sheet OUT.jpg t1,t2,... | part OUT.mp4 from to (frames)   [SCALE=1, 2 = 4K]
const fs=require('fs'),path=require('path'),{spawn}=require('child_process'),{chromium}=require('playwright');
const here=__dirname,sh=path.join(here,'../../shared'),S=+(process.env.SCALE||1),[mode,out,a,b]=process.argv.slice(2);
(async()=>{const br=await chromium.launch(),w=1920*S,h=1080*S,pg=await br.newPage({viewport:{width:640,height:360}});pg.on('pageerror',e=>{console.error(String(e));process.exitCode=1;});
const f=n=>fs.readFileSync(`${sh}/fonts/poppins-latin-${n}-normal.woff2`).toString('base64');
await pg.setContent(`<style>@font-face{font-family:Poppins;font-weight:600;src:url(data:font/woff2;base64,${f(600)})}@font-face{font-family:Poppins;font-weight:700;src:url(data:font/woff2;base64,${f(700)})}</style><canvas id=v></canvas>`);
await pg.addScriptTag({content:fs.readFileSync(sh+'/kit.js','utf8')+'\n'+fs.readFileSync(sh+'/stage.js','utf8')+'\n'+fs.readFileSync(here+'/film.js','utf8')});
await pg.evaluate(([d,w,h])=>setup(d,w,h),[JSON.parse(fs.readFileSync(here+'/timeline.json')),w,h]);
const shot=async(T,q,sc)=>Buffer.from(await pg.evaluate(async([T,q,sc])=>{frame(T);let v=document.getElementById('v');if(sc){const k=document.createElement('canvas');k.width=sc;k.height=sc*9/16;const g=k.getContext('2d');g.imageSmoothingQuality='high';g.drawImage(v,0,0,k.width,k.height);v=k;}return v.toDataURL(q>1?'image/png':'image/jpeg',q).split(',')[1];},[T,q,sc]),'base64');
if(mode==='thumb'){await pg.addScriptTag({content:fs.readFileSync(here+'/thumbnail.js','utf8')});fs.writeFileSync(out,Buffer.from(await pg.evaluate(()=>{thumb();return document.getElementById('v').toDataURL('image/png').split(',')[1];}),'base64'));}
if(mode==='still')fs.writeFileSync(out,await shot(+a,2));
if(mode==='sheet'){const ts=a.split(',').map(Number),im=[];for(const t of ts)im.push([t,(await shot(t,.85,640)).toString('base64')]);const R=Math.ceil(ts.length/3);await pg.setViewportSize({width:1932,height:R*362});await pg.setContent(`<style>*{margin:0}body{display:grid;grid-template-columns:repeat(3,640px);gap:2px 6px;background:#fff}</style>`+im.map(([t,d])=>`<img src="data:image/jpeg;base64,${d}">`).join(''));await pg.screenshot({path:out,type:'jpeg',quality:82});}
if(mode==='part'){const p=spawn('ffmpeg',['-v','error','-y','-f','image2pipe','-c:v','mjpeg','-framerate','30','-i','-','-vf','scale=in_range=full:out_range=tv:out_color_matrix=bt709,format=yuv420p','-c:v','libx264','-preset','medium','-crf','17','-threads','1','-g','60','-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709',out],{stdio:['pipe','inherit','inherit']});const done=new Promise(r=>p.on('close',r));
 for(let i=+a;i<+b;i++){if(!p.stdin.write(await shot(i/30,.95)))await new Promise(r=>p.stdin.once('drain',r));}p.stdin.end();if(await done)process.exitCode=1;}
await br.close();})().catch(e=>{console.error(e);process.exit(1);});
