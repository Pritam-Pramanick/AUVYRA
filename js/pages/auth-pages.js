/**
 * AUVYRA Auth Pages Controller (login.html, register.html, forgot-password.html)
 */

import { initHeader } from '../components/header.js';
import { initFooter } from '../components/footer.js';
import {
  registerUser,
  loginUser,
  getCurrentUser,
  findDemoUserByEmail,
  resetDemoPassword,
} from '../utils/auth.js';
import {
  isValidEmail,
  isValidMobile,
  validatePasswordStrength,
  setFieldError,
  clearFormErrors,
} from '../utils/validation.js';
import { pageUrl, getQueryParam } from '../utils/helpers.js';
import { showBannerAlert, showToast } from '../utils/notifications.js';

initHeader('account');
initFooter();

const pageType = document.body.dataset.page;

function getSafeRedirectTarget() {
  const raw = getQueryParam('redirect');
  if (!raw) return pageUrl('account.html');
  // Allow only relative same-site HTML paths (no external protocol or //)
  const trimmed = raw.trim();
  if (/^(https?:)?\/\//i.test(trimmed) || trimmed.startsWith('javascript:')) {
    return pageUrl('account.html');
  }
  return pageUrl(trimmed.replace(/^\/+/, ''));
}

function attachPasswordToggles() {
  document.querySelectorAll('.password-toggle').forEach((btn) => {
    btn.addEventListener('click', () => {
      const targetId = btn.dataset.target;
      const input = document.getElementById(targetId);
      if (!input) return;
      const isHidden = input.type === 'password';
      input.type = isHidden ? 'text' : 'password';
      btn.textContent = isHidden ? 'Hide' : 'Show';
      btn.setAttribute('aria-label', isHidden ? 'Hide password' : 'Show password');
    });
  });
}

attachPasswordToggles();

// --- LOGIN PAGE ---
if (pageType === 'login') {
  if (getCurrentUser()) {
    window.location.replace(getSafeRedirectTarget());
  }

  const form = document.getElementById('login-form');
  const alertBox = document.getElementById('login-alert');
  const emailEl = document.getElementById('login-email');
  const passEl = document.getElementById('login-password');
  const rememberEl = document.getElementById('login-remember');
  const regLink = document.getElementById('login-register-link');

  const redirectParam = getQueryParam('redirect');
  if (regLink && redirectParam) {
    regLink.href = `${pageUrl('register.html')}?redirect=${encodeURIComponent(redirectParam)}`;
  }

  if (getQueryParam('registered') === '1') {
    showBannerAlert(
      alertBox,
      'Your demo account has been created. Sign in below to access your profile and bag.',
      'success',
    );
  } else if (getQueryParam('reset') === '1') {
    showBannerAlert(
      alertBox,
      'Your demo password was updated. Please sign in with your new password.',
      'success',
    );
  } else if (redirectParam) {
    showBannerAlert(alertBox, 'Please sign in to continue to your requested page.', 'info');
  }

  form?.addEventListener('submit', async (e) => {
    e.preventDefault();
    clearFormErrors(form);
    if (alertBox) alertBox.innerHTML = '';

    const email = emailEl.value.trim();
    const password = passEl.value;
    let valid = true;

    if (!isValidEmail(email)) {
      setFieldError(emailEl, 'Enter a valid email address.');
      valid = false;
    }
    if (!password) {
      setFieldError(passEl, 'Enter your password.');
      valid = false;
    }
    if (!valid) return;

    const res = await loginUser({
      email,
      password,
      rememberMe: Boolean(rememberEl?.checked),
    });

    if (!res.ok) {
      showBannerAlert(alertBox, res.message, 'error');
      return;
    }

    showToast(`Welcome back, ${res.user.fullName}.`);
    window.location.href = getSafeRedirectTarget();
  });
}

