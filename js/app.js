/**
 * ============================================================
 *  app.js — Main Application Controller
 *  Project: MoinWP Portfolio Website
 * ============================================================
 *  Initializes all modules: i18n, theme, navigation, animations.
 *  Single entry point for the homepage.
 * ============================================================
 */

document.addEventListener('DOMContentLoaded', () => {

  // --- 1. Preloader ---
  const preloader = document.getElementById('preloader');
  if (preloader) {
    window.addEventListener('load', () => {
      setTimeout(() => preloader.classList.add('hide'), 300);
    });
    // Safety fallback: hide after 2.5s no matter what
    setTimeout(() => preloader.classList.add('hide'), 2500);
  }

  // --- 2. Internationalization (i18n) ---
  i18n.init();

  const langSwitcher = document.getElementById('langSwitcher');
  if (langSwitcher) {
    langSwitcher.addEventListener('click', () => {
      i18n.switchLang();
      updateLangSwitcherUI();
    });
    updateLangSwitcherUI();
  }

  function updateLangSwitcherUI() {
    if (!langSwitcher) return;
    const cur = langSwitcher.querySelector('.lang-switcher__current');
    const alt = langSwitcher.querySelector('.lang-switcher__alt');
    if (cur && alt) {
      cur.textContent = i18n.currentLang.toUpperCase();
      alt.textContent = i18n.currentLang === 'fa' ? 'EN' : 'FA';
    }
    langSwitcher.setAttribute('title', i18n.currentLang === 'fa' ? 'English' : 'فارسی');
    langSwitcher.setAttribute('aria-label', i18n.currentLang === 'fa' ? 'Switch to English' : 'تغییر به فارسی');
  }

  // --- 3. Theme (Dark Mode) ---
  themeManager.init();

  // --- 4. Navigation ---
  const nav = new Navigation();
  nav.init();

  // --- 5. Animations ---
  const animations = new Animations();
  animations.init();

  // --- 6. Current Year in Footer ---
  const yearEl = document.getElementById('currentYear');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // --- 7. Console branding ---
  console.log(
    '%c MoinWP %c by Amirhossein Moeini ',
    'background:#FF9494;color:#fff;padding:4px 8px;border-radius:4px 0 0 4px;font-weight:bold;',
    'background:#393E46;color:#F2E7D5;padding:4px 8px;border-radius:0 4px 4px 0;'
  );
});
