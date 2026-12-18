/**
 * AUVYRA Reusable Product Card Component
 * Luxury cosmetic card with ratings, review counts, savings, quick wishlist & cart feedback.
 */

import {
  pageUrl,
  resolveAssetUrl,
  formatCurrency,
  calcDiscountPercent,
  escapeHtml,
  attachImageFallback,
} from '../utils/helpers.js';
import { addToCart } from '../utils/cart.js';
import { isInWishlist, toggleWishlist } from '../utils/wishlist.js';
import { showToast } from '../utils/notifications.js';

export function createProductCard(product, options = {}) {
  const { showBuyNow = false, badgeOverride = '' } = options;
  const article = document.createElement('article');
  article.className = 'product-card';
  article.dataset.productId = product.id;

  const detailsUrl = `${pageUrl('product-details.html')}?id=${encodeURIComponent(product.id)}`;
  const brandUrl = `${pageUrl('products.html')}?brand=${encodeURIComponent(product.brand)}`;
  const discount = calcDiscountPercent(product.price, product.originalPrice);
  const wishlisted = isInWishlist(product.id);
  const outOfStock = product.stock <= 0;
  const reviewCount = Array.isArray(product.reviews) ? product.reviews.length : 0;

  const swatchesHtml = (product.variants || [])
    .slice(0, 4)
    .map(
      (v) =>
        `<span class="swatch-dot" style="background-color:${escapeHtml(v.hex || '#C5A059')}" title="${escapeHtml(v.name)}"></span>`,
    )
    .join('');

  let cardBadge = '';
  let badgeTone = 'neutral';
  if (outOfStock) {
    cardBadge = 'Sold Out';
    badgeTone = 'muted';
  } else if (badgeOverride) {
    cardBadge = badgeOverride;
    badgeTone = badgeOverride === 'SALE' ? 'accent' : 'dark';
  } else if (product.tags && product.tags.includes('bestseller')) {
    cardBadge = 'Bestseller';
    badgeTone = 'dark';
  } else if (product.tags && product.tags.includes('new')) {
    cardBadge = 'New';
    badgeTone = 'accent';
  } else if (discount >= 15) {
    cardBadge = `${discount}% Off`;
    badgeTone = 'accent';
  }

  const ratingText = product.rating ? product.rating.toFixed(1) : '4.6';
  const reviewMeta = reviewCount > 0 ? `(${reviewCount})` : 'Verified';

  article.innerHTML = `
    <div class="product-card-media">
      <a href="${detailsUrl}" class="product-card-media-link" aria-label="${escapeHtml(product.name)}">
        <img
          src="${resolveAssetUrl(product.image)}"
          alt="${escapeHtml(product.name)} by ${escapeHtml(product.brand)}"
          loading="lazy"
          decoding="async"
          referrerpolicy="no-referrer"
        />
      </a>
      ${cardBadge ? `<span class="product-card-badge badge-${badgeTone}">${escapeHtml(cardBadge)}</span>` : ''}
      <button
        type="button"
        class="product-card-wish ${wishlisted ? 'is-active' : ''}"
        aria-label="${wishlisted ? 'Remove from wishlist' : 'Add to wishlist'}"
        aria-pressed="${wishlisted}"
      >
        <svg width="16" height="16" viewBox="0 0 24 24" fill="${wishlisted ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="1.8" aria-hidden="true">
          <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
        </svg>
      </button>
    </div>

    <div class="product-card-body">
      <div class="product-card-meta">
        <a href="${brandUrl}" class="product-card-brand">${escapeHtml(product.brand)}</a>
        <span class="product-card-category">${escapeHtml(product.subcategory || product.category)}</span>
      </div>

      <a href="${detailsUrl}" class="product-card-title">${escapeHtml(product.name)}</a>

      <div class="product-card-rating" aria-label="Rated ${ratingText} out of 5">
        <span class="rating-star" aria-hidden="true">★</span>
        <span class="rating-score">${ratingText}</span>
        <span class="rating-reviews">${escapeHtml(reviewMeta)}</span>
      </div>

      ${product.variants && product.variants.length > 0 ? `<div class="product-swatches" aria-label="Available variants">${swatchesHtml}</div>` : ''}

      <div class="product-card-pricing">
        <span class="price-current">${formatCurrency(product.price)}</span>
        ${product.originalPrice && product.originalPrice > product.price ? `<span class="price-original">${formatCurrency(product.originalPrice)}</span>` : ''}
        ${discount > 0 ? `<span class="price-discount">(${discount}% off)</span>` : ''}
      </div>

      <div class="product-card-actions">
        <button type="button" class="btn btn-primary btn-sm gc-add-cart-btn" ${outOfStock ? 'disabled' : ''}>
          ${outOfStock ? 'Out of Stock' : 'Add to Cart'}
        </button>
        ${
          showBuyNow && !outOfStock
            ? `<button type="button" class="btn btn-subtle btn-sm gc-buy-now-btn">Buy Now</button>`
            : `<a href="${detailsUrl}" class="btn btn-subtle btn-sm product-card-view-link">View</a>`
        }
      </div>
    </div>
  `;

  const img = article.querySelector('img');
  attachImageFallback(img, product);

  const wishBtn = article.querySelector('.product-card-wish');
  if (wishBtn) {
    wishBtn.addEventListener('click', () => {
      const res = toggleWishlist(product.id);
      if (res.ok) {
        wishBtn.classList.toggle('is-active', res.added);
        wishBtn.setAttribute('aria-pressed', String(res.added));
        wishBtn.setAttribute('aria-label', res.added ? 'Remove from wishlist' : 'Add to wishlist');
        wishBtn.classList.remove('is-popping');
        void wishBtn.offsetWidth;
        wishBtn.classList.add('is-popping');
        const svg = wishBtn.querySelector('svg');
        if (svg) svg.setAttribute('fill', res.added ? 'currentColor' : 'none');
        showToast(res.message);
      }
    });
  }

  const addBtn = article.querySelector('.gc-add-cart-btn');
  if (addBtn && !outOfStock) {
    addBtn.addEventListener('click', () => {
      const defaultVariant = product.variants && product.variants[0] ? product.variants[0].name : null;
      const res = addToCart(product.id, 1, defaultVariant);
      showToast(res.message, res.ok ? 'default' : 'error');
      if (res.ok) {
        addBtn.classList.add('is-added');
        addBtn.textContent = 'Added ✓';
        window.setTimeout(() => {
          if (document.body.contains(addBtn)) {
            addBtn.classList.remove('is-added');
            addBtn.textContent = 'Add to Cart';
          }
        }, 1100);
      }
    });
  }

  const buyBtn = article.querySelector('.gc-buy-now-btn');
  if (buyBtn && !outOfStock) {
    buyBtn.addEventListener('click', () => {
      const defaultVariant = product.variants && product.variants[0] ? product.variants[0].name : null;
      const res = addToCart(product.id, 1, defaultVariant);
      if (!res.ok) {
        showToast(res.message, 'error');
        return;
      }
      window.location.href = pageUrl('checkout.html');
    });
  }

  return article;
}

export function renderProductGrid(container, products, emptyMessage = 'No products found.', options = {}) {
  if (!container) return;
  container.innerHTML = '';
  if (!products || products.length === 0) {
    container.innerHTML = `
      <div class="empty-state" style="grid-column:1 / -1;">
        <h2>No matching products</h2>
        <p>${escapeHtml(emptyMessage)}</p>
        <a href="${pageUrl('products.html')}" class="btn btn-primary">Browse All Products</a>
      </div>
    `;
    return;
  }

  const fragment = document.createDocumentFragment();
  products.forEach((product) => {
    fragment.appendChild(createProductCard(product, options));
  });
  container.appendChild(fragment);
}
