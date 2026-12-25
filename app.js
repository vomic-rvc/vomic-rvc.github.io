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

// 8 strings between the sections: they bend under the pointer and swing when let go
const NOTE=[196,246.94,293.66,369.99,440];
const twang=(f,v=.16)=>{if(!ac||ac.state!=='running')return;const n=Math.round(ac.sampleRate/f),L2=ac.sampleRate*1.6|0,b=ac.createBuffer(1,L2,ac.sampleRate),d=b.getChannelData(0);for(let i=0;i<L2;i++)d[i]=i<n?(Math.random()*2-1)*.6:(d[i-n]+d[Math.max(0,i-n-1)])*.4985;const s=ac.createBufferSource(),g=ac.createGain();s.buffer=b;g.gain.value=v;s.connect(g).connect(ac.destination);s.start()};
if(!still)all('main>section').slice(1).forEach((sec,q)=>{const c=document.createElement('canvas');c.className='str';c.setAttribute('aria-hidden','true');sec.prepend(c);const M=120,u=new Float32Array(M+1),vv=new Float32Array(M+1);let gx=-1,gy=0,py=null,moving=1;
 const rel=()=>{if(gx>=0){twang(NOTE[q%5],Math.min(.22,Math.abs(gy)/140));gx=-1}},mv=e=>{const r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=e.clientY-r.top-r.height/2;if(gx<0&&py!==null&&py*y<=0&&Math.abs(y-py)<90){gx=x;moving=1}if(gx>=0){gx=x;gy=y;if(Math.abs(y)>r.height*.4)rel()}py=y};
 c.addEventListener('pointermove',mv);c.addEventListener('pointerleave',()=>{rel();py=null});c.addEventListener('click',e=>{audio();const r=c.getBoundingClientRect(),m=Math.round((e.clientX-r.left)/r.width*M);for(let i=1;i<M;i++)u[i]+=26*Math.exp(-(((i-m)/5)**2));moving=1;gx=-1;twang(NOTE[q%5],.2)});
 live(c,()=>{if(!moving)return;const[x,W,H]=fit(c);if(gx>=0){const m=Math.max(2,Math.min(M-2,Math.round(gx*M)));for(let i=0;i<=M;i++){u[i]=gy*(i<m?i/m:(M-i)/(M-m));vv[i]=0}}else{let en=0;for(let k=0;k<3;k++){for(let i=1;i<M;i++)vv[i]=(vv[i]+.42*(u[i-1]+u[i+1]-2*u[i]))*.9965;for(let i=1;i<M;i++)u[i]+=vv[i]}for(let i=1;i<M;i++)en=Math.max(en,Math.abs(u[i])+Math.abs(vv[i]));if(en<.08){u.fill(0);vv.fill(0);moving=0}}
  let am=0;for(const a of u)am=Math.max(am,Math.abs(a));x.strokeStyle=grey(cl(am/22));x.lineWidth=1+cl(am/30);x.globalAlpha=.32+.68*cl(am/10);x.beginPath();for(let i=0;i<=M;i++)x.lineTo(i/M*W,H/2+u[i]);x.stroke()});addEventListener('resize',()=>moving=1)});

// 9 a face that changes with its voice: left deep, right helium, up robot, down whisper
const pc=$('pad'),P={x:0,y:0,X:0,Y:0,down:0,used:false,blink:0,lx:0,ly:0};let syn=null;
const pos=e=>{const r=pc.getBoundingClientRect();P.X=cl((e.clientX-r.left)/r.width*2-1,-1,1);P.Y=cl((e.clientY-r.top)/r.height*2-1,-1,1);P.used=true};
const tune=()=>{if(!syn)return;const t=ac.currentTime,h=Math.max(0,P.X),d=Math.max(0,-P.X),ro=Math.max(0,-P.Y),wh=Math.max(0,P.Y);let f=140*2**(P.X*1.35);if(ro>.35)f=110*2**(Math.round(12*Math.log2(f/110)/3)*3/12);const fs=1+h*.45-d*.22,w=.5+.5*Math.sin(t*6.5);
 syn.o.frequency.setTargetAtTime(f,t,.03);syn.vib.gain.setTargetAtTime(ro>.35?0:f*.022,t,.05);[[430+330*w,.9],[1050+700*w,.55],[2550,.3]].forEach(([q],i)=>syn.f[i].frequency.setTargetAtTime(q*fs,t,.03));syn.vo.gain.setTargetAtTime(1-wh*.97,t,.04);syn.no.gain.setTargetAtTime(.04+wh*.9,t,.04);syn.ring.gain.setTargetAtTime(ro*.8,t,.04);syn.dry.gain.setTargetAtTime(1-ro*.6,t,.04)};
