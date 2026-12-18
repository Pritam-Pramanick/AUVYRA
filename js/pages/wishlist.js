/**
 * AUVYRA Wishlist Page Controller (wishlist.html)
 */

import { initHeader } from '../components/header.js';
import { initFooter } from '../components/footer.js';
import { getActiveWishlist, removeFromWishlist, moveWishlistToCart } from '../utils/wishlist.js';
import { getProductById } from '../data/products.js';
import {
  pageUrl,
  resolveAssetUrl,
  formatCurrency,
  escapeHtml,
  attachImageFallback,
} from '../utils/helpers.js';
import { showToast } from '../utils/notifications.js';

initHeader('wishlist');
initFooter();

const mount = document.getElementById('wishlist-main-mount');

function renderWishlist() {
  if (!mount) return;
  const ids = getActiveWishlist();
  const products = ids.map((id) => getProductById(id)).filter(Boolean);

  if (products.length === 0) {
    mount.innerHTML = `
      <div class="empty-state">
        <span class="eyebrow">Saved Favourites</span>
        <h1>Your wishlist is empty</h1>
        <p>Tap the heart icon on any product to save your preferred skincare, makeup, or fragrance shades for later.</p>
        <a href="${pageUrl('products.html')}" class="btn btn-primary">Back to Shopping</a>
      </div>
    `;
    return;
  }

  mount.innerHTML = `<div class="product-grid">${products
    .map((p) => {
      const detailsUrl = `${pageUrl('product-details.html')}?id=${encodeURIComponent(p.id)}`;
      const outOfStock = p.stock <= 0;
      return `
      <article class="product-card" data-id="${escapeHtml(p.id)}">
        <div class="product-card-media">
          <a href="${detailsUrl}">
            <img src="${resolveAssetUrl(p.image)}" alt="${escapeHtml(p.name)}" referrerpolicy="no-referrer" />
          </a>
        </div>
        <div class="product-card-body">
          <div class="product-card-meta">
            <span>${escapeHtml(p.brand)}</span>
            <span>${outOfStock ? 'Out of Stock' : escapeHtml(p.category)}</span>
          </div>
          <a href="${detailsUrl}" class="product-card-title">${escapeHtml(p.name)}</a>
          <div class="product-card-pricing">
            <span class="price-current">${formatCurrency(p.price)}</span>
            ${p.originalPrice && p.originalPrice > p.price ? `<span class="price-original">${formatCurrency(p.originalPrice)}</span>` : ''}
          </div>
          <div class="product-card-actions">
            <button type="button" class="btn btn-primary btn-sm wish-move-btn" ${outOfStock ? 'disabled' : ''}>
              ${outOfStock ? 'Unavailable' : 'Move to Bag'}
            </button>
            <button type="button" class="btn btn-subtle btn-sm wish-remove-btn">Remove</button>
          </div>
        </div>
      </article>
    `;
    })
    .join('')}</div>`;

  mount.querySelectorAll('.product-card').forEach((card) => {
    const id = card.dataset.id;
    const prod = getProductById(id);
    const img = card.querySelector('img');
    if (prod && img) attachImageFallback(img, prod);

    card.querySelector('.wish-move-btn')?.addEventListener('click', () => {
      const res = moveWishlistToCart(id);
      showToast(res.message, res.ok ? 'default' : 'error');
      renderWishlist();
    });

    card.querySelector('.wish-remove-btn')?.addEventListener('click', () => {
      removeFromWishlist(id);
      showToast('Removed from wishlist.');
      renderWishlist();
    });
  });
}

renderWishlist();
window.addEventListener('glowcart:auth-updated', renderWishlist);
