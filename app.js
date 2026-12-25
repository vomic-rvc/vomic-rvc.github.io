(()=>{
const $=i=>document.getElementById(i),all=s=>[...document.querySelectorAll(s)],still=matchMedia('(prefers-reduced-motion:reduce)').matches;
const cl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),out=x=>1-(1-cl(x))**3;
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
$('sw').onclick=()=>{touched=true;push=1;set(on?0:1)};micEl.addEventListener('click',()=>$('sw').click());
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
 k+=(on-k)*(still?1:.08);tilt+=(tx-tilt)*.08;micEl.style.transform=`translateX(-50%) rotate(${(tilt*7).toFixed(2)}deg)`;
 const skip=mh*.29;for(let i=0;skip+i*11<W/2;i++){for(const s of[-1,1]){const X=W/2+s*(skip+i*11),near=px<0?0:Math.exp(-(((X-px)/70)**2)),h=4+cl(hist[Math.min(239,i)]+near*.45,0,1.2)*mh*.5*(.62+.38*Math.sin(i*1.7+t*.006));x.fillStyle=grey(cl(k+near*.4));x.globalAlpha=Math.max(near*.9,(1-(skip+i*11)/(W/2))**.8*.9);x.beginPath();x.roundRect(X-2.5,mh*.42-h/2,5,h,2.5);x.fill()}}
 $('lv').setAttribute('transform',`translate(${(t*.05)%120} ${376-26-last*300})`)}
live(st,hero);if(still)set(1);else setTimeout(()=>touched||set(1),2200);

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
const num=$('num');if(!still)once(num,()=>{const s=performance.now(),f=t=>{const q=out((t-s)/1500);num.textContent=Math.round(175-135*q);if(q<1)requestAnimationFrame(f)};requestAnimationFrame(f)});
const rows=all('.row'),ms=rows.map(r=>+r.dataset.ms),lab=rows.map(r=>r.querySelector('b').textContent);let rid=0;
const race=()=>{const s=performance.now(),me=++rid;$('again').disabled=true;const f=t=>{if(me!==rid)return;const q=Math.max(0,t-s)/10;rows.forEach((r,i)=>{const d=q>=ms[i];r.querySelector('i').style.transform=`scaleX(${cl(q/ms[i])})`;r.querySelector('b').textContent=d?lab[i]:Math.round(q)+' ms';r.classList.toggle('hit',d&&q<ms[i]+16)});if(q<195)requestAnimationFrame(f);else{$('again').disabled=false}};requestAnimationFrame(f)};
if(!still){rows.forEach(r=>{r.querySelector('i').style.transform='scaleX(0)';r.querySelector('b').textContent='0 ms'});once($('race'),race,.6)}$('again').onclick=race;if(still)$('again').hidden=true;
const tick=(a,at,f)=>{const o=a.createOscillator(),g=a.createGain();o.frequency.value=f;g.gain.setValueAtTime(0,at);g.gain.linearRampToValueAtTime(.5,at+.001);g.gain.exponentialRampToValueAtTime(.001,at+.022);o.connect(g).connect(a.destination);o.start(at);o.stop(at+.03)};
rows.forEach((r,i)=>r.querySelector('button').onclick=()=>{const a=audio(),n=a.currentTime+.08;for(let j=0;j<3;j++){tick(a,n+j*.75,1500);tick(a,n+j*.75+ms[i]/1000,800);if(!still)setTimeout(()=>r.querySelector('i').animate([{transform:'scaleX(0)'},{transform:'scaleX(1)'}],{duration:ms[i]}),80+j*750)}});

// 5 look closer
const Z=[[306,262,1.75],[306,592,1.9],[306,500,2.1],[602,757,1.9]],shot=$('shot'),tabs=all('.f button');let user=false,cur=-1;
const zoom=i=>{cur=i;tabs.forEach((b,j)=>b.setAttribute('aria-pressed',j===i));if(i<0){shot.style.transform='none';return}const[X,Y,S]=Z[i],c=(v,s)=>cl(50-v*100*s,100-100*s,0);shot.style.transformOrigin='0 0';shot.style.transform=`translate(${c(X/1280,S)}%,${c(Y/800,S)}%) scale(${S})`};
tabs.forEach((b,i)=>b.onclick=()=>{user=true;zoom(cur===i?-1:i)});shot.onclick=()=>{user=true;zoom(-1)};
if(!still)once(shot,()=>{const f=()=>{if(user)return;zoom(cur>=3?-1:cur+1);setTimeout(f,cur<0?2600:3000)};setTimeout(f,1500)},.6);

// 6 the name moves like a sound wave
const nm=$('name'),L=[...nm.children];let nx=-1;nm.addEventListener('pointermove',e=>nx=e.clientX);nm.addEventListener('pointerleave',()=>nx=-1);const y=L.map(()=>0);
if(!still)live(nm,t=>L.forEach((e,i)=>{const r=e.offsetLeft+e.offsetWidth/2+nm.getBoundingClientRect().left-nm.offsetLeft,near=nx<0?0:Math.exp(-(((r-nx)/60)**2)),g=-near*22-Math.max(0,Math.sin(t*.0016-i*.32)-.75)*26;y[i]+=(g-y[i])*.15;e.style.transform=`translateY(${y[i].toFixed(2)}px)`}));

// always offer the newest installer
fetch('https://api.github.com/repos/eYushaa/Vomic-RVC-Voice-Changer/releases/latest').then(r=>r.ok?r.json():0).then(d=>{const a=d&&d.assets.find(a=>/setup\.exe$/i.test(a.name));if(!a)return;all('.get').forEach(e=>e.href=a.browser_download_url);$('ver').textContent=d.tag_name.replace(/^v/,'');$('mb').textContent=Math.round(a.size/1e6)+' MB'}).catch(()=>{});
})()
