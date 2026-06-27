/**
 * ============================================================
 *  auth.js — Authentication: Login / Register / OTP
 *  Project: MoinWP Portfolio Website
 * ============================================================
 *  - Tab switch between Login / Register
 *  - Step 1: collect email (+name/password on register)
 *  - Step 2: 7-digit OTP input with auto-advance & paste support
 *  - Resend countdown (60s)
 *  - Demo OTP: 1234567 (Phase 5: real OTP via Cloudflare Email Routing)
 *  - Session stored in localStorage (Phase 5: secure KV session)
 * ============================================================
 */

const DEMO_OTP = '1234567'; // ⚠️ Phase 5: generate & email real code

class Auth {
  constructor() {
    this.mode = document.body.getAttribute('data-auth-mode') || 'login';
    this.step1 = document.getElementById('authStep1');
    this.step2 = document.getElementById('authStep2');
    this.form = document.getElementById('authForm');
    this.feedback = document.getElementById('authFeedback');
    this.tabs = document.querySelectorAll('[data-auth-tab]');
    this.emailInput = document.getElementById('authEmail');
    this.nameInput = document.getElementById('authName');
    this.passwordInput = document.getElementById('authPassword');
    this.passwordGroup = document.getElementById('passwordGroup');
    this.titleEl = document.getElementById('authTitle');
    this.subtitleEl = document.getElementById('authSubtitle');
    this.submitBtn = document.getElementById('authSubmit');
    this.switchMode = document.getElementById('switchMode');
    this.switchText = document.getElementById('authSwitchText');
    this.otpInputs = document.querySelectorAll('#otpInputs input');
    this.otpVerify = document.getElementById('otpVerify');
    this.resendBtn = document.getElementById('resendBtn');
    this.resendCountdown = document.getElementById('resendCountdown');
    this.changeEmail = document.getElementById('changeEmail');
    this.countdownTimer = null;
    this.currentEmail = '';
  }

  init() {
    if (!this.form) return;
    // Apply locked mode from body attribute
    this.setMode(this.mode);
    this.bindTabs();
    this.bindForm();
    this.bindOtp();
    this.bindResend();
    // redirect if already logged in
    if (Auth.isLoggedIn()) {
      window.location.href = 'dashboard.html';
    }
  }

  /** Switch between login / register */
  setMode(mode) {
    this.mode = mode;
    document.body.setAttribute('data-auth-mode', mode);
    this.tabs.forEach(t => t.classList.toggle('active', t.dataset.authTab === mode));
    const isRegister = mode === 'register';
    // show name + password on register
    this.nameInput.style.display = isRegister ? 'block' : 'none';
    this.nameInput.closest('.form-group').style.display = isRegister ? 'block' : 'none';
    this.passwordGroup.style.display = isRegister ? 'block' : 'none';
    // title & subtitle
    if (this.titleEl) this.titleEl.textContent = i18n.t('auth.' + mode);
    if (this.subtitleEl) {
      this.subtitleEl.textContent = isRegister
        ? (i18n.currentLang === 'fa' ? 'برای ساخت حساب کاربری، اطلاعات خود را وارد کنید' : 'Enter your details to create an account')
        : i18n.t('auth.email');
    }
    // submit button text
    this.submitBtn.textContent = i18n.t('auth.sendOtp');
    // switch link
    if (this.switchMode) {
      const other = isRegister ? 'login' : 'register';
      this.switchMode.textContent = i18n.t('auth.' + other);
      this.switchText.querySelector('[data-i18n]').textContent = i18n.t(isRegister ? 'auth.hasAccount' : 'auth.noAccount');
    }
  }

  bindTabs() {
    this.tabs.forEach(tab => {
      tab.addEventListener('click', () => this.setMode(tab.dataset.authTab));
    });
    if (this.switchMode) {
      this.switchMode.addEventListener('click', (e) => {
        e.preventDefault();
        this.setMode(this.mode === 'login' ? 'register' : 'login');
      });
    }
  }

