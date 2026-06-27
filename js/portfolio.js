/**
 * ============================================================
 *  portfolio.js — Portfolio Grid, Filter & Engagement
 *  Project: MoinWP Portfolio Website
 * ============================================================
 *  - Renders project cards from a data array
 *  - Category filtering (all/wordpress/elementor/coding/python/logo)
 *  - View tracking (deduplicated per session via sessionStorage)
 *  - Like/Dislike (one per session, persisted)
 *  - Ready to swap data source for Cloudflare D1
 * ============================================================
 */

/* ---------- Sample data (replace with D1 fetch in Phase 5) ---------- */
const PORTFOLIO_DATA = [
  { id: 'wp1', cat: 'wordpress', title: 'فروشگاه آنلاین آرایشی',  titleEn: 'Cosmetics Online Shop',  views: 1284, likes: 96,  date: '2024-11-15', gradient: 'linear-gradient(135deg,#6D9886,#393E46)' },
  { id: 'wp2', cat: 'wordpress', title: 'سایت شرکتی معماری',      titleEn: 'Architecture Firm Site', views: 982,  likes: 71,  date: '2024-10-02', gradient: 'linear-gradient(135deg,#393E46,#6D9886)' },
  { id: 'el1', cat: 'elementor', title: 'لندینگ اپلیکیشن موبایل',   titleEn: 'Mobile App Landing',      views: 1543, likes: 112, date: '2024-12-01', gradient: 'linear-gradient(135deg,#FF9494,#FFD1D1)' },
  { id: 'el2', cat: 'elementor', title: 'سایت رستوران',            titleEn: 'Restaurant Website',      views: 765,  likes: 58,  date: '2024-09-20', gradient: 'linear-gradient(135deg,#FFD1D1,#FF9494)' },
  { id: 'cd1', cat: 'coding',    title: 'داشبورد مدیریت Vanilla JS', titleEn: 'Vanilla JS Dashboard',   views: 2103, likes: 187, date: '2025-01-10', gradient: 'linear-gradient(135deg,#F2E7D5,#6D9886)' },
  { id: 'cd2', cat: 'coding',    title: 'صفحه فرود انیمیشنی',       titleEn: 'Animated Landing Page',   views: 1320, likes: 95,  date: '2024-11-28', gradient: 'linear-gradient(135deg,#6D9886,#F2E7D5)' },
  { id: 'py1', cat: 'python',    title: 'ربات تلگرام مدیریت کارها',  titleEn: 'Telegram Task Bot',       views: 654,  likes: 44,  date: '2024-08-15', gradient: 'linear-gradient(135deg,#393E46,#FF9494)' },
  { id: 'lg1', cat: 'logo',      title: 'لوگوی برند مون‌وی‌پی',      titleEn: 'MoinWP Brand Logo',       views: 421,  likes: 33,  date: '2024-07-30', gradient: 'linear-gradient(135deg,#FFD1D1,#6D9886)' }
];

class Portfolio {
  constructor() {
    this.grid = document.getElementById('portfolioGrid');
    this.empty = document.getElementById('portfolioEmpty');
    this.filterBtns = document.querySelectorAll('.filter-btn');
    // Support sub-pages that lock to a single category via data-cat on <body>
    const bodyCat = document.body.getAttribute('data-cat');
    this.lockedCat = bodyCat || null;
    this.activeFilter = this.lockedCat || 'all';
  }

  init() {
    if (!this.grid) return;
    this.trackViews();
    this.render(this.activeFilter);
    if (!this.lockedCat) this.bindFilters();
  }

  /** Count each unique visit once per session */
  trackViews() {
    const key = 'moinwp-views-logged';
    const logged = JSON.parse(sessionStorage.getItem(key) || '[]');
    PORTFOLIO_DATA.forEach(p => {
      if (!logged.includes(p.id)) {
        p.views += 1; // simulated increment (Phase 5: D1 UPDATE)
        logged.push(p.id);
      }
    });
    sessionStorage.setItem(key, JSON.stringify(logged));
  }

