/* ============================
   CURSOR
============================ */
const cursor = document.getElementById('cursor');
const ring = document.getElementById('cursorRing');
let mx = 0, my = 0, rx = 0, ry = 0;

document.addEventListener('mousemove', e => {
  mx = e.clientX; my = e.clientY;
  cursor.style.left = mx + 'px';
  cursor.style.top  = my + 'px';
});

// ring follows with lag
(function animateRing() {
  rx += (mx - rx) * 0.14;
  ry += (my - ry) * 0.14;
  ring.style.left = rx + 'px';
  ring.style.top  = ry + 'px';
  requestAnimationFrame(animateRing);
})();

document.querySelectorAll('a, button, .skill-tag, .project-item, .service-card, .cert-card').forEach(el => {
  el.addEventListener('mouseenter', () => { cursor.classList.add('hovering'); ring.classList.add('hovering'); });
  el.addEventListener('mouseleave', () => { cursor.classList.remove('hovering'); ring.classList.remove('hovering'); });
});

/* ============================
   NAV SCROLL STATE
============================ */
const nav = document.getElementById('topnav');
const progressBar = document.getElementById('progressBar');

window.addEventListener('scroll', () => {
  // nav
  nav.classList.toggle('scrolled', window.scrollY > 40);

  // progress bar
  const scrollPct = window.scrollY / (document.body.scrollHeight - window.innerHeight) * 100;
  progressBar.style.height = scrollPct + '%';
});

/* ============================
   REVEAL ON SCROLL
============================ */
const reveals = document.querySelectorAll('.reveal');
const revealObs = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('visible');

      // trigger proficiency bars
      e.target.querySelectorAll('.prof-fill').forEach(bar => {
        bar.style.width = bar.dataset.width + '%';
      });
    }
  });
}, { threshold: 0.12 });

reveals.forEach(el => revealObs.observe(el));

// also observe prof-fill containers globally
document.querySelectorAll('.proficiency-row').forEach(el => {
  revealObs.observe(el);
});

/* ============================
   TYPED HERO TAG EFFECT
============================ */
// subtle glitch on hero name
const heroName = document.querySelector('.hero-name');
setInterval(() => {
  heroName.style.textShadow = `${(Math.random()-0.5)*4}px 0 var(--accent)`;
  setTimeout(() => heroName.style.textShadow = 'none', 80);
}, 4000);

/* ============================
   SMOOTH ANCHOR
============================ */
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const target = document.querySelector(a.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

/* ============================
   CONTACT FORM (basic)
============================ */
document.querySelector('.form-submit').addEventListener('click', () => {
  const btn = document.querySelector('.form-submit');
  btn.textContent = 'Sent ✓';
  btn.style.background = '#2ecc71';
  setTimeout(() => {
    btn.innerHTML = 'Send Message &nbsp;<i class="bi bi-arrow-up-right"></i>';
    btn.style.background = '';
  }, 3000);
});

document.querySelector('.btn-outline').addEventListener('click', (e) => {
  // custome future logic
});