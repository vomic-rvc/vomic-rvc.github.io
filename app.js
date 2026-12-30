(()=>{
const $=i=>document.getElementById(i),all=s=>[...document.querySelectorAll(s)],still=matchMedia('(prefers-reduced-motion:reduce)').matches;
const nap=ms=>new Promise(r=>setTimeout(r,ms)),cl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),out=x=>1-(1-cl(x))**3;
document.documentElement.classList.add('js');
// 0 the page in the language of the device: lang/xx.js holds the words, numbers keep their place as #1, #2, inner elements as <0></0>
const I=window.I18N||null,rtl=!!I&&document.documentElement.dir==='rtl',NUM=/\d+(?:\.\d+)*/g;
const keyOf=s=>s.replace(/\s+/g,' ').trim().replace(/(<\/?\d+>)|\d+(?:\.\d+)*/g,(m,t)=>t||'#');
const T=s=>{const o=T0(s);return I&&o!==s&&!/^w-okada v/.test(s)?o.replace(/w-okada/g,'w-\u2060okada'):o};
const T0=s=>{if(!I)return s;const n=s.replace(/<\/?\d+>/g,' ').match(NUM)||[],k=keyOf(s),dec=v=>I.comma&&/^\d+\.\d+$/.test(v)?v.replace('.',','):v;let o=I.t[k];if(o===undefined)o=/^# (ms|MB|GB)$/.test(k)?k.replace('#','#1'):s;
 if(o!==s)o=o.replace(/#(\d+)/g,(m,i)=>dec(n[i-1]??''));return rtl?o.replace(/[\d.,–]*\d\s(?:ms|MB|GB)/g,'\u2066$&\u2069'):o};
const units=()=>{const u=[],go=e=>{for(const c of e.children){if(c.matches('script,style,svg,canvas,select,[lang],.fx,h1,.name,.logo,.big'))continue;[...c.childNodes].some(n=>n.nodeType===3&&/[\p{L}]/u.test(n.data))?u.push(c):go(c)}};go(document.body);return u};
const flat=e=>{let i=0;return[...e.childNodes].map(n=>n.nodeType===3?n.data:n.nodeType===1?`<${i}>${n.textContent}</${i++}>`:'').join('')};
const ATTR=()=>[...document.querySelectorAll('[aria-label],img[alt]')].filter(e=>!e.closest('.fx,.name')).map(e=>[e,e.hasAttribute('aria-label')?'aria-label':'alt']).filter(([e,a])=>e.getAttribute(a));
if(I){document.title=T(document.title);all('meta[name=description],meta[property="og:description"]').forEach(m=>m.content=T(m.content));
 for(const e of units()){const s=flat(e),o=T(s);if(o===s)continue;const kids=[...e.children];e.replaceChildren(...o.split(/(<\d+>.*?<\/\d+>)/).filter(Boolean).map(p=>{const m=p.match(/^<(\d+)>(.*?)<\/\d+>$/);if(!m)return document.createTextNode(p);const k=kids[m[1]];if(k.textContent!==m[2])k.textContent=m[2];return k}))}
 if(I.comma)all('td').forEach(e=>{if(/^\d+\.\d+$/.test(e.textContent))e.textContent=e.textContent.replace('.',',')});
 const NAME=new Intl.DisplayNames([LANG],{type:'language'});for(const[e,a]of ATTR()){const v=e.getAttribute(a),m=v.match(/^Play (.+), \w+$/);e.setAttribute(a,m?I.play.replace('#w',T(m[1])).replace('#l',NAME.of(e.closest('details').dataset.l)):T(v))}
 if(LANG==='ru')document.querySelector('.big span').textContent='мс';
 // the headline: words rise one after the other, [the part in brackets] is the one that changes its voice
 const h1=document.querySelector('h1'),mo0=$('morph'),glue=I.solid?'':' ';let n=0;const w=t=>{const s=document.createElement('span');s.style.setProperty('--i',n++);t instanceof Node?s.append(t):s.textContent=t;return s};mo0.firstElementChild.textContent=I.h1.match(/\[(.+)\]/)[1];
 const parts=I.h1.split(/(\[.+\])/).flatMap(p=>p[0]==='['?[mo0]:p.trim().split(' ').filter(Boolean)).map(w);h1.replaceChildren(...parts.flatMap((p,i)=>i&&glue?[glue,p]:[p]));
 const nm0=$('name');nm0.setAttribute('aria-label',I.by);nm0.replaceChildren(...(rtl?I.by.split(/( )/):[...I.by]).map(c=>{if(c===' ')return'\u00a0';const s=document.createElement('span');s.setAttribute('aria-hidden','true');s.textContent=c;return s}));
 all('a[href$="#readme"]').forEach(a=>a.href=a.href.replace('#readme',`/blob/main/docs/readme/README.${LANG}.md`))}
document.documentElement.classList.remove('wait');
// the language menu: click, arrow keys, Home, End, Escape or a first letter
{const box=$('lang'),b=box.firstElementChild,m=b.nextElementSibling,os=[...m.children],now=os.find(o=>o.dataset.v===(window.LANG||'en'))||os[0];now.setAttribute('aria-selected','true');b.querySelector('span').textContent=now.textContent;
const show=(v,back)=>{box.classList.toggle('open',v);b.setAttribute('aria-expanded',v);if(v)now.focus({preventScroll:true});else if(back)b.focus({preventScroll:true})};
b.onclick=()=>show(!box.classList.contains('open'));
os.forEach(o=>o.onclick=()=>{if(o===now)return show(false,true);try{localStorage.setItem('lang',o.dataset.v)}catch{}const u=new URL(location);u.searchParams.delete('lang');history.replaceState(null,'',u);location.reload()});
box.addEventListener('keydown',e=>{const open=box.classList.contains('open'),i=os.indexOf(document.activeElement),n=os.length;if(!open){if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();show(true)}return}
let j=e.key==='ArrowDown'?(i+1)%n:e.key==='ArrowUp'?(i+n-1)%n:e.key==='Home'?0:e.key==='End'?n-1:e.key.length===1&&e.key!==' '?os.findIndex((o,k)=>k!==i&&o.textContent.toLowerCase().startsWith(e.key.toLowerCase())):-1;
if(e.key==='Escape'){e.preventDefault();show(false,true)}else if(j>=0){e.preventDefault();os[j].focus()}});
box.addEventListener('focusout',e=>{if(e.relatedTarget&&!box.contains(e.relatedTarget))show(false)});addEventListener('pointerdown',e=>{if(!box.contains(e.target))show(false)})}

// runs draw(t) only while the element is on screen
const live=(el,draw)=>{if(still){draw(1200);addEventListener('resize',()=>draw(1200));return}let on=false,id=0;const f=t=>{if(!on)return;draw(t);id=requestAnimationFrame(f)};new IntersectionObserver(e=>{const v=e[e.length-1].isIntersecting;if(v===on)return;on=v;cancelAnimationFrame(id);if(on)id=requestAnimationFrame(f)}).observe(el)};
const once=(el,fn,th=.35)=>{const o=new IntersectionObserver(e=>{if(e.some(q=>q.isIntersecting)){o.disconnect();fn()}},{threshold:th});o.observe(el)};
const fit=c=>{const r=Math.min(2,devicePixelRatio||1),W=c.clientWidth,H=c.clientHeight;if(c.width!==Math.round(W*r)||c.height!==Math.round(H*r)){c.width=Math.round(W*r);c.height=Math.round(H*r)}const x=c.getContext('2d');x.setTransform(r,0,0,r,0,0);x.clearRect(0,0,W,H);return[x,W,H]};
const grey=k=>{const c=Math.round(143+112*k);return`rgb(${c},${c},${c-Math.round(5*(1-k))})`};
const speech=t=>{t/=1000;const s=Math.max(0,Math.sin(t*1.1)+.75)/1.75;return Math.max(0,s*(.45+.3*Math.sin(t*5.3)+.25*Math.sin(t*8.7+1)))};
// reveal while scrolling
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.12});all('.rv').forEach(e=>io.observe(e));