  /** Render cards filtered by category */
  render(filter) {
    const lang = (typeof i18n !== 'undefined') ? i18n.currentLang : 'fa';
    const items = PORTFOLIO_DATA.filter(p => filter === 'all' || p.cat === filter);

    if (items.length === 0) {
      this.grid.innerHTML = '';
      if (this.empty) this.empty.style.display = 'block';
      return;
    }
    if (this.empty) this.empty.style.display = 'none';

    this.grid.innerHTML = items.map(p => {
      const title = lang === 'en' ? p.titleEn : p.title;
      const catLabel = i18n.t('portfolio.filter.' + (p.cat === 'all' ? 'all' : p.cat));
      const liked = this.isLiked(p.id);
      return `
      <article class="project-card" data-cat="${p.cat}" data-id="${p.id}">
        <div class="project-card__img" style="background:${p.gradient}">
          <span class="project-card__cat">${catLabel}</span>
        </div>
        <div class="project-card__body">
          <h3 class="project-card__title">${title}</h3>
          <p class="project-card__date" dir="auto" style="font-size:0.8rem;color:var(--text-muted);margin-bottom:10px">${this.formatDate(p.date)}</p>
          <div class="project-card__meta">
            <span><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg> <span class="project-card__views">${p.views.toLocaleString()}</span></span>
            <button class="project-card__like ${liked ? 'liked' : ''}" data-id="${p.id}" aria-label="Like"><svg width="14" height="14" viewBox="0 0 24 24" fill="${liked ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="2"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg> <span class="project-card__likes">${p.likes.toLocaleString()}</span></button>
          </div>
        </div>
      </article>`;
    }).join('');

    this.bindLikes();
    // re-trigger reveal for new cards
    this.grid.querySelectorAll('.project-card').forEach((el, i) => {
      setTimeout(() => el.classList.add('revealed'), i * 60);
    });
  }

  /** Bind filter button clicks */
  bindFilters() {
    this.filterBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        this.filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        this.activeFilter = btn.dataset.filter;
        this.render(this.activeFilter);
      });
    });
  }

  /** Like toggle (one per session, stored in localStorage) */
  bindLikes() {
    this.grid.querySelectorAll('.project-card__like').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.id;
        const project = PORTFOLIO_DATA.find(p => p.id === id);
        if (!project) return;
        const liked = this.toggleLike(id);
        project.likes += liked ? 1 : -1;
        btn.classList.toggle('liked', liked);
        const icon = btn.querySelector('svg');
        if (icon) icon.setAttribute('fill', liked ? 'currentColor' : 'none');
        btn.querySelector('.project-card__likes').textContent = project.likes.toLocaleString();
      });
    });
  }

  isLiked(id) {
    const liked = JSON.parse(localStorage.getItem('moinwp-likes') || '[]');
    return liked.includes(id);
  }
  toggleLike(id) {
    let liked = JSON.parse(localStorage.getItem('moinwp-likes') || '[]');
    if (liked.includes(id)) {
      liked = liked.filter(x => x !== id);
      localStorage.setItem('moinwp-likes', JSON.stringify(liked));
      return false;
    }
    liked.push(id);
    localStorage.setItem('moinwp-likes', JSON.stringify(liked));
    return true;
  }

  /** Format date based on language */
  formatDate(dateStr) {
    const d = new Date(dateStr);
    if (i18n.currentLang === 'fa') {
      try {
        return new Intl.DateTimeFormat('fa-IR', { year: 'numeric', month: 'long', day: 'numeric' }).format(d);
      } catch (e) { return dateStr; }
    }
    return new Intl.DateTimeFormat('en-US', { year: 'numeric', month: 'short', day: 'numeric' }).format(d);
  }
}

document.addEventListener('DOMContentLoaded', () => {
  const portfolio = new Portfolio();
  portfolio.init();

  // Re-render when language changes (so titles/dates update)
  document.addEventListener('moinwp:langchange', () => {
    portfolio.render(portfolio.activeFilter);
  });
});
