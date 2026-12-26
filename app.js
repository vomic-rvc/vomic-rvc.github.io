(()=>{
const $=i=>document.getElementById(i),all=s=>[...document.querySelectorAll(s)],still=matchMedia('(prefers-reduced-motion:reduce)').matches;
const nap=ms=>new Promise(r=>setTimeout(r,ms)),cl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),out=x=>1-(1-cl(x))**3;
document.documentElement.classList.add('js');
// runs draw(t) only while the element is on screen
const live=(el,draw)=>{if(still){draw(1200);addEventListener('resize',()=>draw(1200));return}let on=false,id=0;const f=t=>{if(!on)return;draw(t);id=requestAnimationFrame(f)};new IntersectionObserver(e=>{const v=e[e.length-1].isIntersecting;if(v===on)return;on=v;cancelAnimationFrame(id);if(on)id=requestAnimationFrame(f)}).observe(el)};
const once=(el,fn,th=.35)=>{const o=new IntersectionObserver(e=>{if(e.some(q=>q.isIntersecting)){o.disconnect();fn()}},{threshold:th});o.observe(el)};
const fit=c=>{const r=Math.min(2,devicePixelRatio||1),W=c.clientWidth,H=c.clientHeight;if(c.width!==Math.round(W*r)||c.height!==Math.round(H*r)){c.width=Math.round(W*r);c.height=Math.round(H*r)}const x=c.getContext('2d');x.setTransform(r,0,0,r,0,0);x.clearRect(0,0,W,H);return[x,W,H]};
const grey=k=>{const c=Math.round(143+112*k);return`rgb(${c},${c},${c-Math.round(5*(1-k))})`};
const speech=t=>{t/=1000;const s=Math.max(0,Math.sin(t*1.1)+.75)/1.75;return Math.max(0,s*(.45+.3*Math.sin(t*5.3)+.25*Math.sin(t*8.7+1)))};
// reveal while scrolling
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.12});all('.rv').forEach(e=>io.observe(e));

