
(()=>{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const RM=matchMedia('(prefers-reduced-motion:reduce)').matches;
const TEXT="+19364997318";
// intro
const it=$('#intro');
if(it){if(RM||sessionStorage.dcsOven){it.remove()}else{sessionStorage.dcsOven=1;it.hidden=false;let done=false;const end=()=>{if(done)return;done=true;it.classList.add('go');setTimeout(()=>it.remove(),1100)};setTimeout(end,1600);it.addEventListener('click',end);addEventListener('keydown',end,{once:true})}}
// nav
const bg=$('#burger'),nav=$('#nav');
bg.addEventListener('click',()=>{const o=nav.classList.toggle('open');bg.setAttribute('aria-expanded',o);bg.setAttribute('aria-label',o?'Close menu':'Open menu')});
addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){nav.classList.remove('open');bg.setAttribute('aria-expanded','false');bg.focus()}});
// scroll meter, mobile bar, process
const root=document.documentElement,mb=$('#mbar'),hb=$('.heat'),proc=$('.proc');let tk=false;
function sc(){const h=root.scrollHeight-innerHeight,p=h>0?scrollY/h:0;hb.style.setProperty('--sp',p);mb&&mb.classList.toggle('show',scrollY>480);
 if(proc){const r=proc.getBoundingClientRect();const q=Math.max(0,Math.min(1,(innerHeight*.7-r.top)/r.height));proc.style.setProperty('--q',RM?1:q);$$('.pstep',proc).forEach((s,i,a)=>{if(RM||q>=(i+.3)/a.length)s.classList.add('on')})}tk=false}
