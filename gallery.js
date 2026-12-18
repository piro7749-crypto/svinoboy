const select=s=>document.querySelector(s);
const thumbs=Array.from(document.querySelectorAll('.thumbs button'));
const overlay=select('dialog');
let index=0;
function change(n){
 index=(n+thumbs.length)%thumbs.length;
 const chosen=thumbs[index];
 for(const el of [select('.mainpic img'),select('dialog img')]){
  el.src=chosen.querySelector('img').src;
  el.alt=chosen.textContent;
 }
 select('.mainpic').dataset.pic=index;
 select('.number').textContent='0'+(index+1)+' / 0'+thumbs.length;
 thumbs.forEach((el,i)=>el.setAttribute('aria-pressed',i===index));
}
thumbs.forEach((el,i)=>el.onclick=()=>change(i));
for(const el of document.querySelectorAll('[data-pic]')) el.onclick=()=>{
 change(Number(el.dataset.pic));overlay.showModal();
};
select('.prev').onclick=()=>change(index-1);
select('.next').onclick=()=>change(index+1);
select('.close').onclick=()=>overlay.close();
overlay.onkeydown=e=>{
 if(e.key==='ArrowLeft')change(index-1);
 if(e.key==='ArrowRight')change(index+1);
};
overlay.onclick=e=>{if(e.target===overlay)overlay.close()};

// Svinoboy 1.6.10
const hero17=select('.hero'),model17=select('.model17'),skins17=Array.from(document.querySelectorAll('.looks button'));
let pink17=true;
function setSkin17(style){
 hero17.dataset.look=style;
 for(const btn of skins17)btn.setAttribute('aria-pressed',String(btn.dataset.look===style));
 const horror=style==='night',img=model17.querySelector('img');
 model17.disabled=horror;
 if(style==='classic')return;
 img.src=horror?'pig-night.webp?v=1610':pink17?'pig-pink.webp?v=1610':'pig-real.webp?v=1610';
 img.alt=horror?'Свинья из режима «Хоррор»':pink17?'Светлый Брызгун':'Рыжий Таран';
 model17.setAttribute('aria-label',horror?img.alt:img.alt+' · показать другую свинью');
}
for(const btn of skins17)btn.addEventListener('click',()=>setSkin17(btn.dataset.look));
model17.addEventListener('click',()=>{pink17=!pink17;setSkin17('real')});
