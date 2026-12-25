import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

gsap.registerPlugin(ScrollTrigger);

const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const finePointer = matchMedia('(pointer: fine)').matches;

/* Smooth scrolling, driven by the same clock as the animations */
let lenis;
if (!calm) {
  lenis = new Lenis({ lerp: 0.1, anchors: true });
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((t) => lenis.raf(t * 1000));
  gsap.ticker.lagSmoothing(0);
}

/* Nav */
const menu = $('#menu');
const burger = $('#burger');
const setMenu = (open) => {
  menu.classList.toggle('open', open);
  burger.setAttribute('aria-expanded', open);
  burger.textContent = open ? 'Close' : 'Menu';
};
burger.addEventListener('click', () => setMenu(!menu.classList.contains('open')));
menu.addEventListener('click', (e) => e.target.closest('a') && setMenu(false));
document.addEventListener('keydown', (e) => e.key === 'Escape' && setMenu(false));
document.addEventListener('click', (e) => !e.target.closest('#nav') && setMenu(false));
$('#nav').addEventListener('focusin', () => $('#nav').classList.remove('hide'));

/* Animations. Nothing is hidden in the CSS, so the page still reads without them. */
if (!calm) {
  gsap.timeline({ defaults: { ease: 'power4.out', duration: 1.1 } })
    .from('.line > span', { yPercent: 110, stagger: 0.1 })
    .from('.sub, .hero-cta', { y: 20, autoAlpha: 0, stagger: 0.08 }, 0.35)
    .from('.disc', { scale: 0, duration: 1.2, ease: 'back.out(1.4)' }, 0.25)
    .from('.clip', { yPercent: 25, autoAlpha: 0 }, 0.4)
    .from('.hello', { scale: 0, ease: 'back.out(2)', duration: 0.7 }, 1)
    .from('.note', { autoAlpha: 0, x: -20, duration: 0.7 }, 1.1)
    .from('.tokens span', { opacity: 0, stagger: 0.04, duration: 0.8 }, 0.8);

  const heroScroll = { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true };
  gsap.to('.hero-copy', { yPercent: -45, ease: 'none', scrollTrigger: heroScroll });
  gsap.to('.portrait', { yPercent: 16, scale: 0.86, ease: 'none', scrollTrigger: { ...heroScroll } });
  gsap.to('.tokens', { yPercent: -60, ease: 'none', scrollTrigger: { ...heroScroll } });

  if (finePointer) {
    const movers = $$('.tokens span').map((el) => ({
      d: +el.dataset.d,
      x: gsap.quickTo(el, 'x', { duration: 0.9, ease: 'power3' }),
      y: gsap.quickTo(el, 'y', { duration: 0.9, ease: 'power3' }),
    }));
    $('.hero').addEventListener('pointermove', (e) => {
      const x = e.clientX / innerWidth - 0.5;
      const y = e.clientY / innerHeight - 0.5;
      movers.forEach((m) => { m.x(-x * m.d); m.y(-y * m.d); });
    });
  }

  /* Intro: words darken as you scroll, highlighted ones pop */
  const words = $('.words');
  [...words.childNodes].forEach((n) => {
    if (n.nodeType !== 3) return;
    const frag = document.createDocumentFragment();
    n.textContent.split(/(\s+)/).forEach((t) => {
      if (!t.trim()) return frag.append(t);
      const s = document.createElement('span');
      s.className = 'w';
      s.textContent = t;
      frag.append(s);
    });
    n.replaceWith(frag);
  });
  const intro = gsap.timeline({ scrollTrigger: { trigger: words, start: 'top 82%', end: 'bottom 48%', scrub: 0.5 } });
  $$('.w, mark', words).forEach((el, i) => intro.from(el, { opacity: 0.16, scale: el.matches('mark') ? 0.8 : 1, duration: 1.6, ease: 'none' }, i * 0.7));

  /* Career: pinned sideways scroll on wide screens, a drawn line on small ones */
  const mm = gsap.matchMedia();
  mm.add('(min-width: 900px)', () => {
    const track = $('.track');
    const dist = () => track.scrollWidth - innerWidth;
    const move = gsap.to(track, {
      x: () => -dist(), ease: 'none',
      scrollTrigger: { trigger: '.career', start: 'top top', end: () => `+=${dist() * 1.15}`, pin: true, scrub: true, invalidateOnRefresh: true, anticipatePin: 1 },
    });
    gsap.from('.rail i', { scaleX: 0.12, ease: 'none', scrollTrigger: { trigger: '.career', start: 'top top', end: () => `+=${dist() * 1.05}`, scrub: true, invalidateOnRefresh: true } });
    $$('.stops li').forEach((li) => gsap.from(li.children, { y: 26, autoAlpha: 0, stagger: 0.06, duration: 0.6, ease: 'power3.out', scrollTrigger: { trigger: li, containerAnimation: move, start: 'left 88%', toggleActions: 'play none none reverse' } }));
  });
  mm.add('(max-width: 899px)', () => {
    gsap.from('.rail i', { scaleY: 0, ease: 'none', scrollTrigger: { trigger: '.stops', start: 'top 70%', end: 'bottom 65%', scrub: true } });
    $$('.stops li').forEach((li) => gsap.from(li, { x: 24, autoAlpha: 0, duration: 0.7, ease: 'power3.out', scrollTrigger: { trigger: li, start: 'top 86%', once: true } }));
  });

  /* Cards and tiles rise in together, row by row */
  gsap.set('.reveal', { y: 50, autoAlpha: 0 });
  ScrollTrigger.batch('.reveal', {
    start: 'top 90%', once: true,
    onEnter: (els) => gsap.to(els, { y: 0, autoAlpha: 1, stagger: 0.09, duration: 0.95, ease: 'power3.out', clearProps: 'transform' }),
  });
  $$('.head h2').forEach((h) => gsap.from(h, { y: 44, autoAlpha: 0, duration: 1, ease: 'power3.out', scrollTrigger: { trigger: h, start: 'top 88%', once: true } }));
  gsap.from('.giant span', { yPercent: 60, stagger: 0.08, duration: 1.1, ease: 'power4.out', scrollTrigger: { trigger: '.giant', start: 'top 98%', once: true } });

  /* Agent demo: light the nodes in order while visible */
  const nodes = $$('.node');
  const run = gsap.timeline({ repeat: -1, repeatDelay: 0.8, paused: true });
  [[0], [1], [2, 3], [4]].forEach((g, i) => run.call(() => nodes.forEach((n, k) => n.classList.toggle('lit', g.includes(k))), null, i * 0.8));
  run.to({}, { duration: 0.8 });
  ScrollTrigger.create({ trigger: '#agents', start: 'top bottom', end: 'bottom top', onToggle: (s) => (s.isActive ? run.play() : run.pause()) });

  /* The phone scrolls down to the seal list as the tile comes into view */
  gsap.fromTo('.seal-phone img', { yPercent: 0, y: 0 }, { yPercent: -37, ease: 'none', scrollTrigger: { trigger: '#seal', start: 'top 90%', end: 'top 35%', scrub: 0.4 } });

  const num = $('[data-count]');
  const val = { v: +num.dataset.count };
  gsap.to(val, { v: +num.dataset.to, duration: 1.8, ease: 'power2.out', onUpdate: () => (num.textContent = val.v.toFixed(1)), scrollTrigger: { trigger: '#vision', start: 'top 60%', once: true } });
}

