'use strict';

const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];

/* ── Header scroll ───────────────────────── */
const header = $('#header');
// always solid on subpages, but add extra shadow on scroll
window.addEventListener('scroll', () => {
  header.classList.toggle('header--scrolled', window.scrollY > 20);
}, { passive: true });

/* ── Mobile drawer ───────────────────────── */
const burger  = $('#burgerBtn');
const drawer  = $('#drawer');
const overlay = $('#drawerOverlay');

function openDrawer() {
  drawer.classList.add('open');
  overlay.classList.add('show');
  drawer.setAttribute('aria-hidden', 'false');
  burger.classList.add('open');
  burger.setAttribute('aria-expanded', 'true');
}
function closeDrawer() {
  drawer.classList.remove('open');
  overlay.classList.remove('show');
  drawer.setAttribute('aria-hidden', 'true');
  burger.classList.remove('open');
  burger.setAttribute('aria-expanded', 'false');
}
burger.addEventListener('click', () =>
  drawer.classList.contains('open') ? closeDrawer() : openDrawer()
);
overlay.addEventListener('click', closeDrawer);
$$('.drawer-link').forEach(l => l.addEventListener('click', closeDrawer));

/* ── Scroll reveal ───────────────────────── */
const revealObs = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('in'); revealObs.unobserve(e.target); }
  });
}, { threshold: 0.07, rootMargin: '0px 0px -40px 0px' });

$$('.reveal').forEach(el => revealObs.observe(el));

/* ── Back-to-top ─────────────────────────── */
const backTop = $('#backTop');
window.addEventListener('scroll', () => {
  backTop.classList.toggle('show', window.scrollY > 320);
}, { passive: true });
backTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

/* ── Category filter ─────────────────────── */
const filterBtns = $$('.filter-btn');
if (filterBtns.length) {
  // find the filterable items — could be .shop-card or .voice-card
  const getItems = () => $$('[data-category]');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      // update active state
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.dataset.filter;
      getItems().forEach(item => {
        const match = filter === 'all' || item.dataset.category === filter;
        item.classList.toggle('is-hidden', !match);
      });
    });
  });
}

/* ── External links ──────────────────────── */
$$('a[href^="http"]').forEach(a => {
  if (!a.getAttribute('target')) {
    a.setAttribute('target', '_blank');
    a.setAttribute('rel', 'noopener noreferrer');
  }
});

/* ── Console ─────────────────────────────── */
console.log('%c🌈 うれしism', 'font-size:22px;font-weight:900;color:#FF5A4A;');
