/**
 * ============================================================
 *  education.js — Tutorials Grid & Filter
 *  Project: MoinWP Portfolio Website
 * ============================================================
 *  - Renders tutorial cards from sample data
 *  - Category filter (all / html / wordpress / seo)
 *  - Locked category via body[data-edu] for sub-pages
 *  - Duration badge, date formatting, i18n-aware
 * ============================================================
 */

const EDU_DATA = [
  { id: 'e1', cat: 'html',     title: 'آموزش HTML از صفر تا صد',           titleEn: 'HTML From Zero to Hero',          duration: '12:30', date: '2024-12-10', views: 3200, gradient: 'linear-gradient(135deg,#F2E7D5,#6D9886)' },
  { id: 'e2', cat: 'html',     title: 'CSS Grid و Flexbox کامل',           titleEn: 'Complete CSS Grid & Flexbox',     duration: '18:45', date: '2024-12-20', views: 2840, gradient: 'linear-gradient(135deg,#6D9886,#F2E7D5)' },
  { id: 'e3', cat: 'wordpress',title: 'نصب وردپرس روی هاست',              titleEn: 'Install WordPress on Hosting',     duration: '09:15', date: '2024-11-05', views: 5100, gradient: 'linear-gradient(135deg,#6D9886,#393E46)' },
  { id: 'e4', cat: 'wordpress',title: 'ساخت قالب وردپرس با المنتور',       titleEn: 'Build WP Theme with Elementor',    duration: '25:00', date: '2024-11-22', views: 4300, gradient: 'linear-gradient(135deg,#FF9494,#FFD1D1)' },
  { id: 'e5', cat: 'seo',      title: 'اصول سئو برای وب‌سایت',             titleEn: 'SEO Fundamentals for Websites',    duration: '15:20', date: '2025-01-08', views: 1900, gradient: 'linear-gradient(135deg,#393E46,#FF9494)' },
  { id: 'e6', cat: 'seo',      title: 'بهینه‌سازی سرعت سایت',              titleEn: 'Website Speed Optimization',       duration: '11:00', date: '2025-01-15', views: 1650, gradient: 'linear-gradient(135deg,#FFD1D1,#6D9886)' }
];

class Education {
  constructor() {
    this.grid = document.getElementById('eduGrid');
    this.empty = document.getElementById('eduEmpty');
    this.filterBtns = document.querySelectorAll('[data-edu-filter]');
    this.locked = document.body.getAttribute('data-edu');
    this.activeFilter = 'all';
  }

  init() {
    if (!this.grid) return;
    // Hide filter bar on locked sub-pages (free = all free, so keep all)
    if (this.locked === 'free') {
      const bar = document.querySelector('.library-tabs');
      if (bar) bar.style.display = 'none';
    }
    this.render(this.activeFilter);
    this.bindFilters();
  }

  bindFilters() {
    this.filterBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        this.filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        this.activeFilter = btn.dataset.eduFilter;
        this.render(this.activeFilter);
      });
    });
  }

  render(filter) {
    const lang = (typeof i18n !== 'undefined') ? i18n.currentLang : 'fa';
    const items = EDU_DATA.filter(e => filter === 'all' || e.cat === filter);

    if (items.length === 0) {
      this.grid.innerHTML = '';
      if (this.empty) this.empty.style.display = 'block';
      return;
    }
    if (this.empty) this.empty.style.display = 'none';

    const catMap = { html: i18n.t('nav.portfolio.coding'), wordpress: i18n.t('nav.portfolio.wordpress'), seo: 'SEO' };

    this.grid.innerHTML = items.map(e => {
      const title = lang === 'en' ? e.titleEn : e.title;
      const playSvg = '<svg width="32" height="32" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>';
      return `
      <article class="edu-card" data-reveal>
        <div class="edu-card__thumb" style="background:${e.gradient}">
          ${playSvg}
          <span class="edu-card__duration" dir="ltr">${e.duration}</span>
        </div>
        <div class="edu-card__body">
          <span class="edu-card__cat">${catMap[e.cat] || e.cat}</span>
          <h3 class="edu-card__title">${title}</h3>
          <p class="edu-card__desc">${this.formatDate(e.date)}</p>
          <div class="edu-card__meta">
            <span style="color:var(--text-muted);font-size:0.85rem;display:inline-flex;align-items:center;gap:5px">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>
              ${e.views.toLocaleString()}
            </span>
            <a href="#" class="btn btn--ghost btn--sm" data-i18n="portfolio.viewAll">مشاهده</a>
          </div>
        </div>
      </article>`;
    }).join('');

    // reveal animation
    this.grid.querySelectorAll('.edu-card').forEach((el, i) => {
      setTimeout(() => el.classList.add('revealed'), i * 70);
    });
  }

  formatDate(dateStr) {
    const d = new Date(dateStr);
    try {
      const locale = i18n.currentLang === 'fa' ? 'fa-IR' : 'en-US';
      return new Intl.DateTimeFormat(locale, { year: 'numeric', month: 'long', day: 'numeric' }).format(d);
    } catch (e) { return dateStr; }
  }
}

document.addEventListener('DOMContentLoaded', () => {
  const edu = new Education();
  edu.init();
  document.addEventListener('moinwp:langchange', () => edu.render(edu.activeFilter));
});
