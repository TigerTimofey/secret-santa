// Снег + гирлянда, общие для всех страниц.
(() => {
  const g = document.querySelector('.garland');
  if (g) {
    const colors = ['#ff4d5e', '#ffd25e', '#5ee08f', '#5ec8ff', '#d77bff'];
    const count = Math.max(8, Math.floor(window.innerWidth / 48));
    for (let i = 0; i < count; i++) {
      const b = document.createElement('span');
      b.className = 'bulb';
      b.style.setProperty('--c', colors[i % colors.length]);
      b.style.setProperty('--d', `${(i % 3) * 0.5}s`);
      g.appendChild(b);
    }
  }

  const canvas = document.getElementById('snow');
  if (!canvas || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const ctx = canvas.getContext('2d');
  let w, h, flakes;
  const resize = () => {
    const dpr = window.devicePixelRatio || 1;
    w = window.innerWidth; h = window.innerHeight;
    canvas.width = w * dpr; canvas.height = h * dpr;
    canvas.style.width = w + 'px'; canvas.style.height = h + 'px';
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const n = Math.min(160, Math.floor(w * h / 9000));
    flakes = Array.from({ length: n }, () => ({
      x: Math.random() * w, y: Math.random() * h,
      r: Math.random() * 2.4 + 0.6, s: Math.random() * 0.6 + 0.3,
      a: Math.random() * Math.PI * 2, o: Math.random() * 0.5 + 0.4,
    }));
  };
  resize();
  addEventListener('resize', resize);
  (function tick() {
    ctx.clearRect(0, 0, w, h);
    for (const f of flakes) {
      f.y += f.s; f.a += 0.01; f.x += Math.sin(f.a) * 0.4;
      if (f.y > h + 5) { f.y = -5; f.x = Math.random() * w; }
      ctx.beginPath();
      ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(255,255,255,${f.o})`;
      ctx.fill();
    }
    requestAnimationFrame(tick);
  })();
})();
