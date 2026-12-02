// The document starts fully readable. Only the enhanced view stages its entrances.
const elements = [...document.querySelectorAll<HTMLElement>('[data-reveal]')];
const preference = matchMedia('(prefers-reduced-motion: reduce)');
if (elements.length && 'IntersectionObserver' in window && !preference.matches) {
  function show(element: HTMLElement, delay = 0) {
    element.style.setProperty('--reveal-delay', delay + 'ms');
    element.classList.remove('awaiting-reveal');
    observer.unobserve(element);
  }
  const observer = new IntersectionObserver(entries => {
    const entering = entries.filter(entry => entry.isIntersecting);
    entering.forEach((entry, index) => show(entry.target as HTMLElement, Math.min(index, 3) * 80));
  });
  for (const element of elements) {
    // A deep link or restored scroll position can start halfway down the page.
    if (element.getBoundingClientRect().bottom <= 0) continue;
    element.classList.add('awaiting-reveal');
    observer.observe(element);
  }
  document.addEventListener('focusin', event => {
    if (event.target instanceof Element) {
      const row = event.target.closest<HTMLElement>('.awaiting-reveal');
      if (row) show(row);
    }
  });
  preference.addEventListener('change', event => {
    if (event.matches) { observer.disconnect(); elements.forEach(element => show(element)); }
  });
}
