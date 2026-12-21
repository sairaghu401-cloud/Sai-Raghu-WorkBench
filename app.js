const panel=$('panel'), content=$('content'), reduced=matchMedia('(prefers-reduced-motion: reduce)');
const sprites={
sun:['......xx......','......xx......','..x........x..','...x.xxxx.x...','....xxxxxx....','...xxxxxxxx...','xx.xxxxxxxx.xx','xx.xxxxxxxx.xx','...xxxxxxxx...','....xxxxxx....','...x.xxxx.x...','..x........x..','......xx......','......xx......'],
dusk:['..............','......xx......','......xx......','..x........x..','...x.xxxx.x...','....xxxxxx....','...xxxxxxxx...','...xxxxxxxx...','..............','xxxxxxxxxxxxxx','..............','..xxxxxxxxxx..','..............','..............'],
moon:['.....xxxx.....','...xxxxx......','..xxxxx.......','.xxxxx........','.xxxxx.....x..','xxxxx.....xxx.','xxxxx......x..','xxxxxx........','xxxxxxx.......','.xxxxxxxx...xx','.xxxxxxxxxxxxx','..xxxxxxxxxxx.','...xxxxxxxxx..','.....xxxxx....'],
pc:['..pppppppppp..','.pccccccccccp.','.pcddddddddcp.','.pcdmmddmmdcp.','.pcdmmddmmdcp.','.pcddddddddcp.','.pcddmmmdddcp.','.pcddddddddcp.','.pccccccccccp.','.ppppppppmmpp.','..dddddddddd..','cccccccccccccc','cpppppppppddpc','pppppppppppppp'],
bot:['......xx......','......xx......','...xxxxxxxx...','..xxxxxxxxxx..','..xx......xx..','xxxx.x..x.xxxx','xxxx.x..x.xxxx','xxxx......xxxx','..xxxxxxxxxx..','...xxxxxxxx...','....x....x....'],
folder:['.xxxxx..........','xxcccxx.........','xccccxxxxxxxxxx.','xxxxxxxxxxxxxxxx','xppppppppppppppx','xccccccccccccccx','xccccccccccccccx','xccccccccccccccx','xccccccccccccccx','xccccccccccccccx','xppppppppppppppx','.xxxxxxxxxxxxxx.'],
mail:['xxxxxxxxxxxxxx','xx..........xx','x.x........x.x','x..xx....xx..x','x....xxxx....x','x.....xx.....x','x............x','x............x','x............x','xxxxxxxxxxxxxx'],
mute:['.....xx.......','....xxx.......','...xxxx.......','xxxxxxx.x...x.','xxxxxxx..x.x..','xxxxxxx...x...','xxxxxxx..x.x..','xxxxxxx.x...x.','...xxxx.......','....xxx.......','.....xx.......'],
sound:['.....xx....x..','....xxx.....x.','...xxxx..x..x.','xxxxxxx...x..x','xxxxxxx...x..x','xxxxxxx...x..x','xxxxxxx...x..x','xxxxxxx...x..x','...xxxx..x..x.','....xxx.....x.','.....xx....x..'],
eye:['.....xxxxx.....','...xx.....xx...','..x...xxx...x..','.x...xxxxx...x.','x....xx.xx....x','.x...xxxx....x.','..x...xxx...x..','...xx.....xx...','.....xxxxx.....'],
pulse:['....x.........','....x.........','...x.x........','...x.x...x....','...x.x..x.x...','xxx...x.x..xxx','......x.x.....','.......x......','.......x......'],
book:['.xxxxx.xxxxx.','xcccccXcccccx','xcxxxcccxxxcx','xcccccxcccccx','xcxxccxccxxcx','xcccccxcccccx','xcccccxcccccx','xxxxxxxxxxxxx','.....xxx.....'],
chip:['..x.x.x.x..','.xxxxxxxxx.','xxmmmmmmmxx','.xmxxxxxmX.','xxmxxxxxmxx','.xmxxxxxmX.','xxmxxxxxmxx','.xmmmmmmmx.','xxxxxxxxxxx','..x.x.x.x..'],
star:['.....x.....','....xpx....','....xpx....','xxxxpppxxxx','xpppppppppx','.xpppppppx.','..xpppppx..','..xpppppx..','.xpppxpppx.','.xpxx.xxpx.','.xx.....xx.']
};
function draw(el,key){
 const c=document.createElement('canvas'),rows=sprites[key],ctx=c.getContext('2d');
 c.width=Math.max(...rows.map(r=>r.length));c.height=rows.length;c.className='sprite';c.setAttribute('aria-hidden','true');
 const palette={x:key==='bot'&&el.closest('.face')?'#83ffd4':el.closest('.tools')?'#fff3db':'#251731',d:'#251731',p:'#ffad66',m:'#72ffd3',c:'#ffe2a0'};
 rows.forEach((r,y)=>[...r].forEach((p,x)=>{if(p!=='.'){ctx.fillStyle=palette[p.toLowerCase()];ctx.fillRect(x,y,1,1)}}));
 el.replaceChildren(c);return c;
}
function icons(root){root.querySelectorAll('[data-icon]').forEach(el=>draw(el,el.dataset.icon))}
icons(document);
const favicon=document.createElement('link');favicon.rel='icon';favicon.href=document.querySelector('.brand canvas').toDataURL();document.head.append(favicon);
for(let i=0;i<38;i++){
 const b=document.createElement('b');b.style.cssText='left:'+Math.random()*100+'%;top:'+(12+Math.random()*78)+'%;animation-delay:-'+Math.random()*10+'s;animation-duration:'+(6+Math.random()*7)+'s';$('dust').appendChild(b)
}
let audio=false,ctx;
function tick(pitch=510){
 if(!audio)return;
 try{ctx??=new AudioContext();ctx.resume();const o=ctx.createOscillator(),g=ctx.createGain();o.type='triangle';o.frequency.value=pitch;o.frequency.setValueAtTime(pitch*1.5,ctx.currentTime+.05);g.gain.value=.053;g.gain.exponentialRampToValueAtTime(.0001,ctx.currentTime+.18);o.connect(g);g.connect(ctx.destination);o.start();o.stop(ctx.currentTime+.19)}catch{}
}
$('sound').onclick=()=>{audio=!audio;draw($('sound').firstElementChild,audio?'sound':'mute');$('sound').lastElementChild.textContent=audio?'Sound on':'Sound off';$('sound').setAttribute('aria-pressed',audio);tick()};
$('labels').onclick=()=>{const on=!document.body.classList.toggle('clean');$('labels').lastElementChild.textContent=on?'Labels on':'Labels off';$('labels').setAttribute('aria-pressed',on);tick()};
const times=['day','sunset','night'];
let selection='sunset';
function setLighting(mode,remember=true){
 if(!times.includes(mode))return;
 selection=mode;
 document.body.dataset.time=mode;
 for(const button of document.querySelectorAll('.lighting button'))button.setAttribute('aria-pressed',String(button.dataset.time===mode));
 const next=times[(times.indexOf(mode)+1)%times.length];
 $('lamp').title='Switch to '+next;
 $('lamp').setAttribute('aria-label','Switch to '+next);
 if(remember){
  try{localStorage.setItem('workbench-light',mode)}catch{}
  tick([580,410,315][times.indexOf(mode)]);
 }
}
for(const button of document.querySelectorAll('.lighting button'))button.onclick=()=>setLighting(button.dataset.time);
$('lamp').onclick=()=>setLighting(times[(times.indexOf(selection)+1)%times.length]);
let stored;try{stored=localStorage.getItem('workbench-light')}catch{}
setLighting(times.includes(stored)?stored:'sunset',false);
for(const [x,y] of [[11,21],[18,18],[22,25],[12,33],[20,32],[23,37],[15,24],[7,29]]){
 const star=document.createElement('b');
 star.style.cssText='left:'+x+'%;top:'+y+'%;animation-delay:-'+(x*.79)+'s';
 document.querySelector('.sky').appendChild(star)
}

