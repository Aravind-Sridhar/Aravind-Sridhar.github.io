/* Opening demos for the portfolio. index.html shows a different one on each visit.
   Each demo has a stage (its HTML), a note (the line below it) and start($), which runs it.
   To add one, copy an entry here and add its name to ORDER. To retire one, remove its name from ORDER. */
const ORDER=["lamp", "appeals", "layers", "unet", "drift", "rag", "window", "filter", "line", "stack", "atrium"];
const DEMOS={};

/* ==== lamp ==== */
DEMOS['lamp']={stage:"<canvas id=\"scan\" tabindex=\"0\" role=\"application\" aria-label=\"Skin illustration with a movable violet lamp. Arrow keys move the lamp, Enter marks a spot.\"></canvas>\n      <div class=\"panel\"><p id=\"say\" aria-live=\"polite\">Some bacteria glow under violet light. Move the lamp and tap whatever glows. There are 5 patches.</p><button class=\"btn\" id=\"act\" type=\"button\">Show them all</button></div>",
note:"A drawn illustration, not a patient photo or a diagnostic tool. At Adiuvo I built <a href=\"#experience\">computer vision for a clinical imaging product</a>.",
start($){
/* Violet lamp. Two drawings of the same skin: room light, and violet light seen only inside the lamp. */
const H=.86,N=480,M=Math.round(N*H),R=.17;
const SPOTS=[[.34,.33,.05,0],[.66,.27,.036,1],[.585,.55,.062,0],[.27,.6,.034,1],[.79,.62,.04,0]]; /* x, y, size, 0 red or 1 cyan */
const SPECK=[[.45,.45,.017],[.71,.44,.021],[.17,.3,.016],[.45,.72,.018]]; /* ordinary dark marks */
const edge=(s,t)=>s[2]*(1+.2*Math.sin(3*t+s[0]*40)+.12*Math.sin(5*t+s[1]*60)+.06*Math.sin(9*t));
const off=(s,x,y)=>Math.hypot(x-s[0],y-s[1])-edge(s,Math.atan2(y-s[1],x-s[0]));
const make=f=>{const c=document.createElement('canvas');c.width=N;c.height=M;const g=c.getContext('2d'),im=g.createImageData(N,M);let s=9;
  for(let j=0;j<M;j++)for(let i=0;i<N;i++){s=s*16807%2147483647;const p=(j*N+i)*4,v=f(i/N,j/N,s/2147483647-.5);im.data[p]=v[0];im.data[p+1]=v[1];im.data[p+2]=v[2];im.data[p+3]=255}
  g.putImageData(im,0,0);return c};
const mix=(a,b,k)=>a.map((v,i)=>v+(b[i]-v)*k),soft=(d,w)=>1/(1+Math.exp(d/w));
const bed=(x,y)=>{const a=Math.atan2(y-.45,x-.49);return Math.hypot((x-.49)/1.35,y-.45)-.2*(1+.07*Math.sin(3*a+1)+.05*Math.sin(5*a))};
const fold=(x,y)=>Math.sin(x*46+4*Math.sin(y*13))*Math.sin(y*52+4*Math.sin(x*11));
const room=make((x,y,n)=>{const b=bed(x,y);let c=mix([176,122,92],[150,99,74],y);c=c.map(v=>v+fold(x,y)*4+n*9);
  c=mix(c,[196,124,104],soft(b-.035,.014)*.7);c=mix(c,[186,92,84],soft(b,.006));c=mix(c,[205,122,108],soft(b+.09+.02*Math.sin(x*30),.02)*.55);
  SPECK.forEach(s=>c=mix(c,[92,52,44],soft(off(s,x,y),.003)*.75));return c});
const violet=make((x,y,n)=>{const b=bed(x,y);let c=[24,66,74].map(v=>v+fold(x,y)*6+n*12);c=mix(c,[58,112,88],soft(Math.abs(b)-.012,.006)*.6);c=mix(c,[26,22,62],soft(b,.008)*.85);
  SPOTS.forEach(s=>{const d=off(s,x,y),q=s[3]?[70,235,255]:[255,58,72];c=mix(c,q,soft(d-.012,.014)*.5);c=mix(c,q.map(v=>Math.min(255,v+22+n*50)),soft(d,.004)*.9)});return c});
const cv=$('scan'),cx=cv.getContext('2d');
let S=1,lamp=[.3,.36],found=[],miss=[],all=false,down=null;
const line=(s,c,w)=>{cx.beginPath();for(let k=0;k<=60;k++){const t=k/60*6.2832,r=edge(s,t)+.008;cx.lineTo((s[0]+r*Math.cos(t))*S,(s[1]+r*Math.sin(t))*S)}cx.closePath();cx.strokeStyle=c;cx.lineWidth=w;cx.stroke()};
function paint(){
  const h=S*H;cx.drawImage(room,0,0,S,h);
  if(!all){cx.fillStyle='#0a152366';cx.fillRect(0,0,S,h)}
  cx.save();cx.beginPath();
  if(all)cx.rect(0,0,S,h);else{cx.arc(lamp[0]*S,lamp[1]*S,R*S,0,7)}
  cx.clip();cx.drawImage(violet,0,0,S,h);
  if(!all){const g=cx.createRadialGradient(lamp[0]*S,lamp[1]*S,0,lamp[0]*S,lamp[1]*S,R*S);g.addColorStop(0,'#8b5cff22');g.addColorStop(.7,'#5a32d022');g.addColorStop(1,'#1b0f55cc');cx.fillStyle=g;cx.fillRect(0,0,S,h)}
  cx.restore();
  if(!all){cx.strokeStyle='#b9a2ff';cx.lineWidth=3;cx.beginPath();cx.arc(lamp[0]*S,lamp[1]*S,R*S,0,7);cx.stroke();cx.fillStyle='#fff';cx.beginPath();cx.arc(lamp[0]*S,lamp[1]*S,2.5,0,7);cx.fill()}
  (all?SPOTS:found).forEach(s=>{line(s,'#0a1523',5.5);line(s,'#2dd4bf',3)});
  cx.lineCap='round';miss.forEach(([x,y])=>{for(const[c,w]of[['#0a1523',7],['#ff8a73',3.5]]){cx.strokeStyle=c;cx.lineWidth=w;cx.beginPath();cx.moveTo(x*S-7,y*S-7);cx.lineTo(x*S+7,y*S+7);cx.moveTo(x*S+7,y*S-7);cx.lineTo(x*S-7,y*S+7);cx.stroke()}});
}
const say=(a,b,c)=>{const e=$('say');e.textContent=a;if(b){const s=document.createElement('b');s.textContent=b;e.append(s,c||'')}};
const START=$('say').textContent,extra=()=>miss.length?` with ${miss.length} false alarm${miss.length>1?'s':''}`:' with no false alarms';
function finish(){all=true;$('act').textContent='Start again';paint()}
function mark(x,y){
  if(all)return;const s=SPOTS.find(s=>off(s,x,y)<.018);
  if(s){if(!found.includes(s))found.push(s);
    if(found.length===SPOTS.length){say('You found ','all 5'+extra(),'. Red usually comes from porphyrins, cyan from Pseudomonas. A segmentation model learns to outline both.');return finish()}
    say('Found ',found.length+' of 5',s[3]?'. Cyan is typical of Pseudomonas.':'. Many bacteria glow red because they make porphyrins.')}
  else{miss.push([x,y]);say(SPECK.some(s=>off(s,x,y)<.02)?"That dark mark doesn't glow, so it's a false alarm.":'Nothing glows there. Tap the bright red or cyan patches.')}
  paint();
}
const at=e=>{const r=cv.getBoundingClientRect();return[(e.clientX-r.left)/r.width,(e.clientY-r.top)/r.width]};
cv.addEventListener('pointerdown',e=>{if(e.button)return;down=[e.clientX,e.clientY];try{cv.setPointerCapture(e.pointerId)}catch{}});
cv.addEventListener('pointermove',e=>{if(all||e.pointerType!=='mouse'&&!down)return;if(down&&e.pointerType!=='mouse'&&Math.hypot(e.clientX-down[0],e.clientY-down[1])<8&&!down[2])return;if(down)down[2]=Math.hypot(e.clientX-down[0],e.clientY-down[1])>8||down[2];lamp=at(e);paint()});
cv.addEventListener('pointerup',e=>{if(down&&!down[2]){const p=at(e);if(e.pointerType==='mouse')lamp=p;mark(...p)}down=null});
cv.addEventListener('pointercancel',()=>down=null);
cv.addEventListener('keydown',e=>{const d={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[e.key];if(d){e.preventDefault();lamp=[Math.max(0,Math.min(1,lamp[0]+d[0]*.025)),Math.max(0,Math.min(H,lamp[1]+d[1]*.025))];paint()}else if(e.key==='Enter')mark(...lamp)});
$('act').addEventListener('click',()=>{if(all){all=false;found=[];miss=[];lamp=[.3,.36];$('act').textContent='Show them all';say(START);return paint()}say('This is the whole patch under violet light, with each glowing area outlined the way a segmentation model would.');miss=[];finish()});
const fit=()=>{const w=cv.clientWidth,d=Math.min(2,devicePixelRatio||1);if(!w)return;S=w;cv.width=w*d;cv.height=w*H*d;cx.setTransform(d,0,0,d,0,0);paint()};
const ro=new ResizeObserver(fit);ro.observe(cv);
}};

/* ==== appeals ==== */
DEMOS['appeals']={stage:"<canvas id=\"scan\" tabindex=\"0\" role=\"slider\" aria-label=\"Appeal cut-off\" aria-valuemin=\"0\" aria-valuemax=\"100\" aria-valuenow=\"60\"></canvas>\n      <div class=\"panel\"><p id=\"say\" aria-live=\"polite\"></p><button class=\"btn\" id=\"act\" type=\"button\">Show the best line</button></div>",
note:"Made-up claims, not athenahealth data. The appeals system I built there helps automate <a href=\"#experience\">~200K appeals a month</a>.",
start($){
/* Cut-off game. Each column holds denied claims with the same predicted chance of winning. */
const H=.86,B=20,COUNT=[8,11,13,12,10,9,8,7,6,6,5,5,6,7,9,10,9,8,6,4];
const ROUNDS=[[100,300],[50,500],[200,300]]; /* cost of an appeal, money back from a win */
let seed=11,round=0,cutAt=12,open=false,drag=false,touched=false,S=1;
const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;
let cols=[];
const deal=()=>cols=COUNT.map((n,i)=>{const w=Math.round(n*(i+.5)/B),a=Array.from({length:n},(_,k)=>k<w);for(let k=n-1;k>0;k--){const j=Math.floor(rnd()*(k+1));[a[k],a[j]]=[a[j],a[k]]}return a});
const tally=c=>{let n=0,w=0;cols.forEach((a,i)=>{if(i>=c){n+=a.length;w+=a.filter(Boolean).length}});const[k,p]=ROUNDS[round];return{n,w,net:w*p-n*k}};
const bestCut=()=>{let b=0;for(let c=1;c<=B;c++)if(tally(c).net>tally(b).net)b=c;return b};
const usd=n=>(n<0?'-$':'$')+Math.abs(n).toLocaleString('en-US');
const cv=$('scan'),cx=cv.getContext('2d');
const X=c=>S*(.06+.88*c/B);
function paint(){
  const h=S*H,base=h*.86,bw=S*.88/B,r=Math.min(bw*.42,(base-h*.2)/27),x=X(cutAt),fs=S<440?14:17;
  cx.fillStyle='#071019';cx.fillRect(0,0,S,h);
  cx.fillStyle='#12324a';cx.fillRect(x,0,S-x,base+r);
  cx.font=`600 ${fs}px "Red Hat Text",sans-serif`;cx.textBaseline='middle';
  cols.forEach((a,i)=>a.forEach((w,k)=>{
    const inn=i>=cutAt;cx.beginPath();cx.arc(X(i)+bw/2,base-r-k*r*2.15,r*.92,0,7);
    cx.fillStyle=open?(w?'#2dd4bf':'#ff8a73'):inn?'#dcebf2':'#4a657c';cx.globalAlpha=open&&!inn?.38:1;cx.fill()}));
  cx.globalAlpha=1;
  if(open){const b=X(bestCut());cx.setLineDash([6,6]);cx.strokeStyle='#2dd4bf';cx.lineWidth=2.5;cx.beginPath();cx.moveTo(b,h*.13);cx.lineTo(b,base+r);cx.stroke();cx.setLineDash([]);
    cx.fillStyle='#2dd4bf';const L=x>b&&b>S*.25||b>S*.75;cx.textAlign=L?'right':'left';cx.fillText('Best line',b+(L?-8:8),h*.155)}
  cx.strokeStyle='#ff8a73';cx.lineWidth=3.5;cx.beginPath();cx.moveTo(x,0);cx.lineTo(x,base+r);cx.stroke();
  cx.fillStyle='#ff8a73';cx.beginPath();cx.arc(x,h*.42,17,0,7);cx.fill();
  cx.strokeStyle='#0a1523';cx.lineWidth=2.5;cx.lineCap=cx.lineJoin='round';
  for(const d of[-1,1]){cx.beginPath();cx.moveTo(x+d*4,h*.42-5);cx.lineTo(x+d*9,h*.42);cx.lineTo(x+d*4,h*.42+5);cx.stroke()}
  cx.fillStyle='#eef5f7';
  if(x<S*.86){cx.textAlign='right';cx.fillText('Appeal',S-14,h*.065)}
  if(x>S*.18){cx.textAlign='left';cx.fillText('Leave',14,h*.065)}
  cx.fillStyle='#a9bccb';cx.textAlign='left';cx.fillText('Unlikely to win',14,h*.94);cx.textAlign='right';cx.fillText('Likely to win',S-14,h*.94);
  cv.setAttribute('aria-valuenow',cutAt*5);cv.setAttribute('aria-valuetext','Appeal claims with at least a '+cutAt*5+'% chance of winning');
}
const fit=()=>{const w=cv.clientWidth,d=Math.min(2,devicePixelRatio||1);if(!w)return;S=w;cv.width=w*d;cv.height=w*H*d;cx.setTransform(d,0,0,d,0,0);paint()};
const say=(a,b,c)=>{const e=$('say');e.textContent=a;if(b){const s=document.createElement('b');s.textContent=b;e.append(s,c||'')}};
const intro=()=>{const[k,p]=ROUNDS[round];say(`Each dot is a denied claim. An appeal costs $${k} and a win brings back $${p}. Drag the line to choose which ones to appeal.`)};
function reveal(){
  open=true;$('act').textContent='New round';const[k,p]=ROUNDS[round],b=tally(bestCut()).net,m=tally(cutAt).net,s=Math.max(0,Math.round(100*m/b)),be=Math.round(100*k/p);
  if(touched)say('You recovered '+usd(m)+', ',s+'% of the best possible',s>=98?`. Spot on: appeal anything above about a ${be}% chance.`:`. An appeal pays for itself above about a ${be}% chance of winning.`);
  else say('The best line recovers ',usd(b),`. An appeal pays for itself above about a ${be}% chance of winning.`);
  paint();
}
const move=c=>{cutAt=Math.max(0,Math.min(B,c));touched=true;const t=tally(cutAt);say(`Appealing ${t.n} claims for ${usd(t.n*ROUNDS[round][0])}.`);paint()};
const at=e=>{const r=cv.getBoundingClientRect();return Math.round(((e.clientX-r.left)/r.width-.06)/.88*B)};
cv.addEventListener('pointerdown',e=>{if(e.button||open)return;drag=true;try{cv.setPointerCapture(e.pointerId)}catch{}move(at(e))});
cv.addEventListener('pointermove',e=>{if(drag)move(at(e))});
cv.addEventListener('pointerup',()=>{if(drag){drag=false;reveal()}});
cv.addEventListener('pointercancel',()=>{drag=false});
cv.addEventListener('keydown',e=>{if(open)return;const d={ArrowLeft:-1,ArrowDown:-1,ArrowRight:1,ArrowUp:1}[e.key];if(d){e.preventDefault();move(cutAt+d)}else if(e.key==='Enter')reveal()});
$('act').addEventListener('click',()=>{if(!open){cutAt=bestCut();touched=false;return reveal()}round=(round+1)%ROUNDS.length;open=touched=false;cutAt=12;deal();$('act').textContent='Show the best line';intro();paint()});
deal();intro();const ro=new ResizeObserver(fit);ro.observe(cv);document.fonts?.ready.then(paint);
}};

/* ==== layers ==== */
DEMOS['layers']={stage:"<canvas id=\"scan\" role=\"img\" aria-label=\"A picture built up from a few layers\"></canvas>\n      <div class=\"picks\" id=\"picks\"></div>\n      <div class=\"panel\"><p id=\"say\" aria-live=\"polite\">This picture is stored as layers, most important first. You can see just one. What is it?</p><button class=\"btn\" id=\"act\" type=\"button\">Add a layer</button></div>",
note:"Real low-rank approximation, running in your browser. QLoRA uses the same idea to fine-tune LLMs cheaply, and I've used it in <a href=\"#experience\">experiments at athenahealth</a>.",
start($){
/* Low-rank game: a 64x64 picture split into rank-one layers by power iteration (SVD). */
const H=.7,N=64,cv=$('scan'),cx=cv.getContext('2d');
const DRAW={
Bone:c=>{c.translate(32,32);c.rotate(-.7);c.fillRect(-17,-5,34,10);for(const[x,y]of[[-18,-6],[-18,6],[18,-6],[18,6]]){c.beginPath();c.arc(x,y,7.5,0,7);c.fill()}},
Heart:c=>{c.beginPath();c.moveTo(32,55);c.bezierCurveTo(-4,30,10,6,24,10);c.quadraticCurveTo(30,12,32,20);c.quadraticCurveTo(34,12,40,10);c.bezierCurveTo(54,6,68,30,32,55);c.fill()},
Eye:c=>{c.beginPath();c.moveTo(4,32);c.quadraticCurveTo(32,4,60,32);c.quadraticCurveTo(32,60,4,32);c.fill();c.fillStyle='#000';c.beginPath();c.arc(32,32,11,0,7);c.fill();c.fillStyle='#fff';c.beginPath();c.arc(32,32,5,0,7);c.fill()},
Tooth:c=>{c.beginPath();c.moveTo(14,16);c.bezierCurveTo(22,6,28,14,32,14);c.bezierCurveTo(36,14,42,6,50,16);c.bezierCurveTo(56,28,47,36,45,56);c.bezierCurveTo(40,60,39,40,32,40);c.bezierCurveTo(25,40,24,60,19,56);c.bezierCurveTo(17,36,8,28,14,16);c.fill()},
Pill:c=>{c.translate(32,32);c.rotate(.75);c.beginPath();c.arc(-13,0,11,1.57,4.713);c.arc(13,0,11,-1.57,1.57);c.fill();c.fillStyle='#777';c.beginPath();c.moveTo(0,-11);c.arc(13,0,11,-1.57,1.57);c.lineTo(0,11);c.fill()},
Hand:c=>{c.lineCap='round';c.strokeStyle='#fff';c.lineWidth=7.5;for(const[a,b,x,y]of[[24,40,15,16],[30,38,27,9],[36,38,38,9],[41,41,49,17],[24,48,9,36]]){c.beginPath();c.moveTo(a,b);c.lineTo(x,y);c.stroke()}c.beginPath();c.ellipse(32,46,13.5,13,0,0,7);c.fill()}};
const NAMES=Object.keys(DRAW),TURN=['Bone','Eye','Tooth','Hand','Pill','Heart'];
const svd=name=>{const c=document.createElement('canvas');c.width=c.height=N;const g=c.getContext('2d',{willReadFrequently:true});g.fillStyle='#000';g.fillRect(0,0,N,N);g.fillStyle='#fff';DRAW[name](g);const d=g.getImageData(0,0,N,N).data,A=Float64Array.from({length:N*N},(_,i)=>d[i*4]/255),out=[];
  for(let k=0;k<16;k++){let v=Float64Array.from({length:N},(_,i)=>1+Math.sin(i*(k+1)*.37)),u=new Float64Array(N),s=0;
    for(let t=0;t<60;t++){u.fill(0);for(let i=0;i<N;i++)for(let j=0;j<N;j++)u[i]+=A[i*N+j]*v[j];let q=Math.hypot(...u)||1;u=u.map(e=>e/q);v=new Float64Array(N);for(let i=0;i<N;i++)for(let j=0;j<N;j++)v[j]+=A[i*N+j]*u[i];s=Math.hypot(...v)||1;v=v.map(e=>e/s)}
    const L=new Float64Array(N*N);for(let i=0;i<N;i++)for(let j=0;j<N;j++)A[i*N+j]-=L[i*N+j]=s*u[i]*v[j];out.push(L)}return out};
const tile=(a,sign)=>{const c=document.createElement('canvas');c.width=c.height=N;const g=c.getContext('2d'),im=g.createImageData(N,N);let m=1;if(sign)m=a.reduce((p,q)=>Math.max(p,Math.abs(q)),.01);
  a.forEach((v,i)=>{const t=Math.max(0,Math.min(1,sign?Math.abs(v)/m:v)),q=sign?(v>0?[45,212,191]:[255,138,115]):[226,240,247],b=[13,30,46];for(let k=0;k<3;k++)im.data[i*4+k]=b[k]+(q[k]-b[k])*t;im.data[i*4+3]=255});g.putImageData(im,0,0);return c};
let S=1,turn=0,L,r,won,wrong,opts;
function paint(){const h=S*H,z=S*.62,fs=S<440?14:16;cx.fillStyle='#071019';cx.fillRect(0,0,S,h);cx.imageSmoothingEnabled=false;
  const a=new Float64Array(N*N);for(let k=0;k<r;k++)L[k].forEach((v,i)=>a[i]+=v);cx.drawImage(tile(a),S*.04,S*.04,z,z);
  cx.font=`600 ${fs}px "Red Hat Text",sans-serif`;cx.fillStyle='#a9bccb';cx.textBaseline='top';cx.fillText('Layers used',S*.7,S*.045);
  const w=S*.12;for(let k=0;k<8;k++){const x=S*(.7+(k%2)*.137),y=S*.045+fs*1.6+Math.floor(k/2)*w*1.13;if(k<r)cx.drawImage(tile(L[k],true),x,y,w,w);else{cx.strokeStyle='#29435a';cx.lineWidth=2;cx.strokeRect(x+1,y+1,w-2,w-2)}}}
const say=(a,b,c)=>{const e=$('say');e.textContent=a;if(b){const s=document.createElement('b');s.textContent=b;e.append(s,c||'')}};
const START=$('say').textContent;
function deal(first){const n=TURN[turn%6];L=svd(n);r=1;won=false;wrong=0;const i=NAMES.indexOf(n);opts=[0,1,2,3].map(k=>NAMES[(i+k*(turn%2?1:5))%6]).sort();$('picks').innerHTML='';
  opts.forEach(o=>{const b=document.createElement('button');b.type='button';b.textContent=o;b.addEventListener('click',()=>guess(b,o,n));$('picks').append(b)});$('act').textContent='Add a layer';say(first?START:'New picture, one layer. What is it?')}
function guess(b,o,n){if(won)return;if(o===n){won=true;b.className='yes';const k=r;r=8;say(wrong?'Yes, ':'Right first time, ',`with ${k} of 64 layers`,`. That is about ${Math.round(k*3.125)}% of the original numbers. Here it is with 8.`);$('act').textContent='Next picture'}else{wrong++;b.className='bad';say(`Not a ${o.toLowerCase()}. Add a layer or guess again.`)}paint()}
$('act').addEventListener('click',()=>{if(won){turn++;deal()}else if(r<8){r++;say(`${r} layers of 64. What is it?`);if(r===8)$('act').textContent='Tell me'}else{won=true;[...$('picks').children].find(b=>b.textContent===TURN[turn%6]).className='yes';say("It's this one. Even 8 of 64 layers keep most of a picture.");$('act').textContent='Next picture'}paint()});
deal(true);
const fit=()=>{const w=cv.clientWidth,d=Math.min(2,devicePixelRatio||1);if(!w)return;S=w;cv.width=w*d;cv.height=w*H*d;cx.setTransform(d,0,0,d,0,0);paint()};
const ro=new ResizeObserver(fit);ro.observe(cv);document.fonts?.ready.then(()=>cv.isConnected&&paint());
}};

/* ==== unet ==== */
DEMOS['unet']={stage:"<div class=\"net\" id=\"net2\"><canvas id=\"scan\" role=\"img\" aria-label=\"U-Net diagram: the image shrinks down the left side and is rebuilt up the right side\"></canvas></div>\n      <div class=\"panel\"><p id=\"say\" aria-live=\"polite\"></p><button class=\"btn\" id=\"act\" type=\"button\">Show the best pair</button></div>",
note:"Simplified: an image pyramid stands in for the trained layers, on a drawn image. I used U-Nets for segmentation at <a href=\"#experience\">Adiuvo</a> and on <a href=\"https://github.com/Aravind-Sridhar/Atrium_Segmentation\">cardiac MRI</a>.",
start($){
/* U-Net wiring. Encoder = repeated downsampling; each skip adds back the detail lost at that size. */
const N=96,LV=4,SP=[[.36,.4,.17],[.6,.52,.13],[.42,.66,.1],[.7,.27,.055],[.2,.66,.045],[.78,.72,.05]];
const truth=new Float32Array(N*N),img=new Float32Array(N*N);let sd=21;
for(let j=0;j<N;j++)for(let i=0;i<N;i++){const x=i/N,y=j/N;let d=1;for(const s of SP){const t=Math.atan2(y-s[1],x-s[0]);d=Math.min(d,Math.hypot(x-s[0],y-s[1])-s[2]*(1+.16*Math.sin(5*t+s[0]*30)+.12*Math.sin(8*t+s[1]*20)))}
  sd=sd*16807%2147483647;const n=sd/2147483647-.5;truth[j*N+i]=d<0?1:0;img[j*N+i]=(d<0?.8:.2)+n*.52+.05*Math.sin(x*21)*Math.sin(y*17)}
const down=(a,n)=>{const m=n/2,o=new Float32Array(m*m);for(let y=0;y<m;y++)for(let x=0;x<m;x++)o[y*m+x]=(a[2*y*n+2*x]+a[2*y*n+2*x+1]+a[(2*y+1)*n+2*x]+a[(2*y+1)*n+2*x+1])/4;return o};
const up=(a,n)=>{const m=n*2,o=new Float32Array(m*m),c=v=>Math.max(0,Math.min(n-1,v));for(let y=0;y<m;y++)for(let x=0;x<m;x++){const u=(x-.5)/2,v=(y-.5)/2,i=Math.floor(u),j=Math.floor(v),p=u-i,q=v-j;o[y*m+x]=(a[c(j)*n+c(i)]*(1-p)+a[c(j)*n+c(i+1)]*p)*(1-q)+(a[c(j+1)*n+c(i)]*(1-p)+a[c(j+1)*n+c(i+1)]*p)*q}return o};
const enc=[img];for(let k=0;k<LV;k++)enc.push(down(enc[k],N>>k));
const run=on=>{const dec=[];dec[LV]=enc[LV];for(let k=LV-1;k>=0;k--){const u=up(dec[k+1],N>>(k+1));if(on.includes(k)){const lost=up(enc[k+1],N>>(k+1));for(let i=0;i<u.length;i++)u[i]+=enc[k][i]-lost[i]}dec[k]=u}
  let a=0,b=0,c=0;dec[0].forEach((v,i)=>{const p=v>.5;a+=p;b+=truth[i];c+=p&&truth[i]});return{dec,dice:Math.round(200*c/(a+b))}};
let best=[0,1];for(let a=0;a<LV;a++)for(let b=a+1;b<LV;b++)if(run([a,b]).dice>run(best).dice)best=[a,b];
const pic=(a,n,mask)=>{const c=document.createElement('canvas');c.width=c.height=n;const g=c.getContext('2d'),im=g.createImageData(n,n);
  a.forEach((v,i)=>{const t=Math.max(0,Math.min(1,v)),q=mask&&v>.5?[45,212,191]:t<.5?[18+t*2*150,16+t*2*30,58+t*2*50]:[168+(t-.5)*174,46+(t-.5)*220,108-(t-.5)*20];for(let k=0;k<3;k++)im.data[i*4+k]=q[k];im.data[i*4+3]=255});g.putImageData(im,0,0);return c};
const E=enc.map((a,k)=>pic(a,N>>k));
/* tile size and top edge for each level, as a share of the width */
const T=[[.335,.03],[.2,.395],[.14,.625],[.1,.795],[.085,.9]];
const cv=$('scan'),cx=cv.getContext('2d');let S=1,on=[],show=run([]),shown=false;
const say=(a,b,c)=>{const e=$('say');e.textContent=a;if(b){const s=document.createElement('b');s.textContent=b;e.append(s,c||'')}};
const btn=Array.from({length:LV},(_,k)=>{const b=document.createElement('button');b.type='button';b.textContent='Skip '+(k+1);b.style.top=(T[k][1]+T[k][0]/2)*100+'%';b.addEventListener('click',()=>pick(k));$('net2').append(b);return b});
function paint(){
  cx.fillStyle='#071019';cx.fillRect(0,0,S,S);cx.imageSmoothingEnabled=false;
  const X=[.205,.795],fs=S<440?14:16;
  const arrow=(x0,y0,x1,y1)=>{const a=Math.atan2(y1-y0,x1-x0);cx.strokeStyle='#5d87a6';cx.lineWidth=2.5;cx.lineCap='round';cx.setLineDash([]);cx.beginPath();cx.moveTo(x0,y0);cx.lineTo(x1,y1);cx.moveTo(x1-8*Math.cos(a-.5),y1-8*Math.sin(a-.5));cx.lineTo(x1,y1);cx.lineTo(x1-8*Math.cos(a+.5),y1-8*Math.sin(a+.5));cx.stroke()};
  for(let k=0;k<LV;k++){const[s,t]=T[k],y=(t+s/2)*S;cx.beginPath();cx.moveTo((X[0]+s/2+.012)*S,y);cx.lineTo((X[1]-s/2-.012)*S,y);cx.setLineDash(on.includes(k)?[]:[3,8]);cx.strokeStyle=on.includes(k)?'#2dd4bf':'#3d6a8d';cx.lineWidth=on.includes(k)?5:2.5;cx.stroke();cx.setLineDash([]);
    if(k<LV-1){const a=(t+s+.005)*S,b=(T[k+1][1]-.005)*S;arrow(X[0]*S,a,X[0]*S,b);arrow(X[1]*S,b,X[1]*S,a)}}
  const by=(T[LV][1]+T[LV][0]/2)*S,sy=(T[3][1]+T[3][0]+.006)*S;arrow(X[0]*S,sy,(.5-.055)*S,by);arrow((.5+.055)*S,by,X[1]*S,sy);
  const tile=(c,x,[s,t])=>{cx.drawImage(c,(x-s/2)*S,t*S,s*S,s*S)};
  for(let k=0;k<LV;k++){tile(E[k],X[0],T[k]);tile(pic(show.dec[k],N>>k,k===0),X[1],T[k])}tile(E[LV],.5,T[LV]);
  cx.font=`600 ${fs}px "Red Hat Text",sans-serif`;cx.fillStyle='#fff';cx.shadowColor='#000';cx.shadowBlur=6;cx.textBaseline='top';cx.fillText('Image',(X[0]-T[0][0]/2+.02)*S,(T[0][1]+.018)*S);cx.fillText('Mask',(X[1]-T[0][0]/2+.02)*S,(T[0][1]+.018)*S);cx.shadowBlur=0;
  btn.forEach((b,k)=>b.setAttribute('aria-pressed',on.includes(k)));
}
function words(){
  const d=show.dice,B=run(best).dice;
  if(!on.length)say('Shrinking an image loses its detail. Skip connections carry it across. You can afford two: which give the best mask? Dice now: ',d+'%','.');
  else if(on.length===1)say('Dice score: ',d+'%','. Pick one more.');
  else if(d>=B)say('Dice score: ',d+'%','. Best pair: enough detail for a sharp edge, without the raw noise.');
  else say('Dice score: ',d+'%',(on.includes(0)?'. Skip 1 has the finest detail, but also the most noise.':`. The best pair reaches ${B}%.`)+' Tap one to swap it out.');
  $('act').textContent=on.length===2&&d>=B?'Start again':'Show the best pair';
}
const set=a=>{on=a;show=run(on);words();paint()};
const pick=k=>on.includes(k)?set(on.filter(i=>i!==k)):on.length<2?set([...on,k]):set([on[1],k]);
$('act').addEventListener('click',()=>set(on.length===2&&show.dice>=run(best).dice?[]:[...best]));
const fit=()=>{const w=cv.clientWidth,d=Math.min(2,devicePixelRatio||1);if(!w)return;S=w;cv.width=cv.height=w*d;cx.setTransform(d,0,0,d,0,0);paint()};
set([]);const ro=new ResizeObserver(fit);ro.observe(cv);document.fonts?.ready.then(paint);
}};

/* ==== drift ==== */
DEMOS['drift']={stage:"<canvas id=\"scan\" role=\"img\" aria-label=\"Chart of a model's live input readings\"></canvas>\n      <div class=\"panel\"><p id=\"say\" aria-live=\"polite\">This is a live model input. At some point it starts to drift. Press the button as soon as you notice, and see if you beat the monitor.</p><button class=\"btn\" id=\"act\" type=\"button\">Start</button></div>",
note:"Simulated readings and a real CUSUM detector, running in your browser. Monitoring is part of the <a href=\"#experience\">ML pipelines I've built</a>.",
start($){
/* Drift game. A CUSUM detector watches the same readings as the visitor. */
const H=.72,MAX=230,SHOW=90,cv=$('scan'),cx=cv.getContext('2d');let S=1,x=[],from=0,bot=-1,you=-1,sum=0,state='idle',timer=0;
const gauss=()=>Math.sqrt(-2*Math.log(1-Math.random()))*Math.cos(6.2832*Math.random());
const text=(s,a,b,c,al='left')=>{cx.font=`600 ${S<440?14:16}px "Red Hat Text",sans-serif`;cx.fillStyle=c;cx.textAlign=al;cx.textBaseline='middle';cx.fillText(s,a,b)};
function paint(){const h=S*H,done=state==='done',n=x.length,span=done?Math.max(n,SHOW):SHOW,a=done?0:Math.max(0,n-SHOW),X=i=>S*(.04+.92*(i-a)/(span-1)),Y=v=>h*(.62-v*.085);
  cx.fillStyle='#071019';cx.fillRect(0,0,S,h);cx.fillStyle='#12324a';cx.fillRect(0,Y(2),S,Y(-2)-Y(2));text('Normal range',S*.04,Y(-2)+16,'#a9bccb');
  if(done&&from<n){cx.fillStyle='#ff8a7333';cx.fillRect(X(from),0,S-X(from),h);const r=X(from)>S*.6;text('Drift begins',X(from)+(r?-8:8),h*.93,'#ff8a73',r?'right':'left')}
  cx.lineWidth=done?1.6:2.4;cx.lineJoin='round';cx.strokeStyle='#dcebf2';cx.beginPath();for(let i=a;i<n;i++)cx.lineTo(X(i),Y(x[i]));cx.stroke();
  if(n&&!done){cx.fillStyle='#fff';cx.beginPath();cx.arc(X(n-1),Y(x[n-1]),5,0,7);cx.fill()}
  if(done)[[bot,'Monitor','#2dd4bf',.07],[you,'You','#ff8a73',.15]].forEach(([i,t,c,y])=>{if(i<0)return;cx.strokeStyle=c;cx.lineWidth=3;cx.beginPath();cx.moveTo(X(i),h*y);cx.lineTo(X(i),h);cx.stroke();const r=X(i)>S*.6;text(t,X(i)+(r?-8:8),h*y+4,c,r?'right':'left')})}
const say=(a,b,c)=>{const e=$('say');e.textContent=a;if(b){const s=document.createElement('b');s.textContent=b;e.append(s,c||'')}};
const next=()=>{const i=x.length,m=Math.max(0,Math.min(1,(i-from)/40))*2.6,v=gauss()*.9+m;x.push(v);sum=Math.max(0,sum+v-.75);if(bot<0&&sum>5.5)bot=i};
const seedRun=()=>{x=[];from=70+Math.floor(Math.random()*110);bot=you=-1;sum=0;for(let k=0;k<45;k++)next();if(bot>=0)seedRun()};
function stop(){clearInterval(timer);timer=0;while(bot<0&&x.length<400)next();state='done';const late=n=>`${n} reading${n===1?'':'s'}`;$('act').textContent='Play again';
  const b=bot<from?'The monitor raised a false alarm too.':`The monitor took ${late(bot-from)}.`;
  if(you<0)say('Time is up. ',b,' Slow drift is easy to miss by eye.');
  else if(you<from)say('False alarm',`: the drift began ${late(from-you)} later`,'. '+b);
  else say('You took ',late(you-from),'. '+b+(bot>=from&&you<=bot?' You win this one.':' It adds up small shifts, so it often wins on slow drift.'));paint()}
$('act').addEventListener('click',()=>{if(state==='run'){you=x.length-1;return stop()}seedRun();state='run';say('Watching the readings. Press when you think the average has moved.');$('act').textContent="It's drifting";paint();
  timer=setInterval(()=>{if(!cv.isConnected)return clearInterval(timer);next();if(x.length>=MAX)stop();else paint()},85)});
seedRun();
const fit=()=>{const w=cv.clientWidth,d=Math.min(2,devicePixelRatio||1);if(!w)return;S=w;cv.width=w*d;cv.height=w*H*d;cx.setTransform(d,0,0,d,0,0);paint()};
const ro=new ResizeObserver(fit);ro.observe(cv);document.fonts?.ready.then(()=>cv.isConnected&&paint());
}};

/* ==== rag ==== */
DEMOS['rag']={stage:"<div class=\"map\" id=\"map\"><svg id=\"wires\" viewBox=\"0 0 100 106\" preserveAspectRatio=\"none\" aria-hidden=\"true\"></svg><div class=\"ask\" id=\"ask\">Has he worked with medical images?</div></div>\n      <div class=\"panel\"><p id=\"say\" aria-live=\"polite\">You're the retriever. Pick the three passages that answer the question.</p><button class=\"btn\" id=\"act\" type=\"button\">Show the answer</button></div>",
note:"Placed by hand, no live model here. I built <a href=\"#experience\">production RAG systems</a> with retrieval, embeddings and reranking.",
start($){
/* Retriever game. Passages come from the experience section; x and y are percentages of the map. */
const P=[['Atrium U‑Net','a U-Net that segments the left atrium in cardiac MRI'],['RAG chatbot','a production RAG chatbot with reranking'],['Training pipelines','training and deployment pipelines on AWS and GCP'],
['QLoRA and DSPy','QLoRA fine-tuning and DSPy prompt experiments'],['80% lower latency','inference latency cut by 80%'],['FDA 510(k) device','computer vision work on an FDA 510(k)-cleared product'],
['CI/CD and monitoring','CI/CD and monitoring for models in production'],['M.Tech, imaging','an M.Tech in Medical Imaging and Informatics'],['Medical coding fixes','LLMs and RAG that correct medical codes']];
const XY=[[17,31],[50,33],[83,31.5],[18,57.5],[51,59.5],[83,58],[17,84],[50,86],[83,84.5]];
const Q=[['Has he worked with medical images?',[0,5,7]],['What has he done with LLMs?',[1,3,8]],['How does he deploy and speed up models?',[2,4,6]]];
let q=0,picks=[],done=false;
P.forEach(([t],i)=>{const b=document.createElement('button');b.type='button';b.textContent=t;b.style.left=XY[i][0]+'%';b.style.top=XY[i][1]+'%';b.addEventListener('click',()=>pick(i));$('map').append(b)});
const nodes=[...$('map').querySelectorAll('button')];
let st='';for(let k=0,s=5;k<90;k++){s=s*16807%2147483647;const x=s%1000/10;s=s*16807%2147483647;st+=`<circle cx="${x}" cy="${18+s%800/10}" r=".28" fill="#6f93ad"/>`}
const say=(a,b,c)=>{const e=$('say');e.textContent=a;if(b){const s=document.createElement('b');s.textContent=b;e.append(s,c||'')}};
const list=a=>a.length<2?a.join(''):a.slice(0,-1).join(', ')+' and '+a.at(-1);
function draw(){
  const good=Q[q][1];
  $('wires').innerHTML=st+(done?[...new Set([...good,...picks])]:picks).map(i=>`<path d="M50 14Q${(50+XY[i][0])/2} ${XY[i][1]*.45+8} ${XY[i][0]} ${XY[i][1]*1.06}" fill="none" vector-effect="non-scaling-stroke" stroke-width="3" stroke="${done&&good.includes(i)?'#2dd4bf':'#ff8a73'}"/>`).join('');
  nodes.forEach((b,i)=>{b.setAttribute('aria-pressed',picks.includes(i));b.className=!done?'':good.includes(i)?'yes':picks.includes(i)?'wrong':'no'});
  $('ask').textContent=Q[q][0];
}
function finish(show){
  done=true;const good=Q[q][1],hit=picks.filter(i=>good.includes(i)).length;
  if(show)say('Yes: '+list(good.map(i=>P[i][1]))+'.');
  else say('Recall: ',hit+' of 3',hit===3?'. Grounded answer: '+list(good.map(i=>P[i][1]))+'.':'. The teal ones hold the answer. With the wrong passages, an LLM starts guessing.');
  $('act').textContent='Next question';draw();
}
function pick(i){if(done)return;picks=picks.includes(i)?picks.filter(k=>k!==i):[...picks,i];if(picks.length===3)return finish();say(picks.length?`${3-picks.length} more to pick.`:'Pick three passages that answer the question.');draw()}
$('act').addEventListener('click',()=>{if(!done){picks=[];return finish(true)}q=(q+1)%Q.length;picks=[];done=false;$('act').textContent='Show the answer';say('New question, same passages. Pick three.');draw()});
draw();
}};

/* ==== window ==== */
DEMOS['window']={stage:"<canvas id=\"scan\" role=\"img\" aria-label=\"Drawn cross-section of a chest, like a CT slice\"></canvas>\n      <div class=\"dials\"><label>Level <output id=\"lo\"></output><input id=\"lev\" type=\"range\" min=\"-1000\" max=\"400\" step=\"20\" value=\"40\"></label><label>Width <output id=\"wo\"></output><input id=\"wid\" type=\"range\" min=\"100\" max=\"2000\" step=\"50\" value=\"400\"></label></div>\n      <div class=\"panel\"><p id=\"say\" aria-live=\"polite\">A small nodule is hiding in one of the lungs. Move the sliders until the lungs show detail, then tap it.</p><button class=\"btn\" id=\"act\" type=\"button\">Show me</button></div>",
note:"A drawn illustration, not a patient scan or a diagnostic tool. I also built a <a href=\"https://github.com/Aravind-Sridhar/Lung_Tumor_Classification\">lung tumor classifier</a> for real CT.",
start($){
/* CT windowing: every pixel holds a density in Hounsfield units; level and width choose which densities you can see. */
const H=.8,N=300,M=N*H,hu=new Float32Array(N*M),NOD=[.735,.5,.021];let sd=17;
const rnd=()=>(sd=sd*16807%2147483647)/2147483647,ell=(x,y,a,b,r,s,t=0)=>{const c=Math.cos(t),q=Math.sin(t),u=((x-a)*c+(y-b)*q)/r,v=((y-b)*c-(x-a)*q)/s;return(Math.hypot(u,v)-1)*Math.min(r,s)};
const mix=(v,d,to,w=.0025)=>v+(to-v)/(1+Math.exp(d/w));
const seg=(x,y,a)=>{const dx=a[2]-a[0],dy=a[3]-a[1],t=Math.max(0,Math.min(1,((x-a[0])*dx+(y-a[1])*dy)/(dx*dx+dy*dy)));return Math.hypot(x-a[0]-t*dx,y-a[1]-t*dy)-a[4]*(1-t*.6)};
const ves=[];for(const[hx,hy,dir]of[[.375,.4,-1],[.625,.4,1]])for(let k=0;k<7;k++){const a=-1.35+k*.45,l=.09+rnd()*.07,x=hx+dir*Math.cos(a)*l,y=hy+Math.sin(a)*l*1.25;ves.push([hx,hy,x,y,.0085]);for(const q of[-.5,.45]){const m=.05+rnd()*.045;ves.push([x,y,x+dir*Math.cos(a+q)*m,y+Math.sin(a+q)*m*1.2,.0045])}}
const inR=(x,y)=>ell(x,y,.29,.41,.145,.245,.1),inL=(x,y)=>ell(x,y,.715,.41,.14,.24,-.1);
for(let j=0;j<M;j++)for(let i=0;i<N;i++){const x=i/N,y=j/N;let v=-1000;
  v=mix(v,ell(x,y,.5,.405,.465,.355),-100);v=mix(v,ell(x,y,.5,.405,.44,.327),45);
  for(let k=0;k<12;k++){const a=k/12*6.2832+.26;v=mix(v,ell(x,y,.5+.405*Math.cos(a),.405+.295*Math.sin(a),.034,.0105,a+1.57+.15*Math.sin(2*a)),480)}
  const lung=Math.min(inR(x,y),inL(x,y)),was=v;v=mix(v,lung,-860);
  if(lung<0){for(const s of ves)v=mix(v,seg(x,y,s),-260,.0015);v=mix(v,ell(x,y,NOD[0],NOD[1],NOD[2],NOD[2]*.93),-240,.0018)}
  v=mix(v,ell(x,y,.55,.36,.1,.115,-.5),60);v=mix(v,ell(x,y,.47,.3,.05,.06),75);v=mix(v,ell(x,y,.5,.61,.055,.045),420);v=mix(v,ell(x,y,.5,.67,.022,.018),20);v=mix(v,ell(x,y,.575,.55,.027,.027),70);v=mix(v,ell(x,y,.485,.43,.017,.017),-990);
  hu[j*N+i]=v+(rnd()+rnd()-1)*32}
const cv=$('scan'),cx=cv.getContext('2d'),pic=document.createElement('canvas');pic.width=N;pic.height=M;const g=pic.getContext('2d'),im=g.createImageData(N,M);
let S=1,won=false,miss=[];
function paint(){const l=+$('lev').value,w=+$('wid').value;$('lo').textContent=l;$('wo').textContent=w;
  hu.forEach((v,i)=>{im.data[i*4]=im.data[i*4+1]=im.data[i*4+2]=Math.max(0,Math.min(255,(v-l+w/2)/w*255));im.data[i*4+3]=255});g.putImageData(im,0,0);
  cx.imageSmoothingQuality='high';cx.drawImage(pic,0,0,S,S*H);cx.lineCap='round';
  miss.forEach(([x,y])=>{cx.strokeStyle='#ff8a73';cx.lineWidth=3;cx.beginPath();cx.moveTo(x*S-6,y*S-6);cx.lineTo(x*S+6,y*S+6);cx.moveTo(x*S+6,y*S-6);cx.lineTo(x*S-6,y*S+6);cx.stroke()});
  if(won){cx.strokeStyle='#2dd4bf';cx.lineWidth=3.5;cx.beginPath();cx.arc(NOD[0]*S,NOD[1]*S,NOD[2]*S*2.1,0,7);cx.stroke()}}
const say=(a,b,c)=>{const e=$('say');e.textContent=a;if(b){const s=document.createElement('b');s.textContent=b;e.append(s,c||'')}};
const START=$('say').textContent;
for(const i of['lev','wid'])$(i).addEventListener('input',paint);
cv.addEventListener('click',e=>{if(won)return;const r=cv.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.width;
  if(Math.hypot(x-NOD[0],y-NOD[1])<.055){won=true;say('Found it',miss.length?` after ${miss.length} miss${miss.length>1?'es':''}`:' first time','. A standard lung window is level -600, width 1500. The nodule was always there, just drawn in black.');$('act').textContent='Start again'}
  else{miss.push([x,y]);say(+$('lev').value>-250?'The lungs are still mostly black. Try a lower level and a larger width.':'Not that one. Vessels branch and taper, while a nodule is a round spot on its own.')}paint()});
$('act').addEventListener('click',()=>{if(won){won=false;miss=[];$('lev').value=40;$('wid').value=400;say(START);$('act').textContent='Show me'}else{won=true;miss=[];$('lev').value=-600;$('wid').value=1500;say('This is a standard lung window: level -600, width 1500. The nodule is the round spot in the circle.');$('act').textContent='Start again'}paint()});
const fit=()=>{const w=cv.clientWidth,d=Math.min(2,devicePixelRatio||1);if(!w)return;S=w;cv.width=w*d;cv.height=w*H*d;cx.setTransform(d,0,0,d,0,0);paint()};
const ro=new ResizeObserver(fit);ro.observe(cv);document.fonts?.ready.then(()=>cv.isConnected&&paint());
}};

/* ==== filter ==== */
DEMOS['filter']={stage:"<div class=\"quad\"><figure><figcaption>Bacteria, drawn</figcaption><canvas id=\"inp\" role=\"img\" aria-label=\"Rod-shaped bacteria at different angles\"></canvas></figure><figure><figcaption>Your feature map</figcaption><canvas id=\"out\" role=\"img\" aria-label=\"Result of your filter\"></canvas></figure><figure><figcaption>Your filter</figcaption><div class=\"kern\" id=\"kern\"></div></figure><figure><figcaption>Match this</figcaption><canvas id=\"tgt\" role=\"img\" aria-label=\"Target feature map\"></canvas></figure></div>\n      <div class=\"panel\"><p id=\"say\" aria-live=\"polite\"></p><button class=\"btn\" id=\"act\" type=\"button\">Show the answer</button></div>",
note:"Real 3 by 3 convolutions, running in your browser. At Adiuvo I built and deployed <a href=\"#experience\">computer vision systems</a> from prototype to production.",
start($){
/* Filter puzzle: a real 3x3 convolution on a small drawn image. */
const N=88,G=[['vertical edges',[-1,0,1,-1,0,1,-1,0,1]],['horizontal edges',[-1,-1,-1,0,0,0,1,1,1]],['diagonal edges',[-1,-1,0,-1,0,1,0,1,1]]];
const RODS=[[16,18,9,.1],[40,14,8,1.45],[66,20,10,.75],[24,42,9,1.6],[50,40,10,0],[75,46,8,1.5],[14,68,8,.8],[38,70,9,-.75],[62,68,10,1.57],[77,75,7,.05],[50,57,5,-.7],[30,28,4,.6]];
const img=new Float32Array(N*N);let sd=3;
for(let y=0;y<N;y++)for(let x=0;x<N;x++){let v=.08;for(const[cx,cy,l,a]of RODS){const c=Math.cos(a),s=Math.sin(a),t=Math.max(-l,Math.min(l,(x-cx)*c+(y-cy)*s)),d=Math.hypot(x-cx-t*c,y-cy-t*s);v=Math.max(v,.95/(1+Math.exp((d-3.6)*2.2)))}sd=sd*16807%2147483647;img[y*N+x]=v+(sd/2147483647-.5)*.05}
const conv=k=>{const o=new Float32Array(N*N);for(let y=1;y<N-1;y++)for(let x=1;x<N-1;x++){let s=0;for(let j=0;j<9;j++)s+=k[j]*img[(y+(j/3|0)-1)*N+x+j%3-1];o[y*N+x]=s}return o};
const show=(id,a,sign)=>{const c=$(id);c.width=c.height=N;const g=c.getContext('2d'),im=g.createImageData(N,N);let m=.4;if(sign)for(const v of a)m=Math.max(m,Math.abs(v));
  a.forEach((v,i)=>{const t=sign?Math.min(1,Math.abs(v)/m):Math.max(0,Math.min(1,v)),q=sign?(v>0?[45,212,191]:[255,138,115]):[214,232,244],b=[13,30,46];for(let k=0;k<3;k++)im.data[i*4+k]=b[k]+(q[k]-b[k])*t;im.data[i*4+3]=255});g.putImageData(im,0,0)};
const cos=(a,b)=>{let p=0,q=0,r=0;for(let i=0;i<a.length;i++){p+=a[i]*b[i];q+=a[i]*a[i];r+=b[i]*b[i]}return q&&r?p/Math.sqrt(q*r):0};
const say=(a,b,c)=>{const e=$('say');e.textContent=a;if(b){const s=document.createElement('b');s.textContent=b;e.append(s,c||'')}};
let g=0,k,won,taps;
const txt=v=>v<0?'\u22121':String(v);
const keys=Array.from({length:9},(_,i)=>{const b=document.createElement('button');b.type='button';b.addEventListener('click',()=>{if(won)return;k[i]=k[i]===0?1:k[i]===1?-1:0;taps++;update()});$('kern').append(b);return b});
function update(){
  keys.forEach((b,i)=>{b.textContent=txt(k[i]);b.dataset.v=k[i];b.setAttribute('aria-label',`Row ${(i/3|0)+1}, column ${i%3+1}: ${k[i]}`)});
  const o=conv(k),s=cos(o,conv(G[g][1]));show('out',o,true);
  if(s>.995){won=true;$('act').textContent='Next filter';say(taps?`Matched in ${taps} taps. `:'','This filter finds '+G[g][0],'. A CNN learns filters like this by itself, layer after layer.')}
  else if(!taps)say('Tap the filter cells to switch between 0, 1 and \u22121 until your feature map matches the target.');
  else if(s<-.6)say('Match: ',Math.round(s*100)+'%','. So close: every sign is the wrong way round.');
  else say('Match: ',Math.max(0,Math.round(s*100))+'%',s>.8?'. Nearly there.':'. Teal is where your filter fires, coral is the opposite edge.');
}
const start=()=>{k=[0,0,0,0,1,0,0,0,0];won=false;taps=0;$('act').textContent='Show the answer';show('tgt',conv(G[g][1]),true);update()};
$('act').addEventListener('click',()=>{if(won){g=(g+1)%G.length;return start()}k=[...G[g][1]];taps=0;update()});
show('inp',img,false);start();
}};

/* ==== line ==== */
DEMOS['line']={stage:"<canvas id=\"scan\" tabindex=\"0\" role=\"application\" aria-label=\"Scatter plot with a line you can move. Up and down arrows move it, left and right arrows tilt it.\"></canvas>\n      <div class=\"panel\"><p id=\"say\" aria-live=\"polite\">Drag the two handles to separate the healthy samples from the tumors. Then see if a model can do better.</p><button class=\"btn\" id=\"act\" type=\"button\">Train a model</button></div>",
note:"Made-up points, but the model really trains in your browser. My <a href=\"https://github.com/Aravind-Sridhar/Lung_Tumor_Classification\">lung CT project</a> compared SVM, decision tree and random forest models.",
start($){
/* Beat the classifier: the visitor's line against logistic regression trained live. */
const H=.86,cv=$('scan'),cx=cv.getContext('2d');let S=1,sd=5,pts,a,b,mine=null,hand=-1,timer=0,fin=false,touched=false,ghost=null;
const rnd=()=>(sd=sd*16807%2147483647)/2147483647,gs=()=>Math.sqrt(-2*Math.log(rnd()))*Math.cos(6.2832*rnd());
const deal=()=>{pts=[];const t=(rnd()-.5)*.36;for(let k=0;k<96;k++){const c=k%2;let x,y;do{x=.5+gs()*.19;y=.43+(c?-1:1)*.125+(x-.5)*t+gs()*.085}while(x<.06||x>.94||y<.09||y>.75);pts.push([x,y,c])}a=.62;b=.3;mine=ghost=null;fin=touched=false};
const yAt=(x,p=a,q=b)=>p+(q-p)*(x-.08)/.84;
const acc=(p=a,q=b)=>{let n=0;pts.forEach(([x,y,c])=>n+=(y<yAt(x,p,q)?1:0)===c);return Math.max(n,pts.length-n)/pts.length};
const pct=v=>Math.round(v*100)+'%';
function paint(){const h=S*H,fs=S<440?14:16,side=pts.filter(([x,y,c])=>(y<yAt(x)?1:0)===c).length*2>=pts.length;
  cx.fillStyle='#071019';cx.fillRect(0,0,S,h);
  const area=(up,c)=>{cx.fillStyle=c;cx.beginPath();cx.moveTo(0,yAt(0)*S);cx.lineTo(S,yAt(1)*S);cx.lineTo(S,up?0:h);cx.lineTo(0,up?0:h);cx.fill()};area(true,side?'#3a2230':'#0d3a40');area(false,side?'#0d3a40':'#3a2230');
  pts.forEach(([x,y,c])=>{const ok=(y<yAt(x)?1:0)===(side?c:1-c);cx.beginPath();cx.arc(x*S,y*S,S*.0125,0,7);cx.fillStyle=c?'#ff8a73':'#2dd4bf';cx.fill();if(!ok){cx.strokeStyle='#fff';cx.lineWidth=2.5;cx.stroke()}});
  if(ghost){cx.setLineDash([7,7]);cx.strokeStyle='#dcebf2';cx.lineWidth=2;cx.beginPath();cx.moveTo(0,yAt(0,...ghost)*S);cx.lineTo(S,yAt(1,...ghost)*S);cx.stroke();cx.setLineDash([])}
  cx.strokeStyle='#fff';cx.lineWidth=3.5;cx.beginPath();cx.moveTo(0,yAt(0)*S);cx.lineTo(S,yAt(1)*S);cx.stroke();
  if(!fin&&!timer)for(const[x,y]of[[.08,a],[.92,b]]){cx.fillStyle='#fff';cx.beginPath();cx.arc(x*S,y*S,15,0,7);cx.fill();cx.strokeStyle='#0a1523';cx.lineWidth=2.5;cx.lineCap='round';cx.beginPath();cx.moveTo(x*S-4,y*S-3);cx.lineTo(x*S,y*S-7);cx.lineTo(x*S+4,y*S-3);cx.moveTo(x*S-4,y*S+3);cx.lineTo(x*S,y*S+7);cx.lineTo(x*S+4,y*S+3);cx.stroke()}
  cx.font=`600 ${fs}px "Red Hat Text",sans-serif`;cx.textBaseline='middle';cx.textAlign='left';cx.fillStyle='#ff8a73';cx.fillText('Tumor',12,fs);cx.fillStyle='#2dd4bf';cx.fillText('Healthy',12,h-fs)}
const say=(a,b,c)=>{const e=$('say');e.textContent=a;if(b){const s=document.createElement('b');s.textContent=b;e.append(s,c||'')}};
const START=$('say').textContent,told=()=>say('Your line gets ',pct(acc()),' right. White rings are mistakes. Ready to race the model?');
function train(){mine=acc();ghost=[a,b];let w=[(b-a)*0,-1,0],n=0;/* starts flat and learns by gradient descent */w=[0,-2,.9];$('act').disabled=true;say('Training: it nudges the line after every pass over the points.');
  timer=setInterval(()=>{if(!cv.isConnected)return clearInterval(timer);for(let e=0;e<40;e++){const g=[0,0,0];pts.forEach(([x,y,c])=>{const p=1/(1+Math.exp(-(w[0]*(x-.5)*4+w[1]*(y-.43)*4+w[2])))-c;g[0]+=p*(x-.5)*4;g[1]+=p*(y-.43)*4;g[2]+=p});w=w.map((v,i)=>v-g[i]/pts.length*.5)}
    const Y=x=>.43-(w[0]*(x-.5)*4+w[2])/(w[1]*4);a=Y(.08);b=Y(.92);
    if(++n>=45){clearInterval(timer);timer=0;fin=true;$('act').disabled=false;$('act').textContent='New points';const m=acc();
      if(!touched)say('The model gets ',pct(m),'. Press New points and try to beat it.');else say(`You ${pct(mine)}, model `,pct(m),mine>m?'. You win. Logistic regression minimizes its loss, not the number of mistakes.':mine===m?'. A tie. The dashed line is yours.':'. The dashed line is yours.')}paint()},45)}
$('act').addEventListener('click',()=>{if(timer)return;if(fin){deal();say(START);$('act').textContent='Train a model';return paint()}train();paint()});
const at=e=>{const r=cv.getBoundingClientRect();return[(e.clientX-r.left)/r.width,Math.max(.04,Math.min(H-.04,(e.clientY-r.top)/r.width))]};
const drag=p=>{hand?b=p[1]:a=p[1];touched=true;told();paint()};
cv.addEventListener('pointerdown',e=>{if(e.button||fin||timer)return;const p=at(e);hand=p[0]<.5?0:1;try{cv.setPointerCapture(e.pointerId)}catch{}drag(p)});
cv.addEventListener('pointermove',e=>{if(hand>=0)drag(at(e))});for(const t of['pointerup','pointercancel'])cv.addEventListener(t,()=>hand=-1);
cv.addEventListener('keydown',e=>{const d={ArrowUp:[-1,-1],ArrowDown:[1,1],ArrowLeft:[1,-1],ArrowRight:[-1,1]}[e.key];if(!d||fin||timer)return;e.preventDefault();a+=d[0]*.015;b+=d[1]*.015;touched=true;told();paint()});
deal();
const fit=()=>{const w=cv.clientWidth,d=Math.min(2,devicePixelRatio||1);if(!w)return;S=w;cv.width=w*d;cv.height=w*H*d;cx.setTransform(d,0,0,d,0,0);paint()};
const ro=new ResizeObserver(fit);ro.observe(cv);document.fonts?.ready.then(()=>cv.isConnected&&paint());
}};

/* ==== stack ==== */
DEMOS['stack']={stage:"<canvas id=\"scan\" role=\"img\" aria-label=\"Six daily temperatures as columns, with a stack of waiting days below\"></canvas>\n      <div class=\"panel\"><p id=\"say\" aria-live=\"polite\">How long until a warmer day? If today beats the top of the stack, pop it. If not, push today.</p><div class=\"row\"><button class=\"btn on\" id=\"push\" type=\"button\">Push</button><button class=\"btn on\" id=\"pop\" type=\"button\">Pop</button><button class=\"btn\" id=\"act\" type=\"button\">Play it for me</button></div></div>",
note:"This is Daily Temperatures, solved with a stack. <a href=\"https://aravind-sridhar.github.io/dsa-visual/\">dsa-visual</a> replays my own solutions like this, line by line.",
start($){
/* Daily Temperatures, one move at a time. Same rule as my solution: pop while today is warmer, then push. */
const H=.86,T=[73,74,71,69,75,72];
let day,stack,res,ok,moves,timer=0,S=1;
const cv=$('scan'),cx=cv.getContext('2d');
const poly=(c,...p)=>{cx.fillStyle=c;cx.beginPath();p.forEach(a=>cx.lineTo(a[0],a[1]));cx.closePath();cx.fill()};
const block=(x,y,w,h,d,[f,t,s])=>{poly(f,[x,y],[x+w,y],[x+w,y+h],[x,y+h]);poly(t,[x,y],[x+d,y-d*.6],[x+w+d,y-d*.6],[x+w,y]);poly(s,[x+w,y],[x+w+d,y-d*.6],[x+w+d,y+h-d*.6],[x+w,y+h])};
const COL={now:['#ff8a73','#ffb4a3','#c95f4b'],wait:['#4f8fd6','#83b5ec','#35689f'],done:['#2dd4bf','#7be8da','#1c9486'],next:['#29435a','#3a5870','#1c3145']};
const text=(s,x,y,z,c='#eef5f7',a='center')=>{cx.font=`600 ${z}px "Red Hat Text",sans-serif`;cx.fillStyle=c;cx.textAlign=a;cx.textBaseline='middle';cx.fillText(s,x,y)};
function paint(){
  const h=S*H,z=S<440?15:19,w=S*.105,d=S*.026,base=h*.6;
  cx.fillStyle='#071019';cx.fillRect(0,0,S,h);poly('#0f2436',[0,base+6],[S,base+6],[S,h],[0,h]);
  T.forEach((t,i)=>{
    const x=S*(.055+i*.152),ch=h*(.1+(t-68)*.044),y=base-ch,k=i===day?'now':stack.includes(i)?'wait':i<day||day>=T.length?'done':'next';
    block(x,y,w,ch,d,COL[k]);text(t+'°',x+w/2,y+z*.95,z,k==='next'?'#a9bccb':'#0a1523');
    if(k==='now')text('Today',x+w/2+d/2,y-d*.6-z*.85,z,'#ff8a73');
    text(res[i]?`+${res[i]}`:k==='done'&&day>=T.length?'0':'',x+w/2,base+z*1.35,z,'#2dd4bf');
  });
  const by=h*.8,bh=h*.115;text('Stack',S*.055,by+bh/2,z,'#a9bccb','left');
  stack.forEach((i,k)=>{const x=S*(.24+k*.17);block(x,by,S*.135,bh,d,COL.wait);text(T[i]+'°',x+S*.0675,by+bh/2,z,'#0a1523');if(k===stack.length-1)text('top',x+S*.0675,by-d*.6-z*.7,z*.9,'#a9bccb')});
  if(!stack.length)text('empty',S*.24,by+bh/2,z,'#6f8ba1','left');
}
const say=(a,b,c)=>{const e=$('say');e.textContent=a;if(b){const s=document.createElement('b');s.textContent=b;e.append(s,c||'')}};
const START=$('say').textContent;
const over=()=>day>=T.length;
const buttons=()=>{for(const i of['push','pop'])$(i).disabled=over()||!!timer;$('push').style.opacity=$('pop').style.opacity=over()||timer?.4:1;$('act').textContent=over()?'Start again':timer?'Stop':'Play it for me'};
function reset(){day=1;stack=[0];res=T.map(()=>0);ok=moves=0;say(START);buttons();paint()}
const shouldPop=()=>stack.length>0&&T[day]>T[stack.at(-1)];
function step(){ /* do the correct move and describe it */
  const now=T[day];moves++;let m;
  if(shouldPop()){const i=stack.pop();res[i]=day-i;m=`${now}° beats ${T[i]}°, so that day waited ${res[i]} day${res[i]>1?'s':''}.`}
  else{m=stack.length?`${now}° doesn't beat ${T[stack.at(-1)]}°, so today joins the stack.`:`The stack is empty, so ${now}° goes on it.`;stack.push(day);day++}
  return m;
}
function play(pop){
  if(over()||timer)return;const right=pop===shouldPop();if(right)ok++;const m=step();
  if(over())say('Finished: ',`${ok} of ${moves} moves right`,'. Each day goes on once and comes off at most once, so it runs in O(n).');
  else say(right?'Right. ':'Not quite. ',' ',m);
  buttons();paint();
}
function auto(){if(!cv.isConnected)return;const m=step();if(over()){timer=0;say('Done. Each day goes on once and comes off at most once, so it runs in O(n).')}else{say(m);timer=setTimeout(auto,1500)}buttons();paint()}
$('push').addEventListener('click',()=>play(false));$('pop').addEventListener('click',()=>play(true));
$('act').addEventListener('click',()=>{if(timer){clearTimeout(timer);timer=0;return buttons()}if(over())return reset();reset();timer=1;auto()});
const fit=()=>{const w=cv.clientWidth,d=Math.min(2,devicePixelRatio||1);if(!w)return;S=w;cv.width=w*d;cv.height=w*H*d;cx.setTransform(d,0,0,d,0,0);paint()};
reset();const ro=new ResizeObserver(fit);ro.observe(cv);document.fonts?.ready.then(paint);
}};

/* ==== atrium ==== */
DEMOS['atrium']={stage:"<canvas id=\"scan\" role=\"img\" aria-label=\"Illustrated cross-section of a heart. Draw around the left atrium to get a Dice score.\"></canvas>\n      <div class=\"panel\"><p id=\"say\" aria-live=\"polite\">Trace the left atrium with your finger or mouse. I'll score your outline the way I score a model.</p><button class=\"btn\" id=\"act\" type=\"button\">Show the answer</button></div>",
note:"A drawn illustration, not a patient scan. My U-Net did this on real cardiac MRI with a <a href=\"https://github.com/Aravind-Sridhar/Atrium_Segmentation\">95% Dice score</a>.",
start($){
/* Synthetic heart slice. World units are 0..1 across, 0..H down. */
const N=360,H=.86,M=Math.round(N*H),LA={x:.49,y:.545};
const laR=t=>.098*(1+.32*Math.cos(2*t)+.07*Math.cos(4*t)+.05*Math.sin(3*t));
const inLA=(x,y)=>Math.hypot(x-LA.x,y-LA.y)-laR(Math.atan2(y-LA.y,x-LA.x));
const ell=(x,y,cx,cy,rx,ry,a=0)=>{const c=Math.cos(a),s=Math.sin(a),u=((x-cx)*c+(y-cy)*s)/rx,v=(-(x-cx)*s+(y-cy)*c)/ry;return(Math.hypot(u,v)-1)*Math.min(rx,ry)};
const slice=document.createElement('canvas');slice.width=N;slice.height=M;
const truth=new Uint8Array(N*M);
{
  const c=slice.getContext('2d'),im=c.createImageData(N,M);let seed=7;
  const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;
  const mix=(v,d,to,w=.007)=>{const k=1/(1+Math.exp(d/w*2));return v+(to-v)*k};
  for(let j=0;j<M;j++)for(let i=0;i<N;i++){
    const x=i/N,y=j/N,wob=.006*Math.sin(x*23+y*9)+.005*Math.sin(y*31-x*12);
    let v=.03;
    v=mix(v,ell(x,y,.5,.45,.53,.43),.62);v=mix(v,ell(x,y,.5,.45,.485,.385)+wob,.3);
    v=mix(v,ell(x,y,.17,.45,.145,.27,.12)+wob,.05);v=mix(v,ell(x,y,.86,.5,.125,.25,-.12)+wob,.05);
    v=mix(v,ell(x,y,.53,.4,.29,.225,-.42)+wob,.36);
    v=mix(v,ell(x,y,.44,.255,.15,.068,-.3)+wob,.74);      /* right ventricle */
    v=mix(v,ell(x,y,.33,.42,.085,.1,.2)+wob,.7);          /* right atrium */
    v=mix(v,ell(x,y,.655,.335,.135,.078,-.55)+wob,.86);   /* left ventricle */
    v=mix(v,inLA(x,y),.8);
    v=mix(v,ell(x,y,.5,.74,.085,.07),.46);v=mix(v,ell(x,y,.5,.805,.03,.022),.1);
    v=mix(v,ell(x,y,.625,.675,.037,.037),.84);            /* aorta */
    v+=(rnd()+rnd()-1)*.09+.03*Math.sin(x*60+Math.sin(y*47)*2)*(v>.1);
    const g=Math.max(0,Math.min(255,v*235)),p=(j*N+i)*4;
    im.data[p]=g;im.data[p+1]=g;im.data[p+2]=Math.min(255,g*1.03);im.data[p+3]=255;
    truth[j*N+i]=inLA(x,y)<0?1:0;
  }
  c.putImageData(im,0,0);
}
const laPath=(c,s)=>{c.beginPath();for(let k=0;k<=90;k++){const t=k/90*2*Math.PI,r=laR(t);c.lineTo((LA.x+r*Math.cos(t))*s,(LA.y+r*Math.sin(t))*s)}c.closePath()};
const mask=(c,s)=>{laPath(c,s);c.fillStyle='#2dd4bf77';c.fill();c.strokeStyle='#2dd4bf';c.lineWidth=2.5;c.stroke()};

const cv=$('scan'),cx=cv.getContext('2d');let S=1,pts=[],drawing=false,shown=false;
function paint(){
  cx.imageSmoothingQuality='high';cx.drawImage(slice,0,0,S,S*H);
  if(shown)mask(cx,S);
  else if(!pts.length){ /* label with a leader line */
    const lx=S*.06,ly=S*H*.93;cx.strokeStyle=cx.fillStyle='#fff';cx.lineWidth=1.5;
    cx.font='600 16px "Red Hat Text",sans-serif';cx.shadowColor='#000';cx.shadowBlur=6;
    cx.fillText('Left atrium',lx,ly);const w=cx.measureText('Left atrium').width;
    cx.beginPath();cx.moveTo(lx+w/2,ly-20);cx.lineTo(S*.41,S*.565);cx.stroke();
    cx.beginPath();cx.arc(S*.41,S*.565,4,0,7);cx.fill();cx.shadowBlur=0;
  }
  if(pts.length){cx.beginPath();pts.forEach(p=>cx.lineTo(p[0]*S,p[1]*S));if(!drawing)cx.closePath();cx.strokeStyle='#ff8a73';cx.lineWidth=3.5;cx.lineJoin=cx.lineCap='round';cx.stroke()}
}
const fit=()=>{const w=cv.clientWidth,d=Math.min(2,devicePixelRatio||1);if(!w)return;S=w;cv.width=w*d;cv.height=w*H*d;cx.setTransform(d,0,0,d,0,0);paint()};
const ro=new ResizeObserver(fit);ro.observe(cv);document.fonts?.ready.then(paint);

const START=$('say').textContent;
const say=(a,b,c)=>{const e=$('say');e.textContent=a;if(b){const s=document.createElement('b');s.textContent=b;e.append(s,c||'')}};
function reset(){pts=[];shown=false;say(START);$('act').textContent='Show the answer';paint()}
function score(){
  const o=document.createElement('canvas');o.width=N;o.height=M;const c=o.getContext('2d');
  c.beginPath();pts.forEach(p=>c.lineTo(p[0]*N,p[1]*N));c.closePath();c.fill();
  const d=c.getImageData(0,0,N,M).data;let a=0,b=0,both=0;
  for(let i=0;i<N*M;i++){const u=d[i*4+3]>127;a+=u;b+=truth[i];both+=u&&truth[i]}
  if(a<60){reset();say('That was a bit small. Draw a closed loop around the left atrium.');return}
  const s=Math.round(200*both/(a+b));shown=true;$('act').textContent='Try again';paint();
  say('Your Dice score is ',s+'%',s>=95?'. That matches my U-Net. Want to label some data?':s>=80?'. Close. The teal outline is the answer.':s>=40?'. Right area. The teal outline is the answer.':'. The left atrium is the teal area.');
}
const at=e=>{const r=cv.getBoundingClientRect();return[(e.clientX-r.left)/r.width,(e.clientY-r.top)/r.width]};
cv.addEventListener('pointerdown',e=>{if(e.button)return;e.preventDefault();try{cv.setPointerCapture(e.pointerId)}catch{}shown=false;drawing=true;pts=[at(e)];paint()});
cv.addEventListener('pointermove',e=>{if(!drawing)return;pts.push(at(e));paint()});
const end=()=>{if(!drawing)return;drawing=false;score()};
cv.addEventListener('pointerup',end);cv.addEventListener('pointercancel',end);
$('act').addEventListener('click',()=>{if(shown)return reset();pts=[];shown=true;say('The teal area is the left atrium. It sits at the back of the heart, just in front of the spine.');$('act').textContent='Try it yourself';paint()});
}};
