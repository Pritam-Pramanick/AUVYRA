/**
 * AUVYRA Product Details Page Controller (product-details.html)
 */

import { initHeader } from '../components/header.js';
import { initFooter } from '../components/footer.js';
import { renderProductGrid } from '../components/product-card.js';
import { getAllProducts, getProductById } from '../data/products.js';
import {
  getQueryParam,
  pageUrl,
  resolveAssetUrl,
  formatCurrency,
  calcDiscountPercent,
  escapeHtml,
  attachImageFallback,
} from '../utils/helpers.js';
import { addToCart } from '../utils/cart.js';
import { isInWishlist, toggleWishlist } from '../utils/wishlist.js';
import { STORAGE_KEYS } from '../utils/storage.js';
import { showToast } from '../utils/notifications.js';

initHeader('shop');
initFooter();

const container = document.getElementById('pdp-main-container');
const relatedGrid = document.getElementById('pdp-related-grid');

function renderProductDetails() {
  const productId = getQueryParam('id');
  const product = getProductById(productId);
  const relSection = document.getElementById('pdp-related-section');

  if (!product) {
    if (container) {
      container.innerHTML = `
        <div class="empty-state">
          <span class="eyebrow">Catalogue Lookup</span>
          <h1>Product not found</h1>
          <p>The beauty essential you requested could not be found or may have been removed from the showcase.</p>
          <a href="${pageUrl('products.html')}" class="btn btn-primary">Back to Shopping</a>
        </div>
      `;
    }
    if (relSection) relSection.style.display = 'none';
    return;
  }

  if (relSection) relSection.style.display = '';
  document.title = `${product.name} — AUVYRA`;
  let selectedVariant =
    product.variants && product.variants[0] ? product.variants[0].name : 'Standard';
  let quantity = 1;

  const discount = calcDiscountPercent(product.price, product.originalPrice);
  const outOfStock = product.stock <= 0;
  const wishlisted = isInWishlist(product.id);
  const gallery = product.gallery && product.gallery.length ? product.gallery : [product.image];

  const reviewsHtml =
    Array.isArray(product.reviews) && product.reviews.length > 0
      ? `
        <section style="margin-top:3.5rem;padding-top:2.5rem;border-top:1px solid var(--border-hairline);">
          <span class="eyebrow">Verified Sample Reviews</span>
          <h2 style="margin-bottom:1.25rem;">Customer Notes (${product.reviews.length})</h2>
          <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:1rem;">
            ${product.reviews
              .map(
                (r) => `
              <article style="background:var(--bg-surface);border:1px solid var(--border-hairline);border-radius:var(--radius-sm);padding:1.25rem;">
                <div style="display:flex;justify-content:space-between;font-size:0.8125rem;margin-bottom:0.5rem;">
                  <strong>${escapeHtml(r.author)}</strong>
                  <span class="muted">${escapeHtml(r.date)} · ${r.rating}/5 ★</span>
                </div>
                <p style="margin:0;font-size:0.9rem;">${escapeHtml(r.comment)}</p>
              </article>
            `,
              )
              .join('')}
          </div>
        </section>
      `
      : '';

  if (container) {
    container.innerHTML = `
      <nav class="breadcrumbs" aria-label="Breadcrumb">
        <a href="${pageUrl('index.html')}">Home</a>
        <span aria-hidden="true">/</span>
        <a href="${pageUrl(`products.html?category=${encodeURIComponent(product.category)}`)}">${escapeHtml(product.category)}</a>
        <span aria-hidden="true">/</span>
        <span>${escapeHtml(product.name)}</span>
      </nav>

      <div class="pdp-grid">
        <div class="pdp-gallery">
          <div class="pdp-main-image">
            <img id="pdp-main-img" src="${resolveAssetUrl(gallery[0])}" alt="${escapeHtml(product.name)}" referrerpolicy="no-referrer" />
          </div>
          <div class="pdp-thumbs" id="pdp-thumbs">
            ${gallery
              .map(
                (imgSrc, idx) => `
              <button type="button" class="pdp-thumb ${idx === 0 ? 'is-active' : ''}" data-src="${resolveAssetUrl(imgSrc)}" aria-label="View product angle ${idx + 1}">
                <img src="${resolveAssetUrl(imgSrc)}" alt="${escapeHtml(product.name)} preview ${idx + 1}" referrerpolicy="no-referrer" />
              </button>
            `,
              )
              .join('')}
          </div>
        </div>

        <div class="pdp-purchase-box">
          <div>
            <a href="${pageUrl(`products.html?brand=${encodeURIComponent(product.brand)}`)}" class="eyebrow" style="text-decoration:underline;">
              ${escapeHtml(product.brand)}
            </a>
            <h1 style="font-size:clamp(1.85rem,3vw,2.65rem);margin-bottom:0.5rem;">${escapeHtml(product.name)}</h1>
            <div class="muted" style="font-size:0.875rem;">
              ${escapeHtml(product.category)} · ${escapeHtml(product.subcategory)}
              ${product.rating ? ` · ${product.rating.toFixed(1)} ★` : ''}
            </div>
          </div>

          <div style="display:flex;align-items:baseline;gap:0.75rem;" class="tabular-nums">
            <span style="font-size:1.65rem;font-weight:600;">${formatCurrency(product.price)}</span>
            ${product.originalPrice && product.originalPrice > product.price ? `<span class="price-original" style="font-size:1rem;">${formatCurrency(product.originalPrice)}</span>` : ''}
            ${discount > 0 ? `<span class="price-discount" style="font-size:0.9rem;">Save ${discount}%</span>` : ''}
          </div>

          <p style="margin:0;">${escapeHtml(product.description)}</p>

          <div>
            <div style="font-size:0.8125rem;font-weight:600;margin-bottom:0.5rem;">
              Shade / Edition: <span id="pdp-selected-variant" class="muted" style="font-weight:500;">${escapeHtml(selectedVariant)}</span>
            </div>
            <div class="variant-list" id="pdp-variants">
              ${(product.variants || [])
                .map(
                  (v, idx) => `
                <button type="button" class="variant-btn ${idx === 0 ? 'is-active' : ''}" data-variant="${escapeHtml(v.name)}">
                  <span class="swatch-dot" style="background-color:${escapeHtml(v.hex || '#C5A059')}"></span>
                  <span>${escapeHtml(v.name)}</span>
                </button>
              `,
                )
                .join('')}
            </div>
          </div>

          <div style="display:flex;align-items:center;gap:1.25rem;flex-wrap:wrap;">
            <div class="qty-stepper" aria-label="Quantity selector">
              <button type="button" id="pdp-qty-dec" aria-label="Decrease quantity" ${outOfStock ? 'disabled' : ''}>−</button>
              <span id="pdp-qty-val">1</span>
              <button type="button" id="pdp-qty-inc" aria-label="Increase quantity" ${outOfStock ? 'disabled' : ''}>+</button>
            </div>
            <span style="font-size:0.85rem;font-weight:500;color:${outOfStock ? 'var(--state-error)' : 'var(--state-success)'};">
              ${outOfStock ? 'Currently out of stock' : `In stock (${product.stock} available)`}
            </span>
          </div>

          <div style="display:grid;grid-template-columns:1fr 1fr;gap:0.75rem;">
            <button type="button" id="pdp-add-cart" class="btn btn-primary" ${outOfStock ? 'disabled' : ''}>
              ${outOfStock ? 'Out of Stock' : 'Add to Cart'}
            </button>
            <button type="button" id="pdp-buy-now" class="btn btn-accent" ${outOfStock ? 'disabled' : ''}>
              Buy Now
            </button>
          </div>

          <button type="button" id="pdp-wishlist-btn" class="btn btn-secondary">
            ${wishlisted ? 'Saved in Wishlist' : 'Add to Wishlist'}
          </button>

          <div class="pdp-details-tabs">
            <div class="pdp-spec-block">
              <h3>Product Information</h3>
              <p class="muted" style="font-size:0.875rem;margin:0;">
                SKU: <span class="mono">${escapeHtml(product.id)}</span> · Cruelty-free formulation · Free shipping above ₹999.
              </p>
            </div>
            ${
              product.ingredients
                ? `
              <div class="pdp-spec-block">
                <h3>Key Ingredients</h3>
                <p class="muted" style="font-size:0.875rem;margin:0;">${escapeHtml(product.ingredients)}</p>
              </div>
            `
                : ''
            }
          </div>
        </div>
      </div>

      ${reviewsHtml}
    `;

    const mainImg = document.getElementById('pdp-main-img');
    attachImageFallback(mainImg, product);
    container.querySelectorAll('.pdp-thumb img').forEach((img) => attachImageFallback(img, product));

    container.querySelectorAll('.pdp-thumb').forEach((thumb) => {
      thumb.addEventListener('click', () => {
        container.querySelectorAll('.pdp-thumb').forEach((t) => t.classList.remove('is-active'));
        thumb.classList.add('is-active');
        if (mainImg) mainImg.src = thumb.dataset.src;
      });
    });

    const variantLabel = document.getElementById('pdp-selected-variant');
    container.querySelectorAll('.variant-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        container.querySelectorAll('.variant-btn').forEach((b) => b.classList.remove('is-active'));
        btn.classList.add('is-active');
        selectedVariant = btn.dataset.variant;
        if (variantLabel) variantLabel.textContent = selectedVariant;
      });
    });

    const qtyVal = document.getElementById('pdp-qty-val');
    document.getElementById('pdp-qty-dec')?.addEventListener('click', () => {
      quantity = Math.max(1, quantity - 1);
      if (qtyVal) qtyVal.textContent = String(quantity);
    });
    document.getElementById('pdp-qty-inc')?.addEventListener('click', () => {
      quantity = Math.min(product.stock, quantity + 1);
      if (qtyVal) qtyVal.textContent = String(quantity);
    });

    document.getElementById('pdp-add-cart')?.addEventListener('click', () => {
      const res = addToCart(product.id, quantity, selectedVariant);
      showToast(res.message, res.ok ? 'default' : 'error');
    });

    document.getElementById('pdp-buy-now')?.addEventListener('click', () => {
      const res = addToCart(product.id, quantity, selectedVariant);
      if (!res.ok) {
        showToast(res.message, 'error');
        return;
      }
      window.location.href = pageUrl('checkout.html');
    });

    const wishBtn = document.getElementById('pdp-wishlist-btn');
    wishBtn?.addEventListener('click', () => {
      const res = toggleWishlist(product.id);
      if (res.ok) {
        wishBtn.textContent = res.added ? 'Saved in Wishlist' : 'Add to Wishlist';
        showToast(res.message);
      }
    });
  }

  if (relatedGrid) {
    const related = getAllProducts()
      .filter((p) => p.category === product.category && p.id !== product.id)
      .slice(0, 4);
    renderProductGrid(relatedGrid, related);
  }
}

renderProductDetails();

window.addEventListener('pageshow', (e) => {
  if (e.persisted) renderProductDetails();
});

window.addEventListener('storage', (e) => {
  if (!e.key || e.key === STORAGE_KEYS.PRODUCTS || e.key === STORAGE_KEYS.GUEST_WISHLIST || e.key === STORAGE_KEYS.WISHLISTS_BY_USER) {
    renderProductDetails();
  }
});
