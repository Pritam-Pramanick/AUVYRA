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
import {
  pageUrl,
  formatCurrency,
  formatDate,
  escapeHtml,
  createProductArtworkSvg,
} from '../utils/helpers.js';
import { showBannerAlert, showToast } from '../utils/notifications.js';

const adminPage = document.body.dataset.adminPage;

// --- ADMIN LOGIN GATE (admin/index.html) ---
if (adminPage === 'login') {
  if (getAdminSession()) {
    window.location.replace(pageUrl('admin/dashboard.html'));
  }

  const form = document.getElementById('admin-login-form');
  const alertBox = document.getElementById('admin-login-alert');
  const emailEl = document.getElementById('admin-email');
  const passEl = document.getElementById('admin-passcode');
  const fillBtn = document.getElementById('admin-fill-demo-btn');

  const hint = getDemoAdminHint();
  fillBtn?.addEventListener('click', () => {
    if (emailEl) emailEl.value = hint.email;
    if (passEl) passEl.value = hint.passcode;
  });

  form?.addEventListener('submit', (e) => {
    e.preventDefault();
    if (alertBox) alertBox.innerHTML = '';
    const res = loginAdmin(emailEl.value, passEl.value);
    if (!res.ok) {
      showBannerAlert(alertBox, res.message, 'error');
      return;
    }
    window.location.href = pageUrl('admin/dashboard.html');
  });
}

// --- ADMIN DASHBOARD (admin/dashboard.html) ---
if (adminPage === 'dashboard') {
  const admin = requireAdmin();
  if (admin) {
    let activeTab = 'overview';
    let searchTerm = '';
    let categoryFilter = 'All';
    let stockFilter = 'all';
    let editingProductId = null;

    const mount = document.getElementById('admin-view-mount');
    const navBtns = document.querySelectorAll('.admin-nav-btn[data-tab]');
    const modal = document.getElementById('admin-product-modal');
    const modalTitle = document.getElementById('admin-modal-title');
    const prodForm = document.getElementById('admin-product-form');

    document.getElementById('admin-user-label').textContent = admin.name;
    document.getElementById('admin-logout-btn')?.addEventListener('click', logoutAdmin);

    navBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        activeTab = btn.dataset.tab || 'overview';
        navBtns.forEach((b) => b.classList.toggle('is-active', b === btn));
        renderView();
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

      if (activeTab === 'overview') {
        const revenue = orders.reduce((s, o) => s + (o.pricing?.total || 0), 0);
        mount.innerHTML = `
          <div class="kpi-strip">
            <div class="kpi-card"><div class="kpi-label">Catalog SKUs</div><div class="kpi-value">${products.length}</div></div>
            <div class="kpi-card"><div class="kpi-label">Demo Orders</div><div class="kpi-value">${orders.length}</div></div>
            <div class="kpi-card"><div class="kpi-label">Demo Customers</div><div class="kpi-value">${customers.length}</div></div>
            <div class="kpi-card"><div class="kpi-label">Demo Gross Value</div><div class="kpi-value">${formatCurrency(revenue)}</div></div>
          </div>

          <div class="admin-card">
            <h2 style="margin-bottom:0.5rem;">Low Stock Watchlist (${lowStock.length})</h2>
            <p class="muted" style="font-size:0.875rem;">Products with 10 or fewer demo units remaining.</p>
            ${
              lowStock.length === 0
                ? `<p class="muted">All catalog SKUs are well stocked.</p>`
                : `<div class="table-wrap"><table class="data-table"><thead><tr><th>SKU</th><th>Product</th><th>Category</th><th>Stock</th></tr></thead><tbody>
                    ${lowStock.map((p) => `<tr><td class="mono">${escapeHtml(p.id)}</td><td>${escapeHtml(p.name)}</td><td>${escapeHtml(p.category)}</td><td>${p.stock}</td></tr>`).join('')}
                  </tbody></table></div>`
            }
          </div>
        `;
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
            <h2 style="margin-bottom:1rem;">Storefront Categories</h2>
            <div class="table-wrap">
              <table class="data-table">
                <thead><tr><th>Category</th><th>Subcategories</th><th>Active SKUs</th></tr></thead>
                <tbody>
                  ${CATEGORIES.map((c) => {
                    const count = products.filter((p) => p.category === c.id).length;
                    return `<tr><td><strong>${escapeHtml(c.name)}</strong></td><td>${escapeHtml(c.subcategories.join(', '))}</td><td>${count}</td></tr>`;
                  }).join('')}
                </tbody>
              </table>
            </div>
          </div>
        `;
      } else if (activeTab === 'orders') {
        const statuses = ['Placed', 'Processing', 'Shipped', 'Delivered', 'Cancelled'];
        mount.innerHTML = `
          <div class="admin-card">
            <h2 style="margin-bottom:1rem;">Demo Orders (${orders.length})</h2>
            ${
              orders.length === 0
                ? `<p class="muted">No demo orders have been placed in this browser yet.</p>`
                : `<div class="table-wrap">
                    <table class="data-table">
                      <thead><tr><th>Order ID</th><th>Customer</th><th>Date</th><th>Total</th><th>Status</th></tr></thead>
                      <tbody>
                        ${orders
                          .map(
                            (o) => `
                          <tr>
                            <td class="mono">${escapeHtml(o.orderId)}</td>
                            <td>${escapeHtml(o.customerName)}<div class="muted" style="font-size:0.78rem;">${escapeHtml(o.customerEmail)}</div></td>
                            <td>${formatDate(o.createdAt)}</td>
                            <td>${formatCurrency(o.pricing.total)}</td>
                            <td>
                              <select class="form-control adm-order-status" data-order-id="${escapeHtml(o.orderId)}" style="min-height:36px;padding:0.25rem 0.5rem;">
                                ${statuses.map((s) => `<option value="${s}" ${o.status === s ? 'selected' : ''}>${s}</option>`).join('')}
                              </select>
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
        `;

        mount.querySelectorAll('.adm-order-status').forEach((sel) => {
          sel.addEventListener('change', () => {
            updateOrderStatusAdmin(sel.dataset.orderId, sel.value);
            showToast(`Order ${sel.dataset.orderId} updated to ${sel.value}.`);
          });
        });
      } else if (activeTab === 'customers') {
        mount.innerHTML = `
          <div class="admin-card">
            <h2 style="margin-bottom:0.5rem;">Registered Demo Customers (${customers.length})</h2>
            <p class="muted" style="font-size:0.85rem;">Shows sanitized demo account metadata only (password hashes excluded).</p>
            ${
              customers.length === 0
                ? `<p class="muted">No demo customers have registered yet.</p>`
                : `<div class="table-wrap">
                    <table class="data-table">
                      <thead><tr><th>Customer ID</th><th>Name</th><th>Email</th><th>Mobile</th><th>Orders</th></tr></thead>
                      <tbody>
                        ${customers
                          .map((c) => {
                            const ordCount = orders.filter((o) => o.customerId === c.customerId).length;
                            return `<tr><td class="mono">${escapeHtml(c.customerId)}</td><td>${escapeHtml(c.fullName)}</td><td>${escapeHtml(c.email)}</td><td>${escapeHtml(c.mobile)}</td><td>${ordCount}</td></tr>`;
                          })
                          .join('')}
                      </tbody>
                    </table>
                  </div>`
            }
          </div>
        `;
      }
    }

    renderView();
  }
}
