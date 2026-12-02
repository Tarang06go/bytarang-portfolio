import './theme';

const palette = document.querySelector<HTMLDialogElement>('#palette')!;
const query = document.querySelector<HTMLInputElement>('#command-query')!;
const links = Array.from(palette.querySelectorAll<HTMLAnchorElement>('[data-command]'));
const noResults = document.querySelector<HTMLElement>('#no-results')!;
function filter() {
  const term = query.value.trim().toLowerCase();
  links.forEach(a => a.hidden = !a.textContent?.toLowerCase().includes(term));
  noResults.hidden = links.some(a => !a.hidden);
}
function openPalette() {
  if (document.querySelector('dialog[open]')) return;
  query.value = '';
  filter();
  palette.showModal();
  query.focus();
}
document.querySelectorAll('[data-open-palette]').forEach(btn => btn.addEventListener('click', openPalette));
palette.querySelector('.esc')?.addEventListener('click', () => palette.close());
links.forEach(link => link.addEventListener('click', () => palette.close()));
palette.addEventListener('click', e => { if (e.target === palette) palette.close(); });
query.addEventListener('input', filter);
document.addEventListener('keydown', e => {
  if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
    e.preventDefault();
    if (palette.open) palette.close(); else openPalette();
    return;
  }
  if (!palette.open) return;
  const visible = links.filter(link => !link.hidden);
  if (!visible.length) return;
  const index = visible.indexOf(document.activeElement as HTMLAnchorElement);
  if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
    e.preventDefault();
    const next = e.key === 'ArrowDown' ? index + 1 : index < 0 ? visible.length-1 : index-1;
    visible[(next + visible.length) % visible.length].focus();
  } else if (e.key === 'Enter' && document.activeElement === query) {
    e.preventDefault();
    visible[0].click();
  }
});