const sing=()=>{const a=audio(),out2=a.createGain(),o=a.createOscillator(),lf=a.createOscillator(),vib=a.createGain(),vo=a.createGain(),no=a.createGain(),n=a.createBufferSource(),b=a.createBuffer(1,a.sampleRate,a.sampleRate),dry=a.createGain(),ring=a.createGain(),rm=a.createGain(),ro=a.createOscillator();b.getChannelData(0).forEach((_,i,d)=>d[i]=Math.random()*2-1);n.buffer=b;n.loop=true;o.type='sawtooth';lf.frequency.value=5.6;lf.connect(vib).connect(o.frequency);o.connect(vo);n.connect(no);const mix=a.createGain();const f=[[430,7,.9],[1050,9,.55],[2550,10,.3]].map(([q,Q,g])=>{const z=a.createBiquadFilter(),G=a.createGain();z.type='bandpass';z.frequency.value=q;z.Q.value=Q;G.gain.value=g;vo.connect(z);no.connect(z);z.connect(G).connect(mix);return z});
 mix.connect(dry).connect(out2);rm.gain.value=0;ro.type='square';ro.frequency.value=62;ro.connect(rm.gain);mix.connect(rm).connect(ring).connect(out2);out2.gain.setValueAtTime(0,a.currentTime);out2.gain.linearRampToValueAtTime(.5,a.currentTime+.06);out2.connect(a.destination);[o,lf,n,ro].forEach(z=>z.start());syn={o,vib,vo,no,f,dry,ring,out:out2,all:[o,lf,n,ro]};tune()};
