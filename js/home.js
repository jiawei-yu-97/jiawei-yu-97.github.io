const sections = document.querySelectorAll('.project');
const links = document.querySelectorAll('.project-nav a');
const observer = new IntersectionObserver(entries => { entries.forEach(entry => { if (entry.isIntersecting) links.forEach(link => { if (link.hash === '#' + entry.target.id) link.setAttribute('aria-current', 'true'); else link.removeAttribute('aria-current'); }); }); }, { threshold: 0.6 });
sections.forEach(section => observer.observe(section));

let lockedUntil = 0, distance = 0, lastWheel = 0;
window.addEventListener('wheel', event => {
  if (event.ctrlKey || event.shiftKey || Math.abs(event.deltaX) >= Math.abs(event.deltaY) ||
      matchMedia('(prefers-reduced-motion: reduce)').matches || window.visualViewport?.scale > 1) return;
  event.preventDefault();
  const now = performance.now();
  if (now - lastWheel > 160) distance = 0;
  lastWheel = now;
  if (now < lockedUntil) return;
  distance += event.deltaY * (event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? innerHeight : 1);
  if (Math.abs(distance) < 30) return;
  const current = [...sections].findIndex(s => Math.abs(s.getBoundingClientRect().top) < innerHeight / 2);
  const next = sections[current + Math.sign(distance)];
  distance = 0;
  if (next && current >= 0) {
    lockedUntil = now + 750;
    next.scrollIntoView({behavior:'smooth', block:'start'});
  }
}, {passive:false});