// 1 plain words hop into the microphone and come out as somebody else
const st=$('stage'),cv=$('cv'),micEl=$('mic');let ac=null,tx=0,tilt=0,last=0,start=0,ate=-1,spat=-1;
const audio=()=>{ac=ac||new(window.AudioContext||window.webkitAudioContext)();ac.resume();return ac};
const g3={x:0,y:0,vx:0,vy:0,tx:0,ty:0,d:0};micEl.addEventListener('dragstart',e=>e.preventDefault());micEl.addEventListener('pointerdown',e=>{micEl.setPointerCapture(e.pointerId);Object.assign(g3,{d:1,sx:e.clientX,sy:e.clientY})});micEl.addEventListener('pointermove',e=>{if(!g3.d)return;const a=e.clientX-g3.sx,b=e.clientY-g3.sy,n=Math.hypot(a,b),s=n?170*(1-Math.exp(-n/170))/n:0;g3.tx=a*s;g3.ty=b*s});
['pointerup','pointercancel'].forEach(k=>micEl.addEventListener(k,()=>{g3.d=g3.tx=g3.ty=0}));
st.addEventListener('pointermove',e=>{const r=st.getBoundingClientRect();tx=((e.clientX-r.left)/r.width-.5)*2});st.addEventListener('pointerleave',()=>tx=0);
const P=2700,SANS='"Segoe UI",system-ui,-apple-system,sans-serif',SAY=['hello','hey','wow','haha','hello','hmm','yes','hi'],INK='#f4f2eb',mix=(a,b,u)=>a+(b-a)*u,smooth=u=>u*u*(3-2*u),hop=(u,n)=>Math.abs(Math.sin(u*n*Math.PI));
// f font, s size, y height over the floor (0..1), a turn, sx/sy stretch, o opacity, q steps
const WHO=[
 {f:'400 $px Impact,"Arial Black",sans-serif',s:1.95,y:u=>hop(u,2.5)*.22,a:(i,t)=>Math.sin(t*.02+i*2)*.13,w:.5},
 {f:'600 $px '+SANS,s:.66,y:(u,i,t)=>.12+u*.86+Math.sin(t*.005+i*.6)*.035,a:(i,t)=>Math.sin(t*.005+i*.6)*.2,air:1,x:'balloon'},
 {f:'700 $px Consolas,Menlo,monospace',s:1,q:9,y:(u,i)=>(Math.round(u*9)+i)%2*.13,a:(i,t,u)=>Math.round(u*9+i)%4*Math.PI/2*(Math.round(u*9)%3?0:1),x:'box',gap:1.45},
 {f:'italic 400 $px Georgia,serif',s:1.35,y:u=>.1+hop(u,1.5)*.5,a:(i,t)=>Math.sin(t*.004+i*.7)*.16,sy:(i,t)=>1.12+.3*Math.sin(t*.009+i*.8),x:'notes'},
 {f:'700 $px Consolas,Menlo,monospace',s:1.25,q:16,y:u=>Math.round(hop(u,3)*5)/5*.55,x:'pixel'},
 {f:'300 $px '+SANS,s:.95,o:.42,y:(u,i)=>hop(u+i*.02,8)*.05,x:'hush'},
 {f:'600 $px '+SANS,s:1.05,y:(u,i,t)=>.32+Math.sin(t*.004-i*.75)*.17,a:(i,t)=>Math.cos(t*.004-i*.75)*.4,x:'bubbles'},
 {f:'600 $px '+SANS,s:1.05,y:u=>hop(u,3)*.45,x:'echo'}];
