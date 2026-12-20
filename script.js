// Escribe aquí el usuario de Instagram cuando esté disponible, sin @.
const instagramUsername = 'hereloose.studio';
const instagramHandle = instagramUsername.trim().replace(/^@/, '');
if (instagramHandle) {
  document.querySelectorAll('[data-instagram]').forEach((link) => {
    link.href = `https://www.instagram.com/${encodeURIComponent(instagramHandle)}/`;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.hidden = false;
  });
  document.querySelectorAll('[data-instagram-pending]').forEach((note) => { note.hidden = true; });
}

const gallery = document.querySelector('.gallery');
if (gallery) {
const mainImage = document.querySelector('#gallery-main');
const count = document.querySelector('.gallery-count');
const thumbnails = [...document.querySelectorAll('.thumb')];
const views = thumbnails.map((thumbnail) => ({
  src: thumbnail.querySelector('img').getAttribute('src'),
  alt: thumbnail.getAttribute('aria-label'),
}));
let currentView = 0;

function showView(index) {
  currentView = (index + views.length) % views.length;
  mainImage.src = views[currentView].src;
  mainImage.alt = views[currentView].alt;
  count.textContent = `0${currentView + 1} / 0${views.length}`;
  thumbnails.forEach((thumbnail, position) => {
    const active = position === currentView;
    thumbnail.classList.toggle('active', active);
    thumbnail.setAttribute('aria-pressed', String(active));
  });
}

thumbnails.forEach((thumbnail) => {
  thumbnail.addEventListener('click', () => showView(Number(thumbnail.dataset.index)));
});
document.querySelector('.previous').addEventListener('click', () => showView(currentView - 1));
document.querySelector('.next').addEventListener('click', () => showView(currentView + 1));
gallery.addEventListener('keydown', (event) => {
  if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
    event.preventDefault();
    showView(currentView + (event.key === 'ArrowRight' ? 1 : -1));
  }
});
}



const showcase = document.querySelector('.showcase');
if (showcase) {
  const brands = ['golden-goose', 'maison-margiela', 'proximamente'];
  const panels = [...showcase.querySelectorAll('[data-showcase-panel]')];
  const links = [...document.querySelectorAll('.main-navigation a')];
  const labels = {
    '': ['VITRINA / 00', 'Sin colección seleccionada'],
    'golden-goose': ['GOLDEN GOOSE / 05', '5 pares · Vista de colección'],
    'maison-margiela': ['MAISON MARGIELA / 06', '6 pares · Vista de colección'],
    'proximamente': ['PRÓXIMAMENTE / 10', '10 productos · Vista de colección']
  };
  let currentBrand = '';
  function showBrand() {
    const hash = location.hash.slice(1);
    if (brands.includes(hash)) currentBrand = hash;
    else if (!hash) currentBrand = '';
    const selected = currentBrand;
    brands.forEach((brand) => {
      document.getElementById(brand).hidden = brand !== selected;
    });
    document.querySelector('.catalog-prompt').hidden = Boolean(selected);
    panels.forEach((panel) => { panel.hidden = panel.dataset.showcasePanel !== selected; });
    links.forEach((link) => {
      if (selected && link.getAttribute('href') === '#' + selected) link.setAttribute('aria-current', 'true');
      else link.removeAttribute('aria-current');
    });
    document.querySelector('[data-showcase-label]').textContent = labels[selected][0];
    document.querySelector('[data-showcase-count]').textContent = labels[selected][1];
  }
  links.forEach((link) => {
    const brand = link.getAttribute('href').slice(1);
    if (!brands.includes(brand)) return;
    link.addEventListener('click', (event) => {
      event.preventDefault();
      history.pushState(null, '', '#' + brand);
      showBrand();
      const bounds = showcase.getBoundingClientRect();
      if (bounds.bottom < 0 || bounds.top > window.innerHeight) {
        showcase.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    });
  });
  window.addEventListener('hashchange', showBrand);
  window.addEventListener('popstate', showBrand);
  showBrand();
}
