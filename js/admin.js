/**
 * ============================================================
 *  admin.js — Admin Panel Login (Telegram OTP) + Dashboard
 *  Project: MoinWP Portfolio Website
 * ============================================================
 *  - Admin login gate (separate from user auth)
 *  - OTP sent to admin Telegram bot (Phase 5: real Telegram Bot API)
 *  - Demo OTP: 7654321
 *  - Reveals admin dashboard on success
 * ============================================================
 */

const ADMIN_DEMO_OTP = '7654321'; // ⚠️ Phase 5: send via Telegram Bot
const ADMIN_OTP_FIELD = 'moinwp-admin-otp';

document.addEventListener('DOMContentLoaded', () => {
  const gate = document.getElementById('adminGate');
  const panel = document.getElementById('adminPanel');
  if (!gate || !panel) return;

  // If already verified this session, show panel
  if (sessionStorage.getItem('moinwp-admin') === 'ok') {
    showPanel();
    return;
  }

  const step1 = document.getElementById('adminStep1');
  const step2 = document.getElementById('adminStep2');
  const emailInput = document.getElementById('adminEmail');
  const sendBtn = document.getElementById('adminSendOtp');
  const verifyBtn = document.getElementById('adminVerify');
  const feedback = document.getElementById('adminFeedback');
  const otpInputs = document.querySelectorAll('#adminOtpInputs input');
  const logoutBtn = document.getElementById('adminLogout');

  sendBtn.addEventListener('click', async () => {
    const email = emailInput.value.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      showMsg('error', 'contactPage.form.err.email');
      return;
    }
    sendBtn.disabled = true;
    sendBtn.textContent = i18n.t('common.loading');
    // ⚠️ Phase 5: POST /api/admin/send-otp -> Telegram Bot API
    await new Promise(r => setTimeout(r, 1000));
    sendBtn.disabled = false;
    sendBtn.textContent = i18n.t('auth.sendOtp');
    step1.style.display = 'none';
    step2.style.display = 'block';
    otpInputs[0].focus();
    console.log('%c[Demo] Admin OTP code is: ' + ADMIN_DEMO_OTP, 'color:#6D9886;font-weight:bold;font-size:14px');
  });

  // OTP auto-advance + paste
  otpInputs.forEach((input, idx) => {
    input.addEventListener('input', (e) => {
      e.target.value = e.target.value.replace(/\D/g, '');
      if (e.target.value && idx < otpInputs.length - 1) otpInputs[idx + 1].focus();
    });
    input.addEventListener('keydown', (e) => {
      if (e.key === 'Backspace' && !e.target.value && idx > 0) otpInputs[idx - 1].focus();
    });
    input.addEventListener('paste', (e) => {
      e.preventDefault();
      const p = (e.clipboardData.getData('text') || '').replace(/\D/g, '').slice(0, 7);
      p.split('').forEach((c, i) => { if (otpInputs[i]) otpInputs[i].value = c; });
    });
  });

  verifyBtn.addEventListener('click', async () => {
    const code = Array.from(otpInputs).map(i => i.value).join('');
    if (code.length !== 7) { showMsg('error', 'common.error'); return; }
    verifyBtn.disabled = true;
    verifyBtn.textContent = i18n.t('common.loading');
    await new Promise(r => setTimeout(r, 900));
    if (code === ADMIN_DEMO_OTP) {
      sessionStorage.setItem('moinwp-admin', 'ok');
      showPanel();
    } else {
      verifyBtn.disabled = false;
      verifyBtn.textContent = i18n.t('auth.verify');
      showMsg('error', 'common.error');
      otpInputs.forEach(i => i.value = '');
      otpInputs[0].focus();
    }
  });

  if (logoutBtn) {
    logoutBtn.addEventListener('click', () => {
      sessionStorage.removeItem('moinwp-admin');
      location.reload();
    });
  }

  function showPanel() {
    gate.style.display = 'none';
    panel.style.display = 'block';
    // trigger counters
    panel.querySelectorAll('[data-count]').forEach(el => {
      const target = parseInt(el.dataset.count, 10);
      let cur = 0; const step = Math.max(1, Math.floor(target / 40));
      const tick = () => {
        cur += step;
        if (cur >= target) { el.textContent = target.toLocaleString(); }
        else { el.textContent = cur.toLocaleString(); requestAnimationFrame(tick); }
      };
      tick();
    });
  }

  function showMsg(type, key) {
    feedback.className = `form-feedback form-feedback--${type} show`;
    feedback.textContent = i18n.t(key);
  }
});
