const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

// Mark the current page in the navigation.
const here = location.pathname.split('/').pop() || 'index.html';
document.querySelectorAll('.nav a').forEach((l) => {
  if (l.getAttribute('href') === here) l.setAttribute('aria-current', 'page');
});
document.getElementById('year').textContent = new Date().getFullYear();

// 3D tilt: cards turn toward the pointer.
document.querySelectorAll('[data-tilt]').forEach((el) => {
  const max = Number(el.dataset.tilt) || 10;
  el.addEventListener('pointermove', (e) => {
    if (reduce) return;
    const r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    el.style.transition = 'transform .08s';
    el.style.transform = `rotateX(${(-py * max).toFixed(2)}deg) rotateY(${(px * max * 1.2).toFixed(2)}deg)`;
  });
  el.addEventListener('pointerleave', () => {
    el.style.transition = 'transform .5s ease-out';
    el.style.transform = '';
  });
});

// Depth parallax for the floating bird, butterfly and dog.
addEventListener('pointermove', (e) => {
  if (reduce) return;
  const root = document.documentElement.style;
  root.setProperty('--mx', (e.clientX / innerWidth - 0.5).toFixed(3));
  root.setProperty('--my', (e.clientY / innerHeight - 0.5).toFixed(3));
});

// Sparkles.
if (!reduce) {
  for (let i = 0; i < 22; i++) {
    const s = document.createElement('span');
    s.className = 'sparkle';
    s.textContent = '\u2726';
    s.style.cssText = `left:${Math.random() * 100}vw;top:${Math.random() * 100}vh;font-size:${8 + Math.random() * 16}px;--t:${3 + Math.random() * 4}s;--dl:${Math.random() * 5}s`;
    document.body.appendChild(s);
  }
}

// Skills ring: rotate with the arrows, or automatically.
const ring = document.querySelector('.ring');
if (ring) {
  let angle = 0, timer;
  const turn = (dir) => { angle += dir * 60; ring.style.setProperty('--a', angle + 'deg'); };
  const auto = () => { clearInterval(timer); if (!reduce) timer = setInterval(() => turn(-1), 3200); };
  document.querySelector('.ring-prev').addEventListener('click', () => { turn(1); auto(); });
  document.querySelector('.ring-next').addEventListener('click', () => { turn(-1); auto(); });
  auto();
}
