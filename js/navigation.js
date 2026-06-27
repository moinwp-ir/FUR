/**
 * ============================================================
 *  navigation.js — Header, Mobile Menu & Scroll Effects
 *  Project: MoinWP Portfolio Website
 * ============================================================
 */

class Navigation {
  constructor() {
    this.header = document.getElementById('siteHeader');
    this.menuToggle = document.getElementById('menuToggle');
    this.nav = document.getElementById('mainNav');
    this.backToTop = document.getElementById('backToTop');
    this.scrollProgress = document.getElementById('scrollProgress');
  }

  init() {
    this.bindHeaderScroll();
    this.bindMobileMenu();
    this.bindBackToTop();
    this.bindSmoothScroll();
    this.closeMenuOnResize();
  }

  /** Add .scrolled class to header on scroll */
  bindHeaderScroll() {
    const onScroll = () => {
      const y = window.scrollY;
      if (this.header) {
        this.header.classList.toggle('scrolled', y > 30);
      }
      if (this.backToTop) {
        this.backToTop.classList.toggle('show', y > 500);
      }
      if (this.scrollProgress) {
        const scrollTop = document.documentElement.scrollTop;
        const scrollHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const progress = scrollHeight > 0 ? (scrollTop / scrollHeight) * 100 : 0;
        this.scrollProgress.style.width = progress + '%';
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  /** Mobile hamburger menu toggle */
  bindMobileMenu() {
    if (!this.menuToggle || !this.nav) return;
    this.menuToggle.addEventListener('click', () => {
      const isOpen = this.nav.classList.toggle('open');
      this.menuToggle.classList.toggle('active', isOpen);
      this.menuToggle.setAttribute('aria-expanded', isOpen);
      document.body.classList.toggle('no-scroll', isOpen);
    });

    // Close menu when a nav link is clicked
    this.nav.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => this.closeMobileMenu());
    });

    // Close on outside click
    document.addEventListener('click', (e) => {
      if (this.nav.classList.contains('open') &&
          !this.nav.contains(e.target) &&
          !this.menuToggle.contains(e.target)) {
        this.closeMobileMenu();
      }
    });

    // Close on Escape
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') this.closeMobileMenu();
    });
  }

  closeMobileMenu() {
    if (!this.nav || !this.menuToggle) return;
    this.nav.classList.remove('open');
    this.menuToggle.classList.remove('active');
    this.menuToggle.setAttribute('aria-expanded', 'false');
    document.body.classList.remove('no-scroll');
  }

  /** Back-to-top button */
  bindBackToTop() {
    if (!this.backToTop) return;
    this.backToTop.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /** Smooth scroll for in-page anchor links */
  bindSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener('click', (e) => {
        const targetId = anchor.getAttribute('href');
        if (targetId === '#' || targetId.length < 2) return;
        const target = document.querySelector(targetId);
        if (target) {
          e.preventDefault();
          const headerOffset = 80;
          const top = target.getBoundingClientRect().top + window.scrollY - headerOffset;
          window.scrollTo({ top, behavior: 'smooth' });
        }
      });
    });
  }

  /** Reset mobile menu state when resizing to desktop */
  closeMenuOnResize() {
    window.addEventListener('resize', () => {
      if (window.innerWidth > 992) this.closeMobileMenu();
    });
  }
}
