/* ════════════════════════════════════════
   NAVBAR — nav.js
   ════════════════════════════════════════ */

// ── TOGGLE MENÚ EN MÓVIL ──
const navToggle = document.getElementById('navToggle');
const navLinks  = document.getElementById('navLinks');

navToggle.addEventListener('click', () => {
  navLinks.classList.toggle('open');
});

// ── CERRAR MENÚ AL HACER CLICK EN UN LINK (móvil) ──
document.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
  });
});

// ── RESALTAR SECCIÓN ACTIVA AL HACER SCROLL ──
const sections = document.querySelectorAll('section[id]');
const links    = document.querySelectorAll('.nav-link');

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      links.forEach(link => link.classList.remove('active'));
      const activeLink = document.querySelector(`.nav-link[href="#${entry.target.id}"]`);
      if (activeLink) {
        activeLink.classList.add('active');
        // scroll automático del nav para que se vea el link activo
        activeLink.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
      }
    }
  });
}, { threshold: 0.3 });

sections.forEach(section => observer.observe(section));

// ── ANIMACIONES AL HACER SCROLL ──
const fadeEls = document.querySelectorAll(
  '.curso-card, .curso-uni-card, .tl-content, .congreso-item, ' +
  '.espec-card, .proy-card, .logro-card, .vol-item, .pub-item, ' +
  '.hobby-card, .ref-card, .obj-card, .tool-item'
);

fadeEls.forEach(el => el.classList.add('fade-in'));

const fadeObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      fadeObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });

fadeEls.forEach(el => fadeObserver.observe(el));