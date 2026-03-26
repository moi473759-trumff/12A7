// ============================================================
//  12A7 Class Website — Interactive JS
// ============================================================

// ---------- Gallery images (for lightbox navigation) ----------
const galleryImages = [
  '10.jpg','11.jpg','12.jpg','13.jpg','14.jpg',
  '15.jpg','16.jpg','17.jpg','18.jpg','19.jpg',
  'GK1.jpg','GK2.jpg','GK3.jpg','GK4.jpg','GK5.jpg'
];
let currentLbIndex = 0;

// ---------- Navbar scroll effect ----------
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 50);
});

// ---------- Hamburger menu ----------
const hamburger = document.getElementById('hamburger');
const navLinks  = document.querySelector('.nav-links');
hamburger.addEventListener('click', () => {
  navLinks.classList.toggle('open');
});
navLinks.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', () => navLinks.classList.remove('open'));
});

// ---------- Scroll Reveal ----------
const reveals = document.querySelectorAll('.reveal');
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        // Stagger siblings
        const siblings = [...entry.target.parentElement.querySelectorAll('.reveal')];
        const idx = siblings.indexOf(entry.target);
        setTimeout(() => {
          entry.target.classList.add('visible');
        }, idx * 80);
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);
reveals.forEach(el => observer.observe(el));

// ---------- Lightbox ----------
const lightbox  = document.getElementById('lightbox');
const lbImg     = document.getElementById('lbImg');
const lbClose   = document.getElementById('lbClose');
const lbPrev    = document.getElementById('lbPrev');
const lbNext    = document.getElementById('lbNext');
const lbBackdrop = document.getElementById('lbBackdrop');

function openLightbox(src) {
  currentLbIndex = galleryImages.indexOf(src);
  if (currentLbIndex === -1) currentLbIndex = 0;
  lbImg.src = src;
  lightbox.classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeLightbox() {
  lightbox.classList.remove('active');
  document.body.style.overflow = '';
}

function showLbImage(index) {
  currentLbIndex = (index + galleryImages.length) % galleryImages.length;
  lbImg.style.opacity = 0;
  setTimeout(() => {
    lbImg.src = galleryImages[currentLbIndex];
    lbImg.style.opacity = 1;
  }, 150);
}
lbImg.style.transition = 'opacity 0.15s ease';

lbClose.addEventListener('click', closeLightbox);
lbBackdrop.addEventListener('click', closeLightbox);
lbPrev.addEventListener('click', () => showLbImage(currentLbIndex - 1));
lbNext.addEventListener('click', () => showLbImage(currentLbIndex + 1));

// Keyboard navigation
document.addEventListener('keydown', (e) => {
  if (!lightbox.classList.contains('active')) return;
  if (e.key === 'Escape') closeLightbox();
  if (e.key === 'ArrowLeft')  showLbImage(currentLbIndex - 1);
  if (e.key === 'ArrowRight') showLbImage(currentLbIndex + 1);
});

// Gallery items -> open lightbox
document.querySelectorAll('.gallery-item').forEach(item => {
  item.addEventListener('click', () => openLightbox(item.dataset.src));
});

// Feature cards -> open lightbox
document.querySelectorAll('.feature-card').forEach(card => {
  card.addEventListener('click', () => openLightbox(card.dataset.img));
});

// Touch swipe inside lightbox
let touchStartX = 0;
lightbox.addEventListener('touchstart', e => { touchStartX = e.changedTouches[0].screenX; });
lightbox.addEventListener('touchend', e => {
  const dx = e.changedTouches[0].screenX - touchStartX;
  if (Math.abs(dx) > 50) showLbImage(currentLbIndex + (dx < 0 ? 1 : -1));
});

// ---------- Hero reveal on load ----------
window.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('.hero .reveal').forEach((el, i) => {
    setTimeout(() => el.classList.add('visible'), 300 + i * 160);
  });
});
