const r=document.documentElement,tenang=matchMedia('(prefers-reduced-motion:reduce)').matches;
r.classList.add('js');

// Judul naik dan angka menghitung saat masuk layar
const hitung=b=>{
  const n=+b.dataset.n,tulis=x=>b.textContent=Math.round(x).toLocaleString('id-ID');
  if(tenang)return tulis(n);
  const m=performance.now(),jalan=t=>{const x=Math.min(1,(t-m)/1500);tulis(n*(1-(1-x)**4));if(x<1)requestAnimationFrame(jalan)};
  requestAnimationFrame(jalan);
};
const mata=new IntersectionObserver(a=>a.forEach(e=>{
  if(!e.isIntersecting)return;
  mata.unobserve(e.target);
  e.target.dataset.n?hitung(e.target):e.target.classList.add('tampak');
}),{threshold:.25});
document.querySelectorAll('.naik,.angka b').forEach(e=>mata.observe(e));

// Foto bergerak sedikit lebih pelan dari halaman
if(!tenang){
  const foto=[...document.querySelectorAll('[data-pelan]')];
  let minta=0;
  const geser=()=>{minta=0;foto.forEach(f=>{const k=f.parentElement.getBoundingClientRect();if(k.bottom>-50&&k.top<innerHeight+50)f.style.transform=`translateY(${(-(k.top+k.height/2-innerHeight/2)/(innerHeight+k.height)*k.height*f.dataset.pelan).toFixed(1)}px)`})};
  addEventListener('scroll',()=>{minta||=requestAnimationFrame(geser)},{passive:true});
  addEventListener('resize',geser);geser();
}

// Proyek: digeser, diklik, atau lewat nomor
const rel=document.querySelector('.rel');
if(rel){
  const kartu=[...rel.children],nama=[...document.querySelectorAll('.nama h2')],ket=[...document.querySelectorAll('.ket div')],nomor=[...document.querySelectorAll('.nomor button')],N=kartu.length;
  let kini=0;
  const pasang=n=>{
    const lama=kini;kini=(n+N)%N;
    kartu.forEach((k,i)=>{
      let g=(i-kini+N)%N;if(g>N/2)g-=N;
      const dulu=+k.style.getPropertyValue('--g')||0;
      // kartu yang pindah ujung tidak melintas di depan
      if(Math.abs(g-dulu)>1){k.style.transition='none';k.style.opacity=0;k.style.setProperty('--g',g);k.offsetWidth;k.style.transition='';k.style.opacity=''}
      k.style.setProperty('--g',g);k.style.setProperty('--j',Math.abs(g));
      k.style.zIndex=g?0:1;k.tabIndex=g?-1:0;k.setAttribute('aria-hidden',!!g);
    });
    if(lama!==kini){const h=nama[kini];h.classList.add('belum');h.offsetWidth;h.classList.remove('belum')}
    [nama,ket].forEach(d=>d.forEach((e,i)=>e.classList.toggle('ada',i===kini)));
    nomor.forEach((b,i)=>i===kini?b.setAttribute('aria-current','true'):b.removeAttribute('aria-current'));
  };
  pasang(0);
  nomor.forEach((b,i)=>b.addEventListener('click',()=>pasang(i)));
  document.querySelector('.proyek').addEventListener('keydown',e=>{if(e.key==='ArrowRight')pasang(kini+1);if(e.key==='ArrowLeft')pasang(kini-1)});
  let x0=null,dx=0;
  rel.addEventListener('dragstart',e=>e.preventDefault());
  rel.addEventListener('pointerdown',e=>{if(e.button)return;x0=e.clientX;dx=0});
  addEventListener('pointermove',e=>{if(x0===null)return;dx=e.clientX-x0;if(Math.abs(dx)>6){rel.classList.add('tarik');rel.style.setProperty('--d',dx+'px')}});
  const lepas=()=>{if(x0===null)return;x0=null;rel.classList.remove('tarik');rel.style.setProperty('--d','0px');if(Math.abs(dx)>60)pasang(kini+(dx<0?1:-1))};
  addEventListener('pointerup',lepas);addEventListener('pointercancel',lepas);
  kartu.forEach((k,i)=>k.addEventListener('click',e=>{if(Math.abs(dx)>6)e.preventDefault();else if(i!==kini){e.preventDefault();pasang(i)}}));
}
