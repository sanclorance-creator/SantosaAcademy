// Kalimat pertama berantakan, lalu hurufnya merapikan diri saat halaman digulir.
const acak=document.querySelector('.acak'),h1=document.querySelector('h1'),besar=document.querySelectorAll('.daun.besar');
const tenang=matchMedia('(prefers-reduced-motion:reduce)').matches;
// [geser x, geser y, putar] per huruf, tetap terbaca
const pola=[[0,.05,-9],[.02,-.07,7],[-.01,.09,-5],[.03,-.04,13],[-.02,.1,-12],[0,-.08,8],[.03,.04,-6],[-.01,-.1,11],[.01,.08,-14],[.02,-.03,6],[-.03,.1,9],[.01,-.09,-8],[0,.06,12],[.02,-.05,-10],[.05,.1,20]];
h1.setAttribute('aria-label',h1.textContent.replace(/\s+/g,' ').trim());
let n=0;
acak.innerHTML=acak.textContent.split(' ').map(k=>`<span class="kt" aria-hidden="true">${[...k].map(c=>{const[x,y,r]=pola[n++%pola.length];return`<i style="--x:${x};--y:${y};--r:${r}">${c}</i>`}).join('')}</span>`).join('');
document.querySelector('.rapi').setAttribute('aria-hidden','true');
if(!tenang){
  let minta=0;
  const gambar=()=>{
    minta=0;
    const t=innerHeight;
    if(scrollY<t*1.2)acak.style.setProperty('--k',Math.max(0,1-scrollY/(t*.38)).toFixed(3));
    besar.forEach(d=>{const r=d.parentElement.getBoundingClientRect();if(r.bottom>0&&r.top<t)d.style.transform=`rotate(${((t-r.bottom)/t*16).toFixed(2)}deg)`});
  };
  addEventListener('scroll',()=>{minta||=requestAnimationFrame(gambar)},{passive:true});
  gambar();
}