const px=document.createElement('canvas'),pc=px.getContext('2d',{willReadFrequently:true});px.width=px.height=16;
const wide={};const spread=(x,w,f,g=1)=>{const k=w+f;if(wide[k])return wide[k];x.font=f;let a=0;const o=[...w].map(c=>{const m=x.measureText(c).width*g,p=a+m/2;a+=m;return p});return wide[k]=o.map(v=>v-a/2)};
function hero(t){const[x,W]=fit(cv),mh=micEl.clientHeight;x.translate(0,micEl.offsetTop);if(talk&&!still){change(x,W,mh,t);return}const cx=W/2,S=cl(mh*.125,30,44),floor=mh*.74,mouth=mh*.3,H=mh*.62;if(!start)start=t-(still?P+1150:0);const T=t-start,n=Math.floor(T/P),steps=[];
 for(let q=0;q<2;q++){g3.vx=(g3.vx+(g3.tx-g3.x)*(g3.d?.12:.05))*(g3.d?.7:.93);g3.vy=(g3.vy+(g3.ty-g3.y)*(g3.d?.12:.05))*(g3.d?.7:.93);g3.x+=g3.vx;g3.y+=g3.vy}
 tilt+=(tx-tilt)*.08;x.textAlign='center';x.textBaseline='alphabetic';let level=.16;
 for(const q of[n-1,n]){if(q<0)continue;const p=T-q*P,w=SAY[q%SAY.length],who=WHO[q%WHO.length],L=w.length;
  if(p>1060&&ate<q){ate=q;g3.vy+=5}if(p>1420&&spat<q){spat=q;g3.vx-=5+4*who.s;g3.vy-=4;st.classList.add('on')}
  level+=.72*smooth(cl((p-980)/260))*(1-smooth(cl((p-1420)/700)));
  // on the way in
  if(p<1500){const f=`600 ${S}px ${SANS}`,o=spread(x,w,f);x.fillStyle='#8f8e88';[...w].forEach((c,i)=>{const u=cl((p-(L-1-i)*50)/1150),k=smooth(cl((u-.74)/.26)),X=mix(-S*2,cx,1-(1-u)**1.25)+o[i]*(1-k),lift=hop(cl(u/.74),3)*.3*H,Y=mix(floor-lift,mouth,k),z=1-k*.8;if(u<=0||u>=1)return;x.save();x.globalAlpha=cl(u*9)*cl((1-u)*9);x.translate(X,Y);x.rotate(Math.sin(u*14+i)*.1);const e=lift<.05*H?.86:1.04;x.scale(z/e,z*e);x.font=f;x.fillText(c,0,0);x.restore();steps.push([X,cl(1-lift/(H*.16))*(1-k)*.8])})}
  // and out again
  if(p>1420){const sz=S*who.s,f=who.f.replace('$',Math.round(sz)),o=spread(x,w,f,who.gap||1),copies=who.x==='echo'?3:0;
   for(let e=copies;e>=0;e--)[...w].forEach((c,i)=>{let u=cl((p-1420-(L-1-i)*45-e*130)/2250);if(u<=0||u>=1)return;if(who.q)u=Math.round(u*who.q*2)/who.q/2;const open=out(u/.16),X=mix(cx,W+sz*2.2,who.air?u**1.15*.86:u)+o[i]*open,over=who.y(u,i,t),Y=mix(mouth,floor-over*H,out(u/.2)),sy=who.sy?who.sy(i,t):1;
    x.save();x.globalAlpha=(who.o||1)*cl(u*12)*cl((1-u)*6)*(e?.34/e:1);x.translate(X,Y);x.scale(mix(.2,1,open),mix(.2,1,open));x.fillStyle=x.strokeStyle=INK;x.lineWidth=1.6;
    if(who.x==='box'){const b=sz*.62;x.translate(0,-sz*.34);x.rotate(who.a(i,t,u));x.beginPath();x.roundRect(-b,-b,b*2,b*2,6);x.stroke();x.translate(0,sz*.34)}else if(who.a)x.rotate(who.a(i,t,u));
    if(who.x==='balloon'&&i===(L>>1)){const b=S*.62;x.beginPath();x.moveTo(0,-sz*.8);x.quadraticCurveTo(6*Math.sin(t*.004),-sz*1.3,0,-sz*2);x.stroke();x.beginPath();x.ellipse(0,-sz*2-b*1.1,b*.92,b*1.1,0,0,7);x.fill();x.globalAlpha*=.35;x.fillStyle='#000';x.beginPath();x.ellipse(-b*.3,-sz*2-b*1.5,b*.16,b*.3,.5,0,7);x.fill();x.fillStyle=INK;x.globalAlpha/=.35}
    if(who.x==='pixel'){pc.clearRect(0,0,16,16);pc.fillStyle='#fff';pc.font='700 15px Consolas,Menlo,monospace';pc.textAlign='center';pc.fillText(c,8,12);const d=pc.getImageData(0,0,16,16).data,b=sz*1.28/16;for(let a=0;a<256;a++)if(d[a*4+3]>105)x.fillRect((a%16-8)*b,((a>>4)-12)*b,b+.4,b+.4)}
    else{x.scale(1,sy);x.font=f;x.fillText(c,0,0)}x.restore();
    if(!e)steps.push([X,cl(1-over/.09)*(who.s>1.5?1.5:who.o?.25:.9)]);
    if(!e&&(who.x==='bubbles'||who.x==='notes')&&i%2===0){const v=(t*.0007+i*.31)%1;x.globalAlpha=.6*Math.sin(v*Math.PI)*cl(u*5)*cl((1-u)*6);x.fillStyle=x.strokeStyle=INK;const A=X+Math.sin(v*7+i)*9,B=Y-sz*1.1-v*H*.3;if(who.x==='notes'){x.font=`400 ${S*.6}px ${SANS}`;x.fillText(i%4?'♫':'♪',A,B)}else{x.lineWidth=1.5;x.beginPath();x.arc(A,B,2.5+i*1.1,0,7);x.stroke()}x.globalAlpha=1}});
   if(who.x==='hush'){const u=cl((p-1420)/2250);x.globalAlpha=.55*cl(u*8)*cl((1-u)*6);x.fillStyle=INK;x.font=`400 ${S*.5}px ${SANS}`;x.fillText('shh',mix(cx,W+sz*2.2,u),floor-S*1.35);x.globalAlpha=1}}}
 // the floor gives way under every step
 const skip=mh*.17;for(let i=0;skip+i*11<cx;i++)for(const s of[-1,1]){const X=cx+s*(skip+i*11);let b=0;for(const[a,v]of steps)b=Math.max(b,v*Math.exp(-(((X-a)/24)**2)));x.fillStyle=grey(cl(b*1.2+(s>0?.25:0)));x.globalAlpha=(.3+.7*cl(b))*(1-(skip+i*11)/cx)**.35;x.beginPath();x.roundRect(X-2.5,floor+10+b*7,5,5+b*mh*.13+2.5*Math.sin(i*.8-s*t*.003),2.5);x.fill()}x.globalAlpha=1;
 last+=(level-last)*(still?1:.16);pose(t)}
