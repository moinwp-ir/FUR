/**
 * ============================================================
 *  forms.js — Contact Form Validation & Submission
 *  Project: MoinWP Portfolio Website
 * ============================================================
 *  - Client-side validation (name, email, phone, message)
 *  - Inline error messages with i18n support
 *  - Honeypot anti-spam field
 *  - Simulated async submit (ready to connect to Cloudflare Worker)
 * ============================================================
 */

class ContactForm {
  constructor() {
    this.form = document.getElementById('contactForm');
    this.feedback = document.getElementById('formFeedback');
    this.submitBtn = document.getElementById('cf-submit');
  }

  init() {
    if (!this.form) return;

    // Add honeypot field dynamically (hidden from users, traps bots)
    this.addHoneypot();

    this.form.addEventListener('submit', (e) => {
      e.preventDefault();
      this.handleSubmit();
    });

    // Clear error on input
    this.form.querySelectorAll('.form-control').forEach(input => {
      input.addEventListener('input', () => this.clearError(input));
    });
  }

  /**
   * Add hidden honeypot field for basic spam protection
   */
  addHoneypot() {
    const hp = document.createElement('input');
    hp.type = 'text';
    hp.name = 'website';
    hp.setAttribute('autocomplete', 'off');
    hp.setAttribute('tabindex', '-1');
    hp.setAttribute('aria-hidden', 'true');
    hp.style.cssText = 'position:absolute;left:-9999px;top:-9999px;width:1px;height:1px;opacity:0;pointer-events:none;';
    this.form.appendChild(hp);
    this.honeypot = hp;
  }

  /**
   * Main submit handler
   */
  async handleSubmit() {
    // Bot trap: if honeypot filled, silently "succeed" but do nothing
    if (this.honeypot && this.honeypot.value !== '') {
      this.showFeedback('success', 'contactPage.form.success');
      this.form.reset();
      return;
    }

    if (!this.validate()) {
      // Focus first invalid field
      const firstError = this.form.querySelector('.form-group.has-error .form-control');
      if (firstError) firstError.focus();
      return;
    }

    // Gather data
    const data = {
      name: this.form.name.value.trim(),
      email: this.form.email.value.trim(),
      phone: this.form.phone.value.trim(),
      service: this.form.service.value,
      budget: this.form.budget.value.trim(),
      message: this.form.message.value.trim(),
      _lang: i18n.currentLang,
      _timestamp: new Date().toISOString()
    };

    await this.submit(data);
  }

  /**
   * Validate form fields
   */
  validate() {
    let isValid = true;
    const name = this.form.name.value.trim();
    const email = this.form.email.value.trim();
    const phone = this.form.phone.value.trim();
    const message = this.form.message.value.trim();

    // Name: at least 3 chars
    if (name.length < 3) {
      this.setError(this.form.name, 'contactPage.form.err.name');
      isValid = false;
    }

    // Email: RFC-ish validation
    const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRe.test(email)) {
      this.setError(this.form.email, 'contactPage.form.err.email');
      isValid = false;
    }

    // Phone: optional but if provided, validate (digits, +, spaces, dashes, min 7)
    if (phone !== '' && !/^[+]?[\d\s\-()]{7,20}$/.test(phone)) {
      this.setError(this.form.phone, 'contactPage.form.err.phone');
      isValid = false;
    }

    // Message: at least 10 chars
    if (message.length < 10) {
      this.setError(this.form.message, 'contactPage.form.err.message');
      isValid = false;
    }

    return isValid;
  }

  /**
   * Mark a field as error
   */
  setError(input, i18nKey) {
    const group = input.closest('.form-group');
    if (group) {
      group.classList.add('has-error');
      input.classList.add('error');
      input.setAttribute('aria-invalid', 'true');
    }
  }

  /**
   * Clear error from a field
   */
  clearError(input) {
    const group = input.closest('.form-group');
    if (group) {
      group.classList.remove('has-error');
      input.classList.remove('error');
      input.removeAttribute('aria-invalid');
    }
    this.hideFeedback();
  }

  /**
   * Submit to backend (Cloudflare Worker endpoint)
   */
  async submit(data) {
    this.setLoading(true);
    try {
      // ⚠️ TODO (Phase 5): Replace with real Cloudflare Worker endpoint
      // await fetch('/api/contact', { method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify(data) });
      await new Promise(r => setTimeout(r, 1400)); // simulate network

      this.showFeedback('success', 'contactPage.form.success');
      this.form.reset();
    } catch (err) {
      console.error('Contact form error:', err);
      this.showFeedback('error', 'contactPage.form.error');
    } finally {
      this.setLoading(false);
    }
  }

  /**
   * Toggle loading state on submit button
   */
  setLoading(loading) {
    if (!this.submitBtn) return;
    if (loading) {
      this.submitBtn.disabled = true;
      this.submitBtn.dataset.originalText = this.submitBtn.textContent;
      this.submitBtn.textContent = i18n.t('contactPage.form.sending');
    } else {
      this.submitBtn.disabled = false;
      if (this.submitBtn.dataset.originalText) {
        this.submitBtn.textContent = this.submitBtn.dataset.originalText;
      }
    }
  }

  /**
   * Show feedback message (success/error)
   */
  showFeedback(type, i18nKey) {
    if (!this.feedback) return;
    this.feedback.className = `form-feedback form-feedback--${type} show`;
    this.feedback.textContent = i18n.t(i18nKey);
    this.feedback.setAttribute('role', type === 'error' ? 'alert' : 'status');
    this.feedback.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }

  hideFeedback() {
    if (!this.feedback) return;
    this.feedback.className = 'form-feedback';
    this.feedback.textContent = '';
  }
}

// Initialize on DOMContentLoaded
document.addEventListener('DOMContentLoaded', () => {
  const contactForm = new ContactForm();
  contactForm.init();
});
