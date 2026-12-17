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
