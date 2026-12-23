/** Pictures marked data-reveal rise and fade in once. Only pictures below the fold wait, and text never does. */
export function reveal() {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const seen = new IntersectionObserver((entries) => entries.forEach((e) => {
    if (!e.isIntersecting) return;
    e.target.classList.remove('wait');
    seen.unobserve(e.target);
  }), { threshold: 0.1 });
  document.querySelectorAll('[data-reveal]').forEach((el) => {
    if (el.getBoundingClientRect().top < innerHeight) return;
    el.classList.add('wait');
    seen.observe(el);
  });
}
