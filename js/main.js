/* ============================================================
   PORTFOLIO — main.js
   Fungsi:
   1. Scroll Reveal — elemen muncul saat di-scroll
   2. Navbar shadow saat scroll ke bawah
   ============================================================ */


/* ============================================================
   1. SCROLL REVEAL
   Cara kerja:
   - Semua elemen dengan class "reveal" mulai tersembunyi (lihat CSS)
   - IntersectionObserver mengamati setiap elemen
   - Saat elemen masuk layar, tambahkan class "visible" → muncul dengan animasi
   ============================================================ */

// Pilih semua elemen yang ingin dianimasikan saat scroll
const revealElements = document.querySelectorAll(
  '.about, .project-card, .contact-heading, .contact-links'
);

// Tambahkan class "reveal" ke setiap elemen
revealElements.forEach(el => el.classList.add('reveal'));

// Buat observer
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        // Setelah muncul, tidak perlu diamati lagi
        observer.unobserve(entry.target);
      }
    });
  },
  {
    threshold: 0.1,      // Mulai animasi saat 10% elemen terlihat
    rootMargin: '0px 0px -50px 0px'  // Sedikit sebelum elemen sampai ke layar
  }
);

// Mulai mengamati setiap elemen
revealElements.forEach(el => observer.observe(el));


/* ============================================================
   2. NAVBAR — tambah bayangan saat scroll
   ============================================================ */

const navbar = document.querySelector('.navbar');

window.addEventListener('scroll', () => {
  if (window.scrollY > 20) {
    navbar.style.boxShadow = '0 1px 20px rgba(0,0,0,0.06)';
  } else {
    navbar.style.boxShadow = 'none';
  }
});
