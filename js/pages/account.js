/**
 * AUVYRA Customer Account Dashboard Controller (account.html)
 */

import { initHeader } from '../components/header.js';
import { initFooter } from '../components/footer.js';
import { requireLogin, logoutUser } from '../utils/auth.js';
import { getAddresses } from '../utils/customer.js';
import { getCustomerOrders } from '../utils/storage.js';
import { getCartCount } from '../utils/cart.js';
import { getWishlistCount } from '../utils/wishlist.js';
import { pageUrl, escapeHtml, formatCurrency, formatDate } from '../utils/helpers.js';

initHeader('account');
initFooter();

const user = requireLogin();
if (user) {
  const orders = getCustomerOrders(user.customerId);
  const addresses = getAddresses(user.customerId);
  const cartCount = getCartCount();
  const wishCount = getWishlistCount();

  const nameEl = document.getElementById('account-sidebar-name');
  const emailEl = document.getElementById('account-sidebar-email');
  const idEl = document.getElementById('account-customer-id');
  if (nameEl) nameEl.textContent = user.fullName;
  if (emailEl) emailEl.textContent = user.email;
  if (idEl) idEl.textContent = user.customerId;

  const summaryMount = document.getElementById('account-overview-mount');
  if (summaryMount) {
    const recentRows = orders
      .slice(0, 4)
      .map(
        (o) => `
        <tr>
          <td class="mono">${escapeHtml(o.orderId)}</td>
          <td>${formatDate(o.createdAt)}</td>
          <td>${o.items.length} item${o.items.length === 1 ? '' : 's'}</td>
          <td>${formatCurrency(o.pricing.total)}</td>
          <td><span class="order-status-text order-status-${escapeHtml(o.status.toLowerCase())}">${escapeHtml(o.status)}</span></td>
          <td><a href="${pageUrl(`order-details.html?orderId=${encodeURIComponent(o.orderId)}`)}" style="text-decoration:underline;">View Details</a></td>
        </tr>
      `,
      )
      .join('');

    summaryMount.innerHTML = `
      <div class="kpi-strip">
        <div class="kpi-card">
          <div class="kpi-label">Total Orders</div>
          <div class="kpi-value">${orders.length}</div>
        </div>
        <div class="kpi-card">
          <div class="kpi-label">Saved Addresses</div>
          <div class="kpi-value">${addresses.length}</div>
        </div>
        <div class="kpi-card">
          <div class="kpi-label">Wishlist Items</div>
          <div class="kpi-value">${wishCount}</div>
        </div>
        <div class="kpi-card">
          <div class="kpi-label">Bag Items</div>
          <div class="kpi-value">${cartCount}</div>
        </div>
      </div>

      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:1.25rem;margin-bottom:2rem;">
        <div class="address-card">
          <span class="eyebrow">Profile Summary</span>
          <strong style="font-size:1.05rem;">${escapeHtml(user.fullName)}</strong>
          <span class="muted">${escapeHtml(user.email)}</span>
          <span class="muted">Mobile: ${escapeHtml(user.mobile)}</span>
          <span class="mono muted" style="font-size:0.78rem;">ID: ${escapeHtml(user.customerId)}</span>
          <div style="margin-top:0.5rem;">
            <a href="${pageUrl('edit-profile.html')}" class="btn btn-subtle btn-sm">Edit Profile</a>
          </div>
        </div>

        <div class="address-card">
          <span class="eyebrow">Quick Shortcuts</span>
          <p class="muted" style="font-size:0.875rem;margin:0;">Jump directly to your saved products, shopping bag, or delivery addresses.</p>
          <div class="address-actions">
            <a href="${pageUrl('addresses.html')}" class="btn btn-subtle btn-sm">Manage Addresses</a>
            <a href="${pageUrl('wishlist.html')}" class="btn btn-subtle btn-sm">Wishlist (${wishCount})</a>
            <a href="${pageUrl('cart.html')}" class="btn btn-primary btn-sm">Shopping Bag (${cartCount})</a>
          </div>
        </div>
      </div>

      <div>
        <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:1rem;">
          <h2 style="font-size:1.45rem;">Recent Orders</h2>
          <a href="${pageUrl('orders.html')}" class="section-header-link">All Orders</a>
        </div>
        ${
          orders.length === 0
            ? `<div class="empty-state" style="padding:2.25rem 1rem;">
                 <p style="margin-bottom:1rem;">You have not placed any demo orders yet.</p>
                 <a href="${pageUrl('products.html')}" class="btn btn-primary btn-sm">Start Shopping</a>
               </div>`
            : `<div class="table-wrap">
                 <table class="data-table">
                   <thead>
                     <tr>
                       <th>Order ID</th>
                       <th>Date</th>
                       <th>Items</th>
                       <th>Total</th>
                       <th>Status</th>
                       <th>Action</th>
                     </tr>
                   </thead>
                   <tbody>${recentRows}</tbody>
                 </table>
               </div>`
        }
      </div>
    `;
  }

  document.getElementById('account-logout-btn')?.addEventListener('click', () => {
    logoutUser(true);
  });
}
