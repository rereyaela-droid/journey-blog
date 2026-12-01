// Shared header and footer, so the menu is written only once.
const NAV_LINKS = [
  { id: 'home', href: 'index.html', label: 'Home' },
  { id: 'about', href: 'about.html', label: 'About' },
  { id: 'contact', href: 'contact.html', label: 'Contact' }
];

const currentPage = document.body.dataset.page;

const links = NAV_LINKS.map((link) => {
  const current = link.id === currentPage ? ' aria-current="page"' : '';
  return `<li><a href="${link.href}"${current}>${link.label}</a></li>`;
}).join('');

document.getElementById('site-header').innerHTML = `
  <div class="container header-row">
    <a class="logo" href="index.html">SE Project</a>
    <button id="menu-btn" aria-expanded="false" aria-controls="menu">Menu</button>
    <nav id="menu"><ul>${links}</ul></nav>
    <button id="theme-btn">🌙</button>
  </div>`;

document.getElementById('site-footer').innerHTML =
  `<p class="container">&copy; ${new Date().getFullYear()} Reaela Valeña | BC7DB</p>`;

// Mobile menu: open and close
const menu = document.getElementById('menu');
const menuButton = document.getElementById('menu-btn');
menuButton.addEventListener('click', () => {
  const isOpen = menu.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', isOpen);
});

// Dark mode: the choice is saved in the browser when storage is available
const themeButton = document.getElementById('theme-btn');

function applyTheme(isDark) {
  document.body.classList.toggle('dark', isDark);
  themeButton.textContent = isDark ? '☀️' : '🌙';

  const label = isDark ? 'Switch to light mode' : 'Switch to dark mode';
  themeButton.setAttribute('aria-label', label);
  themeButton.title = label;
}

let savedTheme = null;
try { savedTheme = localStorage.getItem('theme'); } catch (error) { /* storage blocked */ }
applyTheme(savedTheme === 'dark');

themeButton.addEventListener('click', () => {
  const isDark = !document.body.classList.contains('dark');
  applyTheme(isDark);
  try { localStorage.setItem('theme', isDark ? 'dark' : 'light'); } catch (error) { /* storage blocked */ }
});
