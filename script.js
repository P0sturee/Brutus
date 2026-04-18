/* ============================================================
   BRUTUS HAMBURGUERIA — script.js
   ============================================================ */

/* ---------- Navbar scroll effect ---------- */
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 40);
});

/* ---------- Mobile menu toggle ---------- */
const navToggle = document.querySelector('.nav-toggle');
const navLinks  = document.querySelector('.nav-links');

navToggle.addEventListener('click', () => {
  navLinks.classList.toggle('open');
  const spans = navToggle.querySelectorAll('span');
  if (navLinks.classList.contains('open')) {
    spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
    spans[1].style.opacity   = '0';
    spans[2].style.transform = 'rotate(-45deg) translate(5px, -5px)';
  } else {
    spans[0].style.transform = '';
    spans[1].style.opacity   = '';
    spans[2].style.transform = '';
  }
});

/* Close menu when clicking a nav link */
document.querySelectorAll('.nav-links a').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    const spans = navToggle.querySelectorAll('span');
    spans[0].style.transform = '';
    spans[1].style.opacity   = '';
    spans[2].style.transform = '';
  });
});

/* ---------- Hero background parallax ---------- */
const heroBg = document.querySelector('.hero-bg');
window.addEventListener('scroll', () => {
  if (heroBg) {
    heroBg.style.transform = `scale(1.05) translateY(${window.scrollY * 0.25}px)`;
  }
});

/* Hero image trigger */
window.addEventListener('load', () => {
  if (heroBg) heroBg.classList.add('loaded');
});

/* ---------- Scroll reveal ---------- */
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

/* ---------- WhatsApp helper ---------- */
const WPP_NUMBER = '5541995802519';
const WPP_MSG    = encodeURIComponent('Olá! Vim pelo site e gostaria de fazer um pedido. 🍔');

function openWhatsApp(msg) {
  const text = msg ? encodeURIComponent(msg) : WPP_MSG;
  window.open(`https://wa.me/${WPP_NUMBER}?text=${text}`, '_blank');
}

/* Attach to all wpp buttons */
document.querySelectorAll('[data-wpp]').forEach(btn => {
  btn.addEventListener('click', () => {
    const custom = btn.getAttribute('data-wpp');
    openWhatsApp(custom !== 'true' ? custom : null);
  });
});

/* ---------- Menu card "Pedir agora" ---------- */
document.querySelectorAll('[data-item]').forEach(btn => {
  btn.addEventListener('click', () => {
    const item = btn.getAttribute('data-item');
    const msg  = encodeURIComponent(`Olá! Quero pedir: *${item}* 🍔 Vi no site de vocês!`);
    window.open(`https://wa.me/${WPP_NUMBER}?text=${msg}`, '_blank');
  });
});

/* ---------- Phone call button ---------- */
document.querySelectorAll('[data-call]').forEach(btn => {
  btn.addEventListener('click', () => {
    window.location.href = 'tel:+5541995802519';
  });
});

/* ---------- Smooth scroll for anchors ---------- */
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const id = a.getAttribute('href');
    if (id === '#') return;
    const target = document.querySelector(id);
    if (target) {
      e.preventDefault();
      const offset = 80;
      const top    = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  });
});

/* ---------- Counter animation ---------- */
function animateCounter(el, target, duration = 1600) {
  let start    = 0;
  const step   = target / (duration / 16);
  const isFloat = String(target).includes('.');

  const timer = setInterval(() => {
    start += step;
    if (start >= target) {
      el.textContent = isFloat ? target.toFixed(1) : target;
      clearInterval(timer);
    } else {
      el.textContent = isFloat ? start.toFixed(1) : Math.floor(start);
    }
  }, 16);
}

const ratingObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const numEl = entry.target.querySelector('.score-num');
      if (numEl) animateCounter(numEl, 4.6);
      ratingObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.5 });

const ratingScore = document.querySelector('.rating-score');
if (ratingScore) ratingObserver.observe(ratingScore);