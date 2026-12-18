/**
 * AUVYRA Input Validation Helpers
 */

export function isValidEmail(email) {
  const value = String(email || '').trim();
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value);
}

export function isValidMobile(mobile) {
  const digits = String(mobile || '').replace(/\D/g, '');
  return /^[6-9]\d{9}$/.test(digits) || /^\d{10}$/.test(digits);
}

export function isValidPinCode(pin) {
  return /^\d{6}$/.test(String(pin || '').trim());
}

/**
 * Password strength rules: min 8 chars, at least 1 uppercase, 1 lowercase, 1 digit.
 */
export function validatePasswordStrength(password) {
  const val = String(password || '');
  if (val.length < 8) {
    return { valid: false, message: 'Password must be at least 8 characters long.' };
  }
  if (!/[A-Z]/.test(val)) {
    return { valid: false, message: 'Include at least one uppercase letter.' };
  }
  if (!/[a-z]/.test(val)) {
    return { valid: false, message: 'Include at least one lowercase letter.' };
  }
  if (!/\d/.test(val)) {
    return { valid: false, message: 'Include at least one number.' };
  }
  return { valid: true, message: '' };
}

export function setFieldError(inputEl, message) {
  if (!inputEl) return;
  const group = inputEl.closest('.form-group');
  const errEl = group ? group.querySelector('.field-error') : null;
  if (message) {
    inputEl.classList.add('is-invalid');
    if (errEl) errEl.textContent = message;
  } else {
    inputEl.classList.remove('is-invalid');
    if (errEl) errEl.textContent = '';
  }
}

export function clearFormErrors(formEl) {
  if (!formEl) return;
  formEl.querySelectorAll('.is-invalid').forEach((el) => el.classList.remove('is-invalid'));
  formEl.querySelectorAll('.field-error').forEach((el) => {
    el.textContent = '';
  });
}
