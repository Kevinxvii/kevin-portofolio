const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// Reveal sections as they enter the viewport. Without IntersectionObserver or
// with reduced motion, everything is shown immediately.
const revealItems = document.querySelectorAll<HTMLElement>('[data-reveal]');

if ('IntersectionObserver' in window && !reduceMotion) {
  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      }
    },
    { rootMargin: '0px 0px -10% 0px' },
  );
  revealItems.forEach((el) => observer.observe(el));
} else {
  revealItems.forEach((el) => el.classList.add('is-visible'));
}

// Subtle pointer tilt for the hero object. Only for fine pointers, never on touch.
const scene = document.querySelector<HTMLElement>('[data-tilt]');
const canTilt = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

if (scene && canTilt && !reduceMotion) {
  const tilt = scene.querySelector<HTMLElement>('.tilt');

  scene.addEventListener('pointermove', (event) => {
    const rect = scene.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    tilt?.style.setProperty('--rx', `${(-y * 24).toFixed(2)}deg`);
    tilt?.style.setProperty('--ry', `${(x * 32).toFixed(2)}deg`);
  });

  scene.addEventListener('pointerleave', () => {
    tilt?.style.removeProperty('--rx');
    tilt?.style.removeProperty('--ry');
  });
}