/* Active link, and tuck the nav away while scrolling down */
$$('main section[id], footer[id]').forEach((s) => {
  const link = $(`.links a[href="#${s.id}"]`);
  if (link) ScrollTrigger.create({ trigger: s.id === 'experience' && s.parentElement.classList.contains('pin-spacer') ? s.parentElement : s, start: 'top 45%', end: 'bottom 45%', toggleClass: { targets: link, className: 'on' } });
});
let last = 0;
addEventListener('scroll', () => {
  const y = scrollY;
  if (Math.abs(y - last) < 8) return;
  $('#nav').classList.toggle('hide', y > last && y > 500 && !menu.classList.contains('open'));
  last = y;
}, { passive: true });

/* Hold to scan: the bar fills while a scan line crosses the QR seal */
const hold = $('#hold');
const seal = $('#seal');
const setSeal = (done) => {
  seal.classList.toggle('sealed', done);
  $('.txt', hold).textContent = done ? 'Sealed ✓' : 'Hold to scan';
  $('#seal-state').textContent = done ? 'Verified ✓' : 'Not scanned';
};
const fill = gsap.timeline({ paused: true, defaults: { duration: 1.1, ease: 'none' }, onComplete: () => {
  setSeal(true);
  if (!calm) gsap.fromTo('.sticker', { scale: 0.88 }, { scale: 1, duration: 0.7, ease: 'elastic.out(1.1, .5)' });
} })
  .to('#hold .fill', { scaleX: 1 }, 0)
  .to('.qr i', { y: 155 }, 0);
const press = () => { setSeal(false); fill.timeScale(1).restart(); };
const release = () => { if (fill.progress() < 1) fill.timeScale(2.5).reverse(); };
hold.addEventListener('pointerdown', press);
['pointerup', 'pointerleave', 'pointercancel'].forEach((e) => hold.addEventListener(e, release));
hold.addEventListener('keydown', (e) => { if ((e.key === ' ' || e.key === 'Enter') && !e.repeat) { e.preventDefault(); press(); } });
hold.addEventListener('keyup', release);
hold.addEventListener('contextmenu', (e) => e.preventDefault());

