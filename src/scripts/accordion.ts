/**
 * Lists marked data-accordion: one answer is open at a time, and the open one can be closed.
 * An item with an id also opens when the address points at it, e.g. /services#web.
 */
export function accordion() {
  document.querySelectorAll('[data-accordion]').forEach((list) => {
    const buttons = [...list.querySelectorAll<HTMLButtonElement>('button[aria-controls]')];
    const show = (open: HTMLButtonElement | null) => buttons.forEach((b) => {
      b.setAttribute('aria-expanded', String(b === open));
      document.getElementById(b.getAttribute('aria-controls')!)!.hidden = b !== open;
    });
    buttons.forEach((b) => b.addEventListener('click', () => show(b.getAttribute('aria-expanded') === 'true' ? null : b)));

    const fromHash = () => {
      const item = location.hash ? document.getElementById(location.hash.slice(1)) : null;
      const button = item && buttons.find((b) => item.contains(b) && list.contains(item) && item !== list);
      if (!button) return;
      show(button);
      item.scrollIntoView();
    };
    window.addEventListener('hashchange', fromHash);
    fromHash();
  });
}
