/**
 * AUVYRA Shared Header, Live Search Suggestions & Mobile Navigation (320px+ Optimized)
 */

import { getCurrentUser } from '../utils/auth.js';
import { getCartCount } from '../utils/cart.js';
import { getWishlistCount } from '../utils/wishlist.js';
import { getAllProducts } from '../data/products.js';
import { pageUrl, resolveAssetUrl, escapeHtml, formatCurrency, attachImageFallback } from '../utils/helpers.js';
import { getStorageData, setStorageData, STORAGE_KEYS } from '../utils/storage.js';
import { showToast } from '../utils/notifications.js';

export function initHeader(activePage = '') {
  const mount = document.getElementById('site-header-mount');
  if (!mount) return;

  const user = getCurrentUser();
  const cartCount = getCartCount();
  const wishlistCount = getWishlistCount();
  const accountHref = user ? pageUrl('account.html') : pageUrl('login.html');
  const accountLabel = user ? user.fullName.split(' ')[0] : 'Account';
  const dismissedAnnouncement = getStorageData(STORAGE_KEYS.ANNOUNCEMENT_DISMISSED, false, true);

  const navItems = [
    { key: 'home', label: 'Home', href: pageUrl('index.html') },
    { key: 'shop', label: 'Shop', href: pageUrl('products.html') },
    { key: 'categories', label: 'Categories', href: pageUrl('categories.html') },
    { key: 'brands', label: 'Brands', href: pageUrl('brands.html') },
    { key: 'offers', label: 'Offers', href: pageUrl('offers.html') },
  ];

  const announcementHtml = dismissedAnnouncement
    ? ''
    : `
      <div class="announcement-bar" id="gc-announcement">
        <span>Free shipping above ₹999 · Code <strong>GLOW15</strong> for 15% off orders ₹1,200+ <a href="${pageUrl('offers.html')}">View Offers</a></span>
        <button type="button" class="announcement-close" id="gc-announcement-close" aria-label="Dismiss announcement">×</button>
      </div>
    `;

  mount.innerHTML = `
    ${announcementHtml}
    <header class="site-header">
      <div class="container header-inner">
        <div class="header-left">
          <button type="button" class="mobile-menu-toggle" id="gc-mobile-menu-btn" aria-label="Open navigation menu" aria-expanded="false">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></svg>
          </button>
          <a href="${pageUrl('index.html')}" class="brand-wordmark">AUVYRA</a>
        </div>

        <nav class="desktop-nav" aria-label="Primary navigation">
          ${navItems
            .map(
              (item) =>
                `<a href="${item.href}" class="nav-link ${activePage === item.key ? 'is-active' : ''}">${item.label}</a>`,
            )
            .join('')}
        </nav>

        <div class="header-actions">
          <div class="header-search-wrap" id="gc-header-search-wrap">
            <form class="header-search-form" id="gc-header-search-form" action="${pageUrl('search.html')}" method="get" role="search">
              <label for="gc-header-search-input" class="sr-only">Search products and brands</label>
              <input
                type="search"
                id="gc-header-search-input"
                name="q"
                class="header-search-input"
                placeholder="Search serum, lipstick, brand..."
                autocomplete="off"
              />
              <button type="submit" class="header-search-btn" aria-label="Search">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
              </button>
            </form>
            <div class="search-suggestions" id="gc-search-suggestions" role="listbox" aria-label="Search suggestions"></div>
          </div>

          <a href="${accountHref}" class="icon-action" id="gc-header-account-link" aria-label="Customer account">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
            <span class="icon-label" id="gc-header-account-label">${escapeHtml(accountLabel)}</span>
          </a>

          <a href="${pageUrl('wishlist.html')}" class="icon-action" aria-label="Wishlist">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>
            <span class="icon-label">Wishlist</span>
            <span class="icon-count" id="gc-wishlist-count">${wishlistCount}</span>
          </a>

          <a href="${pageUrl('cart.html')}" class="icon-action" aria-label="Shopping Bag">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>
            <span class="icon-label">Bag</span>
            <span class="icon-count" id="gc-cart-count">${cartCount}</span>
          </a>
        </div>
      </div>
    </header>

    <div class="mobile-search-bar" aria-label="Mobile quick search">
      <div class="container">
        <div class="mobile-search-wrap" id="gc-mobile-bar-search-wrap">
          <form class="header-search-form" action="${pageUrl('search.html')}" method="get" role="search">
            <label for="gc-mobile-bar-search-input" class="sr-only">Search AUVYRA beauty catalog</label>
            <input
              type="search"
              id="gc-mobile-bar-search-input"
              name="q"
              class="header-search-input"
              placeholder="Search lipsticks, serums, sunscreen..."
              autocomplete="off"
            />
            <button type="submit" class="header-search-btn" aria-label="Search">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
            </button>
          </form>
          <div class="search-suggestions" id="gc-mobile-bar-search-suggestions" role="listbox" aria-label="Mobile search suggestions"></div>
        </div>
      </div>
    </div>

    <div class="mobile-drawer" id="gc-mobile-drawer" aria-hidden="true">
      <div class="mobile-drawer-backdrop" id="gc-drawer-backdrop"></div>
      <div class="mobile-drawer-panel" role="dialog" aria-label="Mobile menu">
        <div style="display:flex;align-items:center;justify-content:space-between;">
          <a href="${pageUrl('index.html')}" class="brand-wordmark">AUVYRA</a>
          <button type="button" class="btn btn-sm btn-subtle" id="gc-drawer-close" aria-label="Close menu">Close</button>
        </div>
        <form action="${pageUrl('search.html')}" method="get" class="header-search-form">
          <label for="gc-mobile-search-input" class="sr-only">Search catalog</label>
          <input type="search" id="gc-mobile-search-input" name="q" class="header-search-input" placeholder="Search products..." />
          <button type="submit" class="header-search-btn" aria-label="Search">Go</button>
        </form>
        <nav class="mobile-drawer-links" aria-label="Mobile primary navigation">
          <a href="${pageUrl('index.html')}">Home</a>
          <a href="${pageUrl('products.html')}">Shop All Products</a>
          <a href="${pageUrl('categories.html')}">Categories</a>
          <a href="${pageUrl('brands.html')}">Brands</a>
          <a href="${pageUrl('offers.html')}">Special Offers</a>
          <a href="${pageUrl('beauty-studio.html')}">Virtual Beauty Studio</a>
          <a href="${pageUrl('visual-search.html')}">Visual Search Demo</a>
          <a href="${accountHref}">${user ? 'My Account' : 'Sign In / Register'}</a>
          <a href="${pageUrl('wishlist.html')}">Wishlist (${wishlistCount})</a>
          <a href="${pageUrl('cart.html')}">Shopping Bag (${cartCount})</a>
        </nav>
      </div>
    </div>

    <nav class="mobile-bottom-nav" aria-label="Mobile quick navigation">
      <a href="${pageUrl('index.html')}" class="mobile-bottom-link ${activePage === 'home' ? 'is-active' : ''}">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/></svg>
        <span>Home</span>
      </a>
      <a href="${pageUrl('categories.html')}" class="mobile-bottom-link ${activePage === 'categories' ? 'is-active' : ''}">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/></svg>
        <span>Categories</span>
      </a>
      <a href="${pageUrl('search.html')}" class="mobile-bottom-link ${activePage === 'search' ? 'is-active' : ''}">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
        <span>Search</span>
      </a>
      <a href="${pageUrl('wishlist.html')}" class="mobile-bottom-link ${activePage === 'wishlist' ? 'is-active' : ''}">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>
        <span>Wishlist</span>
      </a>
      <a href="${accountHref}" class="mobile-bottom-link ${activePage === 'account' ? 'is-active' : ''}">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
        <span>Account</span>
      </a>
    </nav>
  `;

  // Logout confirmation notice if redirected with ?loggedOut=1
  const params = new URLSearchParams(window.location.search);
  if (params.get('loggedOut') === '1') {
    showToast('You have signed out cleanly. Your saved profile and bag remain safe.');
    params.delete('loggedOut');
    const cleanQuery = params.toString();
    const nextUrl = `${window.location.pathname}${cleanQuery ? `?${cleanQuery}` : ''}`;
    window.history.replaceState({}, '', nextUrl);
  }

  // Announcement dismiss
  const closeAnnBtn = document.getElementById('gc-announcement-close');
  if (closeAnnBtn) {
    closeAnnBtn.addEventListener('click', () => {
      setStorageData(STORAGE_KEYS.ANNOUNCEMENT_DISMISSED, true, true);
      const bar = document.getElementById('gc-announcement');
      if (bar) bar.remove();
    });
  }

  // Mobile drawer handlers
  const drawer = document.getElementById('gc-mobile-drawer');
  const openBtn = document.getElementById('gc-mobile-menu-btn');
  const closeBtn = document.getElementById('gc-drawer-close');
  const backdrop = document.getElementById('gc-drawer-backdrop');

  const toggleDrawer = (open) => {
    if (!drawer) return;
    drawer.classList.toggle('is-open', open);
    drawer.setAttribute('aria-hidden', String(!open));
    if (openBtn) openBtn.setAttribute('aria-expanded', String(open));
  };

  if (openBtn) openBtn.addEventListener('click', () => toggleDrawer(true));
  if (closeBtn) closeBtn.addEventListener('click', () => toggleDrawer(false));
  if (backdrop) backdrop.addEventListener('click', () => toggleDrawer(false));

  // Search suggestions for desktop & mobile bar
  setupSearchSuggestions('gc-header-search-input', 'gc-search-suggestions', 'gc-header-search-wrap');
  setupSearchSuggestions('gc-mobile-bar-search-input', 'gc-mobile-bar-search-suggestions', 'gc-mobile-bar-search-wrap');

  const pulseBadge = (el) => {
    if (!el) return;
    el.classList.remove('is-popping');
    void el.offsetWidth;
    el.classList.add('is-popping');
  };

  // Live header counters sync
  const syncHeaderCounts = (ev) => {
    const cartEl = document.getElementById('gc-cart-count');
    const wishEl = document.getElementById('gc-wishlist-count');
    const accLink = document.getElementById('gc-header-account-link');
    const accLabel = document.getElementById('gc-header-account-label');
    if (cartEl) {
      cartEl.textContent = String(getCartCount());
      if (ev?.type === 'glowcart:cart-updated') pulseBadge(cartEl);
    }
    if (wishEl) {
      wishEl.textContent = String(getWishlistCount());
      if (ev?.type === 'glowcart:wishlist-updated') pulseBadge(wishEl);
    }
    const freshUser = getCurrentUser();
    if (accLink) accLink.href = freshUser ? pageUrl('account.html') : pageUrl('login.html');
    if (accLabel) accLabel.textContent = freshUser ? freshUser.fullName.split(' ')[0] : 'Account';
  };

  window.addEventListener('glowcart:cart-updated', syncHeaderCounts);
  window.addEventListener('glowcart:wishlist-updated', syncHeaderCounts);
  window.addEventListener('glowcart:auth-updated', syncHeaderCounts);
}