function pose(t,spin=1){micEl.style.transform=`translateX(-50%) translate(${(g3.x*.55).toFixed(1)}px,${(g3.y*.55).toFixed(1)}px) rotate(${(tilt*7+g3.x*.2).toFixed(2)}deg) scale(${((1-g3.y*.0022)*spin).toFixed(3)},${(1+g3.y*.0032).toFixed(3)})`;
 $('lv').setAttribute('transform',`translate(${(t*.05)%120} ${376-26-last*300})`)}

// the new voice bursts out of the microphone: thin strips of sound run to both sides of the screen and everything they pass sways like water
const LAM=135;let pond=null;
const wave=(dx,dy)=>{if(!pond)return[0,0,0];const r=Math.abs(dx),d=pond.R-r,a=pond.t,jolt=5*Math.exp(-a*6)*pond.k;let v=0;if(d>0)v=Math.sin(d/LAM*Math.PI*2)*Math.exp(-d/(LAM*1.9))*cl(d/26)*pond.k*pond.A/(1+r/1500);return[Math.sign(dx)*v*.35+jolt*Math.sin(a*83),v+jolt*Math.cos(a*71),v]};
function drop(){if(still||pond)return;const vw=innerWidth,vh=innerHeight,m=()=>{const b=st.getBoundingClientRect();return[b.left+b.width/2,b.top+micEl.clientHeight*.36]},[mx,my]=m(),seen=b=>b.width&&b.bottom>-60&&b.top<vh+60;
 const box=all('nav .w>*,h1>span,header .b,#go,main video,main canvas,main button,main .b,.big,.track').filter(e=>seen(e.getBoundingClientRect())),wrapped=[],SKIP='nav,h1,button,.b,.stage,.big,svg,script,style';
 for(const root of all('header,main')){const it=document.createTreeWalker(root,4),nodes=[];while(it.nextNode()){const n=it.currentNode,p=n.parentElement;if(n.data.trim()&&!p.closest(SKIP)&&seen(p.getBoundingClientRect()))nodes.push(n)}
  for(const n of nodes){const f=document.createDocumentFragment(),parts=n.data.split(/(\s+)/).filter(Boolean),l=parts.length-1,own=[];parts.forEach((w,i)=>{if(!w.trim()||(i===0&&n.previousSibling)||(i===l&&n.nextSibling)){f.append(w);return}const e=document.createElement('span');e.style.display='inline-block';e.textContent=w;own.push(e);f.append(e)});const kids=[...f.childNodes];n.replaceWith(f);wrapped.push([n,kids]);box.push(...own)}}
 const y0=scrollY,items=box.map(e=>{const b=e.getBoundingClientRect();return{e,x:b.left+b.width/2-mx,y:b.top+b.height/2-my}});
 const c=document.createElement('canvas');c.id='drop';c.setAttribute('aria-hidden','true');c.style.cssText='position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:-1';document.body.append(c);
 const far=Math.max(mx,vw-mx)+LAM,V=Math.max(330,far/1.2),END=far/V+1.15,t0=performance.now();
 pond={R:0,t:0,k:1,A:vw<700?13:20};try{navigator.vibrate?.([22,45,14])}catch{}
 const step=()=>{const a=(performance.now()-t0)/1000;if(a>=END){for(const{e}of items)e.style.translate=e.style.rotate=e.style.scale='';for(const[n,k]of wrapped)if(k[0].isConnected){k[0].before(n);k.forEach(q=>q.remove())}c.remove();pond=null;return}
  pond.t=a;pond.R=V*a;pond.k=1-smooth(cl((a-END+.8)/.8));
  for(const{e,x,y}of items){const[p,q,v]=wave(x,y);e.style.translate=`${p.toFixed(2)}px ${q.toFixed(2)}px`;e.style.rotate=`${(v*.16*(x<0?-1:1)).toFixed(2)}deg`;e.style.scale=(1+v*.006).toFixed(4)}
  const[g]=fit(c),[ox,oy]=m();
  const lap=vw<700?54:92;for(let i=0;i<4;i++){const R=pond.R-i*lap;if(R<=4)continue;const h=Math.min(innerHeight*.9,micEl.clientHeight*.55+R*.95),bow=h*.075,o=Math.exp(-i*.3)*(1-cl(R/far))**.5*cl(R/50);if(o<.01)continue;const f=g.createLinearGradient(0,oy-h/2,0,oy+h/2);f.addColorStop(0,'#f4f2eb00');f.addColorStop(.3,'#f4f2eb');f.addColorStop(.7,'#f4f2eb');f.addColorStop(1,'#f4f2eb00');g.strokeStyle=f;
   for(const q of[-1,1])for(const[w,k]of[[34,.05],[17,.1],[vw<700?5:7-i*.6,.85]]){const x=ox+q*R;g.lineWidth=w;g.globalAlpha=o*k;g.beginPath();g.moveTo(x-q*bow,oy-h/2);g.quadraticCurveTo(x+q*bow,oy,x-q*bow,oy+h/2);g.stroke()}}
  requestAnimationFrame(step)};step()}

