/**
 * AUVYRA Checkout Controller (checkout.html)
 * Protected page: enforces login, validates cart & delivery address, creates demo order snapshot.
 */

import { initHeader } from '../components/header.js';
import { initFooter } from '../components/footer.js';
import { requireLogin } from '../utils/auth.js';
import { calculateCartTotals, validateCoupon } from '../utils/cart.js';
import { getAddresses, addAddress, createCustomerOrder } from '../utils/customer.js';
import { isValidMobile, isValidPinCode, setFieldError, clearFormErrors } from '../utils/validation.js';
import { getStorageData, setStorageData, removeStorageData } from '../utils/storage.js';
import { pageUrl, formatCurrency, escapeHtml } from '../utils/helpers.js';
import { showBannerAlert, showToast } from '../utils/notifications.js';

initHeader('cart');
initFooter();

const PENDING_COUPON_KEY = 'glowcart_pending_coupon';
const user = requireLogin();
const mount = document.getElementById('checkout-main-mount');

if (user && mount) {
  let couponCode = getStorageData(PENDING_COUPON_KEY, '', true) || '';
  let selectedAddressId = null;
  let isPlacingOrder = false;

  function renderCheckout() {
    const totals = calculateCartTotals(couponCode);

    if (totals.items.length === 0) {
      mount.innerHTML = `
        <div class="empty-state">
          <span class="eyebrow">Checkout</span>
          <h1>Your shopping bag is empty</h1>
          <p>Add beauty or skincare essentials to your bag before proceeding to demo checkout.</p>
          <a href="${pageUrl('products.html')}" class="btn btn-primary">Back to Shopping</a>
        </div>
      `;
      return;
    }

    const hasUnavailable = totals.items.some((i) => !i.inStock);
    const addresses = getAddresses(user.customerId);
    if (!selectedAddressId || !addresses.some((a) => a.addressId === selectedAddressId)) {
      const def = addresses.find((a) => a.isDefault) || addresses[0];
      selectedAddressId = def ? def.addressId : null;
    }

    const addressesHtml =
      addresses.length > 0
        ? addresses
            .map(
              (addr) => `
          <label class="radio-card">
            <input
              type="radio"
              name="checkoutAddress"
              value="${escapeHtml(addr.addressId)}"
              ${selectedAddressId === addr.addressId ? 'checked' : ''}
            />
            <div>
              <strong>${escapeHtml(addr.fullName)} · ${escapeHtml(addr.addressType)}${addr.isDefault ? ' (Default)' : ''}</strong>
              <div class="muted" style="font-size:0.875rem;">
                ${escapeHtml(addr.houseNumber)}, ${escapeHtml(addr.street)}, ${escapeHtml(addr.area)},
                ${escapeHtml(addr.city)}, ${escapeHtml(addr.state)} — <span class="mono">${escapeHtml(addr.pinCode)}</span>
              </div>
              <div class="muted" style="font-size:0.8rem;">Mobile: ${escapeHtml(addr.mobile)}</div>
            </div>
          </label>
        `,
            )
            .join('')
        : `<p class="muted" style="margin-bottom:1rem;">No saved delivery addresses yet. Add your address below to complete your demo order.</p>`;

    mount.innerHTML = `
      <div id="checkout-alert-box">
        ${
          hasUnavailable
            ? `<div class="alert alert-error">Some items in your bag are out of stock. <a href="${pageUrl('cart.html')}" style="text-decoration:underline;font-weight:600;">Return to Shopping Bag</a> to update quantities.</div>`
            : ''
        }
      </div>
      <div class="checkout-steps-grid">
        <div>
          <section class="checkout-block">
            <span class="eyebrow">Step 1</span>
            <h2 style="margin-bottom:0.85rem;">Customer Details</h2>
            <div style="font-size:0.9375rem;">
              <strong>${escapeHtml(user.fullName)}</strong> · ${escapeHtml(user.email)} · Mobile: ${escapeHtml(user.mobile)}
            </div>
          </section>

          <section class="checkout-block">
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:0.85rem;">
              <div>
                <span class="eyebrow">Step 2</span>
                <h2>Delivery Address</h2>
              </div>
              <button type="button" class="btn btn-subtle btn-sm" id="toggle-new-addr-btn">
                ${addresses.length === 0 ? 'New Address Form' : '+ Add New Address'}
              </button>
            </div>

            <div id="checkout-address-list">${addressesHtml}</div>

            <form id="checkout-new-addr-form" style="display:${addresses.length === 0 ? 'block' : 'none'};margin-top:1.25rem;padding-top:1.25rem;border-top:1px solid var(--border-hairline);" novalidate>
              <h3 style="margin-bottom:0.85rem;">Add Delivery Address</h3>
              <div class="form-row">
                <div class="form-group">
                  <label class="form-label" for="co-addr-name">Full Name *</label>
                  <input id="co-addr-name" class="form-control" type="text" value="${escapeHtml(user.fullName)}" required />
                  <span class="field-error"></span>
                </div>
                <div class="form-group">
                  <label class="form-label" for="co-addr-mobile">Mobile Number *</label>
                  <input id="co-addr-mobile" class="form-control" type="tel" value="${escapeHtml(user.mobile)}" required />
                  <span class="field-error"></span>
                </div>
              </div>
              <div class="form-row">
                <div class="form-group">
                  <label class="form-label" for="co-addr-house">House / Flat Number *</label>
                  <input id="co-addr-house" class="form-control" type="text" placeholder="e.g. 402, Amber Crest" required />
                  <span class="field-error"></span>
                </div>
                <div class="form-group">
                  <label class="form-label" for="co-addr-street">Street *</label>
                  <input id="co-addr-street" class="form-control" type="text" placeholder="e.g. 14th Main Road" required />
                  <span class="field-error"></span>
                </div>
              </div>
              <div class="form-row">
                <div class="form-group">
                  <label class="form-label" for="co-addr-area">Area / Locality *</label>
                  <input id="co-addr-area" class="form-control" type="text" placeholder="e.g. Indiranagar" required />
                  <span class="field-error"></span>
                </div>
                <div class="form-group">
                  <label class="form-label" for="co-addr-city">City *</label>
                  <input id="co-addr-city" class="form-control" type="text" placeholder="e.g. Bengaluru" required />
                  <span class="field-error"></span>
                </div>
              </div>
              <div class="form-row">
                <div class="form-group">
                  <label class="form-label" for="co-addr-state">State *</label>
                  <input id="co-addr-state" class="form-control" type="text" placeholder="e.g. Karnataka" required />
                  <span class="field-error"></span>
                </div>
                <div class="form-group">
                  <label class="form-label" for="co-addr-pin">PIN Code *</label>
                  <input id="co-addr-pin" class="form-control" type="text" maxlength="6" placeholder="560038" required />
                  <span class="field-error"></span>
                </div>
              </div>
              <div class="form-group">
                <label class="form-label" for="co-addr-type">Address Type</label>
                <select id="co-addr-type" class="form-control">
                  <option value="Home">Home</option>
                  <option value="Work">Work</option>
                </select>
              </div>
              <button type="submit" class="btn btn-secondary btn-sm">Save Address & Use</button>
            </form>
          </section>

          <section class="checkout-block">
            <span class="eyebrow">Step 3</span>
            <h2 style="margin-bottom:0.85rem;">Demo Payment Selection</h2>
            <p class="muted" style="font-size:0.85rem;">
              Frontend-only store demonstration: no card details are collected and no real payment is processed.
            </p>
            <label class="radio-card">
              <input type="radio" name="paymentMethod" value="Cash on Delivery (Demo)" checked />
              <div>
                <strong>Cash on Delivery (Demo)</strong>
                <div class="muted" style="font-size:0.8125rem;">Simulated pay-on-delivery option.</div>
              </div>
            </label>
            <label class="radio-card">
              <input type="radio" name="paymentMethod" value="Online Payment (Not Connected)" />
              <div>
                <strong>Online Payment (Not Connected — Demo Simulation)</strong>
                <div class="muted" style="font-size:0.8125rem;">Simulates order placement without connecting to any payment gateway.</div>
              </div>
            </label>
          </section>
        </div>

        <aside class="summary-card">
          <h2 style="font-size:1.5rem;margin-bottom:1rem;">Order Summary</h2>
          <div style="border-bottom:1px solid var(--border-hairline);padding-bottom:0.85rem;margin-bottom:0.85rem;">
            ${totals.items
              .map(
                (i) => `
              <div style="display:flex;justify-content:space-between;gap:0.75rem;font-size:0.875rem;margin-bottom:0.5rem;">
                <span>${escapeHtml(i.product.name)} <span class="muted">(${escapeHtml(i.variant)}) × ${i.quantity}</span></span>
                <span class="tabular-nums" style="white-space:nowrap;">${formatCurrency(i.lineTotal)}</span>
              </div>
            `,
              )
              .join('')}
          </div>

          <form id="checkout-coupon-form" style="display:flex;gap:0.5rem;margin-bottom:0.85rem;">
            <label for="checkout-coupon-input" class="sr-only">Coupon code</label>
            <input id="checkout-coupon-input" type="text" class="form-control" value="${escapeHtml(totals.appliedCoupon || '')}" placeholder="Coupon code" />
            <button type="submit" class="btn btn-subtle btn-sm">Apply</button>
          </form>

          <div class="summary-row"><span>Subtotal</span><span>${formatCurrency(totals.subtotal)}</span></div>
          ${totals.couponDiscount > 0 ? `<div class="summary-row" style="color:var(--state-success);"><span>Coupon (${escapeHtml(totals.appliedCoupon)})</span><span>−${formatCurrency(totals.couponDiscount)}</span></div>` : ''}
          <div class="summary-row"><span>Shipping</span><span>${totals.shipping === 0 ? 'Free' : formatCurrency(totals.shipping)}</span></div>
          <div class="summary-row summary-total"><span>Total Payable</span><span>${formatCurrency(totals.total)}</span></div>

          <button type="button" id="place-order-btn" class="btn btn-primary btn-block" style="margin-top:1.25rem;" ${hasUnavailable ? 'disabled' : ''}>
            Place Demo Order
          </button>
          <p class="muted" style="font-size:0.78rem;margin:0.75rem 0 0;text-align:center;">
            Recalculated before confirmation. No real charge occurs.
          </p>
        </aside>
      </div>
    `;

    // Address radio switching
    mount.querySelectorAll('input[name="checkoutAddress"]').forEach((radio) => {
      radio.addEventListener('change', () => {
        selectedAddressId = radio.value;
      });
    });

    // Toggle inline address form
    const addrForm = document.getElementById('checkout-new-addr-form');
    document.getElementById('toggle-new-addr-btn')?.addEventListener('click', () => {
      if (!addrForm) return;
      addrForm.style.display = addrForm.style.display === 'none' ? 'block' : 'none';
    });

    // Save inline address
    addrForm?.addEventListener('submit', (e) => {
      e.preventDefault();
      clearFormErrors(addrForm);
      const fullName = document.getElementById('co-addr-name');
      const mobile = document.getElementById('co-addr-mobile');
      const houseNumber = document.getElementById('co-addr-house');
      const street = document.getElementById('co-addr-street');
      const area = document.getElementById('co-addr-area');
      const city = document.getElementById('co-addr-city');
      const state = document.getElementById('co-addr-state');
      const pinCode = document.getElementById('co-addr-pin');
      const addressType = document.getElementById('co-addr-type');

      let valid = true;
      if (fullName.value.trim().length < 2) { setFieldError(fullName, 'Required.'); valid = false; }
      if (!isValidMobile(mobile.value)) { setFieldError(mobile, 'Enter 10-digit mobile.'); valid = false; }
      [houseNumber, street, area, city, state].forEach((el) => {
        if (!el.value.trim()) { setFieldError(el, 'Required.'); valid = false; }
      });
      if (!isValidPinCode(pinCode.value)) { setFieldError(pinCode, 'Enter 6-digit PIN.'); valid = false; }
      if (!valid) return;

      const res = addAddress(user.customerId, {
        fullName: fullName.value,
        mobile: mobile.value,
        houseNumber: houseNumber.value,
        street: street.value,
        area: area.value,
        city: city.value,
        state: state.value,
        pinCode: pinCode.value,
        addressType: addressType.value,
        isDefault: addresses.length === 0,
      });
      selectedAddressId = res.address.addressId;
      showToast('Delivery address saved.');
      renderCheckout();
    });

    // Coupon form
    document.getElementById('checkout-coupon-form')?.addEventListener('submit', (e) => {
      e.preventDefault();
      const input = document.getElementById('checkout-coupon-input');
      const code = input.value.trim().toUpperCase();
      if (!code) {
        couponCode = '';
        removeStorageData(PENDING_COUPON_KEY, true);
        renderCheckout();
        return;
      }
      const res = validateCoupon(code, totals.subtotal);
      if (!res.valid) {
        showToast(res.message, 'error');
        return;
      }
      couponCode = res.code;
      setStorageData(PENDING_COUPON_KEY, res.code, true);
      showToast(res.message);
      renderCheckout();
    });

    // Place order (with double-click guard)
    const placeOrderBtn = document.getElementById('place-order-btn');
    placeOrderBtn?.addEventListener('click', () => {
      if (isPlacingOrder) return;
      const alertBox = document.getElementById('checkout-alert-box');
      const currentAddresses = getAddresses(user.customerId);
      const chosenAddr = currentAddresses.find((a) => a.addressId === selectedAddressId);
      if (!chosenAddr) {
        showBannerAlert(alertBox, 'Please add and select a delivery address before placing your demo order.', 'error');
        return;
      }
      const paymentEl = mount.querySelector('input[name="paymentMethod"]:checked');
      const paymentMethod = paymentEl ? paymentEl.value : 'Cash on Delivery (Demo)';

      isPlacingOrder = true;
      placeOrderBtn.disabled = true;
      placeOrderBtn.textContent = 'Placing Demo Order...';

      const res = createCustomerOrder({
        customer: user,
        address: chosenAddr,
        paymentMethod,
        couponCode,
      });

      if (!res.ok) {
        isPlacingOrder = false;
        placeOrderBtn.disabled = false;
        placeOrderBtn.textContent = 'Place Demo Order';
        showBannerAlert(alertBox, res.message, 'error');
        return;
      }

      removeStorageData(PENDING_COUPON_KEY, true);
      window.location.href = `${pageUrl('order-confirmation.html')}?orderId=${encodeURIComponent(res.order.orderId)}`;
    });
  }

  renderCheckout();
}
