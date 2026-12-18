/**
 * AUVYRA Categories Directory Controller (categories.html)
 */

import { initHeader } from '../components/header.js';
import { initFooter } from '../components/footer.js';
import { CATEGORIES, getAllProducts } from '../data/products.js';
import { pageUrl, resolveAssetUrl, escapeHtml, attachImageFallback } from '../utils/helpers.js';

initHeader('categories');
initFooter();

const mount = document.getElementById('categories-directory-grid');
if (mount) {
  const products = getAllProducts();
  mount.innerHTML = CATEGORIES.map((cat) => {
    const catProducts = products.filter((p) => p.category === cat.id);
    return `
      <article style="background:var(--bg-surface);border:1px solid var(--border-hairline);border-radius:var(--radius-sm);overflow:hidden;display:flex;flex-direction:column;">
        <a href="${pageUrl(`products.html?category=${encodeURIComponent(cat.id)}`)}" style="aspect-ratio:16/10;overflow:hidden;background:var(--bg-secondary);">
          <img src="${resolveAssetUrl(cat.image)}" alt="${escapeHtml(cat.name)}" style="width:100%;height:100%;object-fit:cover;" referrerpolicy="no-referrer" />
        </a>
        <div style="padding:1.5rem;display:flex;flex-direction:column;gap:0.75rem;flex:1;">
          <div style="display:flex;justify-content:space-between;align-items:baseline;">
            <h2><a href="${pageUrl(`products.html?category=${encodeURIComponent(cat.id)}`)}">${escapeHtml(cat.name)}</a></h2>
            <span class="muted" style="font-size:0.8125rem;">${catProducts.length} items</span>
          </div>
          <p class="muted" style="font-size:0.9rem;margin:0;">${escapeHtml(cat.description)}</p>
          <div style="display:flex;flex-wrap:wrap;gap:0.45rem 0.9rem;font-size:0.8125rem;padding-top:0.5rem;border-top:1px solid var(--border-subtle);">
            ${cat.subcategories
              .map(
                (sub) =>
                  `<a href="${pageUrl(`products.html?category=${encodeURIComponent(cat.id)}&q=${encodeURIComponent(sub)}`)}" style="text-decoration:underline;color:var(--text-muted);">${escapeHtml(sub)}</a>`,
              )
              .join('')}
          </div>
          <div style="margin-top:auto;padding-top:0.5rem;">
            <a href="${pageUrl(`products.html?category=${encodeURIComponent(cat.id)}`)}" class="btn btn-secondary btn-sm">Shop ${escapeHtml(cat.name)}</a>
          </div>
        </div>
      </article>
    `;
  }).join('');

  mount.querySelectorAll('img').forEach((img, idx) => {
    attachImageFallback(img, { name: CATEGORIES[idx]?.name, brand: 'AUVYRA', category: CATEGORIES[idx]?.id });
  });
}
