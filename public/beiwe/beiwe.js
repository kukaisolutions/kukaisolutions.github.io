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
/* problem tiles: one open at a time; the open one moves on by itself every 8 s while the
   section is on screen and the mouse is not over it, until the visitor picks one */
const tiles=[...document.querySelectorAll('.tile')],box=$('.probs'),STEP=8000;
const still=matchMedia('(prefers-reduced-motion: reduce)').matches;
let cur=0,auto=!still,inView=false,hover=false,t0=null,left=STEP;
const open=i=>{cur=i;tiles.forEach((t,k)=>{t.classList.toggle('on',k===i);t.querySelector('button').setAttribute('aria-expanded',k===i);t.style.removeProperty('--p')})};
const stop=()=>{auto=false;tiles[cur].style.removeProperty('--p')};
tiles.forEach((t,i)=>t.querySelector('button').addEventListener('click',()=>{stop();open(i)}));
box.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse')hover=true});
box.addEventListener('pointerleave',()=>hover=false);
new IntersectionObserver(([e])=>inView=e.isIntersecting,{threshold:.4}).observe(box);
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
}
}
