/**
 * AUVYRA Shopping Cart Controller (cart.html)
 */

import { initHeader } from '../components/header.js';
import { initFooter } from '../components/footer.js';
import {
  calculateCartTotals,
  updateCartItemQty,
  removeFromCart,
  validateCoupon,
  FREE_SHIPPING_THRESHOLD,
} from '../utils/cart.js';
import {
  pageUrl,
  resolveAssetUrl,
  formatCurrency,
  escapeHtml,
  attachImageFallback,
} from '../utils/helpers.js';
import { getStorageData, setStorageData, removeStorageData } from '../utils/storage.js';
import { showToast } from '../utils/notifications.js';

initHeader('cart');
initFooter();

const PENDING_COUPON_KEY = 'glowcart_pending_coupon';
const mount = document.getElementById('cart-main-mount');

function renderCart() {
  if (!mount) return;
  const savedCoupon = getStorageData(PENDING_COUPON_KEY, '', true);
  const totals = calculateCartTotals(savedCoupon);

  if (totals.items.length === 0) {
    removeStorageData(PENDING_COUPON_KEY, true);
    mount.innerHTML = `
      <div class="empty-state">
        <span class="eyebrow">Shopping Bag</span>
        <h1>Your bag is currently empty</h1>
        <p>Explore our skincare, makeup, haircare, and fragrance collections to add essentials to your bag.</p>
        <a href="${pageUrl('products.html')}" class="btn btn-primary">Back to Shopping</a>
      </div>
    `;
    return;
  }

  const remainingForFreeShipping = Math.max(0, FREE_SHIPPING_THRESHOLD - (totals.subtotal - totals.couponDiscount));
  const hasUnavailable = totals.items.some((i) => !i.inStock);

  mount.innerHTML = `
    ${
      hasUnavailable
        ? `<div class="alert alert-error">One or more items in your bag are out of stock or exceed remaining inventory. Remove or adjust those items before checkout.</div>`
        : ''
    }
    <div class="cart-layout">
      <div>
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:1rem;">
          <span class="muted" style="font-size:0.9rem;">
            ${
              remainingForFreeShipping === 0
                ? 'Your bag qualifies for complimentary delivery.'
                : `Add ${formatCurrency(remainingForFreeShipping)} more for complimentary delivery.`
            }
          </span>
          <a href="${pageUrl('products.html')}" style="font-size:0.875rem;text-decoration:underline;">Continue Shopping</a>
        </div>

        <div class="cart-list" id="cart-items-list">
          ${totals.items
            .map(
              (item) => `
            <article class="cart-item" data-id="${escapeHtml(item.productId)}" data-variant="${escapeHtml(item.variant)}">
              <a href="${pageUrl(`product-details.html?id=${encodeURIComponent(item.productId)}`)}">
                <img
                  src="${resolveAssetUrl(item.product.image)}"
                  alt="${escapeHtml(item.product.name)}"
                  class="cart-item-img"
                  referrerpolicy="no-referrer"
                />
              </a>

              <div>
                <div class="muted" style="font-size:0.75rem;text-transform:uppercase;letter-spacing:0.06em;">
                  ${escapeHtml(item.product.brand)}
                </div>
                <a href="${pageUrl(`product-details.html?id=${encodeURIComponent(item.productId)}`)}" style="font-family:var(--font-serif);font-size:1.2rem;font-weight:600;display:inline-block;margin:0.15rem 0;">
                  ${escapeHtml(item.product.name)}
                </a>
                <div class="muted" style="font-size:0.8125rem;margin-bottom:0.65rem;">
                  Variant: ${escapeHtml(item.variant)} · ${formatCurrency(item.product.price)} each
                  ${!item.inStock ? ` · <strong style="color:var(--state-error);">Out of stock / quantity exceeds ${item.product.stock}</strong>` : ''}
                </div>

                <div style="display:flex;align-items:center;flex-wrap:wrap;gap:0.85rem;">
                  <div class="qty-stepper">
                    <button type="button" class="cart-qty-dec" aria-label="Decrease quantity">−</button>
                    <span>${item.quantity}</span>
                    <button type="button" class="cart-qty-inc" aria-label="Increase quantity" ${item.product.stock <= item.quantity ? 'disabled' : ''}>+</button>
                  </div>
                  <button type="button" class="btn btn-subtle btn-sm cart-remove-btn">Remove</button>
                </div>
              </div>

              <div class="tabular-nums" style="text-align:right;">
                <div style="font-weight:600;">${formatCurrency(item.lineTotal)}</div>
                ${
                  item.lineOriginalTotal > item.lineTotal
                    ? `<div class="price-original">${formatCurrency(item.lineOriginalTotal)}</div>`
                    : ''
                }
              </div>
            </article>
          `,
            )
            .join('')}
        </div>
      </div>

      <aside class="summary-card">
        <h2 style="font-size:1.5rem;margin-bottom:1rem;">Order Summary</h2>

        <form id="cart-coupon-form" style="display:flex;gap:0.5rem;margin-bottom:1rem;">
          <label for="cart-coupon-input" class="sr-only">Coupon code</label>
          <input
            type="text"
            id="cart-coupon-input"
            class="form-control"
            value="${escapeHtml(totals.appliedCoupon || '')}"
            placeholder="Code: GLOW15, LUXE500, FIRST10"
          />
          <button type="submit" class="btn btn-secondary btn-sm">Apply</button>
        </form>
        <div id="cart-coupon-msg" class="muted" style="font-size:0.8rem;margin-bottom:0.85rem;">
          ${totals.appliedCoupon ? `Applied ${escapeHtml(totals.appliedCoupon)}` : 'Try GLOW15 (15% off ₹1,200+) or FIRST10.'}
        </div>

        <div class="summary-row"><span>Bag MRP</span><span>${formatCurrency(totals.mrpTotal)}</span></div>
        <div class="summary-row"><span>Catalog Savings</span><span>−${formatCurrency(totals.productSavings)}</span></div>
        <div class="summary-row"><span>Subtotal</span><span>${formatCurrency(totals.subtotal)}</span></div>
        ${
          totals.couponDiscount > 0
            ? `<div class="summary-row" style="color:var(--state-success);"><span>Coupon (${escapeHtml(totals.appliedCoupon)})</span><span>−${formatCurrency(totals.couponDiscount)}</span></div>`
            : ''
        }
        <div class="summary-row"><span>Delivery Charges</span><span>${totals.shipping === 0 ? 'Free' : formatCurrency(totals.shipping)}</span></div>
        <div class="summary-row summary-total"><span>Estimated Total</span><span>${formatCurrency(totals.total)}</span></div>

        ${
          hasUnavailable
            ? `<button type="button" class="btn btn-primary btn-block" style="margin-top:1.25rem;" disabled>Resolve Unavailable Items First</button>`
            : `<a href="${pageUrl('checkout.html')}" class="btn btn-primary btn-block" style="margin-top:1.25rem;">Proceed to Checkout</a>`
        }
        <a href="${pageUrl('products.html')}" class="btn btn-subtle btn-block" style="margin-top:0.65rem;">
          Continue Shopping
        </a>
      </aside>
    </div>
  `;

  mount.querySelectorAll('.cart-item').forEach((row) => {
    const id = row.dataset.id;
    const variant = row.dataset.variant;
    const item = totals.items.find((i) => i.productId === id && i.variant === variant);
    const img = row.querySelector('img');
    if (item && img) attachImageFallback(img, item.product);

    row.querySelector('.cart-qty-dec')?.addEventListener('click', () => {
      updateCartItemQty(id, variant, (item?.quantity || 1) - 1);
      renderCart();
    });

    row.querySelector('.cart-qty-inc')?.addEventListener('click', () => {
      const res = updateCartItemQty(id, variant, (item?.quantity || 1) + 1);
      if (!res.ok) showToast(res.message, 'error');
      renderCart();
    });

    row.querySelector('.cart-remove-btn')?.addEventListener('click', () => {
      removeFromCart(id, variant);
      showToast('Item removed from bag.');
      renderCart();
    });
  });

  const couponForm = document.getElementById('cart-coupon-form');
  const couponInput = document.getElementById('cart-coupon-input');
  const couponMsg = document.getElementById('cart-coupon-msg');

  couponForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const code = couponInput?.value.trim().toUpperCase() || '';
    if (!code) {
      removeStorageData(PENDING_COUPON_KEY, true);
      renderCart();
      return;
    }
    const res = validateCoupon(code, totals.subtotal);
    if (!res.valid) {
      if (couponMsg) couponMsg.textContent = res.message;
      showToast(res.message, 'error');
      return;
    }
    setStorageData(PENDING_COUPON_KEY, res.code, true);
    showToast(res.message);
    renderCart();
  });
}

renderCart();
window.addEventListener('glowcart:auth-updated', renderCart);
