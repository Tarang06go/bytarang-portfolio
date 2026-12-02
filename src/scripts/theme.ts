type Theme = 'light' | 'dark';
const root = document.documentElement;
const button = document.querySelector<HTMLButtonElement>('.theme-button')!;
const system = matchMedia('(prefers-color-scheme: dark)');
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
let selected: Theme = root.dataset.theme === 'dark' ? 'dark' : 'light';
let transition: ViewTransition | undefined;

function applyTheme() {
  root.dataset.theme = selected;
  const label = selected === 'dark' ? 'Switch to light theme' : 'Switch to dark theme';
  button.setAttribute('aria-label', label);
  button.title = label;
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', selected === 'dark' ? '#131718' : '#f8f7f3');
  document.dispatchEvent(new Event('themechange'));
}

export function chooseTheme(theme: Theme = selected === 'dark' ? 'light' : 'dark', origin: HTMLElement = button) {
  try { localStorage.setItem('bytarang.theme', theme); } catch {}
  if (theme === selected) return selected;
  selected = theme;
  transition?.skipTransition();
  if (!document.startViewTransition || reduced.matches || document.hidden) {
    applyTheme();
    return selected;
  }
  const rect = origin.getBoundingClientRect();
  const x = rect.left + rect.width / 2, y = rect.top + rect.height / 2;
  const radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
  root.style.setProperty('--theme-x', x + 'px');
  root.style.setProperty('--theme-y', y + 'px');
  root.style.setProperty('--theme-radius', Math.ceil(radius) + 'px');
  root.classList.add('theme-reveal');
  const current = document.startViewTransition(applyTheme);
  transition = current;
  current.finished.finally(() => {
    if (transition === current) { transition = undefined; root.classList.remove('theme-reveal'); }
  });
  return selected;
}
applyTheme();
button.addEventListener('click', () => chooseTheme());
system.addEventListener('change', event => {
  try { if (localStorage.getItem('bytarang.theme')) return; } catch {}
  selected = event.matches ? 'dark' : 'light';
  applyTheme();
});
