// Mobile navigation and optional portrait loading. No build tools required.
const menuToggle = document.querySelector('.menu-toggle');
const menu = document.querySelector('.main-nav');
if (menuToggle && menu) {
  const closeMenu = () => {
    menu.classList.remove('is-open');
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.setAttribute('aria-label', 'Open menu');
  };
  menuToggle.addEventListener('click', () => {
    const opening = menuToggle.getAttribute('aria-expanded') !== 'true';
    menu.classList.toggle('is-open', opening);
    menuToggle.setAttribute('aria-expanded', String(opening));
    menuToggle.setAttribute('aria-label', opening ? 'Close menu' : 'Open menu');
  });
  menu.querySelectorAll('a').forEach((link) => link.addEventListener('click', closeMenu));
  document.addEventListener('keydown', (event) => { if (event.key === 'Escape') closeMenu(); });
}

// Images are displayed only after successfully loading. The initials remain
// visible if a portrait has not been added or an external source is unavailable.
document.querySelectorAll('.person-photo img').forEach((img) => {
  const showIfReady = () => { if (img.naturalWidth > 0) img.classList.add('loaded'); };
  img.addEventListener('load', showIfReady);
  img.addEventListener('error', () => img.classList.remove('loaded'));
  if (img.complete) showIfReady();
});
