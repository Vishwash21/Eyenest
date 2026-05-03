'use strict';

/* ── PAGE LOADER ── */
window.addEventListener('load', () => {
  setTimeout(() => document.getElementById('loader')?.classList.add('done'), 1500);
});

/* ── CUSTOM CURSOR (desktop only) ── */
if (window.matchMedia('(hover:hover)').matches) {
  const dot  = document.getElementById('cursorDot');
  const ring = document.getElementById('cursorRing');
  if (dot && ring) {
    let mx=0,my=0,rx=0,ry=0;
    document.addEventListener('mousemove', e => { mx=e.clientX; my=e.clientY; dot.style.left=mx+'px'; dot.style.top=my+'px'; });
    (function loop(){ rx+=(mx-rx)*0.12; ry+=(my-ry)*0.12; ring.style.left=rx+'px'; ring.style.top=ry+'px'; requestAnimationFrame(loop); })();
    document.querySelectorAll('a,button,.service-card,.why-card,.g-item,.feat,.brand-name').forEach(el=>{
      el.addEventListener('mouseenter',()=>ring.classList.add('hovered'));
      el.addEventListener('mouseleave',()=>ring.classList.remove('hovered'));
    });
  }
}

/* ── NAVBAR ── */
const navbar  = document.getElementById('navbar');
const backTop = document.getElementById('backTop');

window.addEventListener('scroll', () => {
  const s = window.scrollY;
  navbar?.classList.toggle('scrolled', s > 60);
  backTop?.classList.toggle('visible', s > 400);
  setActiveLink();
}, { passive: true });

/* ── HAMBURGER ── */
const hamburger = document.getElementById('hamburger');
const navLinks  = document.getElementById('navLinks');

hamburger?.addEventListener('click', () => {
  const open = hamburger.classList.toggle('open');
  navLinks?.classList.toggle('open', open);
  document.body.style.overflow = open ? 'hidden' : '';
});

// Close on link tap
navLinks?.querySelectorAll('a').forEach(a => {
  a.addEventListener('click', () => {
    hamburger?.classList.remove('open');
    navLinks.classList.remove('open');
    document.body.style.overflow = '';
  });
});

// Close on outside tap
document.addEventListener('click', e => {
  if (navLinks?.classList.contains('open') &&
      !navLinks.contains(e.target) &&
      !hamburger?.contains(e.target)) {
    hamburger?.classList.remove('open');
    navLinks.classList.remove('open');
    document.body.style.overflow = '';
  }
});

/* ── ACTIVE NAV LINK ── */
const allSections = document.querySelectorAll('section[id]');
function setActiveLink() {
  const y = window.scrollY + 100;
  allSections.forEach(sec => {
    const link = document.querySelector(`.nav-links a[href="#${sec.id}"]`);
    if (link) link.classList.toggle('active', y >= sec.offsetTop && y < sec.offsetTop + sec.offsetHeight);
  });
}

/* ── SMOOTH SCROLL ── */
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const target = document.querySelector(a.getAttribute('href'));
    if (!target) return;
    e.preventDefault();
    const offset = (navbar?.offsetHeight || 60) + 8;
    window.scrollTo({ top: target.getBoundingClientRect().top + window.scrollY - offset, behavior: 'smooth' });
  });
});

/* ── SCROLL REVEAL ── */
const ro = new IntersectionObserver(entries => {
  entries.forEach(en => { if (en.isIntersecting) { en.target.classList.add('visible'); ro.unobserve(en.target); }});
}, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });
document.querySelectorAll('.reveal,.reveal-left,.reveal-right').forEach(el => ro.observe(el));

/* ── COUNTER ANIMATION ── */
function runCounter(el) {
  const raw    = el.dataset.count || el.textContent;
  const target = parseInt(raw.replace(/\D/g,''));
  const suffix = raw.replace(/[0-9]/g,'');
  let n = 0;
  const step = target / 55;
  const t = setInterval(() => {
    n += step;
    if (n >= target) { n = target; clearInterval(t); }
    el.textContent = Math.floor(n) + suffix;
  }, 28);
}
const co = new IntersectionObserver(entries => {
  entries.forEach(en => { if (en.isIntersecting) { runCounter(en.target); co.unobserve(en.target); }});
});
document.querySelectorAll('.stat-num').forEach(el => { el.dataset.count = el.textContent; co.observe(el); });

