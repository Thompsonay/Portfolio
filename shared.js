/* ============================================================
   SHARED JS — Iperepolu Ayomide Portfolio
   Loaded by all pages via <script src="shared.js">
============================================================ */

/* ── Theme (dark / light) ── */
(function () {
  const saved = localStorage.getItem('theme') || 'dark';
  document.documentElement.setAttribute('data-theme', saved);

  function syncBtn(theme) {
    const btn = document.getElementById('themeToggle');
    if (btn) btn.textContent = theme === 'dark' ? '🌙' : '☀️';
  }

  // sync button once DOM is ready
  document.addEventListener('DOMContentLoaded', () => syncBtn(saved));

  window.toggleTheme = function () {
    const current = document.documentElement.getAttribute('data-theme');
    const next    = current === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    localStorage.setItem('theme', next);
    syncBtn(next);
  };
})();

/* ── Particles ── */
(function () {
  const canvas = document.getElementById('particles');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let W, H, dots = [];

  function resize() {
    W = canvas.width  = window.innerWidth;
    H = canvas.height = window.innerHeight;
  }
  resize();
  window.addEventListener('resize', () => { resize(); init(); });

  function init() {
    dots = [];
    const count = Math.floor((W * H) / 13000);
    for (let i = 0; i < count; i++) {
      dots.push({
        x:  Math.random() * W,
        y:  Math.random() * H,
        r:  Math.random() * 1.4 + .4,
        vx: (Math.random() - .5) * .32,
        vy: (Math.random() - .5) * .32,
        o:  Math.random() * .55 + .2
      });
    }
  }
  init();

  const COLORS = ['#7c3aed', '#8b5cf6', '#00d68f', '#ec4899'];

  function draw() {
    ctx.clearRect(0, 0, W, H);
    dots.forEach((d, i) => {
      d.x += d.vx; d.y += d.vy;
      if (d.x < 0) d.x = W; if (d.x > W) d.x = 0;
      if (d.y < 0) d.y = H; if (d.y > H) d.y = 0;

      ctx.beginPath();
      ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
      ctx.fillStyle = COLORS[i % COLORS.length];
      ctx.globalAlpha = d.o;
      ctx.fill();

      for (let j = i + 1; j < dots.length; j++) {
        const d2   = dots[j];
        const dist = Math.hypot(d.x - d2.x, d.y - d2.y);
        if (dist < 105) {
          ctx.beginPath();
          ctx.moveTo(d.x, d.y);
          ctx.lineTo(d2.x, d2.y);
          ctx.strokeStyle = '#7c3aed';
          ctx.globalAlpha = .1 * (1 - dist / 105);
          ctx.lineWidth   = .5;
          ctx.stroke();
        }
      }
      ctx.globalAlpha = 1;
    });
    requestAnimationFrame(draw);
  }
  draw();
})();

/* ── Scroll fade-in ── */
const fadeObserver = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('visible');
      fadeObserver.unobserve(e.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll('.fade-in, .fade-left, .fade-right').forEach(el => {
  fadeObserver.observe(el);
});

/* ── Mobile menu ── */
const hamburger  = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');
const mobileClose = document.getElementById('mobileClose');

if (hamburger)  hamburger.addEventListener('click',  () => mobileMenu.classList.add('open'));
if (mobileClose) mobileClose.addEventListener('click', closeMobile);

function closeMobile() {
  if (mobileMenu) mobileMenu.classList.remove('open');
}
window.closeMobile = closeMobile;
