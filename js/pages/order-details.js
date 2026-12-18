/**
 * AUVYRA Order Details Controller (order-details.html)
 * Strictly enforces customer ownership — denies access to another customer's order ID.
 */

import { initHeader } from '../components/header.js';
import { initFooter } from '../components/footer.js';
import { requireLogin, logoutUser } from '../utils/auth.js';
import { getOrderByIdForCustomer } from '../utils/customer.js';
import { getQueryParam, pageUrl, escapeHtml, formatCurrency, formatDate, resolveAssetUrl, attachImageFallback } from '../utils/helpers.js';

initHeader('account');
initFooter();

const user = requireLogin();
if (user) {
  const sideName = document.getElementById('account-sidebar-name');
  const sideEmail = document.getElementById('account-sidebar-email');
  if (sideName) sideName.textContent = user.fullName;
  if (sideEmail) sideEmail.textContent = user.email;

  const orderId = getQueryParam('orderId');
  const mount = document.getElementById('order-details-mount');
  const result = getOrderByIdForCustomer(orderId, user.customerId);

  if (mount) {
    if (result.status === 'forbidden') {
      mount.innerHTML = `
        <div class="empty-state">
          <span class="eyebrow">Access Restricted</span>
          <h2>Access Denied</h2>
          <p>You do not have permission to view this order because it belongs to another customer account.</p>
          <a href="${pageUrl('orders.html')}" class="btn btn-primary">Back to My Orders</a>
        </div>
      `;
    } else if (result.status !== 'ok' || !result.order) {
      mount.innerHTML = `
        <div class="empty-state">
          <span class="eyebrow">Order Lookup</span>
          <h2>Order not found</h2>
          <p>The requested order ID could not be located in your demo order history.</p>
          <a href="${pageUrl('orders.html')}" class="btn btn-primary">Back to My Orders</a>
        </div>
      `;
    } else {
      const o = result.order;
      const addr = o.addressSnapshot;
      mount.innerHTML = `
        <div style="display:flex;align-items:flex-start;justify-content:space-between;flex-wrap:wrap;gap:1rem;padding-bottom:1.25rem;border-bottom:1px solid var(--border-hairline);margin-bottom:1.5rem;">
          <div>
            <span class="eyebrow">Demo Order Record</span>
            <h1 style="font-size:1.85rem;" class="mono">${escapeHtml(o.orderId)}</h1>
            <div class="muted" style="font-size:0.875rem;margin-top:0.25rem;">
              Placed on ${formatDate(o.createdAt)} · Status:
              <span class="order-status-text order-status-${escapeHtml(o.status.toLowerCase())}">${escapeHtml(o.status)}</span>
            </div>
          </div>
          <a href="${pageUrl('orders.html')}" class="btn btn-subtle btn-sm">Back to My Orders</a>
        </div>

        <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:1.25rem;margin-bottom:1.75rem;">
          <div class="address-card">
            <span class="eyebrow">Delivery Address Snapshot</span>
            <strong>${escapeHtml(addr.fullName)} (${escapeHtml(addr.addressType)})</strong>
            <span class="muted" style="font-size:0.875rem;">
              ${escapeHtml(addr.houseNumber)}, ${escapeHtml(addr.street)}, ${escapeHtml(addr.area)}<br/>
              ${escapeHtml(addr.city)}, ${escapeHtml(addr.state)} — <span class="mono">${escapeHtml(addr.pinCode)}</span>
            </span>
            <span class="muted" style="font-size:0.8125rem;">Mobile: ${escapeHtml(addr.mobile)}</span>
          </div>

          <div class="address-card">
            <span class="eyebrow">Payment & Status</span>
            <strong>${escapeHtml(o.paymentMethod)}</strong>
            <span class="muted" style="font-size:0.875rem;">${escapeHtml(o.paymentStatus)}</span>
            ${o.couponCode ? `<span class="muted" style="font-size:0.8125rem;">Coupon applied: <strong class="mono">${escapeHtml(o.couponCode)}</strong></span>` : ''}
          </div>
        </div>

        <h2 style="font-size:1.35rem;margin-bottom:0.85rem;">Ordered Items</h2>
        <div class="table-wrap" style="margin-bottom:1.5rem;">
          <table class="data-table">
            <thead>
              <tr>
                <th>Product</th>
                <th>Variant</th>
                <th>Unit Price</th>
                <th>Qty</th>
                <th>Line Total</th>
              </tr>
            </thead>
            <tbody>
              ${o.items
                .map(
                  (item) => `
                <tr>
                  <td>
                    <div style="display:flex;align-items:center;gap:0.75rem;">
                      <img src="${resolveAssetUrl(item.image)}" alt="${escapeHtml(item.name)}" style="width:44px;height:52px;object-fit:cover;border-radius:4px;background:var(--bg-secondary);" referrerpolicy="no-referrer" />
                      <div>
                        <a href="${pageUrl(`product-details.html?id=${encodeURIComponent(item.productId)}`)}" style="font-weight:600;text-decoration:underline;">${escapeHtml(item.name)}</a>
                        <div class="muted" style="font-size:0.78rem;">${escapeHtml(item.brand)}</div>
                      </div>
                    </div>
                  </td>
                  <td>${escapeHtml(item.variant)}</td>
                  <td>${formatCurrency(item.price)}</td>
                  <td>${item.quantity}</td>
                  <td>${formatCurrency(item.lineTotal)}</td>
                </tr>
              `,
                )
                .join('')}
            </tbody>
          </table>
        </div>

        <div class="summary-card" style="position:static;max-width:380px;margin-left:auto;">
          <div class="summary-row"><span>Subtotal</span><span>${formatCurrency(o.pricing.subtotal)}</span></div>
          ${o.pricing.couponDiscount > 0 ? `<div class="summary-row"><span>Coupon Discount</span><span>−${formatCurrency(o.pricing.couponDiscount)}</span></div>` : ''}
          <div class="summary-row"><span>Delivery Charges</span><span>${o.pricing.shipping === 0 ? 'Free' : formatCurrency(o.pricing.shipping)}</span></div>
          <div class="summary-row summary-total"><span>Order Total</span><span>${formatCurrency(o.pricing.total)}</span></div>
        </div>
      `;

      mount.querySelectorAll('tbody img').forEach((img, idx) => {
        attachImageFallback(img, o.items[idx]);
      });
    }
  }

  document.getElementById('account-logout-btn')?.addEventListener('click', () => logoutUser(true));
}
