/**
 * ============================================================
 *  dashboard.js — User Dashboard Controller
 *  Project: MoinWP Portfolio Website
 * ============================================================
 *  - Guards the page (redirect to login if not authenticated)
 *  - Renders profile info from session
 *  - Logout button
 * ============================================================
 */

document.addEventListener('DOMContentLoaded', () => {
  // Guard
  if (typeof Auth === 'undefined' || !Auth.isLoggedIn()) {
    window.location.href = 'login.html';
    return;
  }

  const user = Auth.getSession();
  if (!user) { window.location.href = 'login.html'; return; }

  // Welcome name
  const welcomeEl = document.getElementById('welcomeName');
  if (welcomeEl) {
    const greeting = i18n.currentLang === 'fa' ? 'سلام' : 'Hello';
    welcomeEl.textContent = greeting + '، ' + (user.name || '');
  }

  // Avatar initials
  const avatarEl = document.getElementById('dashAvatar');
  if (avatarEl) {
    const initials = (user.name || user.email || 'U').trim().charAt(0).toUpperCase();
    avatarEl.textContent = initials;
  }

  // Profile fields
  const nameEl = document.getElementById('profileName');
  const emailEl = document.getElementById('profileEmail');
  if (nameEl) nameEl.textContent = user.name || '—';
  if (emailEl) emailEl.textContent = user.email || '—';

  // Membership days
  const daysEl = document.getElementById('memberDays');
  if (daysEl && user.loginAt) {
    const days = Math.max(1, Math.floor((Date.now() - user.loginAt) / 86400000));
    daysEl.textContent = days.toLocaleString();
  }

  // Logout
  const logoutBtn = document.getElementById('logoutBtn');
  if (logoutBtn) {
    logoutBtn.addEventListener('click', () => Auth.logout());
  }
});
