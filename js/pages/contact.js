/**
 * AUVYRA Contact Us Controller (contact.html)
 * Local demo submission only — clearly states no real email is dispatched.
 */

import { initHeader } from '../components/header.js';
import { initFooter } from '../components/footer.js';
import { isValidEmail, setFieldError, clearFormErrors } from '../utils/validation.js';
import { getStorageData, setStorageData, STORAGE_KEYS } from '../utils/storage.js';
import { showBannerAlert, showToast } from '../utils/notifications.js';

initHeader('');
initFooter();

const form = document.getElementById('contact-form');
const alertBox = document.getElementById('contact-alert');
const nameEl = document.getElementById('contact-name');
const emailEl = document.getElementById('contact-email');
const subjectEl = document.getElementById('contact-subject');
const messageEl = document.getElementById('contact-message');

form?.addEventListener('submit', (e) => {
  e.preventDefault();
  clearFormErrors(form);
  if (alertBox) alertBox.innerHTML = '';

  const name = nameEl.value.trim();
  const email = emailEl.value.trim();
  const subject = subjectEl.value.trim();
  const message = messageEl.value.trim();

  let valid = true;
  if (name.length < 2) {
    setFieldError(nameEl, 'Please enter your name.');
    valid = false;
  }
  if (!isValidEmail(email)) {
    setFieldError(emailEl, 'Please enter a valid email address.');
    valid = false;
  }
  if (subject.length < 3) {
    setFieldError(subjectEl, 'Please enter a subject.');
    valid = false;
  }
  if (message.length < 10) {
    setFieldError(messageEl, 'Please enter a message (at least 10 characters).');
    valid = false;
  }
  if (!valid) return;

  const existing = getStorageData(STORAGE_KEYS.CONTACT_MESSAGES, []);
  const list = Array.isArray(existing) ? existing : [];
  list.unshift({
    id: `MSG-${Date.now().toString().slice(-6)}`,
    name,
    email,
    subject,
    message,
    createdAt: new Date().toISOString(),
  });
  setStorageData(STORAGE_KEYS.CONTACT_MESSAGES, list);

  form.reset();
  showBannerAlert(
    alertBox,
    'Local Demo Confirmation: Your inquiry has been recorded in this browser’s LocalStorage. Because AUVYRA is a frontend-only demo, no external email was sent.',
    'success',
  );
  showToast('Demo message recorded.');
});