const hush=()=>{P.down=0;if(!syn)return;const s=syn,t=ac.currentTime;syn=null;s.out.gain.cancelScheduledValues(t);s.out.gain.setTargetAtTime(0,t,.05);s.all.forEach(z=>z.stop(t+.4))};
pc.addEventListener('pointerdown',e=>{pc.setPointerCapture(e.pointerId);pos(e);P.down=1;hush();P.down=1;sing()});pc.addEventListener('pointermove',e=>{if(P.down||e.pointerType==='mouse')pos(e)});['pointerup','pointercancel','lostpointercapture','blur'].forEach(k=>pc.addEventListener(k,hush));
pc.addEventListener('keydown',e=>{const k={ArrowLeft:[-.15,0],ArrowRight:[.15,0],ArrowUp:[0,-.15],ArrowDown:[0,.15]}[e.key];if(k){e.preventDefault();P.used=true;P.X=cl(P.X+k[0],-1,1);P.Y=cl(P.Y+k[1],-1,1)}else if(e.key===' '&&!P.down){e.preventDefault();P.down=1;sing()}});pc.addEventListener('keyup',e=>e.key===' '&&hush());document.addEventListener('visibilitychange',hush);
const drawFace=t=>{const[x,W,H]=fit(pc);if(!P.used&&!still){P.X=.85*Math.sin(t*.00062);P.Y=.8*Math.sin(t*.00097+1)}
 P.x+=(P.X-P.x)*(still?1:.1);P.y+=(P.Y-P.y)*(still?1:.1);tune();const h=Math.max(0,P.x),d=Math.max(0,-P.x),ro=cl(-P.y*1.25),wh=cl(P.y*1.15),talk=P.down?.55+.45*Math.sin(t*.0065*Math.PI):Math.max(0,speech(t))*.6,R=Math.min(W,H)*.25,rx=R*(1+d*.42-h*.3)*(1+.03*Math.sin(t*.004)),ry=R*(1+d*.12+h*.42)*(1+talk*.05),cx=W/2+P.x*W*.24,cy=H/2+P.y*H*.13-h*(10+7*Math.sin(t*.005)),n=2+ro*7,shake=d*talk*4;
 x.save();x.translate(cx+Math.sin(t*.09)*shake,cy);x.rotate(P.x*.1*(1-ro)+h*.06*Math.sin(t*.004));x.lineJoin=x.lineCap='round';x.strokeStyle='#f4f2eb';x.lineWidth=4+d*4-wh*2;x.globalAlpha=1-wh*.45;if(wh>.15)x.setLineDash([3+(1-wh)*26,7+wh*7]);x.lineDashOffset=-t*.02;
 if(h>.25){x.save();x.setLineDash([]);x.lineWidth=2;x.globalAlpha*=cl((h-.25)*3);x.beginPath();for(let i=0;i<=20;i++)x.lineTo(Math.sin(i*.6+t*.004)*i*.35,ry+i*5);x.stroke();x.restore()}
 x.beginPath();for(let i=0;i<=140;i++){const a=i/140*Math.PI*2,c=Math.cos(a),s=Math.sin(a),k=1+(1-ro)*(.012+talk*.05)*Math.sin(a*(5+Math.round(h*6))+t*.006)+wh*.03*Math.sin(a*13+t*.01);x.lineTo(rx*k*Math.sign(c)*Math.abs(c)**(2/n),ry*k*Math.sign(s)*Math.abs(s)**(2/n))}x.closePath();x.fillStyle='#232320';x.fill();x.stroke();x.setLineDash([]);
 if(ro>.3){const k=cl((ro-.3)*2.2);x.globalAlpha*=1;x.beginPath();x.moveTo(0,-ry);x.lineTo(0,-ry-26*k);x.stroke();x.beginPath();x.arc(0,-ry-32*k,6*k*(1+.4*talk),0,7);x.fillStyle=(t%700<350)?'#f0513f':'#f4f2eb';x.fill();for(const s of[-1,1])x.strokeRect(s*(rx+7*k)-5*k,-14*k,10*k,28*k)}
 const ex=rx*.38,ey=-ry*.2,er=R*(.13+h*.05),bl=(t%3900<130)?.1:1-wh*.45;P.lx+=(P.X-P.x-P.lx)*.2;P.ly+=(P.Y-P.y-P.ly)*.2;for(const s of[-1,1]){x.fillStyle='#f4f2eb';x.beginPath();if(ro>.5)x.rect(s*ex-er,ey-er*bl,er*2,er*2*bl);else x.ellipse(s*ex,ey,er,er*bl,0,0,7);x.fill();x.fillStyle='#191917';x.beginPath();x.arc(s*ex+P.lx*er+Math.sin(t*.001)*er*.2,ey+P.ly*er,er*.45*Math.min(1,bl+.1),0,7);x.fill()}
 if(d>.2){x.lineWidth=5+d*5;x.globalAlpha=cl(d*1.4);for(const s of[-1,1]){x.beginPath();x.moveTo(s*(ex+er*1.3),ey-er*1.9);x.lineTo(s*(ex-er*1.1),ey-er*1.25);x.stroke()}x.globalAlpha=1-wh*.45}
 const mw=rx*(.34+d*.22-h*.12-wh*.16),mh=ry*(.04+talk*(.3-wh*.17)),my=ry*.38;x.lineWidth=4;if(ro>.35){const N=9;x.fillStyle='#f4f2eb';for(let i=0;i<N;i++){const q=4+talk*ry*.34*(.35+.65*Math.abs(Math.sin(i*1.9+Math.floor(t/70))));x.fillRect(-mw+i*(2*mw/(N-1))-2.5,my-q/2,5,q)}}else{x.fillStyle='#0d0d0c';x.beginPath();x.ellipse(0,my,mw,mh+2,0,0,7);x.fill();x.stroke();if(d>.45){x.fillStyle='#f4f2eb';for(const s of[-1,1]){x.beginPath();x.moveTo(s*mw*.55-6,my-mh*.8);x.lineTo(s*mw*.55+6,my-mh*.8);x.lineTo(s*mw*.55,my-mh*.8+10*d+mh*.4);x.fill()}}}
 x.restore();x.globalAlpha=1;
 // its voice leaves on both sides
 const gap=rx+34;for(let i=0;gap+i*12<W/2+Math.abs(cx-W/2);i++){const l=(P.down?talk:talk*.7)*Math.exp(-i*.045),raw=Math.sin(i*(1.1+h*1.4-d*.7)-t*.012*(1+P.x*.5)),sq=raw>0?1:-1,q=4+l*H*.34*Math.abs(raw*(1-ro)+sq*ro)*(1-wh*.55);x.fillStyle=grey(.3+.7*l);x.globalAlpha=(.75-wh*.35)*Math.exp(-i*.05);for(const s of[-1,1]){x.beginPath();x.roundRect(cx+s*(gap+i*12)-2.5,cy-q/2,5,q,ro>.5?0:2.5);x.fill()}}x.globalAlpha=1};
live(pc,drawFace);

// 10 effects that act out their name
const fxs=all('.fx button'),act2=b=>{b.classList.remove('go');b.getBoundingClientRect();b.classList.add('go');clearTimeout(b.t);b.t=setTimeout(()=>b.classList.remove('go'),2300)};fxs.forEach(b=>{b.onclick=()=>act2(b);b.addEventListener('pointerenter',e=>e.pointerType==='mouse'&&act2(b))});
if(!still){let seen=false,l=-1;new IntersectionObserver(e=>seen=e[e.length-1].isIntersecting).observe($('fx'));setInterval(()=>{if(!seen||$('fx').matches(':hover'))return;let n;do n=Math.random()*fxs.length|0;while(n===l);l=n;act2(fxs[n])},1500)}

// always offer the newest installer
fetch('https://api.github.com/repos/eYushaa/Vomic-RVC-Voice-Changer/releases/latest').then(r=>r.ok?r.json():0).then(d=>{const a=d&&d.assets.find(a=>/setup\.exe$/i.test(a.name));if(!a)return;all('.get').forEach(e=>e.href=a.browser_download_url);$('ver').textContent=d.tag_name.replace(/^v/,'');$('mb').textContent=Math.round(a.size/1e6)+' MB'}).catch(()=>{});
})()
