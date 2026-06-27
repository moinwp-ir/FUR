/**
 * ============================================================
 *  animations.js — Scroll Reveal & Counters
 *  Project: MoinWP Portfolio Website
 * ============================================================
 *  Uses IntersectionObserver for performant reveal animations.
 * ============================================================
 */

class Animations {
  constructor() {
    this.revealEls = document.querySelectorAll('[data-reveal]');
    this.counters = document.querySelectorAll('[data-count]');
  }

  init() {
    this.setupReveal();
    this.setupCounters();
  }

  /** Reveal elements on scroll into view */
  setupReveal() {
    if (!('IntersectionObserver' in window)) {
      // Fallback: show all immediately
      this.revealEls.forEach(el => el.classList.add('revealed'));
      return;
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -60px 0px' });

    this.revealEls.forEach(el => observer.observe(el));
  }

  /** Animate number counters when they enter the viewport */
  setupCounters() {
    if (!('IntersectionObserver' in window)) {
      this.counters.forEach(el => el.textContent = el.dataset.count);
      return;
    }

    const animateCount = (el) => {
      const target = parseInt(el.dataset.count, 10);
      const duration = 1800;
      const start = performance.now();

      const step = (now) => {
        const progress = Math.min((now - start) / duration, 1);
        // easeOutCubic for smooth finish
        const eased = 1 - Math.pow(1 - progress, 3);
        el.textContent = Math.floor(eased * target).toLocaleString();
        if (progress < 1) requestAnimationFrame(step);
        else el.textContent = target.toLocaleString();
      };
      requestAnimationFrame(step);
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          animateCount(entry.target);
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.5 });

    this.counters.forEach(el => observer.observe(el));
  }
}
