(() => {
  const button = document.querySelector('[data-menu-toggle]');
  const menu = document.querySelector('[data-menu]');
  const backdrop = document.querySelector('[data-menu-backdrop]');
  const header = document.querySelector('[data-header]');
  const year = document.querySelector('[data-year]');
  const themeButton = document.querySelector('[data-theme-toggle]');
  const themeIcon = document.querySelector('[data-theme-icon]');
  const preferred = matchMedia('(prefers-color-scheme: dark)');
  const savedTheme = localStorage.getItem('zhiwa-theme') || 'system';
  const applyTheme = (value) => {
    const dark = value === 'dark' || (value === 'system' && preferred.matches);
    document.documentElement.dataset.theme = dark ? 'dark' : 'light';
    if (themeIcon) themeIcon.textContent = value === 'system' ? '◐' : dark ? '☀' : '☾';
    if (themeButton) themeButton.title = `Theme: ${value}`;
  };
  let theme = savedTheme; applyTheme(theme);
  themeButton?.addEventListener('click', () => { theme = theme === 'system' ? 'light' : theme === 'light' ? 'dark' : 'system'; localStorage.setItem('zhiwa-theme', theme); applyTheme(theme); });
  preferred.addEventListener?.('change', () => { if (theme === 'system') applyTheme(theme); });
  if (year) year.textContent = new Date().getFullYear();
  if (!button || !menu) return;
  const setOpen = (open) => {
    menu.classList.toggle('is-open', open);
    button.classList.toggle('is-open', open);
    backdrop?.classList.toggle('is-open', open);
    document.body.classList.toggle('menu-open', open);
    button.setAttribute('aria-expanded', String(open));
    button.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  };
  button.addEventListener('click', () => setOpen(button.getAttribute('aria-expanded') !== 'true'));
  backdrop?.addEventListener('click', () => setOpen(false));
  menu.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => setOpen(false)));
  document.addEventListener('keydown', (event) => { if (event.key === 'Escape') { setOpen(false); button.focus(); } });
  window.addEventListener('resize', () => { if (window.innerWidth > 900) setOpen(false); });
  window.addEventListener('scroll', () => header?.classList.toggle('is-scrolled', window.scrollY > 8), { passive: true });
})();
