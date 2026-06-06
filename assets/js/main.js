/* =============================================
   DILDAR KHAN — PORTFOLIO JS
   ============================================= */

/* ---------- LOADER ---------- */
window.addEventListener('load', () => {
  const loader = document.getElementById('loader');
  if (loader) {
    setTimeout(() => loader.classList.add('hide'), 600);
  }
});

/* ---------- NAVBAR SCROLL + ACTIVE LINK ---------- */
const navbar = document.querySelector('.navbar');
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-links a');

function onScroll() {
  // scrolled class
  navbar.classList.toggle('scrolled', window.scrollY > 40);

  // active nav link
  let current = '';
  sections.forEach(sec => {
    if (window.scrollY >= sec.offsetTop - 100) current = sec.id;
  });
  navLinks.forEach(a => {
    a.classList.toggle('active', a.getAttribute('href') === '#' + current);
  });

  // back to top
  backTop.classList.toggle('show', window.scrollY > 400);
}
window.addEventListener('scroll', onScroll, { passive: true });

/* ---------- HAMBURGER ---------- */
const hamburger = document.querySelector('.hamburger');
const navList   = document.querySelector('.nav-links');
hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('open');
  navList.classList.toggle('open');
});
navList.querySelectorAll('a').forEach(a => {
  a.addEventListener('click', () => {
    hamburger.classList.remove('open');
    navList.classList.remove('open');
  });
});

/* ---------- BACK TO TOP ---------- */
const backTop = document.getElementById('backTop');
backTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

/* ---------- REVEAL ON SCROLL ---------- */
const reveals = document.querySelectorAll('.reveal');
const revealObs = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('visible');
      revealObs.unobserve(e.target);
    }
  });
}, { threshold: 0.12 });
reveals.forEach(el => revealObs.observe(el));

/* ---------- SKILL BAR ANIMATION ---------- */
const skillFills = document.querySelectorAll('.skill-fill');
const skillObs = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.style.width = e.target.dataset.pct;
      skillObs.unobserve(e.target);
    }
  });
}, { threshold: 0.3 });
skillFills.forEach(el => skillObs.observe(el));

/* ---------- COUNTER ANIMATION ---------- */
function animateCounter(el) {
  const target = parseInt(el.dataset.target);
  const suffix = el.dataset.suffix || '';
  const duration = 1600;
  const step = target / (duration / 16);
  let current = 0;
  const timer = setInterval(() => {
    current = Math.min(current + step, target);
    el.textContent = Math.floor(current) + suffix;
    if (current >= target) clearInterval(timer);
  }, 16);
}

const counters = document.querySelectorAll('.stat-num[data-target]');
const counterObs = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      animateCounter(e.target);
      counterObs.unobserve(e.target);
    }
  });
}, { threshold: 0.5 });
counters.forEach(el => counterObs.observe(el));

/* ---------- CONTACT FORM (mailto fallback) ---------- */
const form = document.querySelector('.contact-form');
if (form) {
  form.addEventListener('submit', e => {
    e.preventDefault();
    const name    = form.querySelector('[name="name"]').value.trim();
    const email   = form.querySelector('[name="email"]').value.trim();
    const subject = form.querySelector('[name="subject"]').value.trim();
    const message = form.querySelector('[name="message"]').value.trim();

    const mailto = `mailto:dildarkhan8440@gmail.com?subject=${encodeURIComponent(subject || 'Portfolio Inquiry')}&body=${encodeURIComponent(`Hi Dildar,\n\nMy name is ${name} (${email}).\n\n${message}`)}`;
    window.location.href = mailto;
  });
}

/* ---------- TYPED EFFECT (hero subtitle) ---------- */
const typedEl = document.getElementById('typed');
if (typedEl) {
  const words = ['Laravel Full Stack Developer', 'REST API Builder', 'Node.js Developer'];
  let wi = 0, ci = 0, deleting = false;
  function type() {
    const word = words[wi];
    if (deleting) {
      typedEl.textContent = word.slice(0, ci--);
      if (ci < 0) { deleting = false; wi = (wi + 1) % words.length; setTimeout(type, 400); return; }
    } else {
      typedEl.textContent = word.slice(0, ci++);
      if (ci > word.length) { deleting = true; setTimeout(type, 1800); return; }
    }
    setTimeout(type, deleting ? 55 : 95);
  }
  type();
}
