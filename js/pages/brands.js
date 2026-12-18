/**
 * AUVYRA Brands Directory Controller (brands.html)
 */

import { initHeader } from '../components/header.js';
import { initFooter } from '../components/footer.js';
import { BRANDS, getAllProducts } from '../data/products.js';
import { pageUrl, escapeHtml } from '../utils/helpers.js';

initHeader('brands');
initFooter();

const mount = document.getElementById('brands-directory-grid');
if (mount) {
  const products = getAllProducts();
  mount.innerHTML = BRANDS.map((brand) => {
    const brandProducts = products.filter((p) => p.brand === brand.name);
    const categories = Array.from(new Set(brandProducts.map((p) => p.category))).join(' · ');
    return `
      <article class="brand-card">
        <div>
          <span class="eyebrow">${escapeHtml(brand.origin)}</span>
          <h2 style="font-size:1.65rem;margin-bottom:0.5rem;">${escapeHtml(brand.name)}</h2>
          <p class="muted" style="font-size:0.9rem;">${escapeHtml(brand.focus)}</p>
          <p style="font-size:0.8125rem;color:var(--text-muted);margin:0;">${escapeHtml(categories)}</p>
        </div>
        <div style="display:flex;align-items:center;justify-content:space-between;padding-top:1rem;border-top:1px solid var(--border-subtle);">
          <span class="muted tabular-nums" style="font-size:0.8125rem;">${brandProducts.length} formulations</span>
          <a href="${pageUrl(`products.html?brand=${encodeURIComponent(brand.name)}`)}" class="btn btn-primary btn-sm">Shop Brand</a>
        </div>
      </article>
    `;
  }).join('');
}
