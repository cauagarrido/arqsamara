import { useEffect } from 'react';

export default function useReveal() {
  useEffect(() => {
    const elements = Array.from(document.querySelectorAll('[data-reveal]'));
    if (!elements.length) return;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');

    if (reduced.matches) {
      elements.forEach(element => element.classList.add('is-visible'));
      return;
    }

    let frame = 0;

    const update = () => {
      frame = 0;
      const limit = window.innerHeight * 0.92;
      let pending = false;

      elements.forEach(element => {
        if (element.classList.contains('is-visible')) return;
        if (element.getBoundingClientRect().top < limit) {
          element.classList.add('is-visible');
        } else {
          pending = true;
        }
      });

      if (!pending) {
        window.removeEventListener('scroll', request);
        window.removeEventListener('resize', request);
      }
    };

    const request = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', request, { passive: true });
    window.addEventListener('resize', request);

    return () => {
      if (frame) window.cancelAnimationFrame(frame);
      window.removeEventListener('scroll', request);
      window.removeEventListener('resize', request);
    };
  }, []);
}
