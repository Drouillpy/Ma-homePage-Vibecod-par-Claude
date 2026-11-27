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