/* Skills desk: scatter, tidy, drag */
const desk = $('#desk');
const chips = $$('.shelf span');
const tidyBtn = $('#tidy');
let messy = false;
const scatter = (instant) => {
  const d = desk.getBoundingClientRect();
  chips.forEach((c) => {
    const r = c.getBoundingClientRect();
    const homeX = r.left - d.left - (+gsap.getProperty(c, 'x') || 0);
    const homeY = c.offsetTop;
    gsap.to(c, { x: gsap.utils.random(14, d.width - c.offsetWidth - 14) - homeX, y: gsap.utils.random(14, d.height - c.offsetHeight - 18) - homeY, rotation: gsap.utils.random(-28, 28), duration: instant || calm ? 0 : 0.9, ease: 'back.out(1.3)', overwrite: true });
  });
  messy = true;
  tidyBtn.textContent = 'Tidy up';
};
const tidy = () => {
  gsap.to(chips, { x: 0, y: 0, rotation: 0, duration: calm ? 0 : 1, ease: 'elastic.out(1, .75)', stagger: calm ? 0 : 0.018, overwrite: true });
  messy = false;
  tidyBtn.textContent = 'Make a mess';
};
tidyBtn.addEventListener('click', () => (messy ? tidy() : scatter()));
if (!calm) {
  ScrollTrigger.create({ trigger: desk, start: 'top 100%', once: true, onEnter: () => scatter(true) });
  ScrollTrigger.create({ trigger: desk, start: 'top 45%', once: true, onEnter: tidy });
}
if (finePointer) {
  chips.forEach((c) => c.addEventListener('pointerdown', (e) => {
    e.preventDefault();
    c.setPointerCapture(e.pointerId);
    gsap.killTweensOf(c);
    const sx = e.clientX - gsap.getProperty(c, 'x');
    const sy = e.clientY - gsap.getProperty(c, 'y');
    gsap.set(c, { zIndex: 5, position: 'relative' });
    const move = (ev) => gsap.set(c, { x: ev.clientX - sx, y: ev.clientY - sy });
    const end = () => {
      c.removeEventListener('pointermove', move);
      gsap.set(c, { zIndex: 1 });
      messy = true;
      tidyBtn.textContent = 'Tidy up';
    };
    c.addEventListener('pointermove', move);
    c.addEventListener('lostpointercapture', end, { once: true });
  }));
}

/* Animated covers: only run the ones on screen, or hold a still frame */
const loops = new IntersectionObserver((entries) => entries.forEach(({ target, isIntersecting }) => {
  target.classList.toggle('off', !isIntersecting);
  const art = $('svg[data-still]', target);
  if (!art || calm) return;
  if (isIntersecting) art.unpauseAnimations();
  else art.pauseAnimations();
}));
$$('.cover, .demo').forEach((el) => loops.observe(el));
if (calm) $$('svg[data-still]').forEach((art) => { art.pauseAnimations(); art.setCurrentTime(+art.dataset.still); });

/* Clocks */
const zones = [['Islamabad', 'Asia/Karachi'], ['Dubai', 'Asia/Dubai'], ['London', 'Europe/London'], ['New York', 'America/New_York']]
  .map(([city, timeZone]) => ({ city, fmt: new Intl.DateTimeFormat('en-GB', { timeZone, hour: '2-digit', minute: '2-digit' }) }));
$('#clocks').innerHTML = zones.map((z) => `<div class="clock"><span>${z.city}</span><b></b></div>`).join('');
const faces = $$('#clocks b');
const tick = () => zones.forEach((z, i) => { faces[i].textContent = z.fmt.format(new Date()); });
tick();
setInterval(tick, 10000);
$('#year').textContent = new Date().getFullYear();

/* Contact form: open the visitor's email app with the message filled in */
const CONTACT_EMAIL = 'muhammadraxa1905@gmail.com';
$('#contact-form').addEventListener('submit', (e) => {
  e.preventDefault();
  const field = (id) => document.getElementById(id).value.trim();
  const body = `${field('message')}\n\nFrom: ${field('name')}\nEmail: ${field('email')}`;
  // Email links need CRLF line breaks
  const mailto = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(field('subject'))}&body=${encodeURIComponent(body.replace(/\r?\n/g, '\r\n'))}`;
  // The page can't tell whether an email app opened, so keep the form filled in
  // and show the address as a fallback.
  const alert = $('#form-alert');
  alert.hidden = false;
  alert.textContent = `Your email app should open with your message. Press send there to finish. If nothing opens, email me at ${CONTACT_EMAIL}.`;
  window.location.href = mailto;
});

document.fonts?.ready.then(() => ScrollTrigger.refresh());