// the button: one voice turns into another, word by word, as it is heard
const VOS=[{"w":[["Okay,",0.1,0.42],["this",0.82,1.06],["is",1.06,1.22],["how",1.22,1.38],["I",1.38,1.46],["normally",1.46,1.94],["sound.",1.94,2.34],["And",2.73,2.89],["this",2.97,3.21],["is",3.21,3.37],["how",3.37,3.61],["everyone",3.69,4.17],["hears",4.17,4.49],["me",4.57,4.73],["on",4.81,4.97],["Discord.",4.97,5.61]],"on":2.53,"l":"000025831275211000000000011147521354226887975544465542211111111511010010000000000006776531797312147421126765000189512998689874100899863111998651058775226422210214432201"},{"w":[["Okay,",0.1,0.34],["watch",0.57,0.89],["this.",0.89,1.21],["One,",1.31,1.78],["two,",1.88,2.36],["three,",2.47,2.87],["four,",2.96,3.35],["five,",3.64,3.93],["six,",4.01,4.43],["seven,",4.52,4.92],["eight.",5.04,5.33],["See?",5.4,5.72],["I",5.74,5.86],["never",5.86,6.1],["even",6.1,6.34],["stopped.",6.34,6.8]],"on":3.52,"l":"00035623252010000025895123124111222210000122367777555300002322976555541000154454334554100005943110011000000000386433321000112683000110000111776257653100497420000001226987300079999952877627751221963310001"},{"w":[["I",0.1,0.26],["haven't",0.26,0.58],["had",0.58,0.74],["my",0.74,0.9],["coffee",0.9,1.38],["yet,",1.38,1.7],["so",1.7,2.1],["I",2.18,2.34],["sound",2.34,2.66],["like",2.66,2.82],["this.",2.82,3.3],["Oh,",3.69,3.93],["much",3.93,4.49],["better.",4.49,4.89],["Still",5.24,5.56],["tired,",5.56,6.04],["though.",6.04,6.36]],"on":3.49,"l":"00002236678973653569723443201232697751134222333220001111333333100002223111164432222200012342212222220000000000005999986544467899960122004533143435310000000000011016976001226666555420045333562"},{"w":[["Can",0.1,0.26],["you",0.26,0.34],["still",0.34,0.58],["tell",0.58,0.9],["that",0.9,0.98],["it's",0.98,1.14],["me?",1.14,1.46],["How",1.76,1.92],["about",1.92,2.24],["now?",2.24,2.72],["Yeah,",3.01,3.25],["I",3.73,3.81],["didn't",3.81,4.13],["think",4.13,4.37],["so.",4.37,4.69]],"on":1.56,"l":"000015455532212975102167552374450122444444200000000000148777526976434788765554441000000000099995322223310000000058996685434201533311113222242"},{"w":[["Last",0.1,0.42],["round,",0.42,0.82],["my",1.06,1.3],["team",1.3,1.54],["heard",1.54,1.94],["this",1.94,2.18],["voice.",2.18,2.66],["New",3.0,3.3],["round,",3.3,3.7],["new",3.86,4.18],["voice.",4.18,4.66],["Okay,",4.98,5.38],["let's",5.46,5.78],["go.",5.78,6.1]],"on":2.8,"l":"000025899842215788777753321000000112346401246554424763111102542211001111111222210000000000046777654366555544444000000167898863069976532101111000000000199324841100000024699102217953111"}],go=$('go');let talk=null,flip=false,vi=0,VO=null,line=[];const bytes=[];const MAN='800 $px '+SANS,GIRL='italic 400 $px Georgia,serif';
const load=i=>bytes[i]||(bytes[i]=fetch(`voice${i+1}.mp3`).then(r=>{if(!r.ok)throw 0;return r.arrayBuffer()}).catch(e=>{bytes[i]=null;throw e}));
const quiet=()=>{if(!talk)return;const s=talk.src;talk=null;s.onended=null;try{s.stop()}catch{}go.textContent=T('Hear the voice change');go.setAttribute('aria-pressed','false');start=0;ate=spat=-1;st.classList.add('on')};
go.addEventListener('pointerenter',()=>load(vi).catch(()=>{}));
go.onclick=async()=>{if(talk){quiet();return}if(go.disabled)return;go.disabled=true;window.dispatchEvent(new Event('quiet-bench'));try{const a=audio(),b=await a.decodeAudioData((await load(vi)).slice(0)),s=a.createBufferSource();s.buffer=b;s.connect(a.destination);$('film').pause();flip=false;const at=a.currentTime+.35;s.start(at);VO=VOS[vi];line=[];VO.w.forEach(([w,a,b])=>[...(w+' ')].forEach((c,i)=>line.push({c,t:a+(b-a)*Math.min(1,i/w.length),g:a>VO.on})));st.classList.remove('on');talk={src:s,at};vi=(vi+1)%VOS.length;load(vi).catch(()=>{});s.onended=quiet;go.textContent=T('Stop');go.setAttribute('aria-pressed','true')}catch{go.textContent=T('The sound could not be loaded')}go.disabled=false};
$('film').addEventListener('play',quiet);window.addEventListener('quiet',quiet);
function change(x,W,mh,t){const now=ac.currentTime-talk.at-(ac.outputLatency||0),cx=W/2,S=cl(mh*.125,27,44),floor=mh*.74,skip=mh*.17,base=floor-mh*.115,lv=+(VO.l[Math.floor(Math.max(0,now)*30)]||0)/9,since=now-VO.on;
 const fm=MAN.replace('$',Math.round(S*.92)),fg=GIRL.replace('$',Math.round(S*1.12));if(talk.S!==S){talk.S=S;x.font=fm;for(const l of line)l.m=x.measureText(l.c).width+(l.c===' '?S*.1:0);x.font=fg;for(const l of line)l.o=l.g?x.measureText(l.c).width+(l.c===' '?S*.12:0):l.m}
 let head=line.length;for(let i=0;i<line.length;i++)if(line[i].t>now){const p=i?line[i-1].t:-.35;head=i-1+cl((now-p)/Math.max(.001,line[i].t-p));break}
 if(since>0&&!flip){flip=true;st.classList.add('on');g3.vy+=9;drop()}
 for(let q=0;q<2;q++){g3.vx=(g3.vx-g3.x*.05)*.93;g3.vy=(g3.vy+(-lv*7-g3.y)*.06)*.88;g3.x+=g3.vx;g3.y+=g3.vy}tilt+=(tx-tilt)*.08;
 x.textAlign='center';x.textBaseline='alphabetic';const H=Math.floor(head),part=head-H;
 const put=(l,X,isGirl,i)=>{if(l.c===' '||X<-60||X>W+60)return;const near=cl((Math.abs(X-cx)-skip*.55)/(S*1.1)),age=cl((cx-X)/cx);x.save();x.globalAlpha=near*(X>cx?.5:1);x.fillStyle=X>cx?'#8f8e88':isGirl?INK:'#b9b8b1';
  const y=isGirl?base-Math.sin(t*.0042+X*.022)*mh*.05*(1-age*.3)-mh*.03:base+(X>cx?0:-Math.abs(Math.sin(X*.045))*mh*.035);const yy=mix(mh*.36,y,smooth(near)),wv=wave(X-cx,yy-mh*.36);x.translate(X+wv[0],yy+wv[1]);x.rotate(wv[2]*.012+(isGirl?Math.sin(t*.0042+X*.022+1.2)*.13:0));x.scale(mix(.3,1,near),mix(.3,1,near)*(isGirl?1:1+lv*.1*(1-age)));x.font=isGirl?fg:fm;x.fillText(l.c,0,0);x.restore();
  if(isGirl&&i%5===0&&X<cx-skip){const v=(t*.0006+i*.37)%1;x.globalAlpha=Math.sin(v*Math.PI)*.7;x.fillStyle=INK;const r=2.6*Math.sin(v*Math.PI)+.6,A=X+Math.sin(i)*8,B=y-S-v*mh*.16;x.beginPath();x.moveTo(A,B-r*2);x.quadraticCurveTo(A,B,A+r*2,B);x.quadraticCurveTo(A,B,A,B+r*2);x.quadraticCurveTo(A,B,A-r*2,B);x.quadraticCurveTo(A,B,A,B-r*2);x.fill();x.globalAlpha=1}};
 let X=cx+skip-(line[H]?line[H].m*part:0);for(let i=Math.max(0,H);i<line.length&&X<W+60;i++){const w=line[i].m;put(line[i],X+w/2,false,i);X+=w}
 const said=[];X=cx-skip-(line[H]?line[H].o*part:0);for(let i=Math.min(H,line.length)-1;i>=0&&X>-60;i--){X-=line[i].o;said.push([X,line[i]]);put(line[i],X+line[i].o/2,line[i].g,i)}
 // every word carries its own sound underneath, up and down from one line
 const loud=q=>+(VO.l[Math.max(0,Math.round(q*30))]||0)/9;let k=0;
 for(let i=0;skip+i*11<cx;i++)for(const s of[-1,1]){const A=cx+s*(skip+i*11);let b=0,g=false;if(s<0){while(k<said.length&&said[k][0]>A)k++;if(k<said.length){const[x0,l]=said[k],e=l.t+Math.min(.12,Math.max(.03,(k?said[k-1][1].t:now)-l.t))*cl((A-x0)/l.o);b=Math.max(loud(e),.6*loud(e-.04),.6*loud(e+.04))*(.86+.14*Math.sin(i*1.7+t*.006));g=l.g}}
  x.fillStyle=g?INK:grey(cl(b*.7));x.globalAlpha=(.3+.7*cl(b*1.6))*(1-(skip+i*11)/cx)**.35;const h=5+b*mh*.17,w=g?3.5:6;x.beginPath();{const wv=wave(A-cx,floor-mh*.36);x.roundRect(A-w/2+wv[0],floor+2-h/2+wv[1],w,h,w/2)};x.fill()}
 x.globalAlpha=1;last+=((since>0?.45+.5*lv:.12+.4*lv)-last)*.2;pose(t,since>0&&since<.9?Math.cos(out(since/.9)*Math.PI*4):1)}
