/**
 * AUVYRA Edit Profile Controller (edit-profile.html)
 */

import { initHeader } from '../components/header.js';
import { initFooter } from '../components/footer.js';
import { requireLogin, updateUserProfile, logoutUser } from '../utils/auth.js';
import { isValidMobile, setFieldError, clearFormErrors } from '../utils/validation.js';
import { showBannerAlert, showToast } from '../utils/notifications.js';

initHeader('account');
initFooter();

const user = requireLogin();
if (user) {
  const sideName = document.getElementById('account-sidebar-name');
  const sideEmail = document.getElementById('account-sidebar-email');
  if (sideName) sideName.textContent = user.fullName;
  if (sideEmail) sideEmail.textContent = user.email;

  const form = document.getElementById('edit-profile-form');
  const alertBox = document.getElementById('edit-profile-alert');
  const nameEl = document.getElementById('profile-name');
  const mobileEl = document.getElementById('profile-mobile');
  const emailEl = document.getElementById('profile-email');
  const idEl = document.getElementById('profile-id');

  if (nameEl) nameEl.value = user.fullName;
  if (mobileEl) mobileEl.value = user.mobile;
  if (emailEl) emailEl.value = user.email;
  if (idEl) idEl.value = user.customerId;

  form?.addEventListener('submit', (e) => {
    e.preventDefault();
    clearFormErrors(form);
    if (alertBox) alertBox.innerHTML = '';

    const fullName = nameEl.value.trim();
    const mobile = mobileEl.value.trim();
    let valid = true;

    if (fullName.length < 2) {
      setFieldError(nameEl, 'Full name must be at least 2 characters.');
      valid = false;
    }
    if (!isValidMobile(mobile)) {
      setFieldError(mobileEl, 'Enter a valid 10-digit mobile number.');
      valid = false;
    }
    if (!valid) return;

    const res = updateUserProfile(user.customerId, { fullName, mobile });
    if (!res.ok) {
      showBannerAlert(alertBox, res.message, 'error');
      return;
    }
    if (sideName) sideName.textContent = res.user.fullName;
    showBannerAlert(alertBox, res.message, 'success');
    showToast('Profile saved.');
  });

  document.getElementById('account-logout-btn')?.addEventListener('click', () => logoutUser(true));
}
