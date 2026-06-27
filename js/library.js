/**
 * ============================================================
 *  library.js — Icon Library: Render, Copy & Download
 *  Project: MoinWP Portfolio Website
 * ============================================================
 *  - Built-in SVG icon set (copy code / download .svg)
 *  - Tab switching (svg / png), live search filter
 *  - Clipboard API with graceful fallback
 *  - PNG tab shows download-ready raster placeholders
 * ============================================================
 */

const ICONS_SVG = [
  { name: 'home', svg: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>' },
  { name: 'user', svg: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>' },
  { name: 'heart', svg: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>' },
  { name: 'star', svg: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>' },
  { name: 'search', svg: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>' },
  { name: 'settings', svg: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>' },
  { name: 'mail', svg: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>' },
  { name: 'phone', svg: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/></svg>' },
  { name: 'github', svg: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path d="M12 .5C5.37.5 0 5.78 0 12.29c0 5.2 3.44 9.6 8.21 11.16.6.11.82-.25.82-.56v-2c-3.34.71-4.04-1.58-4.04-1.58-.55-1.36-1.34-1.73-1.34-1.73-1.09-.73.08-.72.08-.72 1.2.08 1.84 1.21 1.84 1.21 1.07 1.79 2.81 1.27 3.5.97.11-.76.42-1.27.76-1.56-2.67-.3-5.47-1.3-5.47-5.81 0-1.28.47-2.33 1.23-3.15-.12-.3-.53-1.5.12-3.13 0 0 1-.31 3.3 1.2.96-.26 1.98-.39 3-.4 1.02 0 2.04.14 3 .4 2.3-1.51 3.3-1.2 3.3-1.2.65 1.63.24 2.83.12 3.13.77.82 1.23 1.87 1.23 3.15 0 4.52-2.81 5.51-5.49 5.8.43.36.81 1.08.81 2.18v3.23c0 .31.22.68.83.56C20.57 21.89 24 17.49 24 12.29 24 5.78 18.63.5 12 .5z"/></svg>' },
  { name: 'telegram', svg: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path d="M21.94 4.3l-3.2 15.07c-.24 1.06-.87 1.32-1.76.82l-4.87-3.59-2.35 2.26c-.26.26-.48.48-.98.48l.35-4.96L18.1 6.3c.4-.35-.09-.55-.62-.2L6.7 13.12l-4.8-1.5c-1.04-.32-1.06-1.04.22-1.54L20.6 2.78c.87-.32 1.63.2 1.34 1.52z"/></svg>' },
  { name: 'instagram', svg: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="2" width="20" height="20" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor"/></svg>' },
  { name: 'code', svg: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>' },
  { name: 'download', svg: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>' },
  { name: 'copy', svg: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>' },
  { name: 'check', svg: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>' },
  { name: 'code-braces', svg: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M8 3H7a2 2 0 0 0-2 2v5a2 2 0 0 1-2 2 2 2 0 0 1 2 2v5c0 1.1.9 2 2 2h1"/><path d="M16 21h1a2 2 0 0 0 2-2v-5c0-1.1.9-2 2-2a2 2 0 0 1-2-2V5a2 2 0 0 0-2-2h-1"/></svg>' }
];

const ICONS_PNG = [
  { name: 'logo-primary', color: '#FF9494' },
  { name: 'logo-secondary', color: '#6D9886' },
  { name: 'logo-dark', color: '#393E46' },
  { name: 'logo-light', color: '#F2E7D5' },
  { name: 'logo-rose', color: '#FFD1D1' },
  { name: 'logo-cream', color: '#FFF5E4' }
];

class IconLibrary {
  constructor() {
    this.grid = document.getElementById('libraryGrid');
    this.empty = document.getElementById('libraryEmpty');
    this.search = document.getElementById('librarySearch');
    this.tabs = document.querySelectorAll('.library-tabs .filter-btn');
    // Sub-pages can lock to a single tab via body[data-tab]
    const bodyTab = document.body.getAttribute('data-tab');
    this.lockedTab = bodyTab || null;
    this.activeTab = this.lockedTab || 'svg';
    this.query = '';
  }

  init() {
    if (!this.grid) return;
    // On locked sub-pages, sync active tab + hide tab switcher
    if (this.lockedTab) {
      this.tabs.forEach(b => {
        b.classList.toggle('active', b.dataset.tab === this.lockedTab);
        b.style.display = 'none'; // hide tab bar on dedicated sub-page
      });
      const tabBar = document.querySelector('.library-tabs');
      if (tabBar) tabBar.style.display = 'none';
    }
    this.render();
    if (!this.lockedTab) this.bindTabs();
    this.bindSearch();
  }

  bindTabs() {
    this.tabs.forEach(btn => {
      btn.addEventListener('click', () => {
        this.tabs.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        this.activeTab = btn.dataset.tab;
        this.render();
      });
    });
  }

  bindSearch() {
    if (!this.search) return;
    this.search.addEventListener('input', (e) => {
      this.query = e.target.value.toLowerCase().trim();
      this.render();
    });
  }

  render() {
    const lang = (typeof i18n !== 'undefined') ? i18n.currentLang : 'fa';
    let items;
    if (this.activeTab === 'svg') {
      items = ICONS_SVG.filter(i => i.name.toLowerCase().includes(this.query));
      this.renderSvg(items, lang);
    } else {
      items = ICONS_PNG.filter(i => i.name.toLowerCase().includes(this.query));
      this.renderPng(items, lang);
    }
    if (this.empty) this.empty.style.display = items.length === 0 ? 'block' : 'none';
  }

  renderSvg(items, lang) {
    this.grid.innerHTML = items.map(icon => `
      <div class="library-card" data-name="${icon.name}">
        <div class="library-card__icon">${icon.svg.replace('<svg ', '<svg width="48" height="48" ')}</div>
        <p class="library-card__name">${icon.name}.svg</p>
        <div class="library-card__actions">
          <button class="library-card__btn" data-action="copy" data-name="${icon.name}" title="${i18n.t('library.copy')}" aria-label="Copy">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>
          </button>
          <button class="library-card__btn" data-action="download" data-name="${icon.name}" title="${i18n.t('library.download')}" aria-label="Download">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
          </button>
        </div>
      </div>`).join('');
    this.bindSvgActions();
  }

  renderPng(items, lang) {
    this.grid.innerHTML = items.map(icon => `
      <div class="library-card">
        <div class="library-card__icon" style="background:${icon.color};border-radius:12px;padding:8px">
          <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>
        </div>
        <p class="library-card__name">${icon.name}.png</p>
        <div class="library-card__actions">
          <button class="library-card__btn" data-action="download-png" data-color="${icon.color}" data-name="${icon.name}" title="${i18n.t('library.download')}" aria-label="Download">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
          </button>
        </div>
      </div>`).join('');
    this.bindPngActions();
  }

  bindSvgActions() {
    this.grid.querySelectorAll('[data-action="copy"]').forEach(btn => {
      btn.addEventListener('click', () => {
        const name = btn.dataset.name;
        const icon = ICONS_SVG.find(i => i.name === name);
        if (icon) this.copyToClipboard(icon.svg, btn);
      });
    });
    this.grid.querySelectorAll('[data-action="download"]').forEach(btn => {
      btn.addEventListener('click', () => {
        const name = btn.dataset.name;
        const icon = ICONS_SVG.find(i => i.name === name);
        if (icon) this.downloadFile(name + '.svg', icon.svg, 'image/svg+xml');
      });
    });
  }

  bindPngActions() {
    this.grid.querySelectorAll('[data-action="download-png"]').forEach(btn => {
      btn.addEventListener('click', () => {
        const color = btn.dataset.color;
        const name = btn.dataset.name;
        // Generate a small PNG via canvas
        const canvas = document.createElement('canvas');
        canvas.width = 128; canvas.height = 128;
        const ctx = canvas.getContext('2d');
        ctx.fillStyle = color;
        ctx.fillRect(0, 0, 128, 128);
        ctx.strokeStyle = '#fff'; ctx.lineWidth = 4; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
        ctx.beginPath();
        ctx.moveTo(16, 48); ctx.lineTo(64, 8); ctx.lineTo(112, 48); ctx.lineTo(112, 112);
        ctx.arcTo(112, 120, 104, 120, 8); ctx.lineTo(24, 120); ctx.arcTo(16, 120, 16, 112, 8); ctx.closePath();
        ctx.stroke();
        ctx.beginPath(); ctx.moveTo(48, 120); ctx.lineTo(48, 64); ctx.lineTo(80, 64); ctx.lineTo(80, 120); ctx.stroke();
        canvas.toBlob(blob => {
          const url = URL.createObjectURL(blob);
          const a = document.createElement('a');
          a.href = url; a.download = name + '.png'; a.click();
          URL.revokeObjectURL(url);
        });
      });
    });
  }

  copyToClipboard(text, btn) {
    const done = () => {
      btn.classList.add('copied');
      setTimeout(() => btn.classList.remove('copied'), 1500);
    };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(done).catch(() => this.fallbackCopy(text, done));
    } else {
      this.fallbackCopy(text, done);
    }
  }

  fallbackCopy(text, cb) {
    const ta = document.createElement('textarea');
    ta.value = text; ta.style.position = 'fixed'; ta.style.opacity = '0';
    document.body.appendChild(ta); ta.select();
    try { document.execCommand('copy'); } catch (e) {}
    document.body.removeChild(ta);
    if (cb) cb();
  }

  downloadFile(filename, content, mime) {
    const blob = new Blob([content], { type: mime });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url; a.download = filename; a.click();
    URL.revokeObjectURL(url);
  }
}

document.addEventListener('DOMContentLoaded', () => {
  const lib = new IconLibrary();
  lib.init();
});