  bindForm() {
    this.form.addEventListener('submit', async (e) => {
      e.preventDefault();
      // validate email
      const email = this.emailInput.value.trim();
      const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRe.test(email)) {
        this.showFeedback('error', 'contactPage.form.err.email');
        this.emailInput.closest('.form-group').classList.add('has-error');
        return;
      }
      // validate name on register
      if (this.mode === 'register' && this.nameInput.value.trim().length < 3) {
        this.showFeedback('error', 'contactPage.form.err.name');
        return;
      }
      this.currentEmail = email;
      await this.sendOtp();
    });
  }

  async sendOtp() {
    this.submitBtn.disabled = true;
    this.submitBtn.textContent = i18n.t('common.loading');
    // ⚠️ Phase 5: POST /api/auth/send-otp -> Cloudflare Email Routing
    await new Promise(r => setTimeout(r, 1000));
    this.submitBtn.disabled = false;
    this.submitBtn.textContent = i18n.t('auth.sendOtp');
    // move to OTP step
    this.step1.style.display = 'none';
    this.step2.style.display = 'block';
    this.startResendCountdown(60);
    // focus first OTP input
    if (this.otpInputs[0]) this.otpInputs[0].focus();
    this.showFeedbackDemo();
  }

  showFeedbackDemo() {
    // friendly demo hint (dev only)
    console.log('%c[Demo] OTP code is: ' + DEMO_OTP, 'color:#FF9494;font-weight:bold;font-size:14px');
  }

  bindOtp() {
    // auto-advance
    this.otpInputs.forEach((input, idx) => {
      input.addEventListener('input', (e) => {
        const v = e.target.value.replace(/\D/g, '');
        e.target.value = v;
        if (v) {
          input.classList.add('filled');
          if (idx < this.otpInputs.length - 1) this.otpInputs[idx + 1].focus();
        } else {
          input.classList.remove('filled');
        }
      });
      input.addEventListener('keydown', (e) => {
        if (e.key === 'Backspace' && !e.target.value && idx > 0) {
          this.otpInputs[idx - 1].focus();
        }
      });
      // paste support
      input.addEventListener('paste', (e) => {
        e.preventDefault();
        const pasted = (e.clipboardData.getData('text') || '').replace(/\D/g, '').slice(0, 7);
        pasted.split('').forEach((char, i) => {
          if (this.otpInputs[i]) {
            this.otpInputs[i].value = char;
            this.otpInputs[i].classList.add('filled');
          }
        });
        const last = Math.min(pasted.length, 6);
        if (this.otpInputs[last]) this.otpInputs[last].focus();
      });
    });

    // verify
    this.otpVerify.addEventListener('click', () => this.verifyOtp());

    if (this.changeEmail) {
      this.changeEmail.addEventListener('click', (e) => {
        e.preventDefault();
        this.step2.style.display = 'none';
        this.step1.style.display = 'block';
        this.stopResendCountdown();
      });
    }
  }

  getOtpValue() {
    return Array.from(this.otpInputs).map(i => i.value).join('');
  }

  async verifyOtp() {
    const code = this.getOtpValue();
    if (code.length !== 7) {
      this.showFeedback('error', 'common.error');
      return;
    }
    this.otpVerify.disabled = true;
    this.otpVerify.textContent = i18n.t('common.loading');
    // ⚠️ Phase 5: POST /api/auth/verify-otp
    await new Promise(r => setTimeout(r, 900));

    if (code === DEMO_OTP) {
      // success — create session
      const name = this.nameInput.value.trim() || this.currentEmail.split('@')[0];
      Auth.createSession({
        email: this.currentEmail,
        name: name,
        loginAt: Date.now()
      });
      this.stopResendCountdown();
      window.location.href = 'dashboard.html';
    } else {
      this.otpVerify.disabled = false;
      this.otpVerify.textContent = i18n.t('auth.verify');
      this.showFeedback('error', 'common.error');
      this.otpInputs.forEach(i => { i.value = ''; i.classList.remove('filled'); });
      this.otpInputs[0].focus();
    }
  }

  bindResend() {
    this.resendBtn.addEventListener('click', () => {
      if (this.resendBtn.disabled) return;
      this.startResendCountdown(60);
      this.showFeedbackDemo();
    });
  }

  startResendCountdown(sec) {
    let remaining = sec;
    this.resendBtn.disabled = true;
    this.resendCountdown.textContent = remaining;
    clearInterval(this.countdownTimer);
    this.countdownTimer = setInterval(() => {
      remaining--;
      this.resendCountdown.textContent = remaining;
      if (remaining <= 0) {
        clearInterval(this.countdownTimer);
        this.resendBtn.disabled = false;
        this.resendCountdown.textContent = '0';
      }
    }, 1000);
  }
  stopResendCountdown() { clearInterval(this.countdownTimer); }

  showFeedback(type, i18nKey) {
    if (!this.feedback) return;
    this.feedback.className = `form-feedback form-feedback--${type} show`;
    this.feedback.textContent = i18n.t(i18nKey);
  }

  /* ===== Static session helpers (shared with dashboard) ===== */
  static createSession(user) {
    localStorage.setItem('moinwp-user', JSON.stringify(user));
  }
  static getSession() {
    try { return JSON.parse(localStorage.getItem('moinwp-user')); }
    catch (e) { return null; }
  }
  static isLoggedIn() { return !!localStorage.getItem('moinwp-user'); }
  static logout() {
    localStorage.removeItem('moinwp-user');
    window.location.href = 'login.html';
  }
}

document.addEventListener('DOMContentLoaded', () => {
  const auth = new Auth();
  auth.init();
});