// 1 the microphone: follows the pointer, or the visitor's own voice
const st=$('stage'),cv=$('cv'),micEl=$('mic'),hist=new Float32Array(240);let on=0,k=0,touched=false,push=0,px=-1,tx=0,tilt=0,an=null,stream=null,ac=null,buf=null;
const set=v=>{on=v;st.classList.toggle('on',!!v);$('sw').setAttribute('aria-checked',!!v);if(still)hero(1200)};
$('sw').onclick=()=>{touched=true;push=1;set(on?0:1)};
const g3={x:0,y:0,vx:0,vy:0,tx:0,ty:0,d:0,far:0};micEl.addEventListener('dragstart',e=>e.preventDefault());micEl.addEventListener('pointerdown',e=>{micEl.setPointerCapture(e.pointerId);Object.assign(g3,{d:1,far:0,sx:e.clientX,sy:e.clientY})});micEl.addEventListener('pointermove',e=>{if(!g3.d)return;const a=e.clientX-g3.sx,b=e.clientY-g3.sy,n=Math.hypot(a,b),s=n?170*(1-Math.exp(-n/170))/n:0;g3.tx=a*s;g3.ty=b*s;g3.far=Math.max(g3.far,n)});
['pointerup','pointercancel'].forEach(k=>micEl.addEventListener(k,()=>{if(!g3.d)return;g3.d=g3.tx=g3.ty=0;if(k==='pointerup'&&g3.far<6)$('sw').click()}));
st.addEventListener('pointermove',e=>{const r=st.getBoundingClientRect(),x=e.clientX-r.left;if(px>=0)push=Math.min(1,push+Math.abs(x-px)/500);px=x;tx=(x/r.width-.5)*2});st.addEventListener('pointerleave',()=>{px=-1;tx=0});
const audio=()=>{ac=ac||new(window.AudioContext||window.webkitAudioContext)();ac.resume();return ac};
const own=$('own'),say=m=>$('msg').textContent=m;
const stop=()=>{if(stream)stream.getTracks().forEach(t=>t.stop());stream=an=null;own.setAttribute('aria-pressed','false');own.textContent='Use my microphone'};
if(!navigator.mediaDevices)own.hidden=true;
own.onclick=async()=>{if(stream){stop();say('');return}try{stream=await navigator.mediaDevices.getUserMedia({audio:true});const a=audio();an=a.createAnalyser();an.fftSize=1024;buf=new Float32Array(1024);a.createMediaStreamSource(stream).connect(an);own.setAttribute('aria-pressed','true');own.textContent='Stop';say('Say something. This only moves the picture, and nothing is sent.')}catch{stop();say('The microphone could not be opened.')}};
let last=0;
function hero(t){const[x,W]=fit(cv),mh=micEl.clientHeight;let l;
 if(an){an.getFloatTimeDomainData(buf);let s=0;for(const q of buf)s+=q*q;l=cl(Math.sqrt(s/buf.length)*7)**.7}else l=still?.6:cl(speech(t)*.8+push);
 push*=.94;last+=(l-last)*(l>last?.5:.12);if(t-(hero.t||0)>15||still){hist.copyWithin(1,0);hist[0]=last;hero.t=t}if(still)hist.fill(.4);
 k+=(on-k)*(still?1:.08);tilt+=(tx-tilt)*.08;for(let q=0;q<2;q++){g3.vx=(g3.vx+(g3.tx-g3.x)*(g3.d?.12:.05))*(g3.d?.7:.955);g3.vy=(g3.vy+(g3.ty-g3.y)*(g3.d?.12:.05))*(g3.d?.7:.955);g3.x+=g3.vx;g3.y+=g3.vy}const sp=Math.hypot(g3.vx,g3.vy);push=Math.min(1,push+sp*.012);if(!g3.d&&sp<.02&&Math.abs(g3.x)+Math.abs(g3.y)<.1)g3.x=g3.y=g3.vx=g3.vy=0;
 micEl.style.transform=`translateX(-50%) translate(${(g3.x*.55).toFixed(1)}px,${(g3.y*.55).toFixed(1)}px) rotate(${(tilt*7+g3.x*.2).toFixed(2)}deg) scale(${(1-g3.y*.0012).toFixed(3)},${(1+g3.y*.0022).toFixed(3)})`;
 const skip=mh*.29;for(let i=0;skip+i*11<W/2;i++){for(const s of[-1,1]){const X=W/2+s*(skip+i*11),near=px<0?0:Math.exp(-(((X-px)/70)**2)),h=4+cl(hist[Math.min(239,i)]+near*.45,0,1.2)*mh*.5*(.62+.38*Math.sin(i*1.7+t*.006));x.fillStyle=grey(cl(k+near*.4));x.globalAlpha=Math.max(near*.9,(1-(skip+i*11)/(W/2))**.8*.9);x.beginPath();x.roundRect(X-2.5,mh*.42-h/2,5,h,2.5);x.fill()}}
 $('lv').setAttribute('transform',`translate(${(t*.05)%120} ${376-26-last*300})`)}
live(st,hero);if(still)set(1);else setTimeout(async()=>{if(touched)return;const c=$('cur0'),b=$('sw'),x=b.offsetLeft+b.offsetWidth*.32,y=b.offsetTop+b.offsetHeight*.55,go=(X,Y)=>c.style.transform=`translate(${X}px,${Y}px)`;
 c.style.transition='none';go(x+190,y+150);c.getBoundingClientRect();c.style.transition='';c.style.opacity=1;go(x,y);await nap(980);c.style.transitionDuration='.09s';c.style.transform+=' scale(.82)';await nap(110);if(!touched){push=1;set(1)}c.style.transform=`translate(${x}px,${y}px)`;await nap(900);c.style.transitionDuration='';c.style.opacity=0;go(x+90,y+110)},1300);

// 2 the film grows into place
const film=$('film');if(!still){const g=()=>{const r=film.getBoundingClientRect(),q=out((innerHeight-r.top)/(innerHeight*.75));film.style.transform=`scale(${(.86+.14*q).toFixed(4)})`};addEventListener('scroll',g,{passive:true});g()}

