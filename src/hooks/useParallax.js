import { useEffect } from 'react';

const clamp = (value, min, max) => Math.max(min, Math.min(max, value));

export default function useParallax() {
  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    const state = new Map();
    let elements = [];
    let frame = 0;

    const syncElements = () => {
      elements = Array.from(document.querySelectorAll('[data-parallax]'));
      elements.forEach(element => {
        if (!state.has(element)) {
          state.set(element, {
            currentY: 0,
            targetY: 0,
            currentScale: 1,
            targetScale: 1,
          });
        }
      });
    };

    const resetAll = () => {
      elements.forEach(element => {
        element.style.removeProperty('--parallax-y');
        element.style.removeProperty('--parallax-scale');
        element.style.removeProperty('--parallax-opacity');
      });
      document.documentElement.style.removeProperty('--scroll-progress');
      document.documentElement.style.removeProperty('--hero-progress');
    };

    const computeTargets = () => {
      const viewport = window.innerHeight || 1;
      const scrollY = window.scrollY || window.pageYOffset || 0;
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - viewport);
      const docProgress = clamp(scrollY / maxScroll, 0, 1);
      const heroProgress = clamp(scrollY / viewport, 0, 1);

      document.documentElement.style.setProperty('--scroll-progress', docProgress.toFixed(4));
      document.documentElement.style.setProperty('--hero-progress', heroProgress.toFixed(4));

      const isMobile = window.innerWidth < 760;
      const mobileFactor = isMobile ? 0.45 : 1;

      elements.forEach(element => {
        const entry = state.get(element);
        if (!entry) return;

        const rect = element.getBoundingClientRect();
        const speed = parseFloat(element.dataset.parallaxSpeed ?? '0.28');
        const maxOffset = parseFloat(element.dataset.parallaxMax ?? '42') * mobileFactor;
        const scaleAmount = parseFloat(element.dataset.parallaxScale ?? '0');
        const mode = element.dataset.parallaxMode || 'viewport';

        if (mode === 'hero') {
          entry.targetY = clamp(scrollY * speed * mobileFactor, -maxOffset, maxOffset);
          entry.targetScale = 1 + heroProgress * scaleAmount;
          const fade = element.dataset.parallaxFade;
          if (fade) {
            const opacity = clamp(1 - heroProgress * parseFloat(fade), 0.15, 1);
            element.style.setProperty('--parallax-opacity', opacity.toFixed(3));
          }
          return;
        }

        if (rect.bottom < -180 || rect.top > viewport + 180) return;

        const centerOffset = (rect.top + rect.height / 2 - viewport / 2) / viewport;
        entry.targetY = clamp(-centerOffset * maxOffset * (speed / 0.28), -maxOffset, maxOffset);
        entry.targetScale = 1 + (1 - Math.abs(centerOffset)) * scaleAmount;
      });
    };

    const tick = () => {
      frame = 0;
      if (reduced.matches) {
        resetAll();
        return;
      }

      computeTargets();

      let needsNext = false;
      const ease = 0.14;

      elements.forEach(element => {
        const entry = state.get(element);
        if (!entry) return;

        const diffY = entry.targetY - entry.currentY;
        const diffScale = entry.targetScale - entry.currentScale;

        if (Math.abs(diffY) > 0.08 || Math.abs(diffScale) > 0.0005) {
          entry.currentY += diffY * ease;
          entry.currentScale += diffScale * ease;
          needsNext = true;
        } else {
          entry.currentY = entry.targetY;
          entry.currentScale = entry.targetScale;
        }

        element.style.setProperty('--parallax-y', `${entry.currentY.toFixed(2)}px`);
        if (element.dataset.parallaxScale) {
          element.style.setProperty('--parallax-scale', entry.currentScale.toFixed(4));
        }
      });

      if (needsNext) {
        frame = window.requestAnimationFrame(tick);
      }
    };

    const request = () => {
      if (!frame) frame = window.requestAnimationFrame(tick);
    };

    const observer = new MutationObserver(() => {
      syncElements();
      request();
    });

    const onAnchorClick = event => {
      if (reduced.matches) return;
      const anchor = event.target.closest('a[href^="#"]');
      if (!anchor) return;
      const href = anchor.getAttribute('href');
      if (!href || href === '#') return;
      const target = document.querySelector(href);
      if (!target) return;

      event.preventDefault();
      const startY = window.scrollY;
      const targetY = Math.max(0, target.getBoundingClientRect().top + startY - 24);
      const distance = targetY - startY;
      if (Math.abs(distance) < 2) return;

      const duration = clamp(Math.abs(distance) * 0.55, 520, 950);
      const startTime = performance.now();
      const easeInOutCubic = t => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

      const step = now => {
        const elapsed = now - startTime;
        const t = clamp(elapsed / duration, 0, 1);
        window.scrollTo(0, startY + distance * easeInOutCubic(t));
        if (t < 1) {
          window.requestAnimationFrame(step);
        } else if (target.id) {
          window.history.replaceState(null, '', `#${target.id}`);
        }
      };

      window.requestAnimationFrame(step);
    };

    syncElements();
    tick();
    observer.observe(document.body, { childList: true, subtree: true });
    window.addEventListener('scroll', request, { passive: true });
    window.addEventListener('resize', request);
    reduced.addEventListener('change', request);
    document.addEventListener('click', onAnchorClick);

    return () => {
      if (frame) window.cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener('scroll', request);
      window.removeEventListener('resize', request);
      reduced.removeEventListener('change', request);
      document.removeEventListener('click', onAnchorClick);
      resetAll();
    };
  }, []);
}
