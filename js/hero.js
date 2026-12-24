// Первый экран: лента коробок с товарами. Всё внутри IIFE, чтобы имена не попадали в глобальную область
(() => {
const s=document.getElementById('s'),c=document.getElementById('c'),t=document.getElementById('t'),N=5,B=[];
if(!s||!c||!t)return;
const BOX='assets/img/fb2zb575.png';
// Фото товаров: впишите ссылку в img. Названия и цены пока примерные.
const P = [{
      name: 'Настольная лампа',
      price: '1 890 ₽',
      img: 'assets/img/f46wzxa6.png'
    },
{
  name: 'Беспроводные наушники',
  price: '2 490 ₽',
  img: 'assets/img/88b8682.png'
}, {
  name: 'Термобутылка',
  price: '990 ₽',
  img: 'assets/img/88b868d.png'
},
{
  name: 'Городской рюкзак',
  price: '3 290 ₽',
  img: 'assets/img/1988b86.png'
}, {
  name: 'Мягкая игрушка',
  price: '1 290 ₽',
  img: 'assets/img/7988b86.png'
}];
// false = коробка не открывается
const OPEN=true;
let act=null,x=0,last=0,T,v=1;
for(let i=0;i<N;i++){const b=document.createElement('button');b.className='b';b.setAttribute('aria-label','Показать товар');
b.innerHTML='<span class="i"><img src="'+BOX+'" alt=""><span class="l"><svg viewBox="0 0 60 14" ><text x="30" y="11" text-anchor="middle" textLength="50" lengthAdjust="spacingAndGlyphs">market<tspan fill="#d96541">way</tspan></text></svg></span></span>';
b.c=c.cloneNode(true);b.c.removeAttribute('id');b.c.className='c';const p=P[i],im=b.c.querySelector('img');b.c.querySelector('strong').textContent=p.price;
const nm=document.createElement('em');nm.textContent=p.name;im.nextSibling.replaceWith(nm);im.alt=p.name;
if(p.img)im.src=p.img;else{const h=document.createElement('div');h.className='ph';h.textContent='Фото позже';im.replaceWith(h)}
b.setAttribute('aria-label','Показать товар: '+p.name);
if(OPEN){const o=new Image();o.className='o';o.alt='';o.onload=()=>b.classList.add('can');o.src='assets/img/q5h5q7d5.png';b.querySelector('.i').appendChild(o)}
s.appendChild(b.c);
const on=()=>{clearTimeout(T);if(act!==b)off();act=b;b.classList.add('on');place();b.c.classList.add('on')};
b.onpointerenter=e=>{if(e.pointerType=='mouse')on()};b.onfocus=b.onclick=on;
b.onpointerleave=b.c.onpointerleave=e=>{if(e.pointerType=='mouse')T=setTimeout(off,250)};b.c.onpointerenter=()=>clearTimeout(T);b.onblur=()=>off();s.appendChild(b);B.push(b)}
c.remove();
function off(){if(act){act.classList.remove('on');act.c.classList.remove('on')}act=null}
s.onclick=e=>{if(!e.target.closest('.b'))off()};
function place(){const W=s.clientWidth,c=act.c,r=act.x+act.offsetWidth/2-c.offsetWidth/2;c.style.left=Math.max(8,Math.min(W-c.offsetWidth-8,r))+'px'}
const still=matchMedia('(prefers-reduced-motion:reduce)').matches;
function f(n){const W=s.clientWidth,d=last?Math.min(n-last,50):0;last=n;v+=((act||still?0:1)-v)*Math.min(1,d/180);x-=d*W*.00005*v;
const step=Math.max(W,s.clientHeight*1.251)*.29;B.forEach((b,i)=>{b.x=((x+i*step)%(N*step)+N*step)%(N*step)-step;b.style.transform=`translateX(${b.x}px)`});
t.style.backgroundPositionX=x+'px';if(act)place();requestAnimationFrame(f)}
addEventListener('keydown',e=>{if(e.key=='Escape')off()});
requestAnimationFrame(f);
let demoed=false;
const demo=()=>{if(demoed)return;demoed=true;setTimeout(()=>{if(act)return;const W=s.clientWidth,b=B.find(b=>b.x>W*.2&&b.x<W*.5)||B[1];b.onclick();setTimeout(()=>{if(act===b&&!b.matches(':hover'))off()},2500)},1200)};
// пока идёт загрузка, ждём сигнал от прелоудера; страховка на случай, если он не ответил
if(document.documentElement.classList.contains('loading')){
  addEventListener('app:ready',demo,{once:true});
  setTimeout(()=>{document.documentElement.classList.remove('loading');document.getElementById('pre')?.remove();demo()},9000)
}else demo();
})();
