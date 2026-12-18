/**
 * AUVYRA Customer Address Management Controller (addresses.html)
 */

import { initHeader } from '../components/header.js';
import { initFooter } from '../components/footer.js';
import { requireLogin, logoutUser } from '../utils/auth.js';
import {
  getAddresses,
  addAddress,
  updateAddress,
  deleteAddress,
  setDefaultAddress,
} from '../utils/customer.js';
import { isValidMobile, isValidPinCode, setFieldError, clearFormErrors } from '../utils/validation.js';
import { escapeHtml } from '../utils/helpers.js';
import { showToast, showBannerAlert } from '../utils/notifications.js';

initHeader('account');
initFooter();

const user = requireLogin();
if (user) {
  const sideName = document.getElementById('account-sidebar-name');
  const sideEmail = document.getElementById('account-sidebar-email');
  if (sideName) sideName.textContent = user.fullName;
  if (sideEmail) sideEmail.textContent = user.email;

  const listMount = document.getElementById('addresses-list-mount');
  const form = document.getElementById('address-form');
  const formTitle = document.getElementById('address-form-title');
  const alertBox = document.getElementById('address-alert');
  const cancelEditBtn = document.getElementById('address-cancel-btn');

  let editingId = null;

  const fields = {
    fullName: document.getElementById('addr-name'),
    mobile: document.getElementById('addr-mobile'),
    houseNumber: document.getElementById('addr-house'),
    street: document.getElementById('addr-street'),
    area: document.getElementById('addr-area'),
    city: document.getElementById('addr-city'),
    state: document.getElementById('addr-state'),
    pinCode: document.getElementById('addr-pin'),
    addressType: document.getElementById('addr-type'),
    isDefault: document.getElementById('addr-default'),
  };

  function resetForm() {
    editingId = null;
    form?.reset();
    clearFormErrors(form);
    if (fields.fullName) fields.fullName.value = user.fullName;
    if (fields.mobile) fields.mobile.value = user.mobile;
    if (formTitle) formTitle.textContent = 'Add New Delivery Address';
    if (cancelEditBtn) cancelEditBtn.style.display = 'none';
  }

  function renderAddresses() {
    if (!listMount) return;
    const addresses = getAddresses(user.customerId);
    if (addresses.length === 0) {
      listMount.innerHTML = `
        <div class="empty-state" style="padding:2.5rem 1rem;">
          <h2>No saved addresses</h2>
          <p>Add a delivery address below for faster demo checkout.</p>
        </div>
      `;
      return;
    }

    listMount.innerHTML = `<div class="address-grid">${addresses
      .map(
        (addr) => `
      <article class="address-card ${addr.isDefault ? 'is-default' : ''}">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:0.5rem;">
          <strong>${escapeHtml(addr.fullName)}</strong>
          <span class="muted" style="font-size:0.78rem;font-weight:600;">
            ${escapeHtml(addr.addressType)}${addr.isDefault ? ' · Default' : ''}
          </span>
        </div>
        <div class="muted" style="font-size:0.875rem;">
          ${escapeHtml(addr.houseNumber)}, ${escapeHtml(addr.street)}, ${escapeHtml(addr.area)}<br/>
          ${escapeHtml(addr.city)}, ${escapeHtml(addr.state)} — <span class="mono">${escapeHtml(addr.pinCode)}</span>
        </div>
        <div class="muted" style="font-size:0.8125rem;">Mobile: ${escapeHtml(addr.mobile)}</div>
        <div class="address-actions">
          <button type="button" class="btn btn-subtle btn-sm addr-edit-btn" data-id="${escapeHtml(addr.addressId)}">Edit</button>
          ${
            !addr.isDefault
              ? `<button type="button" class="btn btn-subtle btn-sm addr-default-btn" data-id="${escapeHtml(addr.addressId)}">Set Default</button>`
              : ''
          }
          <button type="button" class="btn btn-subtle btn-sm addr-del-btn" data-id="${escapeHtml(addr.addressId)}">Delete</button>
        </div>
      </article>
    `,
      )
      .join('')}</div>`;

    listMount.querySelectorAll('.addr-edit-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const target = getAddresses(user.customerId).find((a) => a.addressId === btn.dataset.id);
        if (!target) return;
        editingId = target.addressId;
        fields.fullName.value = target.fullName;
        fields.mobile.value = target.mobile;
        fields.houseNumber.value = target.houseNumber;
        fields.street.value = target.street;
        fields.area.value = target.area;
        fields.city.value = target.city;
        fields.state.value = target.state;
        fields.pinCode.value = target.pinCode;
        fields.addressType.value = target.addressType;
        fields.isDefault.checked = Boolean(target.isDefault);
        if (formTitle) formTitle.textContent = 'Edit Delivery Address';
        if (cancelEditBtn) cancelEditBtn.style.display = 'inline-flex';
        form?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      });
    });

    listMount.querySelectorAll('.addr-default-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        setDefaultAddress(user.customerId, btn.dataset.id);
        renderAddresses();
        showToast('Default delivery address updated.');
      });
    });

    listMount.querySelectorAll('.addr-del-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        deleteAddress(user.customerId, btn.dataset.id);
        if (editingId === btn.dataset.id) resetForm();
        renderAddresses();
        showToast('Address removed.');
      });
    });
  }

  form?.addEventListener('submit', (e) => {
    e.preventDefault();
    clearFormErrors(form);
    if (alertBox) alertBox.innerHTML = '';

    let valid = true;
    if (fields.fullName.value.trim().length < 2) {
      setFieldError(fields.fullName, 'Enter recipient full name.');
      valid = false;
    }
    if (!isValidMobile(fields.mobile.value)) {
      setFieldError(fields.mobile, 'Enter a valid 10-digit mobile number.');
      valid = false;
    }
    ['houseNumber', 'street', 'area', 'city', 'state'].forEach((k) => {
      if (!fields[k].value.trim()) {
        setFieldError(fields[k], 'This field is required.');
        valid = false;
      }
    });
    if (!isValidPinCode(fields.pinCode.value)) {
      setFieldError(fields.pinCode, 'Enter a valid 6-digit PIN code.');
      valid = false;
    }
    if (!valid) return;

    const payload = {
      fullName: fields.fullName.value,
      mobile: fields.mobile.value,
      houseNumber: fields.houseNumber.value,
      street: fields.street.value,
      area: fields.area.value,
      city: fields.city.value,
      state: fields.state.value,
      pinCode: fields.pinCode.value,
      addressType: fields.addressType.value,
      isDefault: fields.isDefault.checked,
    };

    if (editingId) {
      updateAddress(user.customerId, editingId, payload);
      showBannerAlert(alertBox, 'Delivery address updated.', 'success');
      showToast('Address updated.');
    } else {
      addAddress(user.customerId, payload);
      showBannerAlert(alertBox, 'New delivery address saved.', 'success');
      showToast('Address saved.');
    }

    resetForm();
    renderAddresses();
  });

  cancelEditBtn?.addEventListener('click', resetForm);
  document.getElementById('account-logout-btn')?.addEventListener('click', () => logoutUser(true));

  resetForm();
  renderAddresses();
}