// 3 the way of the sound
const flow=$('flow'),steps=all('.path li'),path=steps[0].parentNode;let act=0,hold=false,z=[0,0,0,0];
const pick=i=>{act=i;steps.forEach((s,j)=>s.classList.toggle('on',j===i))};path.classList.add('live');pick(0);
steps.forEach((s,i)=>{s.tabIndex=0;const h=()=>{hold=true;pick(i)};s.addEventListener('pointerenter',h);s.addEventListener('focus',h);s.addEventListener('click',h);s.addEventListener('pointerleave',()=>hold=false);s.addEventListener('blur',()=>hold=false)});
if(!still)setInterval(()=>{if(!hold)pick((act+1)%4)},2600);
live(flow,t=>{const[x,W,H]=fit(flow),n=Math.floor(W/9),gate=.375;for(let j=0;j<4;j++)z[j]+=((j===act)-z[j])*.09;
 for(let i=0;i<n;i++){const u=(i+.5)/n,l=speech(t-u*2600+9000),j=Math.min(3,Math.floor(u*4)),w=cl((u-gate)*18),raw=.55+.45*Math.sin(i*2.9+t*.004),sm=.72+.28*Math.sin(i*.55+t*.004),h=4+l*H*(.62+.3*z[j])*(raw*(1-w)+sm*w);x.fillStyle=grey(w);x.globalAlpha=.42+.58*z[j];x.beginPath();x.roundRect(i*9+2,H/2-h/2,5,h,2.5);x.fill()}
 const X=gate*W;x.globalAlpha=1;x.fillStyle='#191917';x.beginPath();x.arc(X,H/2,24,0,7);x.fill();x.strokeStyle='#f4f2eb';x.lineWidth=2;x.stroke();x.lineWidth=3;x.lineCap=x.lineJoin='round';x.beginPath();x.moveTo(X-8,H/2-6);x.lineTo(X,H/2+7);x.lineTo(X+8,H/2-6);x.stroke();
 const q=(t%1800)/1800;if(!still){x.globalAlpha=(1-q)*.6;x.lineWidth=2;x.beginPath();x.arc(X,H/2,24+26*q,0,7);x.stroke()}x.globalAlpha=1});

// 4 the number and the race
const num=$('num');if(!still)once(num,()=>{const s=performance.now(),f=t=>{const q=out((t-s)/1500);num.textContent=Math.round(80-74*q);if(q<1)requestAnimationFrame(f)};requestAnimationFrame(f)});
const rows=all('.row'),ms=rows.map(r=>+r.dataset.ms),lab=rows.map(r=>r.querySelector('b').textContent);let rid=0;
const race=()=>{const me=++rid,bar=r=>r.querySelector('i').style;rows.forEach(r=>{bar(r).transform='scaleX(0)';r.querySelector('b').textContent='0 ms';r.classList.remove('hit')});
 // real speed: every bar takes exactly as long as the program does
 setTimeout(()=>{const s=performance.now(),f=()=>{if(me!==rid)return;const q=performance.now()-s;let left=0;rows.forEach((r,i)=>{const d=q>=ms[i];bar(r).transform=`scaleX(${cl(q/ms[i])})`;r.querySelector('b').textContent=d?lab[i]:Math.floor(q)+' ms';if(d)r.classList.add('hit');else left=1});if(left)requestAnimationFrame(f);else setTimeout(()=>me===rid&&rows.forEach(r=>r.classList.remove('hit')),350)};requestAnimationFrame(f)},450)};
