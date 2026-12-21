/* Shared by /beiwe/ and /beiwe/sobre/ */
{
document.getElementById('yr').textContent=new Date().getFullYear();
const $=s=>document.querySelector(s),panel=$('#panel'),veil=$('#veil'),head=$('header'),mob=$('#mob'),burger=$('#burger');

/* menu */
const btns=[...document.querySelectorAll('[data-p]')];let timer,hoverAt=0;
const show=id=>{clearTimeout(timer);
 btns.forEach(b=>b.setAttribute('aria-expanded',b.dataset.p===id));
 panel.querySelectorAll('section').forEach(s=>s.classList.toggle('on',s.id===id));
 panel.style.height=id?panel.querySelector('.on').offsetHeight+'px':0;
 panel.classList.toggle('open',!!id);veil.classList.toggle('open',!!id)};
const menu=o=>{mob.classList.toggle('open',o);burger.setAttribute('aria-expanded',o);burger.textContent=o?'Fechar':'Menu'};
btns.forEach(b=>{
 b.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse'){clearTimeout(timer);timer=setTimeout(()=>{hoverAt=Date.now();show(b.dataset.p)},90)}});
 b.addEventListener('click',()=>{if(Date.now()-hoverAt<500)return;show(b.getAttribute('aria-expanded')==='true'?null:b.dataset.p)})});
document.querySelectorAll('.bar nav>a,.bar .btn,.bar .brand').forEach(a=>a.addEventListener('pointerenter',()=>show(null)));
head.addEventListener('pointerleave',e=>{if(e.pointerType==='mouse'){clearTimeout(timer);timer=setTimeout(()=>show(null),180)}});
panel.addEventListener('pointerenter',()=>clearTimeout(timer));
panel.addEventListener('click',e=>{if(e.target.closest('a'))show(null)});
mob.addEventListener('click',e=>{if(e.target.closest('a'))menu(false)});
burger.addEventListener('click',()=>menu(!mob.classList.contains('open')));
veil.addEventListener('click',()=>show(null));
addEventListener('keydown',e=>{if(e.key==='Escape'){show(null);menu(false)}});

/* the rest is only for the front page */
if($('.probs')){
/* the demo video above the tiles loops on its own while it is on
   screen, apart from the tiles */
const view=$('.view'),still=matchMedia('(prefers-reduced-motion: reduce)').matches;
if(view.dataset.video){
 const v=document.createElement('video'),src='/beiwe/videos/'+view.dataset.video;
 v.muted=v.playsInline=v.controls=v.loop=true;v.preload='none';v.poster=src+'.jpg';v.src=src+'.mp4';
 v.setAttribute('aria-label','Demonstração da Beiwe');
 let seen=false,held=still,ours=false; /* held: paused by the visitor, so it is not restarted for them */
 v.addEventListener('play',()=>held=false);
 v.addEventListener('pause',()=>{if(!ours&&!document.hidden)held=true;ours=false});
 v.addEventListener('error',()=>v.remove()); /* back to the logo */
 const sync=()=>{if(seen&&!document.hidden){if(v.paused&&!held)v.play().catch(()=>{})}
  else if(!v.paused){ours=true;v.pause()}};
 new IntersectionObserver(([e])=>{seen=e.isIntersecting;sync()},{threshold:.5}).observe(view);
 document.addEventListener('visibilitychange',sync);view.append(v);
}
/* problem tiles, in a row: one open at a time; the open one moves on by itself every 8 s while the
   row is on screen and the mouse is not over it, until the visitor picks one */
const tiles=[...document.querySelectorAll('.tile')],row=$('.tiles'),STEP=8000;
let cur=0,auto=!still,inView=false,hover=false,t0=null,left=STEP;
/* scrolls the row so the open tile starts at its left edge, where it will be once the tile closed
   before it has shrunk (every closed tile is as wide as any other) */
const reveal=i=>{const closed=tiles.find((t,k)=>k!==i&&k!==cur).offsetWidth,gap=parseFloat(getComputedStyle(row).columnGap)||0;
 row.scrollTo({left:i*(closed+gap),behavior:still?'auto':'smooth'})};
const open=i=>{reveal(i);cur=i;tiles.forEach((t,k)=>{t.classList.toggle('on',k===i);t.querySelector('button').setAttribute('aria-expanded',k===i);t.style.removeProperty('--p')})};
const stop=()=>{auto=false;tiles[cur].style.removeProperty('--p')};
tiles.forEach((t,i)=>t.querySelector('button').addEventListener('click',()=>{stop();open(i)}));
/* --h: the height of the tallest tile when open, measured on an open copy of each */
const fit=()=>{let h=0;tiles.forEach(t=>{const c=t.cloneNode(true);c.removeAttribute('id');c.querySelectorAll('[id]').forEach(e=>e.removeAttribute('id'));
 c.classList.add('on','measure');row.append(c);h=Math.max(h,c.offsetHeight);c.remove()});row.style.setProperty('--h',h+'px')};
fit();document.fonts.ready.then(fit);addEventListener('resize',fit);
row.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse')hover=true});
row.addEventListener('pointerleave',()=>hover=false);
new IntersectionObserver(([e])=>inView=e.isIntersecting,{threshold:.4}).observe(row);
const tick=now=>{
 if(auto&&inView&&!hover&&!document.hidden){
  if(t0!==null)left-=now-t0;
  if(left<=0){left=STEP;open((cur+1)%tiles.length)}
  tiles[cur].style.setProperty('--p',(100*(1-left/STEP)).toFixed(2)+'%');
 }
 t0=now;if(auto)requestAnimationFrame(tick)};
if(auto)requestAnimationFrame(tick);
/* a menu link to one problem (#relatorios, #lembretes…) opens that tile */
const fromHash=()=>{const i=tiles.findIndex(t=>'#'+t.id===location.hash);if(i>=0){stop();open(i)}};
addEventListener('hashchange',fromHash);fromHash();
/* on arrival, the browser's own jump to the tile happens after fromHash and can leave it cut off */
addEventListener('load',()=>{if(tiles[cur].classList.contains('on')&&'#'+tiles[cur].id===location.hash)reveal(cur)});
}
}
