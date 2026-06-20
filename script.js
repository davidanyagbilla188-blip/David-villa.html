// scroll reveal
const reveals = document.querySelectorAll('.reveal');
const io = new IntersectionObserver((entries) => {
  entries.forEach(e => { if(e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target); } });
}, { threshold: 0.05, rootMargin: '0px 0px -10% 0px' });
reveals.forEach(el => io.observe(el));

// safety net: force-reveal everything after load in case the observer
// misses an element (some mobile browsers behave oddly with fixed headers)
window.addEventListener('load', () => {
  setTimeout(() => { reveals.forEach(el => el.classList.add('in')); }, 1200);
});

// nav background on scroll
const navEl = document.querySelector('header.nav');
window.addEventListener('scroll', () => {
  if(window.scrollY > 40){ navEl.style.boxShadow = '0 2px 18px rgba(11,28,57,0.08)'; }
  else { navEl.style.boxShadow = 'none'; }
});

// mobile hamburger menu
const navToggle = document.getElementById('navToggle');
const navMobile = document.getElementById('navMobile');
if (navToggle && navMobile) {
  navToggle.addEventListener('click', () => {
    const isOpen = navMobile.classList.toggle('open');
    navToggle.classList.toggle('open', isOpen);
    navToggle.setAttribute('aria-expanded', isOpen);
  });
  navMobile.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      navMobile.classList.remove('open');
      navToggle.classList.remove('open');
      navToggle.setAttribute('aria-expanded', 'false');
    });
  });
}