/* ── TODAY HOURS ── */
const DAYS = ['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];
const today = DAYS[new Date().getDay()];
document.querySelectorAll('.hours-table tr').forEach(row => {
  const dc = row.querySelector('.day-col');
  if (dc?.textContent.trim().startsWith(today)) row.classList.add('today');
});

/* ── APPOINTMENT FORM ── */
document.getElementById('submitBtn')?.addEventListener('click', () => {
  const btn   = document.getElementById('submitBtn');
  const name  = document.getElementById('fname')?.value.trim();
  const phone = document.getElementById('fphone')?.value.trim();
  if (!name || !phone) {
    btn.textContent = '⚠ Name & Phone required';
    btn.style.background = '#e87a4c'; btn.style.color = '#fff';
    setTimeout(resetBtn, 2500); return;
  }
  btn.textContent = '✅ Booking Confirmed!';
  btn.classList.add('success');
  const svc = document.getElementById('fservice')?.value || 'General Enquiry';
  const msg = `Hi Eye Nest! I want to book.%0AName: ${encodeURIComponent(name)}%0APhone: ${encodeURIComponent(phone)}%0AService: ${encodeURIComponent(svc)}`;
  setTimeout(() => { window.open(`https://wa.me/919324919198?text=${msg}`, '_blank'); resetBtn(); }, 1800);
});

function resetBtn() {
  const btn = document.getElementById('submitBtn');
  if (!btn) return;
  btn.textContent = '✨ Confirm Appointment';
  btn.style.background = btn.style.color = '';
  btn.classList.remove('success');
}

/* ── BACK TO TOP ── */
document.getElementById('backTop')?.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

/* ── GALLERY LIGHTBOX ── */
document.querySelectorAll('.g-item').forEach(item => {
  item.addEventListener('click', () => {
    const src = item.querySelector('img')?.src;
    if (!src) return;
    const label = item.querySelector('.g-overlay span')?.textContent || '';
    const ov = document.createElement('div');
    ov.className = 'lightbox';
    ov.innerHTML = `
      <div class="lb-inner">
        <img src="${src}" alt="${label}">
        <div class="lb-label">${label}</div>
        <button class="lb-close" aria-label="Close">✕</button>
      </div>`;
    ov.style.cssText = 'position:fixed;inset:0;background:rgba(6,14,31,0.96);z-index:9000;display:flex;align-items:center;justify-content:center;padding:1rem;animation:fadeIn .3s ease;';
    ov.querySelector('.lb-inner').style.cssText = 'position:relative;max-width:92vw;max-height:88vh;display:flex;flex-direction:column;align-items:center;gap:0.8rem;';
    ov.querySelector('img').style.cssText = 'max-width:100%;max-height:80vh;object-fit:contain;border:1px solid rgba(0,188,212,0.25);border-radius:4px;';
    ov.querySelector('.lb-label').style.cssText = 'font-size:0.7rem;letter-spacing:3px;text-transform:uppercase;color:var(--teal-pale,#b2ebf2);';
    ov.querySelector('.lb-close').style.cssText = 'position:absolute;top:-2.5rem;right:0;background:none;border:none;color:rgba(0,188,212,0.8);font-size:1.4rem;cursor:pointer;padding:0.5rem;line-height:1;';
    document.body.appendChild(ov);
    const close = () => { ov.style.opacity='0'; ov.style.transition='opacity 0.25s'; setTimeout(()=>ov.remove(),260); };
    ov.addEventListener('click', e => { if (e.target===ov) close(); });
    ov.querySelector('.lb-close').addEventListener('click', close);
    document.addEventListener('keydown', e => { if (e.key==='Escape') close(); }, { once: true });
  });
});

/* ── HERO PARALLAX (desktop only) ── */
if (window.matchMedia('(min-width:768px)').matches) {
  const heroBg = document.querySelector('.hero-bg');
  window.addEventListener('scroll', () => {
    if (heroBg) heroBg.style.transform = `scale(1.08) translateY(${window.scrollY * 0.18}px)`;
  }, { passive: true });
}