live(st,hero);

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
const race=()=>{const me=++rid,bar=r=>r.querySelector('i').style;rows.forEach(r=>{bar(r).transform='scaleX(0)';r.querySelector('b').textContent=T('0 ms');r.classList.remove('hit')});
 // real speed: every bar takes exactly as long as the program does
 setTimeout(()=>{const s=performance.now(),f=()=>{if(me!==rid)return;const q=performance.now()-s;let left=0;rows.forEach((r,i)=>{const d=q>=ms[i];bar(r).transform=`scaleX(${cl(q/ms[i])})`;r.querySelector('b').textContent=d?lab[i]:T(Math.floor(q)+' ms');if(d)r.classList.add('hit');else left=1});if(left)requestAnimationFrame(f);else setTimeout(()=>me===rid&&rows.forEach(r=>r.classList.remove('hit')),350)};requestAnimationFrame(f)},450)};
if(!still){rows.forEach(r=>{r.querySelector('i').style.transform='scaleX(0)';r.querySelector('b').textContent=T('0 ms')});once($('race'),race,.6)}$('again').onclick=race;if(still)$('again').hidden=true;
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
const TNR='"Times New Roman",serif',CN='"Courier New",monospace',OWN={zh:[['',''],['KaiTi,STKaiti,"Kaiti SC",serif','400'],['SimSun,"Songti SC","Noto Serif CJK SC",serif','700'],['"Microsoft YaHei","PingFang SC",sans-serif','900'],['FangSong,STFangsong,serif','400'],['"Microsoft YaHei Light","PingFang SC",sans-serif','200']],
 ja:[['',''],['"Yu Mincho","Hiragino Mincho ProN","Noto Serif CJK JP",serif','400'],['"MS Gothic","Osaka-Mono",monospace','400'],['"BIZ UDPGothic","Hiragino Kaku Gothic StdN",Meiryo,sans-serif','900'],['"UD Digi Kyokasho N-R","Klee One","YuKyokasho",cursive','400'],['"Yu Mincho Demibold","Hiragino Mincho ProN",serif','700'],['"Yu Gothic Light","Hiragino Sans",sans-serif','200']],
 he:[['',''],[TNR,'700'],[CN,'700'],['"Arial Black",Arial,sans-serif','900'],['Gisha,"Segoe UI Light",sans-serif','200'],['David,"New Peninim MT",'+TNR,'400'],['Tahoma,sans-serif','700']],
 ar:[['',''],['"Sakkal Majalla","Geeza Pro",'+TNR,'700'],[TNR,'400'],['"Arabic Typesetting","Al Nile",'+TNR,'400'],[CN,'700'],['Tahoma,sans-serif','700'],['"Segoe UI Light",sans-serif','200']]};OWN.fa=OWN.ar;
