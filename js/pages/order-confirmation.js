/**
 * AUVYRA Order Confirmation Controller (order-confirmation.html)
 */

import { initHeader } from '../components/header.js';
import { initFooter } from '../components/footer.js';
import { requireLogin } from '../utils/auth.js';
import { getOrderByIdForCustomer } from '../utils/customer.js';
import { getQueryParam, pageUrl, escapeHtml, formatCurrency, formatDate } from '../utils/helpers.js';

initHeader('cart');
initFooter();

const user = requireLogin();
const mount = document.getElementById('confirmation-mount');

if (user && mount) {
  const orderId = getQueryParam('orderId');
  const res = getOrderByIdForCustomer(orderId, user.customerId);

  if (res.status !== 'ok' || !res.order) {
    mount.innerHTML = `
      <div class="empty-state">
        <span class="eyebrow">Order Verification</span>
        <h1>Order confirmation unavailable</h1>
        <p>${res.status === 'forbidden' ? 'This order belongs to a different customer account.' : 'We could not find a matching order ID.'}</p>
        <div style="display:flex;gap:0.75rem;justify-content:center;flex-wrap:wrap;">
          <a href="${pageUrl('orders.html')}" class="btn btn-secondary">My Orders</a>
          <a href="${pageUrl('products.html')}" class="btn btn-primary">Back to Shopping</a>
        </div>
      </div>
    `;
  } else {
    const o = res.order;
    const addr = o.addressSnapshot;
    mount.innerHTML = `
      <div class="account-panel" style="max-width:780px;margin:0 auto;">
        <div class="alert alert-success" style="margin-bottom:1.5rem;">
          Demo Order Confirmed — No real payment was processed.
        </div>

        <span class="eyebrow">Order Confirmation</span>
        <h1 style="font-size:2.25rem;margin-bottom:0.4rem;">Thank you, ${escapeHtml(user.fullName)}</h1>
        <p class="muted">
          Order <strong class="mono">${escapeHtml(o.orderId)}</strong> placed on ${formatDate(o.createdAt)} · Status: <strong>${escapeHtml(o.status)}</strong>
        </p>

        <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:1rem;margin:1.5rem 0;">
          <div class="address-card">
            <span class="eyebrow">Shipping To</span>
            <strong>${escapeHtml(addr.fullName)}</strong>
            <span class="muted" style="font-size:0.875rem;">
              ${escapeHtml(addr.houseNumber)}, ${escapeHtml(addr.street)}, ${escapeHtml(addr.area)},
              ${escapeHtml(addr.city)}, ${escapeHtml(addr.state)} — <span class="mono">${escapeHtml(addr.pinCode)}</span>
            </span>
          </div>
          <div class="address-card">
            <span class="eyebrow">Payment Method</span>
            <strong>${escapeHtml(o.paymentMethod)}</strong>
            <span class="muted" style="font-size:0.875rem;">${escapeHtml(o.paymentStatus)}</span>
          </div>
        </div>

        <div class="table-wrap" style="margin-bottom:1.5rem;">
          <table class="data-table">
            <thead>
              <tr>
                <th>Item</th>
                <th>Variant</th>
                <th>Qty</th>
                <th>Total</th>
              </tr>
            </thead>
            <tbody>
              ${o.items
                .map(
                  (item) => `
                <tr>
                  <td>${escapeHtml(item.name)}</td>
                  <td>${escapeHtml(item.variant)}</td>
                  <td>${item.quantity}</td>
                  <td>${formatCurrency(item.lineTotal)}</td>
                </tr>
              `,
                )
                .join('')}
            </tbody>
          </table>
        </div>

        <div class="summary-row"><span>Subtotal</span><span>${formatCurrency(o.pricing.subtotal)}</span></div>
        ${o.pricing.couponDiscount > 0 ? `<div class="summary-row"><span>Coupon Discount</span><span>−${formatCurrency(o.pricing.couponDiscount)}</span></div>` : ''}
        <div class="summary-row"><span>Delivery</span><span>${o.pricing.shipping === 0 ? 'Free' : formatCurrency(o.pricing.shipping)}</span></div>
        <div class="summary-row summary-total"><span>Total</span><span>${formatCurrency(o.pricing.total)}</span></div>

        <div style="display:flex;flex-wrap:wrap;gap:0.75rem;margin-top:2rem;">
          <a href="${pageUrl(`order-details.html?orderId=${encodeURIComponent(o.orderId)}`)}" class="btn btn-primary">View Order Details</a>
          <a href="${pageUrl('orders.html')}" class="btn btn-secondary">My Orders</a>
          <a href="${pageUrl('products.html')}" class="btn btn-subtle">Back to Shopping</a>
        </div>
      </div>
    `;
  }
}
