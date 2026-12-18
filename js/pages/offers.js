/**
 * AUVYRA Special Offers Controller (offers.html)
 */

import { initHeader } from '../components/header.js';
import { initFooter } from '../components/footer.js';
import { renderProductGrid } from '../components/product-card.js';
import { COUPONS, getAllProducts } from '../data/products.js';
import { escapeHtml } from '../utils/helpers.js';
import { STORAGE_KEYS } from '../utils/storage.js';
import { showToast } from '../utils/notifications.js';

initHeader('offers');
initFooter();

const couponGrid = document.getElementById('offers-coupons-grid');
if (couponGrid) {
  couponGrid.innerHTML = Object.values(COUPONS)
    .map(
      (c) => `
      <article class="brand-card">
        <div>
          <span class="eyebrow">Demo Offer Code</span>
          <h2 class="mono" style="font-size:1.45rem;margin-bottom:0.4rem;">${escapeHtml(c.code)}</h2>
          <p class="muted" style="margin:0;">${escapeHtml(c.label)}</p>
        </div>
        <button type="button" class="btn btn-subtle btn-sm copy-coupon-btn" data-code="${escapeHtml(c.code)}">
          Copy Code ${escapeHtml(c.code)}
        </button>
      </article>
    `,
    )
    .join('');

  couponGrid.querySelectorAll('.copy-coupon-btn').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const code = btn.dataset.code;
      try {
        if (navigator.clipboard) {
          await navigator.clipboard.writeText(code);
        }
      } catch {
        // Clipboard permission optional
      }
      showToast(`Coupon ${code} ready to apply in your shopping bag.`);
    });
  });
}

function renderOffersProducts() {
  const discounted = getAllProducts().filter(
    (p) => p.originalPrice && p.originalPrice > p.price,
  );
  renderProductGrid(
    document.getElementById('offers-products-grid'),
    discounted,
    'No active markdowns at the moment.',
  );
}

renderOffersProducts();

window.addEventListener('pageshow', (e) => {
  if (e.persisted) renderOffersProducts();
});

window.addEventListener('storage', (e) => {
  if (!e.key || e.key === STORAGE_KEYS.PRODUCTS || e.key === STORAGE_KEYS.GUEST_WISHLIST || e.key === STORAGE_KEYS.WISHLISTS_BY_USER) {
    renderOffersProducts();
  }
});
