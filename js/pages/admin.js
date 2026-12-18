/**
 * AUVYRA Admin Demonstration Controller
 * Handles admin/index.html (role-separated demo login) and admin/dashboard.html (Catalog, Orders, Customers).
 * NOTE: Client-side admin auth is strictly a UI demonstration and must never be used for production security.
 */

import {
  loginAdmin,
  logoutAdmin,
  getAdminSession,
  requireAdmin,
  getDemoAdminHint,
  getAllDemoUsers,
} from '../utils/auth.js';
import {
  getAllProducts,
  saveAllProducts,
  CATEGORIES,
  BRANDS,
  resetCatalogToDefault,
} from '../data/products.js';
import { getAllOrdersAdmin, updateOrderStatusAdmin } from '../utils/customer.js';
import { getStorageData, setStorageData, STORAGE_KEYS } from '../utils/storage.js';
import {
  pageUrl,
  formatCurrency,
  formatDate,
  escapeHtml,
  createProductArtworkSvg,
  getQueryParam,
} from '../utils/helpers.js';
import { showBannerAlert, showToast } from '../utils/notifications.js';

const adminPage = document.body.dataset.adminPage;

function getContactMessagesList() {
  const raw = getStorageData(STORAGE_KEYS.CONTACT_MESSAGES, []);
  return Array.isArray(raw) ? raw : [];
}

function getNewsletterSubscribersList() {
  const raw = getStorageData(STORAGE_KEYS.NEWSLETTER, []);
  return Array.isArray(raw) ? raw : [];
}

