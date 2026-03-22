'use strict';

const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];

/* ── Header ──────────────────────────────── */
const header = $('#header');
window.addEventListener('scroll', () => {
  header.classList.toggle('header--solid', window.scrollY > 10);
}, { passive: true });
header.classList.add('header--solid'); // start solid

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

/* ── Smooth scroll ───────────────────────── */
$$('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const id = a.getAttribute('href');
    if (id === '#') return;
    const target = $(id);
    if (!target) return;
    e.preventDefault();
    const top = target.getBoundingClientRect().top + window.pageYOffset
              - parseInt(getComputedStyle(document.documentElement).getPropertyValue('--header-h')) - 16;
    window.scrollTo({ top, behavior: 'smooth' });
  });
});

/* ── Reveal on scroll ────────────────────── */
const revealObs = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('in'); revealObs.unobserve(e.target); }
  });
}, { threshold: 0.08, rootMargin: '0px 0px -40px 0px' });

$$('.reveal').forEach(el => revealObs.observe(el));

/* ── Active nav highlight ────────────────── */
const navLinks = $$('.nav-link[href^="#"]');
const sections = $$('section[id]');

const navObs = new IntersectionObserver(entries => {
  entries.forEach(e => {
    const link = $(`.nav-link[href="#${e.target.id}"]`);
    if (link) link.classList.toggle('active', e.isIntersecting);
  });
}, { rootMargin: '-40% 0px -50% 0px' });

sections.forEach(s => navObs.observe(s));

/* ── Back-to-top ─────────────────────────── */
const backTop = $('#backTop');
window.addEventListener('scroll', () => {
  backTop.classList.toggle('show', window.scrollY > 320);
}, { passive: true });
backTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

/* ── Hero parallax (subtle) ──────────────── */
const heroText = $('.hero-text');
window.addEventListener('scroll', () => {
  const y = window.pageYOffset;
  if (heroText && y < window.innerHeight) {
    heroText.style.transform = `translateY(${y * 0.18}px)`;
    heroText.style.opacity = String(Math.max(0, 1 - y / (window.innerHeight * 0.75)));
  }
}, { passive: true });

/* ── External links ──────────────────────── */
$$('a[href^="http"]').forEach(a => {
  if (!a.getAttribute('target')) {
    a.setAttribute('target', '_blank');
    a.setAttribute('rel', 'noopener noreferrer');
  }
});

/* ── Visit counter ───────────────────────── */
try {
  const k = 'ureshism_v'; 
  localStorage.setItem(k, +( localStorage.getItem(k) || 0) + 1);
} catch (_) {}

/* ── Console branding ────────────────────── */
console.log('%c🌈 うれしism', 'font-size:24px;font-weight:900;color:#FF5A4A;');
console.log('%cまちの経済循環を、子どもの未来に変える', 'font-size:13px;color:#00C4B4;');
