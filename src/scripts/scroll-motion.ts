// Newer browsers run these effects on native scroll timelines.
const motion = window.matchMedia('(prefers-reduced-motion: no-preference)');
const viewTimelines = CSS.supports('animation-timeline: view()')
  && CSS.supports('animation-range: entry 0% entry 100%');

if (!viewTimelines && 'IntersectionObserver' in window) {
  const observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      if (motion.matches) entry.target.classList.add('entered');
      observer.unobserve(entry.target);
    }
  });
  document.querySelectorAll('[data-motion], [data-reveal]').forEach(element => observer.observe(element));
}

const meter = document.querySelector<HTMLElement>('.scroll-meter');
if (meter && !CSS.supports('animation-timeline: scroll(root block)')) {
  let frame = 0;
  const update = () => {
    frame = 0;
    const root = document.documentElement;
    const range = root.scrollHeight - root.clientHeight;
    const progress = range > 0 ? Math.min(1, Math.max(0, window.scrollY / range)) : 0;
    meter.style.transform = `scaleX(${progress})`;
  };
  const schedule = () => {
    if (motion.matches && !frame) frame = requestAnimationFrame(update);
  };
  window.addEventListener('scroll', schedule, { passive: true });
  window.addEventListener('resize', schedule);
  window.addEventListener('pageshow', schedule);
  motion.addEventListener?.('change', schedule);
  schedule();
}
