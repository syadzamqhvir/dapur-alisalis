// GANTI dengan nomor WhatsApp usahamu (awali 62, tanpa tanda +)
const NOMOR_WA = '6288239251508';

document.querySelectorAll('.wa').forEach(t => {
  t.href = `https://wa.me/${NOMOR_WA}?text=${encodeURIComponent('Halo, saya mau pesan.')}`;
  t.target = '_blank';
});

// Elemen muncul saat di-scroll
const pengamat = new IntersectionObserver(daftar => daftar.forEach(e =>
  e.target.classList.toggle('tampil', e.isIntersecting)), { threshold: 0.15 });
document.querySelectorAll('.muncul').forEach(el => pengamat.observe(el));

// Parallax gambar
const tenang = matchMedia('(prefers-reduced-motion: reduce)').matches;
function geser() {
  if (tenang) return;
  document.querySelectorAll('[data-geser]').forEach(el => {
    const r = el.parentElement.getBoundingClientRect();
    el.style.translate = `0 ${r.top * el.dataset.geser}px`;
  });
}
addEventListener('scroll', () => requestAnimationFrame(geser), { passive: true });
geser();

// Filter menu
const tombol = document.querySelectorAll('.filter button');
tombol.forEach(b => b.addEventListener('click', () => {
  tombol.forEach(x => x.classList.toggle('aktif', x === b));
  document.querySelectorAll('.galeri figure').forEach(f =>
    f.classList.toggle('sembunyi', b.dataset.f !== 'semua' && f.dataset.k !== b.dataset.f));
}));

// Kartu menu: tombol pesan otomatis menyebut nama menu
document.querySelectorAll('.pesan').forEach(a => {
  a.href = `https://wa.me/${NOMOR_WA}?text=${encodeURIComponent('Halo, saya mau pesan ' + a.dataset.menu + '.')}`;
  a.target = '_blank';
});
// Kartu muncul bergiliran
document.querySelectorAll('.galeri figure').forEach((f, i) => f.style.animationDelay = `${i * 0.08}s`);