// --- ADMIN PORTAL & ACCESS GATE (admin/index.html) ---
if (adminPage === 'login') {
  const gateWrap = document.getElementById('admin-portal-gate');
  const hubWrap = document.getElementById('admin-portal-hub');
  const gateStats = document.getElementById('admin-gate-stats');
  const form = document.getElementById('admin-login-form');
  const alertBox = document.getElementById('admin-login-alert');
  const emailEl = document.getElementById('admin-email');
  const passEl = document.getElementById('admin-passcode');
  const passToggleBtn = document.getElementById('admin-pass-toggle');
  const fillBtn = document.getElementById('admin-fill-demo-btn');

  function renderGateBriefing() {
    if (!gateStats) return;
    const products = getAllProducts();
    const discounted = products.filter((p) => p.originalPrice && p.originalPrice > p.price).length;
    gateStats.innerHTML = `
      <div class="kpi-card"><div class="kpi-label">Catalog SKUs</div><div class="kpi-value">${products.length}</div></div>
      <div class="kpi-card"><div class="kpi-label">Departments</div><div class="kpi-value">${CATEGORIES.length}</div></div>
      <div class="kpi-card"><div class="kpi-label">Partner Houses</div><div class="kpi-value">${BRANDS.length}</div></div>
      <div class="kpi-card"><div class="kpi-label">Active Offers</div><div class="kpi-value">${discounted}</div></div>
    `;
  }

  function downloadCatalogBackup() {
    const products = getAllProducts();
    const payload = JSON.stringify(
      {
        exportedAt: new Date().toISOString(),
        brand: 'AUVYRA',
        skuCount: products.length,
        products,
      },
      null,
      2,
    );
    const blob = new Blob([payload], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'auvyra-catalog-backup.json';
    document.body.appendChild(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    showToast(`Exported ${products.length} SKUs to auvyra-catalog-backup.json.`);
  }

  function renderAdminPortal() {
    const session = getAdminSession();
    renderGateBriefing();

    if (!session) {
      if (gateWrap) gateWrap.style.display = '';
      if (hubWrap) {
        hubWrap.style.display = 'none';
        hubWrap.innerHTML = '';
      }
      return;
    }

    if (gateWrap) gateWrap.style.display = 'none';
    if (!hubWrap) return;

    const products = getAllProducts();
    const orders = getAllOrdersAdmin();
    const customers = getAllDemoUsers();
    const inquiries = getContactMessagesList();
    const subscribers = getNewsletterSubscribersList();

    const pendingOrders = orders.filter((o) => o.status === 'Placed' || o.status === 'Processing').length;
    const lowStockAlerts = products.filter((p) => (Number(p.stock) || 0) <= 10).length;
    const outOfStock = products.filter((p) => (Number(p.stock) || 0) <= 0).length;
    const revenue = orders.reduce((s, o) => s + (o.pricing?.total || 0), 0);

    const launchers = [
      {
        tab: 'overview',
        eyebrow: 'Executive Summary',
        title: 'Storefront Pulse',
        desc: `Inspect live revenue (${formatCurrency(revenue)}), low-stock watchlist, and daily order cadence.`,
        cta: 'Open Overview',
      },
      {
        tab: 'products',
        eyebrow: 'Catalog Merchandising',
        title: `Products (${products.length})`,
        desc: 'Create new editions, refine product copy, set MRP markdowns, and curate storefront SKUs.',
        cta: 'Manage Products',
      },
      {
        tab: 'inventory',
        eyebrow: 'Stock Control',
        title: `Inventory Alerts (${lowStockAlerts})`,
        desc: `${outOfStock} sold-out and ${Math.max(0, lowStockAlerts - outOfStock)} low-stock items ready for quick restock.`,
        cta: 'Open Inventory',
      },
      {
        tab: 'orders',
        eyebrow: 'Fulfillment',
        title: `Orders (${orders.length})`,
        desc: `${pendingOrders} active orders awaiting processing, dispatch, or delivery confirmation.`,
        cta: 'Process Orders',
      },
      {
        tab: 'customers',
        eyebrow: 'Directory',
        title: `Customers (${customers.length})`,
        desc: 'Review registered customer metadata, order counts, and lifetime spend.',
        cta: 'View Customers',
      },
      {
        tab: 'inquiries',
        eyebrow: 'Communications',
        title: `Inquiries & Notes (${inquiries.length + subscribers.length})`,
        desc: `${inquiries.length} Contact Us inquiries and ${subscribers.length} Atelier Notes subscribers.`,
        cta: 'Read Inquiries',
      },
    ];

    hubWrap.style.display = 'block';
    hubWrap.innerHTML = `
      <div class="admin-card">
        <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:1rem;">
          <div>
            <span class="eyebrow">Active Admin Session · Portal Hub</span>
            <h1 style="font-size:2rem;margin-bottom:0.25rem;">Welcome back, ${escapeHtml(session.name)}</h1>
            <p class="muted" style="margin:0;font-size:0.875rem;">
              Signed in ${formatDate(session.loggedInAt)} · Choose a workspace module below or open the full dashboard.
            </p>
          </div>
          <div style="display:flex;gap:0.65rem;flex-wrap:wrap;">
            <a href="${pageUrl('admin/dashboard.html')}" class="btn btn-primary">Open Full Dashboard</a>
            <button type="button" id="portal-signout-btn" class="btn btn-subtle">Sign Out</button>
          </div>
        </div>
      </div>

      <div class="kpi-strip">
        <div class="kpi-card">
          <div class="kpi-label">Pending Orders</div>
          <div class="kpi-value">${pendingOrders}</div>
        </div>
        <div class="kpi-card">
          <div class="kpi-label">Low / Out Stock Alerts</div>
          <div class="kpi-value" style="color:${lowStockAlerts > 0 ? 'var(--state-warning)' : 'var(--state-success)'};">${lowStockAlerts}</div>
        </div>
        <div class="kpi-card">
          <div class="kpi-label">Contact Inquiries</div>
          <div class="kpi-value">${inquiries.length}</div>
        </div>
        <div class="kpi-card">
          <div class="kpi-label">Atelier Notes Subscribers</div>
          <div class="kpi-value">${subscribers.length}</div>
        </div>
      </div>

      <div class="admin-launcher-grid">
        ${launchers
          .map(
            (item) => `
          <article class="admin-launcher-card">
            <div>
              <span class="eyebrow">${escapeHtml(item.eyebrow)}</span>
              <h2 style="font-size:1.35rem;margin-bottom:0.4rem;">${escapeHtml(item.title)}</h2>
              <p class="muted" style="font-size:0.85rem;margin:0;">${escapeHtml(item.desc)}</p>
            </div>
            <div>
              <a href="${pageUrl(`admin/dashboard.html?tab=${item.tab}`)}" class="btn btn-subtle btn-sm">${escapeHtml(item.cta)} →</a>
            </div>
          </article>
        `,
          )
          .join('')}
      </div>

      <div class="admin-card" style="margin-bottom:0;">
        <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:1rem;">
          <div>
            <span class="eyebrow">Catalog Utilities</span>
            <h2 style="font-size:1.35rem;margin-bottom:0.2rem;">Local Snapshot &amp; Storefront Shortcuts</h2>
            <p class="muted" style="font-size:0.85rem;margin:0;">
              Download your active LocalStorage product catalog as JSON or restore the original AUVYRA launch catalog.
            </p>
          </div>
          <div style="display:flex;gap:0.65rem;flex-wrap:wrap;">
            <button type="button" id="portal-export-json-btn" class="btn btn-subtle btn-sm">Download Catalog JSON Backup</button>
            <button type="button" id="portal-reset-catalog-btn" class="btn btn-subtle btn-sm">Reset Catalog to Default</button>
            <a href="${pageUrl('index.html')}" class="btn btn-primary btn-sm">Open Storefront</a>
          </div>
        </div>
      </div>
    `;

    document.getElementById('portal-signout-btn')?.addEventListener('click', logoutAdmin);
    document.getElementById('portal-export-json-btn')?.addEventListener('click', downloadCatalogBackup);
    document.getElementById('portal-reset-catalog-btn')?.addEventListener('click', () => {
      resetCatalogToDefault();
      showToast('Catalog restored to default demo catalog.');
      renderAdminPortal();
    });
  }

  const hint = getDemoAdminHint();
  fillBtn?.addEventListener('click', () => {
    if (emailEl) emailEl.value = hint.email;
    if (passEl) passEl.value = hint.passcode;
  });

  passToggleBtn?.addEventListener('click', () => {
    if (!passEl) return;
    const isHidden = passEl.type === 'password';
    passEl.type = isHidden ? 'text' : 'password';
    passToggleBtn.textContent = isHidden ? 'Hide' : 'Show';
    passToggleBtn.setAttribute('aria-label', isHidden ? 'Hide passcode' : 'Show passcode');
  });

  form?.addEventListener('submit', (e) => {
    e.preventDefault();
    if (alertBox) alertBox.innerHTML = '';
    const res = loginAdmin(emailEl.value, passEl.value);
    if (!res.ok) {
      showBannerAlert(alertBox, res.message, 'error');
      return;
    }
    showToast('Signed in to AUVYRA Admin Portal.');
    renderAdminPortal();
  });

  renderAdminPortal();
}

// --- ADMIN DASHBOARD (admin/dashboard.html) ---
if (adminPage === 'dashboard') {
  const admin = requireAdmin();
  if (admin) {
    const validTabs = ['overview', 'products', 'inventory', 'categories', 'orders', 'customers', 'inquiries'];
    const initialTabParam = getQueryParam('tab');
    let activeTab = validTabs.includes(initialTabParam) ? initialTabParam : 'overview';
    let searchTerm = '';
    let categoryFilter = 'All';
    let stockFilter = 'all';
    let orderStatusFilter = 'All';
    let editingProductId = null;

    const mount = document.getElementById('admin-view-mount');
    const navBtns = document.querySelectorAll('.admin-nav-btn[data-tab]');
    const modal = document.getElementById('admin-product-modal');
    const modalTitle = document.getElementById('admin-modal-title');
    const prodForm = document.getElementById('admin-product-form');

    const userLabel = document.getElementById('admin-user-label');
    if (userLabel) userLabel.textContent = admin.name;
    document.getElementById('admin-logout-btn')?.addEventListener('click', logoutAdmin);

    function syncNavState() {
      navBtns.forEach((b) => b.classList.toggle('is-active', b.dataset.tab === activeTab));
    }

    function switchToTab(nextTab) {
      activeTab = validTabs.includes(nextTab) ? nextTab : 'overview';
      syncNavState();
      try {
        const url = new URL(window.location.href);
        url.searchParams.set('tab', activeTab);
        window.history.replaceState(null, '', url.toString());
      } catch {
        // Ignore history errors in restricted file:// contexts
      }
      renderView();
    }

    syncNavState();

    navBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        switchToTab(btn.dataset.tab || 'overview');
      });
    });

    function openProductModal(product = null) {
      if (!modal || !prodForm) return;
      editingProductId = product ? product.id : null;
      modalTitle.textContent = product ? `Edit Product (${product.id})` : 'Add New Product';

      document.getElementById('adm-prod-name').value = product ? product.name : '';
      document.getElementById('adm-prod-brand').value = product ? product.brand : BRANDS[0].name;
      document.getElementById('adm-prod-cat').value = product ? product.category : CATEGORIES[0].id;
      document.getElementById('adm-prod-sub').value = product ? product.subcategory : 'Lipstick';
      document.getElementById('adm-prod-price').value = product ? product.price : 1200;
      document.getElementById('adm-prod-orig').value = product?.originalPrice || '';
      document.getElementById('adm-prod-stock').value = product ? product.stock : 20;
      document.getElementById('adm-prod-desc').value = product ? product.description : '';

      modal.classList.add('is-open');
    }

    function closeProductModal() {
      modal?.classList.remove('is-open');
      editingProductId = null;
    }

    document.getElementById('admin-modal-close')?.addEventListener('click', closeProductModal);
    document.getElementById('admin-modal-cancel')?.addEventListener('click', closeProductModal);

    prodForm?.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('adm-prod-name').value.trim();
      const brand = document.getElementById('adm-prod-brand').value;
      const category = document.getElementById('adm-prod-cat').value;
      const subcategory = document.getElementById('adm-prod-sub').value.trim() || category;
      const price = Math.max(1, parseInt(document.getElementById('adm-prod-price').value, 10) || 999);
      const origRaw = document.getElementById('adm-prod-orig').value.trim();
      const parsedOrig = origRaw ? parseInt(origRaw, 10) : null;
      const originalPrice = parsedOrig && parsedOrig > price ? parsedOrig : null;
      const stock = Math.max(0, parseInt(document.getElementById('adm-prod-stock').value, 10) || 0);
      const description = document.getElementById('adm-prod-desc').value.trim();

      if (!name || !description) {
        showToast('Product name and description are required.', 'error');
        return;
      }

      const catalog = getAllProducts();
      if (editingProductId) {
        const updated = catalog.map((p) =>
          p.id === editingProductId
            ? { ...p, name, brand, category, subcategory, price, originalPrice, stock, description }
            : p,
        );
        saveAllProducts(updated);
        showToast(`Updated "${name}".`);
      } else {
        const newProd = {
          id: `GC-ADM-${Date.now().toString().slice(-4)}`,
          name,
          brand,
          category,
          subcategory,
          price,
          originalPrice,
          description,
          ingredients: 'Demo formulation details.',
          variants: [{ name: 'Signature Edition', hex: '#C5A059' }],
          stock,
          tags: ['new'],
          popularity: 80,
          rating: 4.7,
          reviews: [],
        };
        newProd.image = createProductArtworkSvg(newProd);
        newProd.gallery = [newProd.image];
        saveAllProducts([newProd, ...catalog]);
        showToast(`Added "${name}" to catalog.`);
      }

      closeProductModal();
      if (activeTab === 'products' && document.getElementById('adm-products-tbody')) {
        document.getElementById('adm-products-tbody').dispatchEvent(new CustomEvent('adm:refresh-rows'));
      } else if (activeTab === 'inventory' && document.getElementById('inv-products-tbody')) {
        document.getElementById('inv-products-tbody').dispatchEvent(new CustomEvent('inv:refresh-rows'));
      } else {
        renderView();
      }
    });

    function renderView() {
      if (!mount) return;
      const products = getAllProducts();
      const orders = getAllOrdersAdmin();
      const customers = getAllDemoUsers();
      const lowStock = products.filter((p) => p.stock <= 10);
      const inquiries = getContactMessagesList();
      const subscribers = getNewsletterSubscribersList();

      if (activeTab === 'overview') {
        const revenue = orders.reduce((s, o) => s + (o.pricing?.total || 0), 0);
        const recentOrders = orders.slice(0, 5);
        mount.innerHTML = `
          <div class="kpi-strip">
            <div class="kpi-card"><div class="kpi-label">Catalog SKUs</div><div class="kpi-value">${products.length}</div></div>
            <div class="kpi-card"><div class="kpi-label">Demo Orders</div><div class="kpi-value">${orders.length}</div></div>
            <div class="kpi-card"><div class="kpi-label">Demo Customers</div><div class="kpi-value">${customers.length}</div></div>
            <div class="kpi-card"><div class="kpi-label">Demo Gross Value</div><div class="kpi-value">${formatCurrency(revenue)}</div></div>
          </div>

          <div class="admin-card">
            <div class="admin-toolbar" style="margin-bottom:0.75rem;">
              <div>
                <h2 style="margin-bottom:0.25rem;">Low Stock Watchlist (${lowStock.length})</h2>
                <p class="muted" style="font-size:0.875rem;margin:0;">Products with 10 or fewer demo units remaining.</p>
              </div>
              <button type="button" class="btn btn-subtle btn-sm" data-jump-tab="inventory">Open Inventory Control →</button>
            </div>
            ${
              lowStock.length === 0
                ? `<p class="muted" style="margin:0;">All catalog SKUs are well stocked.</p>`
                : `<div class="table-wrap"><table class="data-table"><thead><tr><th>SKU</th><th>Product</th><th>Category</th><th>Stock</th><th>Quick Action</th></tr></thead><tbody>
                    ${lowStock
                      .map(
                        (p) => `
                      <tr>
                        <td class="mono">${escapeHtml(p.id)}</td>
                        <td>${escapeHtml(p.name)}</td>
                        <td>${escapeHtml(p.category)}</td>
                        <td>${p.stock}</td>
                        <td><button type="button" class="btn btn-subtle btn-sm ov-restock-btn" data-id="${escapeHtml(p.id)}">+15 Restock</button></td>
                      </tr>`,
                      )
                      .join('')}
                  </tbody></table></div>`
            }
          </div>

          <div class="admin-card">
            <div class="admin-toolbar" style="margin-bottom:0.75rem;">
              <div>
                <h2 style="margin-bottom:0.25rem;">Recent Orders (${orders.length})</h2>
                <p class="muted" style="font-size:0.875rem;margin:0;">Latest browser-local storefront orders and fulfillment status.</p>
              </div>
              <button type="button" class="btn btn-subtle btn-sm" data-jump-tab="orders">Manage All Orders →</button>
            </div>
            ${
              recentOrders.length === 0
                ? `<p class="muted" style="margin:0;">No demo orders placed yet.</p>`
                : `<div class="table-wrap"><table class="data-table"><thead><tr><th>Order ID</th><th>Customer</th><th>Date</th><th>Total</th><th>Status</th></tr></thead><tbody>
                    ${recentOrders
                      .map(
                        (o) => `
                      <tr>
                        <td class="mono">${escapeHtml(o.orderId)}</td>
                        <td>${escapeHtml(o.customerName)}</td>
                        <td>${formatDate(o.createdAt)}</td>
                        <td class="tabular-nums">${formatCurrency(o.pricing?.total || 0)}</td>
                        <td>${escapeHtml(o.status)}</td>
                      </tr>`,
                      )
                      .join('')}
                  </tbody></table></div>`
            }
          </div>

          <div class="admin-card" style="margin-bottom:0;">
            <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:1rem;">
              <div>
                <h2 style="margin-bottom:0.25rem;">Communications &amp; Inquiries</h2>
                <p class="muted" style="font-size:0.875rem;margin:0;">
                  <strong>${inquiries.length}</strong> Contact Us messages and <strong>${subscribers.length}</strong> Atelier Notes subscribers recorded in this browser.
                </p>
              </div>
              <button type="button" class="btn btn-primary btn-sm" data-jump-tab="inquiries">Open Inquiries &amp; Notes →</button>
            </div>
          </div>
        `;

        mount.querySelectorAll('[data-jump-tab]').forEach((btn) => {
          btn.addEventListener('click', () => switchToTab(btn.dataset.jumpTab));
        });

        mount.querySelectorAll('.ov-restock-btn').forEach((btn) => {
          btn.addEventListener('click', () => {
            const targetId = btn.dataset.id;
            const updated = getAllProducts().map((p) =>
              p.id === targetId ? { ...p, stock: (Number(p.stock) || 0) + 15 } : p,
            );
            saveAllProducts(updated);
            showToast(`Replenished ${targetId} by +15 units.`);
            renderView();
          });
        });
      } else if (activeTab === 'products') {
        mount.innerHTML = `
          <div class="admin-card">
            <div style="margin-bottom:1rem;">
              <h2 style="margin-bottom:0.25rem;">Catalog Merchandising (${products.length} SKUs)</h2>
              <p class="muted" style="font-size:0.85rem;margin:0;">Create new items, edit product names, descriptions, pricing, and categories, or remove SKUs from the storefront.</p>
            </div>
            <div class="admin-toolbar">
              <div style="display:flex;gap:0.65rem;flex-wrap:wrap;flex:1;">
                <input id="adm-search-input" type="search" class="form-control" style="max-width:260px;" value="${escapeHtml(searchTerm)}" placeholder="Search product, brand, SKU..." />
                <select id="adm-cat-filter" class="form-control" style="max-width:190px;">
                  <option value="All">All Categories</option>
                  ${CATEGORIES.map((c) => `<option value="${escapeHtml(c.id)}" ${categoryFilter === c.id ? 'selected' : ''}>${escapeHtml(c.name)}</option>`).join('')}
                </select>
              </div>
              <div style="display:flex;gap:0.65rem;flex-wrap:wrap;">
                <button type="button" id="adm-reset-catalog-btn" class="btn btn-subtle btn-sm">Reset Default Catalog</button>
                <button type="button" id="adm-add-prod-btn" class="btn btn-primary btn-sm">+ Add Product</button>
              </div>
            </div>

            <div class="table-wrap">
              <table class="data-table">
                <thead>
                  <tr>
                    <th>SKU</th>
                    <th>Product & Description</th>
                    <th>Brand</th>
                    <th>Category</th>
                    <th>Pricing</th>
                    <th>Variants</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody id="adm-products-tbody"></tbody>
              </table>
            </div>
          </div>
        `;

        const renderProductRows = () => {
          const tbody = document.getElementById('adm-products-tbody');
          if (!tbody) return;
          const currentCatalog = getAllProducts();
          const filtered = currentCatalog.filter((p) => {
            const matchesCat = categoryFilter === 'All' || p.category === categoryFilter;
            const q = searchTerm.trim().toLowerCase();
            const matchesSearch =
              !q ||
              p.name.toLowerCase().includes(q) ||
              p.brand.toLowerCase().includes(q) ||
              p.id.toLowerCase().includes(q) ||
              (p.description || '').toLowerCase().includes(q);
            return matchesCat && matchesSearch;
          });

          if (filtered.length === 0) {
            tbody.innerHTML = `<tr><td colspan="7" class="muted" style="text-align:center;padding:1.5rem;">No products match your search or category filter.</td></tr>`;
            return;
          }

          tbody.innerHTML = filtered
            .map((p) => {
              const varCount = Array.isArray(p.variants) ? p.variants.length : 0;
              const firstVar = varCount > 0 ? p.variants[0].name : 'Standard';
              return `
            <tr>
              <td class="mono">${escapeHtml(p.id)}</td>
              <td>
                <div style="font-weight:600;">${escapeHtml(p.name)}</div>
                <div class="muted" style="font-size:0.78rem;max-width:290px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;" title="${escapeHtml(p.description)}">${escapeHtml(p.description)}</div>
              </td>
              <td>${escapeHtml(p.brand)}</td>
              <td>
                <div>${escapeHtml(p.category)}</div>
                <div class="muted" style="font-size:0.75rem;">${escapeHtml(p.subcategory || '')}</div>
              </td>
              <td class="tabular-nums">
                <div>${formatCurrency(p.price)}</div>
                ${p.originalPrice && p.originalPrice > p.price ? `<div class="muted" style="font-size:0.75rem;text-decoration:line-through;">${formatCurrency(p.originalPrice)}</div>` : ''}
              </td>
              <td>
                <div>${varCount} ${varCount === 1 ? 'shade' : 'shades'}</div>
                <div class="muted" style="font-size:0.75rem;">${escapeHtml(firstVar)}</div>
              </td>
              <td>
                <div style="display:flex;gap:0.4rem;">
                  <button type="button" class="btn btn-subtle btn-sm adm-edit-btn" data-id="${escapeHtml(p.id)}">Edit</button>
                  <button type="button" class="btn btn-subtle btn-sm adm-del-btn" data-id="${escapeHtml(p.id)}">Delete</button>
                </div>
              </td>
            </tr>
          `;
            })
            .join('');

          tbody.querySelectorAll('.adm-edit-btn').forEach((btn) => {
            btn.addEventListener('click', () => {
              const found = getAllProducts().find((p) => p.id === btn.dataset.id);
              if (found) openProductModal(found);
            });
          });

          tbody.querySelectorAll('.adm-del-btn').forEach((btn) => {
            btn.addEventListener('click', () => {
              const remaining = getAllProducts().filter((p) => p.id !== btn.dataset.id);
              saveAllProducts(remaining);
              showToast('Product deleted from local catalog.');
              renderProductRows();
            });
          });
        };

        renderProductRows();

        document.getElementById('adm-products-tbody')?.addEventListener('adm:refresh-rows', renderProductRows);

        document.getElementById('adm-search-input')?.addEventListener('input', (e) => {
          searchTerm = e.target.value;
          renderProductRows();
        });
        document.getElementById('adm-cat-filter')?.addEventListener('change', (e) => {
          categoryFilter = e.target.value;
          renderProductRows();
        });
        document.getElementById('adm-add-prod-btn')?.addEventListener('click', () => openProductModal(null));
        document.getElementById('adm-reset-catalog-btn')?.addEventListener('click', () => {
          resetCatalogToDefault();
          showToast('Catalog restored to default demo catalog.');
          renderProductRows();
        });
      } else if (activeTab === 'inventory') {
        mount.innerHTML = `
          <div class="kpi-strip" id="inv-kpi-strip"></div>

          <div class="admin-card">
            <div style="margin-bottom:1rem;">
              <h2 style="margin-bottom:0.25rem;">Stock Control & Replenishment</h2>
              <p class="muted" style="font-size:0.85rem;margin:0;">Monitor stock health, inspect inventory value, and replenish low or sold-out units.</p>
            </div>
            <div class="admin-toolbar">
              <div style="display:flex;gap:0.65rem;flex-wrap:wrap;flex:1;">
                <input id="inv-search-input" type="search" class="form-control" style="max-width:240px;" value="${escapeHtml(searchTerm)}" placeholder="Filter by SKU or product..." />
                <select id="inv-stock-filter" class="form-control" style="max-width:190px;">
                  <option value="all" ${stockFilter === 'all' ? 'selected' : ''}>All Stock Levels</option>
                  <option value="out" ${stockFilter === 'out' ? 'selected' : ''}>Out of Stock (0)</option>
                  <option value="low" ${stockFilter === 'low' ? 'selected' : ''}>Low Stock (1–10)</option>
                  <option value="healthy" ${stockFilter === 'healthy' ? 'selected' : ''}>Healthy Stock (&gt;10)</option>
                </select>
                <select id="inv-cat-filter" class="form-control" style="max-width:180px;">
                  <option value="All">All Categories</option>
                  ${CATEGORIES.map((c) => `<option value="${escapeHtml(c.id)}" ${categoryFilter === c.id ? 'selected' : ''}>${escapeHtml(c.name)}</option>`).join('')}
                </select>
              </div>
              <button type="button" id="inv-restock-low-btn" class="btn btn-primary btn-sm">Restock All Low (+15)</button>
            </div>

            <div class="table-wrap">
              <table class="data-table">
                <thead>
                  <tr>
                    <th>SKU</th>
                    <th>Product</th>
                    <th>Category</th>
                    <th>Status</th>
                    <th>Stock Value</th>
                    <th>Available Units &amp; Quick Adjust</th>
                  </tr>
                </thead>
                <tbody id="inv-products-tbody"></tbody>
              </table>
            </div>
          </div>
        `;

        const renderInventoryKpis = (catalog) => {
          const kpiMount = document.getElementById('inv-kpi-strip');
          if (!kpiMount) return;
          const totalUnits = catalog.reduce((s, p) => s + (Number(p.stock) || 0), 0);
          const healthyCount = catalog.filter((p) => p.stock > 10).length;
          const lowCount = catalog.filter((p) => p.stock > 0 && p.stock <= 10).length;
          const outCount = catalog.filter((p) => p.stock <= 0).length;
          kpiMount.innerHTML = `
            <div class="kpi-card"><div class="kpi-label">Total Units</div><div class="kpi-value">${totalUnits.toLocaleString('en-IN')}</div></div>
            <div class="kpi-card"><div class="kpi-label">Healthy (&gt;10)</div><div class="kpi-value" style="color:var(--state-success);">${healthyCount}</div></div>
            <div class="kpi-card"><div class="kpi-label">Low Stock (1–10)</div><div class="kpi-value" style="color:var(--state-warning);">${lowCount}</div></div>
            <div class="kpi-card"><div class="kpi-label">Out of Stock (0)</div><div class="kpi-value" style="color:var(--state-error);">${outCount}</div></div>
          `;
        };

        const renderInventoryRows = () => {
          const tbody = document.getElementById('inv-products-tbody');
          if (!tbody) return;
          const currentCatalog = getAllProducts();
          renderInventoryKpis(currentCatalog);

          const filtered = currentCatalog.filter((p) => {
            const matchesCat = categoryFilter === 'All' || p.category === categoryFilter;
            const q = searchTerm.trim().toLowerCase();
            const matchesSearch =
              !q ||
              p.name.toLowerCase().includes(q) ||
              p.brand.toLowerCase().includes(q) ||
              p.id.toLowerCase().includes(q);
            let matchesStock = true;
            if (stockFilter === 'out') matchesStock = p.stock <= 0;
            else if (stockFilter === 'low') matchesStock = p.stock > 0 && p.stock <= 10;
            else if (stockFilter === 'healthy') matchesStock = p.stock > 10;
            return matchesCat && matchesSearch && matchesStock;
          });

          if (filtered.length === 0) {
            tbody.innerHTML = `<tr><td colspan="6" class="muted" style="text-align:center;padding:1.5rem;">No inventory items match the selected stock status or search filter.</td></tr>`;
            return;
          }

          tbody.innerHTML = filtered
            .map((p) => {
              const statusLabel = p.stock <= 0 ? 'Out of Stock' : p.stock <= 10 ? 'Low Stock' : 'In Stock';
              const statusColor =
                p.stock <= 0 ? 'var(--state-error)' : p.stock <= 10 ? 'var(--state-warning)' : 'var(--state-success)';
              const stockValue = (Number(p.price) || 0) * (Number(p.stock) || 0);
              return `
            <tr>
              <td class="mono">${escapeHtml(p.id)}</td>
              <td>
                <div style="font-weight:600;">${escapeHtml(p.name)}</div>
                <div class="muted" style="font-size:0.75rem;">${escapeHtml(p.brand)} · ${formatCurrency(p.price)}/unit</div>
              </td>
              <td>${escapeHtml(p.category)}</td>
              <td><span style="font-weight:600;font-size:0.8125rem;color:${statusColor};">${statusLabel}</span></td>
              <td class="tabular-nums">${formatCurrency(stockValue)}</td>
              <td>
                <div style="display:flex;align-items:center;gap:0.4rem;flex-wrap:wrap;">
                  <button type="button" class="btn btn-subtle btn-sm inv-delta-btn" data-id="${escapeHtml(p.id)}" data-delta="-5" aria-label="Decrease stock by 5">−5</button>
                  <input type="number" min="0" value="${p.stock}" class="form-control inv-stock-input" data-id="${escapeHtml(p.id)}" style="width:76px;min-height:36px;padding:0.25rem 0.5rem;" aria-label="Stock for ${escapeHtml(p.name)}" />
                  <button type="button" class="btn btn-subtle btn-sm inv-delta-btn" data-id="${escapeHtml(p.id)}" data-delta="5" aria-label="Increase stock by 5">+5</button>
                  <button type="button" class="btn btn-subtle btn-sm inv-delta-btn" data-id="${escapeHtml(p.id)}" data-delta="15" aria-label="Restock 15 units">+15</button>
                </div>
              </td>
            </tr>
          `;
            })
            .join('');

          const updateProductStock = (prodId, nextStock) => {
            const clamped = Math.max(0, nextStock);
            const updated = getAllProducts().map((p) => (p.id === prodId ? { ...p, stock: clamped } : p));
            saveAllProducts(updated);
            showToast(`Updated stock for ${prodId} to ${clamped} units.`);
            renderInventoryRows();
          };

          tbody.querySelectorAll('.inv-stock-input').forEach((inp) => {
            inp.addEventListener('change', () => {
              updateProductStock(inp.dataset.id, parseInt(inp.value, 10) || 0);
            });
          });

          tbody.querySelectorAll('.inv-delta-btn').forEach((btn) => {
            btn.addEventListener('click', () => {
              const delta = parseInt(btn.dataset.delta || '0', 10);
              const target = getAllProducts().find((p) => p.id === btn.dataset.id);
              if (!target) return;
              updateProductStock(target.id, (Number(target.stock) || 0) + delta);
            });
          });
        };

        renderInventoryRows();

        document.getElementById('inv-products-tbody')?.addEventListener('inv:refresh-rows', renderInventoryRows);

        document.getElementById('inv-search-input')?.addEventListener('input', (e) => {
          searchTerm = e.target.value;
          renderInventoryRows();
        });
        document.getElementById('inv-stock-filter')?.addEventListener('change', (e) => {
          stockFilter = e.target.value;
          renderInventoryRows();
        });
        document.getElementById('inv-cat-filter')?.addEventListener('change', (e) => {
          categoryFilter = e.target.value;
          renderInventoryRows();
        });
        document.getElementById('inv-restock-low-btn')?.addEventListener('click', () => {
          let countRestocked = 0;
          const updated = getAllProducts().map((p) => {
            if (p.stock <= 10) {
              countRestocked += 1;
              return { ...p, stock: p.stock + 15 };
            }
            return p;
          });
          if (countRestocked === 0) {
            showToast('All SKUs already have more than 10 units in stock.');
            return;
          }
          saveAllProducts(updated);
          showToast(`Replenished ${countRestocked} low/out-of-stock SKUs (+15 units each).`);
          renderInventoryRows();
        });
      } else if (activeTab === 'categories') {
        mount.innerHTML = `
          <div class="admin-card">
            <h2 style="margin-bottom:0.35rem;">Storefront Categories &amp; Department Metrics</h2>
            <p class="muted" style="font-size:0.85rem;margin-bottom:1.1rem;">Active SKU distribution, available inventory, and average selling price across AUVYRA beauty departments.</p>
            <div class="table-wrap">
              <table class="data-table">
                <thead><tr><th>Category</th><th>Subcategories</th><th>Active SKUs</th><th>Total Stock Units</th><th>Avg. Price</th></tr></thead>
                <tbody>
                  ${CATEGORIES.map((c) => {
                    const catProds = products.filter((p) => p.category === c.id);
                    const totalUnits = catProds.reduce((s, p) => s + (Number(p.stock) || 0), 0);
                    const avgPrice = catProds.length
                      ? Math.round(catProds.reduce((s, p) => s + (Number(p.price) || 0), 0) / catProds.length)
                      : 0;
                    return `<tr><td><strong>${escapeHtml(c.name)}</strong></td><td>${escapeHtml(c.subcategories.join(', '))}</td><td>${catProds.length}</td><td>${totalUnits.toLocaleString('en-IN')}</td><td class="tabular-nums">${formatCurrency(avgPrice)}</td></tr>`;
                  }).join('')}
                </tbody>
              </table>
            </div>
          </div>
        `;
      } else if (activeTab === 'orders') {
        const statuses = ['Placed', 'Processing', 'Shipped', 'Delivered', 'Cancelled'];
        const filteredOrders =
          orderStatusFilter === 'All' ? orders : orders.filter((o) => o.status === orderStatusFilter);

        mount.innerHTML = `
          <div class="admin-card">
            <div class="admin-toolbar">
              <div>
                <h2 style="margin-bottom:0.2rem;">Demo Orders (${filteredOrders.length} of ${orders.length})</h2>
                <p class="muted" style="font-size:0.85rem;margin:0;">Filter by fulfillment state and update order tracking status in LocalStorage.</p>
              </div>
              <select id="adm-order-status-filter" class="form-control" style="max-width:210px;" aria-label="Filter orders by status">
                <option value="All" ${orderStatusFilter === 'All' ? 'selected' : ''}>All Statuses</option>
                ${statuses.map((s) => `<option value="${s}" ${orderStatusFilter === s ? 'selected' : ''}>${s}</option>`).join('')}
              </select>
            </div>
            ${
              filteredOrders.length === 0
                ? `<p class="muted" style="margin:0;">${orders.length === 0 ? 'No demo orders have been placed in this browser yet.' : 'No orders match the selected status filter.'}</p>`
                : `<div class="table-wrap">
                    <table class="data-table">
                      <thead><tr><th>Order ID</th><th>Customer</th><th>Items &amp; City</th><th>Date</th><th>Total</th><th>Status</th></tr></thead>
                      <tbody>
                        ${filteredOrders
                          .map((o) => {
                            const itemCount = Array.isArray(o.items)
                              ? o.items.reduce((s, it) => s + (Number(it.quantity) || 1), 0)
                              : 0;
                            const city = o.addressSnapshot?.city || '—';
                            return `
                          <tr>
                            <td class="mono">${escapeHtml(o.orderId)}</td>
                            <td>${escapeHtml(o.customerName)}<div class="muted" style="font-size:0.78rem;">${escapeHtml(o.customerEmail)}</div></td>
                            <td>${itemCount} ${itemCount === 1 ? 'item' : 'items'}<div class="muted" style="font-size:0.78rem;">${escapeHtml(city)}</div></td>
                            <td>${formatDate(o.createdAt)}</td>
                            <td class="tabular-nums">${formatCurrency(o.pricing?.total || 0)}</td>
                            <td>
                              <select class="form-control adm-order-status" data-order-id="${escapeHtml(o.orderId)}" style="min-height:36px;padding:0.25rem 0.5rem;">
                                ${statuses.map((s) => `<option value="${s}" ${o.status === s ? 'selected' : ''}>${s}</option>`).join('')}
                              </select>
                            </td>
                          </tr>
                        `;
                          })
                          .join('')}
                      </tbody>
                    </table>
                  </div>`
            }
          </div>
        `;

        document.getElementById('adm-order-status-filter')?.addEventListener('change', (e) => {
          orderStatusFilter = e.target.value;
          renderView();
        });

        mount.querySelectorAll('.adm-order-status').forEach((sel) => {
          sel.addEventListener('change', () => {
            updateOrderStatusAdmin(sel.dataset.orderId, sel.value);
            showToast(`Order ${sel.dataset.orderId} updated to ${sel.value}.`);
            renderView();
          });
        });
      } else if (activeTab === 'customers') {
        mount.innerHTML = `
          <div class="admin-card">
            <h2 style="margin-bottom:0.5rem;">Registered Demo Customers (${customers.length})</h2>
            <p class="muted" style="font-size:0.85rem;margin-bottom:1.1rem;">Shows sanitized demo account metadata and spend only (password hashes excluded).</p>
            ${
              customers.length === 0
                ? `<p class="muted">No demo customers have registered yet.</p>`
                : `<div class="table-wrap">
                    <table class="data-table">
                      <thead><tr><th>Customer ID</th><th>Name</th><th>Email</th><th>Mobile</th><th>Orders</th><th>Total Spend</th></tr></thead>
                      <tbody>
                        ${customers
                          .map((c) => {
                            const custOrders = orders.filter((o) => o.customerId === c.customerId);
                            const spend = custOrders.reduce((s, o) => s + (o.pricing?.total || 0), 0);
                            return `<tr><td class="mono">${escapeHtml(c.customerId)}</td><td>${escapeHtml(c.fullName)}</td><td>${escapeHtml(c.email)}</td><td>${escapeHtml(c.mobile)}</td><td>${custOrders.length}</td><td class="tabular-nums">${formatCurrency(spend)}</td></tr>`;
                          })
                          .join('')}
                      </tbody>
                    </table>
                  </div>`
            }
          </div>
        `;
      } else if (activeTab === 'inquiries') {
        mount.innerHTML = `
          <div class="admin-card">
            <div class="admin-toolbar">
              <div>
                <h2 style="margin-bottom:0.2rem;">Contact Us Inquiries (${inquiries.length})</h2>
                <p class="muted" style="font-size:0.85rem;margin:0;">Messages submitted via the storefront Contact Us form in this browser.</p>
              </div>
              ${
                inquiries.length > 0
                  ? `<button type="button" id="adm-clear-inquiries-btn" class="btn btn-subtle btn-sm">Clear All Inquiries</button>`
                  : ''
              }
            </div>
            ${
              inquiries.length === 0
                ? `<p class="muted" style="margin:0;">No contact inquiries have been recorded in LocalStorage yet.</p>`
                : `<div class="table-wrap">
                    <table class="data-table">
                      <thead><tr><th>Date</th><th>Sender</th><th>Subject &amp; Message</th><th>Action</th></tr></thead>
                      <tbody>
                        ${inquiries
                          .map(
                            (msg) => `
                          <tr>
                            <td>${formatDate(msg.createdAt)}</td>
                            <td>
                              <div style="font-weight:600;">${escapeHtml(msg.name)}</div>
                              <div class="muted" style="font-size:0.78rem;">${escapeHtml(msg.email)}</div>
                            </td>
                            <td>
                              <div style="font-weight:600;">${escapeHtml(msg.subject)}</div>
                              <div class="muted" style="font-size:0.82rem;max-width:380px;">${escapeHtml(msg.message)}</div>
                            </td>
                            <td>
                              <button type="button" class="btn btn-subtle btn-sm adm-del-inquiry-btn" data-id="${escapeHtml(msg.id)}">Delete</button>
                            </td>
                          </tr>
                        `,
                          )
                          .join('')}
                      </tbody>
                    </table>
                  </div>`
            }
          </div>

          <div class="admin-card" style="margin-bottom:0;">
            <div class="admin-toolbar">
              <div>
                <h2 style="margin-bottom:0.2rem;">Atelier Notes Subscribers (${subscribers.length})</h2>
                <p class="muted" style="font-size:0.85rem;margin:0;">Newsletter email sign-ups collected from the storefront footer.</p>
              </div>
              ${
                subscribers.length > 0
                  ? `<button type="button" id="adm-copy-subs-btn" class="btn btn-subtle btn-sm">Copy Subscriber Emails</button>`
                  : ''
              }
            </div>
            ${
              subscribers.length === 0
                ? `<p class="muted" style="margin:0;">No Atelier Notes subscribers have signed up yet.</p>`
                : `<div class="table-wrap">
                    <table class="data-table">
                      <thead><tr><th>#</th><th>Subscriber Email</th><th>Action</th></tr></thead>
                      <tbody>
                        ${subscribers
                          .map(
                            (email, idx) => `
                          <tr>
                            <td class="mono">${idx + 1}</td>
                            <td>${escapeHtml(email)}</td>
                            <td><button type="button" class="btn btn-subtle btn-sm adm-del-sub-btn" data-email="${escapeHtml(email)}">Remove</button></td>
                          </tr>
                        `,
                          )
                          .join('')}
                      </tbody>
                    </table>
                  </div>`
            }
          </div>
        `;

        document.getElementById('adm-clear-inquiries-btn')?.addEventListener('click', () => {
          setStorageData(STORAGE_KEYS.CONTACT_MESSAGES, []);
          showToast('Cleared all stored Contact Us inquiries.');
          renderView();
        });

        mount.querySelectorAll('.adm-del-inquiry-btn').forEach((btn) => {
          btn.addEventListener('click', () => {
            const next = getContactMessagesList().filter((m) => m.id !== btn.dataset.id);
            setStorageData(STORAGE_KEYS.CONTACT_MESSAGES, next);
            showToast('Inquiry deleted.');
            renderView();
          });
        });

        document.getElementById('adm-copy-subs-btn')?.addEventListener('click', () => {
          const text = getNewsletterSubscribersList().join(', ');
          if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
            navigator.clipboard.writeText(text).then(
              () => showToast('Copied subscriber emails to clipboard.'),
              () => showToast(`Subscribers: ${text}`),
            );
          } else {
            showToast(`Subscribers: ${text}`);
          }
        });

        mount.querySelectorAll('.adm-del-sub-btn').forEach((btn) => {
          btn.addEventListener('click', () => {
            const target = btn.dataset.email;
            const next = getNewsletterSubscribersList().filter((e) => e !== target);
            setStorageData(STORAGE_KEYS.NEWSLETTER, next);
            showToast(`Removed ${target} from Atelier Notes list.`);
            renderView();
          });
        });
      }
    }

    renderView();
  }
}