if(!still){rows.forEach(r=>{r.querySelector('i').style.transform='scaleX(0)';r.querySelector('b').textContent='0 ms'});once($('race'),race,.6)}$('again').onclick=race;if(still)$('again').hidden=true;
const tick=(a,at,f)=>{const o=a.createOscillator(),g=a.createGain();o.frequency.value=f;g.gain.setValueAtTime(0,at);g.gain.linearRampToValueAtTime(.5,at+.001);g.gain.exponentialRampToValueAtTime(.001,at+.022);o.connect(g).connect(a.destination);o.start(at);o.stop(at+.03)};
all('.hear button').forEach(r=>r.onclick=()=>{const d=+r.dataset.ms;const a=audio(),n=a.currentTime+.08;for(let j=0;j<3;j++){tick(a,n+j*.75,1500);tick(a,n+j*.75+d/1000,800);if(!still)setTimeout(()=>{r.animate([{transform:'translateX(-5px)'},{transform:'none'}],160);setTimeout(()=>r.animate([{transform:'translateX(5px)'},{transform:'none'}],160),d)},80+j*750)}});

// 5 look closer: a pointer uses the app, and the app answers
const pan=$('pan'),cu=$('cur'),ri=$('rip'),pics={},tabs=all('.f button');all('.pan .shot').forEach(e=>pics[e.dataset.s]=e);
// zoom, first picture, then what the pointer does: x, y, the picture afterwards, 0 = it only scrolls
const W=[{z:[306,190,1.75],s:'none',a:[[118,147,'off'],[543,94,'on']]},{z:[560,400,1.2],s:'on',a:[[300,640,'list',0],[300,502,'fx']]},{z:[306,520,1.75],s:'on',a:[[543,498,'noise']]},{z:[720,520,1.35],s:'on',a:[[602,758,'rec']]}];
let user=false,sc=-1,run=0,top=1,shown='on';
const show=async(n,f=1)=>{if(shown===n)return;shown=n;const e=pics[n];try{await e.decode()}catch{}if(shown!==n)return;e.style.transition='none';e.style.opacity=0;e.style.zIndex=++top%90;if(top%90===0)Object.values(pics).forEach(q=>q.style.zIndex=q===e?1:0);e.getBoundingClientRect();e.style.transition='';e.style.opacity=1};
const view=z=>{if(!z){pan.style.transform='none';pan.style.setProperty('--c',1);return}const[X,Y,S]=z,c=v=>cl(50-v*100*S,100-100*S,0);pan.style.transform=`translate(${c(X/1280)}%,${c(Y/800)}%) scale(${S})`;pan.style.setProperty('--c',1/S)};
const put=(e,x,y)=>{e.style.left=x/12.8+'%';e.style.top=y/8+'%'};
const play=async i=>{const me=++run;sc=i;tabs.forEach((b,j)=>b.setAttribute('aria-pressed',j===i));const ok=()=>me===run;
 if(i<0){view();show('on');put(cu,820,560);cu.style.opacity=0;await nap(1600);return}
 const w=W[i];view(w.z);if(still){show(w.a[w.a.length-1][2]);return}
 show(w.s);cu.style.opacity=1;await nap(500);
 for(const[x,y,n,k]of w.a){if(!ok())return;put(cu,x,y);await nap(950);if(!ok())return;if(k!==0){cu.classList.add('down');put(ri,x,y);ri.classList.remove('go');ri.getBoundingClientRect();ri.classList.add('go');await nap(110);cu.classList.remove('down')}if(!ok())return;show(n);await nap(k===0?450:750)}
 await nap(1500)};
tabs.forEach((b,i)=>b.onclick=()=>{user=true;play(sc===i?-1:i)});$('view').onclick=()=>{user=true;play(-1)};
if(!still)once($('view'),async()=>{await nap(700);while(!user)await play(sc>=3?-1:sc+1)},.5);

