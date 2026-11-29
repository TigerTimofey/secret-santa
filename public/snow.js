// Snow + garland shared by all pages.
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

  // moon
  const moon = document.createElement('div');
  moon.className = 'moon';
  moon.setAttribute('aria-hidden', 'true');
  document.body.prepend(moon);

  // snowy hills with fir trees
  const NS = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(NS, 'svg');
  svg.setAttribute('class', 'landscape');
  svg.setAttribute('viewBox', '0 0 1200 150');
  svg.setAttribute('preserveAspectRatio', 'xMidYMax slice');
  svg.setAttribute('aria-hidden', 'true');
  const tree = (x, base, h, fill) => {
    const w = h * 0.55;
    let p = '';
    for (let i = 0; i < 3; i++) {
      const top = base - h + i * h * 0.26;
      const bw = w * (0.55 + i * 0.22);
      p += `M${x} ${top} L${x + bw / 2} ${top + h * 0.42} L${x - bw / 2} ${top + h * 0.42} Z `;
    }
    return `<rect x="${x - 3}" y="${base - 6}" width="6" height="10" fill="#2b1d14"/><path d="${p}" fill="${fill}"/>`;
  };
  const back = [[70, 92, 70], [130, 98, 46], [300, 84, 58], [905, 80, 64], [960, 90, 40], [1120, 88, 76]]
    .map(([x, y, h]) => tree(x, y, h, '#0f3328')).join('');
  const front = [[200, 122, 56], [560, 118, 44], [610, 124, 30], [760, 120, 52], [1040, 126, 40]]
    .map(([x, y, h]) => tree(x, y, h, '#14402f')).join('');
  svg.innerHTML = `
    <path d="M0 95 Q150 55 320 85 T650 80 T980 70 T1200 82 V150 H0Z" fill="#c9d8ea" opacity=".55"/>
    ${back}
    <path d="M0 120 Q200 95 420 115 T820 110 T1200 112 V150 H0Z" fill="#eef4fb"/>
    ${front}
    <path d="M0 140 Q300 125 600 138 T1200 135 V150 H0Z" fill="#ffffff"/>`;
  document.body.appendChild(svg);

  // hanging baubles on wide screens
  [
    { side: 'left', pos: '6%', len: '90px', size: '44px', c: '#e0485a', c2: '#7a0f1d', d: '0s' },
    { side: 'left', pos: '12%', len: '50px', size: '32px', c: '#f3c969', c2: '#8a6214', d: '-1.3s' },
    { side: 'right', pos: '7%', len: '70px', size: '40px', c: '#3fb37f', c2: '#0e4a2f', d: '-0.7s' },
    { side: 'right', pos: '13%', len: '110px', size: '30px', c: '#5ec8ff', c2: '#174a78', d: '-2s' },
  ].forEach((o) => {
    const el = document.createElement('div');
    el.className = 'bauble';
    el.setAttribute('aria-hidden', 'true');
    el.style[o.side] = o.pos;
    el.style.setProperty('--len', o.len);
    el.style.setProperty('--size', o.size);
    el.style.setProperty('--c', o.c);
    el.style.setProperty('--c2', o.c2);
    el.style.animationDelay = o.d;
    el.appendChild(document.createElement('i'));
    document.body.appendChild(el);
  });

  // occasional shooting star
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
    setInterval(() => {
      const st = document.createElement('div');
      st.className = 'shooting-star';
      st.style.setProperty('--x', Math.random() * window.innerWidth * 0.7 + 'px');
      st.style.setProperty('--y', Math.random() * window.innerHeight * 0.3 + 'px');
      document.body.appendChild(st);
      st.addEventListener('animationend', () => st.remove());
    }, 7000);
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