if(!reduced.matches)gsap.from('.face > *',{y:7,opacity:0,stagger:.07,duration:.32,ease:'power2.out',clearProps:'all'});
const projects={
computer:['Vehicle telemetry backend','Python · FastAPI · PostgreSQL · Redis','pulse'],
logbook:['EV charging data pipeline','Python · SQLite · 207 stations','book'],
brake:['BrakeWitness','JavaScript · Event log verification','folder'],
robot:['Campus delivery robot','ESP32 · GPS · Firebase · 3D model','bot'],
sentinel:['Sentinel ECU','CAN gateway · Browser simulator','chip'],
scope:['EV collision warning','Raspberry Pi · Radar · Python','pulse']
};
const extras={about:['About me','pc'],projects:['Projects','folder'],hire:['Project brief','mail'],notes:['Field notes','book'],services:['Services','chip'],demo:['Telemetry demo','pulse'],patent:['Patent application','star'],railway:['Railway training','book'],cloud:['AWS certification','star']};
const areas=['Backend APIs','Data pipelines','Connected devices'];
const descriptions=[
 'I build Python APIs for web and mobile apps. I can add sign-in, connect PostgreSQL, and hand over documented endpoints with tests and a Docker setup.',
 'I write Python loaders and SQL queries to turn raw JSON or CSV files into a database you can check, filter and report on.',
 'I connect sensors and controllers to a backend. I can define the message format, record readings and build a dashboard for the latest device state.'
];
const brief={service:areas[0],goal:'',deadline:''};
function btn(id,label,kind=''){return '<a class="btn '+kind+'" href="#'+id+'">'+label+'</a>'}
function row(id,label,sub,icon){return '<a class="row" href="#'+id+'"><i data-icon="'+icon+'"></i><div><b>'+label+'</b><small>'+sub+'</small></div></a>'}
function rows(ids){return '<div class="rows">'+ids.map(id=>row(id,...projects[id])).join('')+'</div>'}
function tail(){return '<div class="actions">'+btn('hire','Create a brief')+btn('services','Services','second')+'</div>'}
function projectIndex(){return '<h2>Selected projects</h2><h3>Backend & data</h3>'+rows(['computer','logbook','brake'])+'<h3>Embedded systems</h3>'+rows(['robot','sentinel','scope'])+tail()}
function services(){return '<h2>What I can build</h2>'+areas.map((a,i)=>'<section class="service"><h3>'+a+'</h3><p>'+descriptions[i]+'</p><div class="links"><a data-service="'+i+'" href="#hire">Start a brief</a><a href="#'+['computer','logbook','robot'][i]+'">See example</a></div></section>').join('')}
function notes(){return '<h2>Field notes</h2><div class="rows">'+row('patent','Published patent application','Co-inventor · Campus delivery robot','star')+row('cloud','AWS Certified Cloud Practitioner','Earned November 2026','pc')+row('railway','South Central Railway','Industrial training · Vijayawada','book')+row('about','Malluri Sai Raghu','Education, skills and background','bot')+'</div>'+tail()}
function about(){return '<h2>Malluri Sai Raghu</h2><p>I’m a backend engineer based in India. I build Python APIs and data pipelines. My electrical engineering background comes in handy when the data starts on a circuit board.</p><p>For my vehicle telemetry project, I had to decide what to do when two sensors reported different distances. You can <a href="#demo">try that decision yourself</a>.</p><h3>Education</h3><p>B.Tech in Electrical & Electronics Engineering at KL University, 2024–2027. Current CGPA of 8.72/10.</p><div class="rows">'+row('notes','Credentials & experience','AWS certification, patent application and railway training','star')+'</div>'+tail()}
function hire(){return '<h2>Tell me about your project</h2><p>Copy your brief into our chat on the freelance platform.</p><div class="form"><label>What do you need?<select id="service">'+areas.concat('Something else').map(a=>'<option>'+a+'</option>').join('')+'</select></label><label>What should it do?<textarea id="goal" rows="3" maxlength="1200" placeholder="For example, I need an API to collect GPS readings from 12 vehicles."></textarea></label><label>Timeline (optional)<input id="deadline" maxlength="90" placeholder="When would you like it ready?"></label></div><div class="actions"><button class="btn" id="copy">Copy brief</button></div><p role="status" id="feedback"></p><textarea id="plain" aria-label="Copy this project brief" readonly hidden></textarea>'}
function initHire(){
 const message=()=>['Hi Raghu,','I’d like to discuss a project.','Service: '+brief.service,brief.goal.trim(),brief.deadline.trim()?'Timeline: '+brief.deadline.trim():'','Could you suggest a scope and estimate?'].filter(Boolean).join('\n');
 function sync(){$('feedback').textContent='';$('plain').hidden=true}
 for(const k of Object.keys(brief)){$(k).value=brief[k];$(k).oninput=()=>{brief[k]=$(k).value;sync()}}
 sync();$('copy').onclick=async()=>{if(!brief.goal.trim()){$('feedback').textContent='Add a short description of what you need.';$('goal').focus();return}
 const note=$('feedback'),area=$('plain'),msg=message();try{await navigator.clipboard.writeText(msg);note.textContent='Brief copied. Paste it into our project chat.';tick(710)}catch{note.textContent='Select and copy the text below.';area.value=msg;area.hidden=false;area.select()}}
}
function demo(){return '<h2>When sensors disagree</h2><p>Two sensors read the same object at the same time. Adjust either distance to see how my backend handles the difference.</p><div class="sim"><canvas id="wave" width="1060" height="186" aria-label="Sensor distances on a 0 to 10 metre scale"></canvas>'+[['radar','Radar',4.2],['tof','Time of flight',4.35]].map(([k,label,v])=>'<label for="'+k+'">'+label+'<output id="'+k+'Value"></output></label><input id="'+k+'" type="range" min="0" max="10" step="0.05" value="'+v+'">').join('')+'<div class="result" aria-live="polite"><b id="flag"></b><span>Difference <strong id="delta"></strong></span><span>Mean <strong id="mean"></strong></span></div></div><div class="links"><button id="normal">Matching example</button><button id="fault">Trigger mismatch</button></div><p class="note">Local simulation. The backend pairs readings within two seconds and flags differences above 0.50 m.</p><div class="actions">'+btn('computer','See backend design')+btn('hire','Start a brief','second')+'</div>'}
function initDemo(){
 const drawSignal=()=>{
 const a=Math.round($('radar').value*100),b=Math.round($('tof').value*100),diff=Math.abs(a-b),m=x=>(x/100).toFixed(2)+' m';
 $('radarValue').value=m(a);$('tofValue').value=m(b);$('delta').textContent=m(diff);$('mean').textContent=((a+b)/200).toFixed(3)+' m';$('flag').textContent=diff>50?'Mismatch':'OK';$('flag').style.color=diff>50?'#ffad82':'#8dffce';
 const c=$('wave').getContext('2d');c.clearRect(0,0,1060,186);
 c.fillStyle='#28544d';for(let x=20;x<=1020;x+=50)c.fillRect(x,0,2,186);for(let y=20;y<186;y+=36)c.fillRect(20,y,1000,2);
 [a,b].forEach((d,j)=>{const y=52+72*j;c.fillStyle=j?'#ffb481':'#89ffd2';c.fillRect(20,y,d,6);c.fillRect(13+d,y-13,16,32)})};
 $('radar').oninput=$('tof').oninput=drawSignal;
 for(const [id,val] of [['normal',4.35],['fault',5.5]])$(id).onclick=()=>{$('radar').value=4.2;$('tof').value=val;drawSignal();tick(val>5?205:650)};
 drawSignal()
}
function architecture(steps){return '<div class="flow">'+steps.map(s=>'<span>'+s+'</span>').join('')+'</div>'}
function detail(k){
 const r=records[k];
 let body={computer:'I built a Python service to collect radar, GPS and time-of-flight readings. A dashboard can request the latest reading from Redis while PostgreSQL keeps the history for later analysis.',robot:'Our campus delivery robot used an ESP32 to report GPS position and obstacle status through Firebase. The dashboard showed where the robot was and let the operator send commands.',patent:'I’m a co-inventor on a published Indian patent application for the campus delivery robot’s sensor-fusion navigation system.',railway:'I trained with the Electrical Department of South Central Railway in Vijayawada in 2024.',logbook:'I loaded 207 charging stations across seven Indian states into SQLite. I wrote five queries to check what was missing and compare coverage by region, city and connector type.'}[k]||r.body;
 let html='<h2>' + (k==='robot'?'Campus delivery robot':r.title) + '</h2><p>'+body+'</p>';
 if(k==='computer')html+='<h3>How the data moves</h3>'+architecture(['WebSocket','FastAPI','PostgreSQL'])+architecture(['Dashboard','REST API','Redis cache'])+'<div class="actions">'+btn('demo','Try the sensor demo')+'</div>';
 if(k==='robot')html+='<div class="model"><div id="viewer" role="img" aria-label="Interactive concept model of a delivery robot">Loading 3D model…</div><div class="modelBar"><button id="explode">Separate parts</button><button id="rotate">Rotate</button><button id="reset">Reset</button></div></div><p class="note">Illustrative model. Drag to rotate or separate the wheels, sensors, controller and parcel.</p>';
 if(r.diagram)html+=architecture(r.diagram);
 if(r.bullets)html+='<h3>'+(k==='patent'?'Publication details':k==='railway'?'Field experience':'Implementation')+'</h3><ul>'+r.bullets.map(x=>'<li>'+x+'</li>').join('')+'</ul>';
 if(k==='computer')html+='<p class="note">This project runs locally with Docker Compose. The demo simulates its fusion rule in your browser.</p>';
 if(k==='robot')html+='<a class="related" href="#patent">View patent application details</a>';
 if(k==='patent')html+='<a class="related" href="#robot">Explore the delivery robot</a>';

 return html+'<div class="actions">'+btn('projects','All projects','second')+btn('hire','Discuss a project')+'</div>'
}
let lib,modelData,dispose=()=>{};
async function model(){
 const host=$('viewer');
 try{
 lib??=new Promise((ok,fail)=>{const script=document.createElement('script');script.src='three.min.js';script.onload=ok;script.onerror=fail;document.head.append(script)});
 modelData??=fetch('robot.json').then(r=>r.json());const [,parts]=await Promise.all([lib,modelData]);if(!host.isConnected)return;
 const T=THREE, scene=new T.Scene(),cam=new T.PerspectiveCamera(35,1,.01,50),renderer=getRenderer(T);
 renderer.setPixelRatio(Math.min(2,devicePixelRatio));host.replaceChildren(renderer.domElement);
 const group=new T.Group();scene.add(group);
 for(const p of parts){
  const geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(p.verts.map(x=>x/1e4),3));geo.setIndex(p.idx);geo.computeVertexNormals();
  const mesh=new T.Mesh(geo,new T.MeshStandardMaterial({color:new T.Color(...p.rgb),roughness:.68,flatShading:true}));mesh.userData.layer=p.layer;group.add(mesh)
 }
 const key=new T.DirectionalLight(0xffdeac,2.9);key.position.set(3,5,4);const fill=new T.DirectionalLight(0x85eefa,2);fill.position.set(-3,2,-2);scene.add(new T.HemisphereLight(0xfff4fc,0xca96a1,1.75),key,fill);
 const pose={x:.35,y:-.57,z:0},render=()=>{group.rotation.set(pose.x,pose.y,0,'XYZ');group.children.forEach(mesh=>{const l=mesh.userData.layer;mesh.position.y=[-.34,-.19,.05,.32,.58][l]*pose.z;mesh.position.z=l===2?.38*pose.z:0});cam.position.set(0,.075+.08*pose.z,Math.max(2.95,3.35/cam.aspect)+pose.z*1.21);renderer.render(scene,cam)};
 const ro=new ResizeObserver(()=>{if(!host.clientWidth)return;cam.aspect=host.clientWidth/host.clientHeight;cam.updateProjectionMatrix();renderer.setSize(host.clientWidth,host.clientHeight);render()});ro.observe(host);
 let pt,expanded=false;const tween=(opts)=>gsap.to(pose,{...opts,duration:reduced.matches?0:.54,ease:'power2.inOut',onUpdate:render,overwrite:'auto'});
 host.onpointerdown=e=>{gsap.killTweensOf(pose,'x,y');pt=[e.clientX,e.clientY];host.setPointerCapture(e.pointerId)};
 host.onpointermove=e=>{if(!pt)return;pose.y+=(e.clientX-pt[0])*.012;pose.x=Math.max(-1.25,Math.min(1.25,pose.x+(e.clientY-pt[1])*.01));pt=[e.clientX,e.clientY];render()};
 host.onlostpointercapture=()=>pt=null;
 $('rotate').onclick=()=>tween({y:pose.y+Math.PI/2});
 $('reset').onclick=()=>{expanded=false;$('explode').textContent='Separate parts';tween({x:.35,y:-.57,z:0})};
 $('explode').onclick=()=>{expanded=!expanded;$('explode').textContent=expanded?'Reassemble':'Separate parts';tween({z:expanded?1:0})};
 dispose=()=>{gsap.killTweensOf(pose);ro.disconnect();group.children.forEach(m=>{m.geometry.dispose();m.material.dispose()});renderer.dispose();renderer.forceContextLoss()}
 }catch{if(!host.isConnected)return;host.closest('.model').nextElementSibling.textContent='The interactive model couldn’t load. Here’s the original Blender render.';host.closest('.model').innerHTML='<img src="workshop.jpg" alt="Workbench with the small delivery robot on the right">'}
}
const pages={projects:projectIndex,about,notes,services,hire,demo};
let origin,trail=[],last='';
document.addEventListener('click',e=>{const link=e.target.closest('a[href^="#"]');if(!link)return;
 if(link.dataset.service!==undefined)brief.service=areas[link.dataset.service];
 if(!panel.open){origin=link;const rect=link.getBoundingClientRect();panel.style.transformOrigin=(rect.left+rect.width/2-innerWidth/2)+'px '+(rect.top+rect.height/2-innerHeight/2)+'px'}
 if(link.hash===location.hash&&link.hash){e.preventDefault();route()}
});
function route(){
 const k=location.hash.slice(1),item=Object.hasOwn(extras,k)?extras[k]:Object.hasOwn(projects,k)?[projects[k][0],projects[k][2]]:null;
 dispose();dispose=()=>{};
 if(!item){if(panel.open)panel.close();last='';trail=[];origin?.focus({preventScroll:true});return}
 if(last&&last!==k){if(trail.at(-1)===k)trail.pop();else trail.push(last)}
 last=k;$('back').hidden=!trail.length;$('caption').textContent=item[0];draw($('appIcon'),item[1]);
 content.innerHTML=pages[k]?pages[k]():detail(k);icons(content);
 const fresh=!panel.open;
 if(fresh)panel.showModal();
 if(k==='hire')initHire();if(k==='demo')initDemo();if(k==='robot')model();
 content.scrollTop=0;content.focus({preventScroll:true});tick();
 if(!reduced.matches){gsap.killTweensOf([panel,content]);if(fresh)gsap.fromTo(panel,{scale:.87,opacity:.2},{scale:1,opacity:1,duration:.31,ease:'back.out(1.25)',clearProps:'transform,opacity'});else gsap.fromTo(content,{y:5,opacity:.6},{y:0,opacity:1,duration:.18,clearProps:'transform,opacity'})}
}
function closePanel(){history.replaceState(null,'',location.pathname+location.search);route();tick(260)}
$('back').onclick=()=>{if(trail.length){history.replaceState(null,'','#'+trail.at(-1));route()}};
$('close').onclick=closePanel;panel.oncancel=e=>{e.preventDefault();closePanel()};
panel.onclick=e=>{if(e.target===panel)closePanel()};
window.addEventListener('hashchange',route);route();
// A small depth-buffered renderer for browsers without GPU access.
// Reuse the same Three.js meshes, camera, and layer transforms.
function softwareRenderer(T){
 const canvas=document.createElement('canvas'),context=canvas.getContext('2d');
 let frame,depth,ratio=1;
 const matrix=new T.Matrix4(),proj=new T.Matrix4(),light=new T.Vector3(.6,.88,.7).normalize();
 return {domElement:canvas,setPixelRatio(v){ratio=Math.min(1.55,v)},
 setSize(w,h){canvas.width=Math.round(w*ratio);canvas.height=Math.round(h*ratio);canvas.style.width=w+'px';canvas.style.height=h+'px';frame=context.createImageData(canvas.width,canvas.height);depth=new Float32Array(canvas.width*canvas.height)},
 render(scene,camera){
 if(!frame)return;
 const w=canvas.width,h=canvas.height,data=frame.data;
 data.fill(0);depth.fill(Infinity);
 scene.updateMatrixWorld(true);camera.updateMatrixWorld(true);
 proj.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse);
 scene.traverse(mesh=>{
 if(!mesh.isMesh)return;
 matrix.multiplyMatrices(proj,mesh.matrixWorld);
 const g=mesh.geometry,A=g.attributes.position.array,F=g.index.array,col=mesh.material.color;
 const V=mesh.userData.buffer??=new Float32Array(A.length);
 const v=new T.Vector3(),ab=new T.Vector3(),ac=new T.Vector3();
 for(let t=0;t<A.length;t+=3){
  v.fromArray(A,t).applyMatrix4(matrix);
  V[t]=(v.x+1)*w*.5;V[t+1]=(1-v.y)*h*.5;V[t+2]=v.z
 }
 for(let i=0;i<F.length;i+=3){
  const a=F[i]*3,b=F[i+1]*3,c=F[i+2]*3;
  const x=V[a],y=V[a+1],x1=V[b],y1=V[b+1],x2=V[c],y2=V[c+1];
  const dx=x1-x,dy=y1-y,sx=x2-x,sy=y2-y,d=dx*sy-dy*sx;
  if(d>=-.001)continue;
  const L=Math.max(0,Math.ceil(Math.min(x,x1,x2))),R=Math.min(w-1,Math.floor(Math.max(x,x1,x2))),U=Math.max(0,Math.ceil(Math.min(y,y1,y2))),B=Math.min(h-1,Math.floor(Math.max(y,y1,y2)));
  if(L>R||U>B)continue;
  v.fromArray(A,a);ab.fromArray(A,b).sub(v);ac.fromArray(A,c).sub(v);
  const n=ab.cross(ac).transformDirection(mesh.matrixWorld);
  const power=Math.max(0,n.dot(light)),rim=Math.max(0,n.y*.5-n.x*.85),shine=Math.pow(Math.max(0,n.z*.83+n.y*.43+n.x*.35),18)*45;
  const rgb=[col.r,col.g,col.b].map((val,j)=>Math.sqrt(val*(.48+power*[1.4,1.15,.91][j]+rim*[.2,.5,.85][j]))*255+shine+rim*11);
  for(let py=U;py<=B;py++)for(let px=L;px<=R;px++){
   const u=((px-x)*sy-(py-y)*sx)/d,t=(dx*(py-y)-dy*(px-x))/d;
   if(u<-.00001||t<-.00001||u+t>1.00001)continue;
   const z=V[a+2]+(V[b+2]-V[a+2])*u+(V[c+2]-V[a+2])*t,p=py*w+px;
   if(z>depth[p])continue;
   depth[p]=z;data[p*4]=rgb[0];data[p*4+1]=rgb[1];data[p*4+2]=rgb[2];data[p*4+3]=255;
  }
 }
 });
 context.putImageData(frame,0,0)
 },dispose(){frame=null;depth=null},forceContextLoss(){}}
}
function getRenderer(T){
 const canvas=document.createElement('canvas');
 try{const gl=canvas.getContext('webgl2',{alpha:true,antialias:true});if(gl)return new T.WebGLRenderer({canvas,context:gl,alpha:true,antialias:true})}catch{}
 return softwareRenderer(T)
}