// 6 the name moves like a sound wave
const nm=$('name'),L=[...nm.children];let nx=-1;nm.addEventListener('pointermove',e=>nx=e.clientX);nm.addEventListener('pointerleave',()=>nx=-1);const y=L.map(()=>0),jv=L.map(()=>0),jy=L.map(()=>0),jr=L.map(()=>0);nm.addEventListener('click',()=>L.forEach((e,i)=>setTimeout(()=>{jv[i]=-9-Math.random()*9;jr[i]=(Math.random()<.5?-1:1)*360},Math.random()*160)));nm.style.cursor='pointer';
if(!still)live(nm,t=>L.forEach((e,i)=>{const r=e.offsetLeft+e.offsetWidth/2+nm.getBoundingClientRect().left-nm.offsetLeft,near=nx<0?0:Math.exp(-(((r-nx)/60)**2)),g=-near*22-Math.max(0,Math.sin(t*.0016-i*.32)-.75)*26;y[i]+=(g-y[i])*.15;jv[i]+=.8;jy[i]+=jv[i];if(jy[i]>0){jy[i]=0;jv[i]=jv[i]>3?-jv[i]*.45:0}if(!jy[i]&&!jv[i])jr[i]=0;e.style.transform=`translateY(${(y[i]+jy[i]).toFixed(2)}px) rotate(${(jy[i]?jr[i]*Math.min(1,-jy[i]/90):0).toFixed(1)}deg)`}));

// 7 the headline speaks in other voices
const mo=$('morph'),mb=mo.firstElementChild,FACES=[['',''],['Georgia,serif','italic 400'],['Consolas,Menlo,monospace','700'],['Impact,Haettenschweiler,sans-serif','400'],['"Segoe Script","Snell Roundhand",cursive','700'],['"Courier New",monospace','400'],['"Arial Black",Arial,sans-serif','900'],['"Segoe UI Light","Helvetica Neue",sans-serif','200']];let fc=0;
const face=(n,soft=1)=>{fc=n;const w=mo.dataset.w||(mo.dataset.w=mb.offsetWidth/parseFloat(getComputedStyle(mo).fontSize)),px=w*parseFloat(getComputedStyle(mo).fontSize);mo.style.width=px+'px';const[a,b]=FACES[n];mb.style.fontFamily=a;mb.style.fontStyle=/italic/.test(b)?'italic':'';mb.style.fontWeight=b.replace('italic ','');mb.style.margin='0 -99px';const s=n?Math.min(1.25,px/mb.offsetWidth):1;mb.style.transform=`scale(${s})`;
 if(!still&&soft)mb.animate([{transform:`scale(${s*1.1},${s*.55}) skewX(-22deg)`,filter:'blur(5px)',opacity:.4},{transform:`scale(${s*.97},${s*1.12}) skewX(7deg)`,filter:'blur(0)',opacity:1,offset:.55},{transform:`scale(${s})`}],{duration:380,easing:'ease-out'})};
mo.onclick=()=>face((fc+1)%FACES.length);let quick=0;mo.addEventListener('pointerenter',()=>{if(still)return;clearInterval(quick);quick=setInterval(()=>face((fc+1)%FACES.length),260)});mo.addEventListener('pointerleave',()=>clearInterval(quick));
if(!still)setTimeout(()=>{face(1);setInterval(()=>{if(scrollY<innerHeight)face((fc+1)%FACES.length)},2300)},3600);

// 8 effects that act out their name
const fxs=all('.fx button'),act2=b=>{b.classList.remove('go');b.getBoundingClientRect();b.classList.add('go');clearTimeout(b.t);b.t=setTimeout(()=>b.classList.remove('go'),2300)};fxs.forEach(b=>{b.onclick=()=>act2(b);b.addEventListener('pointerenter',e=>e.pointerType==='mouse'&&act2(b))});
if(!still){let seen=false,l=-1;new IntersectionObserver(e=>seen=e[e.length-1].isIntersecting).observe($('fx'));setInterval(()=>{if(!seen||$('fx').matches(':hover'))return;let n;do n=Math.random()*fxs.length|0;while(n===l);l=n;act2(fxs[n])},1500)}

// always offer the newest installer
fetch('https://api.github.com/repos/eYushaa/Vomic-RVC-Voice-Changer/releases/latest').then(r=>r.ok?r.json():0).then(d=>{const a=d&&d.assets.find(a=>/setup\.exe$/i.test(a.name));if(!a)return;all('.get').forEach(e=>e.href=a.browser_download_url);$('ver').textContent=d.tag_name.replace(/^v/,'');$('mb').textContent=Math.round(a.size/1e6)+' MB'}).catch(()=>{});
})()
