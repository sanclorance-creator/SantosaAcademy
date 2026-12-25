// Tombol di halaman contoh tidak menghubungi siapa pun, hanya menjelaskan fungsinya.
const p=document.getElementById('pesan');let t;
document.querySelectorAll('[data-pesan]').forEach(b=>b.addEventListener('click',()=>{
  p.textContent=b.dataset.pesan;p.classList.add('ada');clearTimeout(t);t=setTimeout(()=>p.classList.remove('ada'),4200);
}));
