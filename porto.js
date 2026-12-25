const $=i=>document.getElementById(i),tenang=matchMedia('(prefers-reduced-motion:reduce)');

// Proyek: ganti gambar, garis penanda ikut bergeser
const data=[['Belajar Data & HR','belajar-data-hr'],['Kantong','kantong'],['CERMAT','cermat-tour'],['Rumah Jepang 3D','rumah-jepang-3d']];
const tombol=[...$('pilih').querySelectorAll('button')],gambar=[...$('bingkai').querySelectorAll('img')];
let kini=0;
const ganti=n=>{
  kini=n;
  tombol.forEach((t,i)=>t.setAttribute('aria-pressed',i===n));
  gambar.forEach((g,i)=>g.classList.toggle('ada',i===n));
  $('garis').style.transform=`translateY(${n*100}%)`;
  $('buka').textContent='Buka '+data[n][0];
  $('buka').href='https://sanclorance-creator.github.io/'+data[n][1]+'/';
  $('bingkai').setAttribute('aria-label','Perbesar gambar '+data[n][0]);
};
tombol.forEach((t,i)=>t.addEventListener('click',()=>ganti(i)));

// Gambar membesar dari tempatnya
const d=$('besar');
const gerak=balik=>{
  if(tenang.matches||!d.animate)return Promise.resolve();
  const a=$('bingkai').getBoundingClientRect(),b=d.getBoundingClientRect();
  const k=[{transform:`translate(${a.left-b.left}px,${a.top-b.top}px) scale(${a.width/b.width},${a.height/b.height})`,opacity:.4},{transform:'none',opacity:1}];
  return d.animate(balik?k.reverse():k,{duration:balik?240:420,easing:'cubic-bezier(.2,.8,.2,1)'}).finished;
};
const tutup=()=>gerak(true).catch(()=>{}).then(()=>d.close());
$('bingkai').addEventListener('click',async()=>{
  const g=d.querySelector('img');g.src=gambar[kini].src;g.alt=gambar[kini].alt;
  d.querySelector('span').textContent=data[kini][0];
  try{await g.decode()}catch(e){}
  d.showModal();gerak(false).catch(()=>{});
});
d.querySelector('button').addEventListener('click',tutup);
d.addEventListener('click',e=>{if(e.target===d)tutup()});
d.addEventListener('cancel',e=>{e.preventDefault();tutup()});

// Menu: garis mengikuti bagian yang sedang dibaca
const taut=[...document.querySelectorAll('nav a')],bagian=taut.map(a=>document.querySelector(a.hash));
let aktif=-2;
const cek=()=>{
  $('kepala').classList.toggle('pekat',scrollY>innerHeight*.55);
  let n=-1;
  bagian.forEach((b,i)=>{if(b.getBoundingClientRect().top<innerHeight*.45)n=i});
  if(innerHeight+scrollY>=document.documentElement.scrollHeight-4)n=taut.length-1;
  if(n===aktif)return;
  aktif=n;
  taut.forEach((a,i)=>i===n?a.setAttribute('aria-current','true'):a.removeAttribute('aria-current'));
  const a=taut[n];
  $('tanda').style.transform=a?`translateX(${a.offsetLeft}px) scaleX(${a.offsetWidth/100})`:'scaleX(0)';
};
addEventListener('scroll',cek,{passive:true});
addEventListener('resize',()=>{aktif=-2;cek()});
(document.fonts?.ready??Promise.resolve()).then(()=>{aktif=-2;cek()});
cek();

// Cahaya mengikuti kursor, khusus perangkat dengan tetikus
if(matchMedia('(hover:hover) and (pointer:fine)').matches&&!tenang.matches){
  const p=$('pembuka'),s=$('cahaya');
  p.addEventListener('pointermove',e=>{const r=p.getBoundingClientRect();s.style.opacity=1;s.style.transform=`translate(${e.clientX-r.left}px,${e.clientY-r.top}px)`});
  p.addEventListener('pointerleave',()=>{s.style.opacity=0});
}