// --- REGISTER PAGE ---
if (pageType === 'register') {
  if (getCurrentUser()) {
    window.location.replace(pageUrl('account.html'));
  }

  const form = document.getElementById('register-form');
  const alertBox = document.getElementById('register-alert');
  const nameEl = document.getElementById('reg-name');
  const emailEl = document.getElementById('reg-email');
  const mobileEl = document.getElementById('reg-mobile');
  const passEl = document.getElementById('reg-password');
  const confirmEl = document.getElementById('reg-confirm');
  const termsEl = document.getElementById('reg-terms');
  const loginLink = document.getElementById('register-login-link');

  const redirectParam = getQueryParam('redirect');
  if (loginLink && redirectParam) {
    loginLink.href = `${pageUrl('login.html')}?redirect=${encodeURIComponent(redirectParam)}`;
  }

  form?.addEventListener('submit', async (e) => {
    e.preventDefault();
    clearFormErrors(form);
    if (alertBox) alertBox.innerHTML = '';

    const fullName = nameEl.value.trim();
    const email = emailEl.value.trim();
    const mobile = mobileEl.value.trim();
    const password = passEl.value;
    const confirm = confirmEl.value;
    const acceptedTerms = Boolean(termsEl?.checked);

    let valid = true;
    if (fullName.length < 2) {
      setFieldError(nameEl, 'Enter your full name (at least 2 characters).');
      valid = false;
    }
    if (!isValidEmail(email)) {
      setFieldError(emailEl, 'Enter a valid email address.');
      valid = false;
    }
    if (!isValidMobile(mobile)) {
      setFieldError(mobileEl, 'Enter a valid 10-digit mobile number.');
      valid = false;
    }
    const strength = validatePasswordStrength(password);
    if (!strength.valid) {
      setFieldError(passEl, strength.message);
      valid = false;
    }
    if (confirm !== password) {
      setFieldError(confirmEl, 'Passwords do not match.');
      valid = false;
    }
    if (!acceptedTerms) {
      showBannerAlert(alertBox, 'Please accept the Terms and Conditions to create a demo account.', 'error');
      valid = false;
    }

    if (!valid) return;

    const res = await registerUser({ fullName, email, mobile, password });
    if (!res.ok) {
      showBannerAlert(alertBox, res.message, 'error');
      return;
    }

    showToast('Demo account created successfully.');
    const nextQuery = redirectParam
      ? `?registered=1&redirect=${encodeURIComponent(redirectParam)}`
      : '?registered=1';
    window.location.href = `${pageUrl('login.html')}${nextQuery}`;
  });
}

// --- FORGOT PASSWORD PAGE ---
if (pageType === 'forgot-password') {
  const lookupForm = document.getElementById('forgot-lookup-form');
  const resetForm = document.getElementById('forgot-reset-form');
  const alertBox = document.getElementById('forgot-alert');
  const emailEl = document.getElementById('forgot-email');
  const newPassEl = document.getElementById('forgot-new-password');
  const confirmPassEl = document.getElementById('forgot-confirm-password');
  const verifiedEmailLabel = document.getElementById('forgot-verified-email');

  let verifiedEmail = '';

  lookupForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    clearFormErrors(lookupForm);
    if (alertBox) alertBox.innerHTML = '';

    const email = emailEl.value.trim();
    if (!isValidEmail(email)) {
      setFieldError(emailEl, 'Enter a valid registered email address.');
      return;
    }

    const found = findDemoUserByEmail(email);
    if (!found) {
      showBannerAlert(
        alertBox,
        'No demo account exists for that email address in this browser.',
        'error',
      );
      return;
    }

    verifiedEmail = found.email;
    if (verifiedEmailLabel) verifiedEmailLabel.textContent = verifiedEmail;
    lookupForm.style.display = 'none';
    if (resetForm) resetForm.style.display = 'block';
    showBannerAlert(
      alertBox,
      `Simulated Demo Reset: Account found for ${found.fullName}. Set a new password below (no real email is sent).`,
      'info',
    );
  });

  resetForm?.addEventListener('submit', async (e) => {
    e.preventDefault();
    clearFormErrors(resetForm);

    const newPass = newPassEl.value;
    const confirm = confirmPassEl.value;
    let valid = true;

    const strength = validatePasswordStrength(newPass);
    if (!strength.valid) {
      setFieldError(newPassEl, strength.message);
      valid = false;
    }
    if (confirm !== newPass) {
      setFieldError(confirmPassEl, 'Passwords do not match.');
      valid = false;
    }
    if (!valid) return;

    const res = await resetDemoPassword(verifiedEmail, newPass);
    if (!res.ok) {
      showBannerAlert(alertBox, res.message, 'error');
      return;
    }

    showToast('Demo password updated.');
    window.location.href = `${pageUrl('login.html')}?reset=1`;
  });
}