const mo=$('morph'),mb=mo.firstElementChild,FACES=OWN[window.LANG]||[['',''],['Georgia,serif','italic 400'],['Consolas,Menlo,monospace','700'],['Impact,Haettenschweiler,sans-serif','400'],['"Segoe Script","Snell Roundhand",cursive','700'],['"Courier New",monospace','400'],['"Arial Black",Arial,sans-serif','900'],['"Segoe UI Light","Helvetica Neue",sans-serif','200']];let fc=0;
// the real word stays in place unseen and holds the line; a copy on top changes its face
const mi=document.createElement('i'),mk=document.createElement('u'),mc=document.createElement('em');mi.setAttribute('aria-hidden','true');mc.textContent=mb.textContent;mi.append(mk,mc);mo.append(mi);
const face=(n,soft=1)=>{fc=n;const c=mc.style,px=mb.offsetWidth;c.fontFamily=c.fontStyle=c.fontWeight=c.marginLeft=c.transform='';mi.style.top=0;const base=mk.offsetTop,[a,b]=FACES[n];c.fontFamily=a;c.fontStyle=/italic/.test(b)?'italic':'';c.fontWeight=b.replace('italic ','');const w=mc.offsetWidth,s=n?Math.min(1.25,px/w):1;mi.style.top=base-mk.offsetTop+'px';c.marginLeft=(px-w)/2+'px';c.transform=`scale(${s})`;mo.classList.add('on');
 if(!still&&soft)mc.animate([{transform:`scale(${s*1.1},${s*.55}) skewX(-22deg)`,opacity:.4},{transform:`scale(${s*.97},${s*1.12}) skewX(7deg)`,opacity:1,offset:.55},{transform:`scale(${s})`,opacity:1}],{duration:300,easing:'ease-out'})};
mo.onclick=()=>face((fc+1)%FACES.length);let quick=0;mo.addEventListener('pointerenter',()=>{if(still)return;clearInterval(quick);quick=setInterval(()=>face((fc+1)%FACES.length),260)});mo.addEventListener('pointerleave',()=>clearInterval(quick));
if(!still)setTimeout(()=>{face(1);setInterval(()=>{if(scrollY<innerHeight)face((fc+1)%FACES.length)},1300)},2000);

