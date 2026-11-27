// Filtre du portfolio : sans JS, tous les projets restent visibles.
const filters = document.querySelectorAll('.filter');
const works = document.querySelectorAll('.work');

filters.forEach((btn) => {
  btn.addEventListener('click', () => {
    const cat = btn.dataset.filter;

    filters.forEach((b) => {
      const active = b === btn;
      b.classList.toggle('is-active', active);
      b.setAttribute('aria-pressed', String(active));
    });

    works.forEach((work) => {
      work.hidden = cat !== 'all' && work.dataset.cat !== cat;
    });
  });
});

// ---------------------------------------------------------------
// Vue 360° : glisser, flèches du clavier, rotation auto au repos.
// Avec data-frames="dossier/objet-{n}.webp" + data-count="36" sur
// .spin ou sur un bouton du sélecteur, affiche la séquence d'images.
// Sinon, fait tourner l'objet 3D provisoire.
// ---------------------------------------------------------------
const spin = document.querySelector('.spin');

if (spin) {
  const box = spin.querySelector('.spin-box');
  const img = spin.querySelector('.spin-img');
  const pickers = document.querySelectorAll('.spin-picker [data-object]');
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  let angle = 0;
  let frames = [];          // URLs de la séquence (vide = objet provisoire)
  let dragging = false;
  let lastX = 0;
  let idleUntil = 0;        // pas de rotation auto avant cet instant
  let visible = true;

  const pad = (n, len) => String(n).padStart(len, '0');

  function loadFrames(pattern, count) {
    frames = [];
    if (!pattern || !count) {
      img.hidden = true;
      box.hidden = false;
      return;
    }
    const len = String(count).length;
    for (let i = 1; i <= count; i++) {
      const url = pattern.replace('{n}', pad(i, len));
      frames.push(url);
      new Image().src = url;              // préchargement
    }
    img.hidden = false;
    box.hidden = true;
  }

  function render() {
    const a = ((angle % 360) + 360) % 360;
    if (frames.length) {
      img.src = frames[Math.round((a / 360) * frames.length) % frames.length];
    } else {
      box.style.setProperty('--angle', `${a}deg`);
    }
    spin.setAttribute('aria-valuenow', Math.round(a));
    spin.setAttribute('aria-valuetext', `${Math.round(a)} degrés`);
  }

  function pauseAuto(ms = 3000) { idleUntil = performance.now() + ms; }

  // Glisser (souris, tactile, stylet)
  spin.addEventListener('pointerdown', (e) => {
    dragging = true;
    lastX = e.clientX;
    spin.setPointerCapture(e.pointerId);
    spin.classList.add('is-dragging');
    pauseAuto();
  });
  spin.addEventListener('pointermove', (e) => {
    if (!dragging) return;
    angle += (e.clientX - lastX) * 0.6;
    lastX = e.clientX;
    render();
    pauseAuto();
  });
  const stop = () => { dragging = false; spin.classList.remove('is-dragging'); };
  spin.addEventListener('pointerup', stop);
  spin.addEventListener('pointercancel', stop);

  // Clavier
  spin.addEventListener('keydown', (e) => {
    const step = { ArrowRight: 10, ArrowLeft: -10, ArrowUp: 10, ArrowDown: -10 }[e.key];
    if (step === undefined) return;
    e.preventDefault();
    angle += step;
    render();
    pauseAuto(5000);
  });

  // Pause au survol
  spin.addEventListener('pointerenter', () => pauseAuto(60000));
  spin.addEventListener('pointerleave', () => pauseAuto(1500));

  // Ne tourne que lorsque la section est visible
  new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; })
    .observe(spin);

  // Rotation automatique
  let last = performance.now();
  function tick(now) {
    const dt = now - last;
    last = now;
    if (!reduceMotion && visible && !dragging && now > idleUntil) {
      angle += dt * 0.03;   // ≈ 30°/s
      render();
    }
    requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);

  // Sélecteur d'objet
  pickers.forEach((btn) => {
    btn.addEventListener('click', () => {
      pickers.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-pressed', String(active));
      });
      spin.dataset.object = btn.dataset.object;
      loadFrames(btn.dataset.frames, Number(btn.dataset.count));
      angle = 0;
      render();
    });
  });

  loadFrames(spin.dataset.frames, Number(spin.dataset.count));
  render();
}