function setupSearchSuggestions(inputId, boxId, wrapId) {
  const input = document.getElementById(inputId);
  const box = document.getElementById(boxId);
  const wrap = document.getElementById(wrapId);
  if (!input || !box || !wrap) return;

  const renderSuggestions = (query) => {
    const q = query.trim().toLowerCase();
    if (q.length < 1) {
      box.classList.remove('is-open');
      box.innerHTML = '';
      return;
    }

    const products = getAllProducts();
    const matches = products
      .filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.brand.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q) ||
          p.subcategory.toLowerCase().includes(q),
      )
      .slice(0, 6);

    if (matches.length === 0) {
      box.innerHTML = `<div class="suggestion-item"><span class="muted">No instant matches — press Enter to search catalog</span></div>`;
      box.classList.add('is-open');
      return;
    }

    box.innerHTML = '';
    matches.forEach((prod) => {
      const a = document.createElement('a');
      a.className = 'suggestion-item';
      a.href = `${pageUrl('product-details.html')}?id=${encodeURIComponent(prod.id)}`;

      const img = document.createElement('img');
      img.className = 'suggestion-thumb';
      img.src = resolveAssetUrl(prod.image);
      img.alt = prod.name;
      img.loading = 'lazy';
      img.referrerPolicy = 'no-referrer';
      attachImageFallback(img, prod);

      const meta = document.createElement('div');
      meta.className = 'suggestion-meta';
      meta.innerHTML = `
        <div class="suggestion-name">${escapeHtml(prod.name)}</div>
        <div class="suggestion-sub">${escapeHtml(prod.brand)} · ${formatCurrency(prod.price)}</div>
      `;

      a.appendChild(img);
      a.appendChild(meta);
      box.appendChild(a);
    });

    const viewAll = document.createElement('a');
    viewAll.className = 'suggestion-item';
    viewAll.href = `${pageUrl('search.html')}?q=${encodeURIComponent(query.trim())}`;
    viewAll.innerHTML = `<strong style="font-size:0.8125rem;">View all results for "${escapeHtml(query.trim())}" →</strong>`;
    box.appendChild(viewAll);
    box.classList.add('is-open');
  };

  input.addEventListener('input', (e) => renderSuggestions(e.target.value));
  input.addEventListener('focus', (e) => {
    if (e.target.value.trim()) renderSuggestions(e.target.value);
  });

  document.addEventListener('click', (e) => {
    if (!wrap.contains(e.target)) {
      box.classList.remove('is-open');
    }
  });
}
