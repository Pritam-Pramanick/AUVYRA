/**
 * AUVYRA Customer Order History Controller (orders.html)
 */

import { initHeader } from '../components/header.js';
import { initFooter } from '../components/footer.js';
import { requireLogin, logoutUser } from '../utils/auth.js';
import { getCustomerOrders } from '../utils/storage.js';
import { pageUrl, escapeHtml, formatCurrency, formatDate } from '../utils/helpers.js';

initHeader('account');
initFooter();

const user = requireLogin();
if (user) {
  const sideName = document.getElementById('account-sidebar-name');
  const sideEmail = document.getElementById('account-sidebar-email');
  if (sideName) sideName.textContent = user.fullName;
  if (sideEmail) sideEmail.textContent = user.email;

  const orders = getCustomerOrders(user.customerId);
  const mount = document.getElementById('orders-history-mount');

  if (mount) {
    if (orders.length === 0) {
      mount.innerHTML = `
        <div class="empty-state">
          <h2>No demo orders yet</h2>
          <p>When you place a demo order, its confirmation and status updates will appear here.</p>
          <a href="${pageUrl('products.html')}" class="btn btn-primary">Back to Shopping</a>
        </div>
      `;
    } else {
      mount.innerHTML = `
        <div class="table-wrap">
          <table class="data-table">
            <thead>
              <tr>
                <th>Order ID</th>
                <th>Date</th>
                <th>Summary</th>
                <th>Payment</th>
                <th>Total</th>
                <th>Status</th>
                <th>Details</th>
              </tr>
            </thead>
            <tbody>
              ${orders
                .map((order) => {
                  const firstItem = order.items[0]?.name || 'Order items';
                  const extra =
                    order.items.length > 1 ? ` + ${order.items.length - 1} more` : '';
                  return `
                  <tr>
                    <td class="mono">${escapeHtml(order.orderId)}</td>
                    <td>${formatDate(order.createdAt)}</td>
                    <td>${escapeHtml(firstItem)}${escapeHtml(extra)}</td>
                    <td>${escapeHtml(order.paymentMethod)}</td>
                    <td>${formatCurrency(order.pricing.total)}</td>
                    <td><span class="order-status-text order-status-${escapeHtml(order.status.toLowerCase())}">${escapeHtml(order.status)}</span></td>
                    <td><a href="${pageUrl(`order-details.html?orderId=${encodeURIComponent(order.orderId)}`)}" class="btn btn-subtle btn-sm">View Details</a></td>
                  </tr>
                `;
                })
                .join('')}
            </tbody>
          </table>
        </div>
      `;
    }
  }

  document.getElementById('account-logout-btn')?.addEventListener('click', () => logoutUser(true));
}