// 8 effects that act out their name
const fxs=all('.fx button'),act2=b=>{b.classList.remove('go');b.getBoundingClientRect();b.classList.add('go');clearTimeout(b.t);b.t=setTimeout(()=>b.classList.remove('go'),2300)};fxs.forEach(b=>{b.onclick=()=>act2(b);b.addEventListener('pointerenter',e=>e.pointerType==='mouse'&&act2(b))});
if(!still){let seen=false,l=-1;new IntersectionObserver(e=>seen=e[e.length-1].isIntersecting).observe($('fx'));setInterval(()=>{if(!seen||$('fx').matches(':hover'))return;let n;do n=Math.random()*fxs.length|0;while(n===l);l=n;act2(fxs[n])},1500)}

// 9 the button in the bar steps in once the big one is out of sight
new IntersectionObserver(e=>document.querySelector('nav').classList.toggle('on',!e[e.length-1].isIntersecting),{rootMargin:'-58px 0px 0px 0px'}).observe(document.querySelector('header .get'));

// 10 the benchmark: the same story before and after, in ten languages
const be=$('bench');if(be){let D=null,pick={s:'m',c:'10'},snd=null,cur=null,raf=0;const rowsB=[...be.querySelectorAll('.take')],btns=[...be.querySelectorAll('.pick button')],lang=r=>r.closest('details').dataset.l,key=r=>{const k=r.dataset.k;return lang(r)+'_'+pick.s+(k==='raw'?'':'_'+k+pick.c)};
 const paint=r=>{const c=r.querySelector('canvas'),k=devicePixelRatio||1,w=c.clientWidth,h=c.clientHeight;if(!w||!D)return;if(c.width!==Math.round(w*k)){c.width=Math.round(w*k);c.height=Math.round(h*k)}const g=c.getContext('2d');g.setTransform(k,0,0,k,0,0);g.clearRect(0,0,w,h);const P=D.peaks[key(r)]||'',n=Math.floor(w/5),at=r===cur&&snd&&snd.duration?snd.currentTime/snd.duration:-1;for(let i=0;i<n;i++){const v=parseInt(P[Math.floor(i/n*P.length)]||'0',36)/35,H=Math.max(2,v*h);g.fillStyle=i/n<=at?'#f4f2eb':'#5b5a54';g.beginPath();g.roundRect(i*5,(h-H)/2,3,H,1.5);g.fill()}};
 const loop=()=>{cancelAnimationFrame(raf);if(cur){paint(cur);if(snd&&!snd.paused)raf=requestAnimationFrame(loop)}};
 const halt=()=>{if(snd)snd.pause();if(cur){cur.classList.remove('on');cur.querySelector('button').setAttribute('aria-pressed','false');const o=cur;cur=null;paint(o)}};
 const go=(r,at)=>{const from=at??(cur&&snd&&lang(cur)===lang(r)?snd.currentTime:0);halt();document.querySelectorAll('video').forEach(v=>v.pause());window.dispatchEvent(new Event('quiet'));const s=snd=new Audio('bench/'+key(r)+'.mp3');cur=r;r.classList.add('on');r.querySelector('button').setAttribute('aria-pressed','true');if(from)s.addEventListener('loadedmetadata',()=>{s.currentTime=Math.min(from,s.duration-.1)},{once:true});s.onended=()=>{if(snd===s)halt()};s.play().then(loop,()=>{if(snd===s)halt()})};
 const show=()=>{btns.forEach(b=>b.setAttribute('aria-pressed',String(pick[b.dataset.g]===b.dataset.v)));if(!D)return;rowsB.forEach(r=>{if(r.dataset.k!=='raw'){const v=D.runs[key(r)];r.querySelector('p').innerHTML=v?`${v.slow?'<span class="tag no">'+T('Can’t keep up')+'</span>':v.best?'<span class="tag">'+T('Better sound')+'</span>':''}<b>${T(v.ms.toFixed(1)+' ms')}</b>`:''}paint(r)});be.querySelectorAll('.saybox').forEach(t=>t.textContent=D.text[t.closest('details').dataset.l+'_'+pick.s]||'')};
 rowsB.forEach(r=>{r.querySelector('button').onclick=()=>r===cur?halt():go(r);r.querySelector('canvas').onclick=e=>go(r,15*e.offsetX/e.currentTarget.clientWidth)});
 btns.forEach(b=>b.onclick=()=>{const {g,v}=b.dataset,was=cur;if(pick[g]===v)return;const at=g==='c'&&snd?snd.currentTime:0;if(was&&g==='c'&&was.dataset.k==='raw'){pick[g]=v;show();return}if(was)halt();pick[g]=v;show();if(was)go(was,at)});
 be.querySelectorAll('details').forEach(d=>d.addEventListener('toggle',()=>{if(!d.open&&cur&&d.contains(cur))halt();d.querySelectorAll('.take').forEach(paint)}));
 window.addEventListener('quiet-bench',halt);document.querySelectorAll('video').forEach(v=>v.addEventListener('play',halt));
 addEventListener('resize',()=>D&&rowsB.forEach(paint));new IntersectionObserver((e,o)=>{if(e.some(x=>x.isIntersecting)){o.disconnect();fetch('bench/data.json').then(r=>r.json()).then(d=>{D=d;show()})}},{rootMargin:'900px'}).observe(be)}

// always offer the newest installer
fetch('https://api.github.com/repos/eYushaa/Vomic-RVC-Voice-Changer/releases/latest').then(r=>r.ok?r.json():0).then(d=>{const a=d&&d.assets.find(a=>/setup\.exe$/i.test(a.name));if(!a)return;all('.get').forEach(e=>e.href=a.browser_download_url);$('ver').textContent=d.tag_name.replace(/^v/,'');$('mb').textContent=T(Math.round(a.size/1e6)+' MB')}).catch(()=>{});
})()