addEventListener('scroll',()=>{if(!tk){tk=true;requestAnimationFrame(sc)}},{passive:true});sc();
const dm=$('#demo');dm&&$('button',dm).addEventListener('click',()=>dm.remove());
// reveals
const rv=$$('[data-r]');
if(RM||!('IntersectionObserver' in window))rv.forEach(e=>e.classList.add('in'));else{const io=new IntersectionObserver(es=>es.forEach(x=>{if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target)}}),{threshold:.1,rootMargin:'0px 0px -5% 0px'});rv.forEach(e=>io.observe(e))}
// odometers
const setOd=c=>{$('.od-s',c).style.transform='translateY(-'+(+c.dataset.d)+'em)'};
const st=$('.stats');if(st){if(RM)$$('.od-c').forEach(setOd);else{const io=new IntersectionObserver(es=>{if(es[0].isIntersecting){$$('.od-c',st).forEach((c,i)=>{$('.od-s',c).style.transitionDelay=i*110+'ms';setOd(c)});io.disconnect()}},{threshold:.3});io.observe(st)}}
// live status (America/Chicago)
const now=new Date(new Date().toLocaleString('en-US',{timeZone:'America/Chicago'})),d=now.getDay(),m=now.getHours()*60+now.getMinutes(),OPEN=[1,3,4,5];
$$('.hrs li').forEach(li=>{if(+li.dataset.d===d)li.classList.add('today')});
const isOpen=OPEN.includes(d)&&m>=540&&m<1020;let nx=d,k=0;do{nx=(nx+1)%7;k++}while(!OPEN.includes(nx)&&k<8);
const nm=['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];
const msg=isOpen?'Open now · until 5 PM':(OPEN.includes(d)&&m<540?'Closed · opens 9 AM today':'Closed · opens 9 AM '+(k===1?'tomorrow':nm[nx]));
$$('#status').forEach(s=>{s.classList.add(isOpen?'open':'closed');$('em',s).textContent=msg});
// magnetic
if(!RM&&matchMedia('(hover:hover)').matches)$$('.mag').forEach(b=>{b.addEventListener('mousemove',e=>{const r=b.getBoundingClientRect();b.style.transform='translate('+(e.clientX-r.left-r.width/2)*.12+'px,'+(e.clientY-r.top-r.height/2)*.2+'px)'});b.addEventListener('mouseleave',()=>b.style.transform='')});
// oven
$$('.oven').forEach(ov=>{const sl=$$('.ov-s',ov),chips=$$('.chip',ov),cap=$('.ov-cap span',ov),rk=$('.ov-cap b',ov),ix=$('.ov-i',ov),nd=$('.needle',ov);let i=0,t=null,user=false;
 const cols=[...new Set(sl.map(s=>s.dataset.c))];
 const go=n=>{n=(n+sl.length)%sl.length;if(n===i&&sl[n].classList.contains('on'))return;const im=$('img',sl[n]);im.loading='eager';
  const swap=()=>{sl[i].classList.remove('on');sl[n].classList.add('on');i=n;cap.textContent=sl[n].dataset.cap;rk.textContent='RACK '+String(n+1).padStart(2,'0');ix.textContent=String(n+1).padStart(2,'0')+' / '+String(sl.length).padStart(2,'0');
   const ci=cols.indexOf(sl[n].dataset.c);chips.forEach((c,j)=>{c.setAttribute('aria-selected',j===ci);c.tabIndex=j===ci?0:-1})};
  if(RM){swap();return}ov.classList.add('flash','hot');nd.style.setProperty('--deg','100deg');setTimeout(swap,260);setTimeout(()=>{ov.classList.remove('flash');nd.style.setProperty('--deg','-20deg')},700);setTimeout(()=>ov.classList.remove('hot'),1600)};
 chips.forEach((c,j)=>{c.addEventListener('click',()=>{stop();go(sl.findIndex(s=>s.dataset.c===cols[j]))});c.addEventListener('keydown',e=>{let n=null;if(e.key==='ArrowRight'||e.key==='ArrowDown')n=(j+1)%chips.length;if(e.key==='ArrowLeft'||e.key==='ArrowUp')n=(j-1+chips.length)%chips.length;if(e.key==='Home')n=0;if(e.key==='End')n=chips.length-1;if(n!==null){e.preventDefault();chips[n].click();chips[n].focus()}})});
 $$('.ovb',ov).forEach(b=>b.addEventListener('click',()=>{stop();go(i+ +b.dataset.d)}));
 const start=()=>{if(RM||user||t)return;t=setInterval(()=>go(i+1),4800)},stop=()=>{user=true;clearInterval(t);t=null};
 ov.addEventListener('mouseenter',()=>{clearInterval(t);t=null});ov.addEventListener('mouseleave',start);ov.addEventListener('focusin',()=>{clearInterval(t);t=null});
 new IntersectionObserver(es=>{if(es[0].isIntersecting)start();else{clearInterval(t);t=null}}).observe(ov);
 setTimeout(()=>sl.forEach(s=>{$('img',s).loading='eager'}),1500);if(!RM)nd.style.setProperty('--deg','-20deg')});
// powder dust canvas
const cv=$('.dust');
if(cv){const x=cv.getContext('2d');let W,H,ps=[],raf;const C=['#ff6a13','#ffb000','#d7262e','#c8ccd1'];
 const sz=()=>{const dp=Math.min(devicePixelRatio||1,2);W=cv.clientWidth;H=cv.clientHeight;cv.width=W*dp;cv.height=H*dp;x.setTransform(dp,0,0,dp,0,0);const n=Math.min(160,Math.round(W*H/9000));ps=Array.from({length:n},()=>({x:Math.random()*W,y:Math.random()*H,r:.6+Math.random()*1.8,vx:.1+Math.random()*.5,vy:-.05-Math.random()*.35,c:C[Math.random()*4|0],a:.2+Math.random()*.5}))};
 const draw=mv=>{x.clearRect(0,0,W,H);for(const p of ps){if(mv){p.x+=p.vx;p.y+=p.vy;if(p.x>W+5||p.y<-5){p.x=Math.random()*W*.6;p.y=H+5}}x.globalAlpha=p.a;x.fillStyle=p.c;x.beginPath();x.arc(p.x,p.y,p.r,0,6.283);x.fill()}};
 const loop=()=>{draw(true);raf=requestAnimationFrame(loop)};sz();addEventListener('resize',()=>{sz();if(RM)draw(false)});
 if(RM)draw(false);else new IntersectionObserver(es=>{cancelAnimationFrame(raf);if(es[0].isIntersecting)loop()}).observe(cv)}
// gallery filters + lightbox
const fl=$$('.fchip');fl.forEach(b=>b.addEventListener('click',()=>{fl.forEach(c=>{c.classList.toggle('on',c===b);c.setAttribute('aria-pressed',c===b)});const f=b.dataset.f;$$('.gi').forEach(g=>g.hidden=!(f==='all'||g.dataset.cat===f))}));
const lb=$('#lbx');
if(lb){const im=$('img',lb);let k=0,last=null,items=[];
 const open=n=>{k=(n+items.length)%items.length;im.src=items[k].dataset.full;im.alt=items[k].dataset.alt;lb.hidden=false;$('.lbx-x',lb).focus()};
 const close=()=>{lb.hidden=true;im.removeAttribute('src');last&&last.focus()};
 $$('.gi').forEach(a=>a.addEventListener('click',e=>{e.preventDefault();last=a;items=$$('.gi').filter(g=>!g.hidden);open(items.indexOf(a))}));
 $('.lbx-x',lb).onclick=close;$('.lbx-p',lb).onclick=()=>open(k-1);$('.lbx-n',lb).onclick=()=>open(k+1);lb.addEventListener('click',e=>{if(e.target===lb)close()});
 addEventListener('keydown',e=>{if(lb.hidden)return;if(e.key==='Escape')close();if(e.key==='ArrowLeft')open(k-1);if(e.key==='ArrowRight')open(k+1);if(e.key==='Tab'){const f=$$('button',lb),a=f.indexOf(document.activeElement);e.preventDefault();f[(a+(e.shiftKey?-1:1)+f.length)%f.length].focus()}});
 let sx=0;lb.addEventListener('touchstart',e=>sx=e.touches[0].clientX,{passive:true});lb.addEventListener('touchend',e=>{const dx=e.changedTouches[0].clientX-sx;if(Math.abs(dx)>50)open(k+(dx<0?1:-1))})}
// work order
const f=$('#wo');
if(f){const out=$('#out'),sms=$('#sms');$('#wono').textContent=String(1+Math.floor(Math.random()*9000)).padStart(4,'0');
 const build=()=>{const n=f.nm.value.trim(),it=f.item.value,q=f.qty.value||'1',c=(f.querySelector('input[name=col]:checked')||{}).value,nt=f.note.value.trim();
  const m='Hi DC\'s, '+(n?'this is '+n+'. ':'')+'I\'d like a powder coating quote: '+q+' x '+it.toLowerCase()+(c?', color: '+c:'')+'.'+(nt?' '+nt:'');out.value=m;sms.href='sms:'+TEXT+'?&body='+encodeURIComponent(m);f._msg=m};
 f.addEventListener('input',build);f.addEventListener('change',build);build();
 $('#cp').addEventListener('click',async e=>{try{await navigator.clipboard.writeText(out.value)}catch(_){out.select();document.execCommand('copy')}e.target.textContent='Copied';setTimeout(()=>e.target.textContent='Copy text',1800)})}
// easter egg: COAT
let sq='';addEventListener('keydown',e=>{if(e.target.closest&&e.target.closest('input,textarea,select'))return;sq=(sq+(e.key||'').toLowerCase()).slice(-4);if(sq==='coat'){sq='';const g=document.createElement('div');g.className='egg';g.setAttribute('aria-hidden','true');const C=['#ff6a13','#ffb000','#d7262e','#c8ccd1','#111'];if(!RM)g.innerHTML=Array.from({length:40},()=>'<i style="--c:'+C[Math.random()*5|0]+';--x:'+(Math.random()*800-400)+'px;--y:'+(Math.random()*600-300)+'px"></i>').join('');g.innerHTML+='<b>FRESH COAT!</b>';document.body.appendChild(g);setTimeout(()=>g.remove(),2000)}});
})();
