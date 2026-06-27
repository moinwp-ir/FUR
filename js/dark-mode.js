/**
 * ============================================================
 *  dark-mode.js — Theme Manager (Light / Dark)
 *  Project: MoinWP Portfolio Website
 * ============================================================
 *  Toggles between light & dark themes, persists in localStorage,
 *  and respects prefers-color-scheme on first visit.
 * ============================================================
 */

class ThemeManager {
  constructor() {
    this.theme = localStorage.getItem('moinwp-theme');
    // First-visit: respect OS preference
    if (!this.theme) {
      this.theme = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    }
    this.toggleBtn = document.getElementById('themeToggle');
  }

  init() {
    this.apply();
    if (this.toggleBtn) {
      this.toggleBtn.addEventListener('click', () => this.toggle());
    }
    // Listen to OS theme changes (only if user hasn't set a preference)
    window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
      if (!localStorage.getItem('moinwp-theme')) {
        this.theme = e.matches ? 'dark' : 'light';
        this.apply();
      }
    });
  }

  apply() {
    document.documentElement.setAttribute('data-theme', this.theme);
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.content = this.theme === 'dark' ? '#393E46' : '#FFF5E4';
    }
  }

  toggle() {
    this.theme = this.theme === 'dark' ? 'light' : 'dark';
    localStorage.setItem('moinwp-theme', this.theme);
    this.apply();
  }
}

// Apply theme as early as possible (avoid FOUC - flash of unstyled content)
// This inline-equivalent runs immediately on script load
const themeManager = new ThemeManager();
themeManager.apply();
