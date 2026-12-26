function menuToggle() {
  const hamburger = document.getElementById('menuToggle');
  const menu = document.getElementById('navMenu');
  if (!hamburger || !menu) return;

  const setOpen = (open) => {
    menu.classList.toggle('is-open', open);
    hamburger.classList.toggle('active', open);
    hamburger.setAttribute('aria-expanded', open);
    document.documentElement.classList.toggle('menu-open', open); // no scroll
  };

  hamburger.addEventListener('click', () => {
    const open = !menu.classList.contains('is-open');
    setOpen(open);
    if (open) menu.querySelector('a')?.focus();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape' || !menu.classList.contains('is-open')) return;
    setOpen(false);
    hamburger.focus();
  });

  menu.addEventListener('click', (e) => {
    if (e.target.closest('a')) setOpen(false);
  });

  window.matchMedia('(min-width: 768px)').addEventListener('change', (e) => {
    if (e.matches) setOpen(false);
  });
}

menuToggle();