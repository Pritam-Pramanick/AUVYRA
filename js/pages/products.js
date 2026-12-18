/**
 * AUVYRA Catalog Listing, Filtering, Sorting & Pagination Controller
 * Shared across products.html and search.html with URL query synchronization.
 */

import { initHeader } from '../components/header.js';
import { initFooter } from '../components/footer.js';
import { renderProductGrid } from '../components/product-card.js';
import { getAllProducts, CATEGORIES, BRANDS } from '../data/products.js';
import { STORAGE_KEYS } from '../utils/storage.js';
import { escapeHtml } from '../utils/helpers.js';

export function initCatalogPage({ mode = 'products' } = {}) {
  initHeader(mode === 'search' ? 'search' : 'shop');
  initFooter();

  const state = {
    q: '',
    category: 'All',
    brand: 'All',
    priceRange: 'all',
    tag: '',
    discountOnly: false,
    inStockOnly: false,
    sort: 'featured',
    page: 1,
  };

  function readStateFromUrl() {
    const params = new URLSearchParams(window.location.search);
    state.q = params.get('q') || '';
    state.category = params.get('category') || 'All';
    state.brand = params.get('brand') || 'All';
    state.priceRange = params.get('price') || 'all';
    state.tag = params.get('tag') || '';
    state.discountOnly = params.get('discount') === '1';
    state.inStockOnly = params.get('inStock') === '1';
    const rawSort = params.get('sort') || 'featured';
    const allowedSorts = new Set(['featured', 'popularity', 'rating', 'price-asc', 'price-desc', 'discount']);
    state.sort = allowedSorts.has(rawSort) ? rawSort : 'featured';
    state.page = Math.max(1, parseInt(params.get('page') || '1', 10) || 1);
  }

  readStateFromUrl();

  const perPage = 12;

  const searchInput = document.getElementById('catalog-search-input');
  const categoryListEl = document.getElementById('filter-category-list');
  const brandListEl = document.getElementById('filter-brand-list');
  const priceListEl = document.getElementById('filter-price-list');
  const newCheck = document.getElementById('filter-new-only');
  const discountCheck = document.getElementById('filter-discount-only');
  const stockCheck = document.getElementById('filter-instock-only');
  const sortSelect = document.getElementById('catalog-sort-select');
  const clearBtn = document.getElementById('clear-filters-btn');
  const countEl = document.getElementById('catalog-result-count');
  const activeSummaryEl = document.getElementById('catalog-active-heading');
  const gridEl = document.getElementById('catalog-products-grid');
  const paginationEl = document.getElementById('catalog-pagination');
  const toolbarEl = document.querySelector('.catalog-toolbar');

  function syncUrl(pushHistory = false) {
    const next = new URLSearchParams();
    if (state.q.trim()) next.set('q', state.q.trim());
    if (state.category !== 'All') next.set('category', state.category);
    if (state.brand !== 'All') next.set('brand', state.brand);
    if (state.priceRange !== 'all') next.set('price', state.priceRange);
    if (state.tag) next.set('tag', state.tag);
    if (state.discountOnly) next.set('discount', '1');
    if (state.inStockOnly) next.set('inStock', '1');
    if (state.sort !== 'featured') next.set('sort', state.sort);
    if (state.page > 1) next.set('page', String(state.page));

    const queryString = next.toString();
    const targetUrl = `${window.location.pathname}${queryString ? `?${queryString}` : ''}`;
    const currentUrl = `${window.location.pathname}${window.location.search}`;

    if (targetUrl === currentUrl) return;
    try {
      if (pushHistory) {
        window.history.pushState({}, '', targetUrl);
      } else {
        window.history.replaceState({}, '', targetUrl);
      }
    } catch {
      // Fallback safely when history API is restricted on some file:// viewers
    }
  }

  function scrollCatalogIntoView(modeTarget = 'results') {
    const prefersReduced =
      window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const behavior = prefersReduced ? 'auto' : 'smooth';

    if (modeTarget === 'top') {
      window.scrollTo({ top: 0, behavior });
      return;
    }

    // On mobile/tablet stacked layout, scroll smoothly to the results toolbar;
    // on desktop sticky-sidebar layout, scroll to the top of the catalog if scrolled down.
    if (window.innerWidth <= 860 && toolbarEl) {
      const rect = toolbarEl.getBoundingClientRect();
      const targetY = Math.max(0, window.scrollY + rect.top - 84);
      window.scrollTo({ top: targetY, behavior });
    } else if (window.scrollY > 120) {
      window.scrollTo({ top: 0, behavior });
    }
  }

  function renderFilterSidebar(allProducts) {
    if (categoryListEl) {
      const cats = ['All', ...CATEGORIES.map((c) => c.id)];
      categoryListEl.innerHTML = cats
        .map((cat) => {
          const cnt =
            cat === 'All'
              ? allProducts.length
              : allProducts.filter((p) => p.category === cat).length;
          return `
            <button type="button" class="filter-btn ${state.category === cat ? 'is-active' : ''}" data-cat="${escapeHtml(cat)}">
              <span>${escapeHtml(cat)}</span>
              <span class="muted tabular-nums">${cnt}</span>
            </button>
          `;
        })
        .join('');

      categoryListEl.querySelectorAll('button').forEach((btn) => {
        btn.addEventListener('click', () => {
          state.category = btn.dataset.cat || 'All';
          state.page = 1;
          applyAndRender({ pushHistory: true, scrollTarget: 'results' });
        });
      });
    }

    if (brandListEl) {
      const brands = ['All', ...BRANDS.map((b) => b.name)];
      brandListEl.innerHTML = brands
        .map((b) => {
          const cnt =
            b === 'All'
              ? allProducts.length
              : allProducts.filter((p) => p.brand === b).length;
          return `
            <button type="button" class="filter-btn ${state.brand === b ? 'is-active' : ''}" data-brand="${escapeHtml(b)}">
              <span>${escapeHtml(b)}</span>
              <span class="muted tabular-nums">${cnt}</span>
            </button>
          `;
        })
        .join('');

      brandListEl.querySelectorAll('button').forEach((btn) => {
        btn.addEventListener('click', () => {
          state.brand = btn.dataset.brand || 'All';
          state.page = 1;
          applyAndRender({ pushHistory: true, scrollTarget: 'results' });
        });
      });
    }

    if (priceListEl) {
      const ranges = [
        { id: 'all', label: 'All Prices' },
        { id: 'under-1000', label: 'Under ₹1,000' },
        { id: '1000-2000', label: '₹1,000 – ₹2,000' },
        { id: 'above-2000', label: 'Above ₹2,000' },
      ];
      priceListEl.innerHTML = ranges
        .map(
          (r) => `
          <button type="button" class="filter-btn ${state.priceRange === r.id ? 'is-active' : ''}" data-price="${r.id}">
            <span>${r.label}</span>
          </button>
        `,
        )
        .join('');

      priceListEl.querySelectorAll('button').forEach((btn) => {
        btn.addEventListener('click', () => {
          state.priceRange = btn.dataset.price || 'all';
          state.page = 1;
          applyAndRender({ pushHistory: true, scrollTarget: 'results' });
        });
      });
    }

    if (searchInput && document.activeElement !== searchInput) {
      searchInput.value = state.q;
    }
    if (newCheck) newCheck.checked = state.tag === 'new';
    if (discountCheck) discountCheck.checked = state.discountOnly;
    if (stockCheck) stockCheck.checked = state.inStockOnly;
    if (sortSelect) sortSelect.value = state.sort;
  }

  function filterAndSort(allProducts) {
    const q = state.q.trim().toLowerCase();

    let list = allProducts.filter((p) => {
      if (q) {
        const hay = `${p.name} ${p.brand} ${p.category} ${p.subcategory} ${p.description}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      if (state.category !== 'All' && p.category !== state.category) return false;
      if (state.brand !== 'All' && p.brand !== state.brand) return false;
      if (state.tag === 'new' && !(p.tags || []).includes('new')) return false;
      if (state.tag === 'bestseller' && !(p.tags || []).includes('bestseller')) return false;
      if (state.tag === 'trending' && !(p.tags || []).includes('trending')) return false;
      if (state.discountOnly && !(p.originalPrice && p.originalPrice > p.price)) return false;
      if (state.inStockOnly && p.stock <= 0) return false;

      if (state.priceRange === 'under-1000' && p.price >= 1000) return false;
      if (state.priceRange === '1000-2000' && (p.price < 1000 || p.price > 2000)) return false;
      if (state.priceRange === 'above-2000' && p.price <= 2000) return false;

      return true;
    });

    if (state.sort === 'price-asc') {
      list = [...list].sort((a, b) => a.price - b.price);
    } else if (state.sort === 'price-desc') {
      list = [...list].sort((a, b) => b.price - a.price);
    } else if (state.sort === 'popularity') {
      list = [...list].sort((a, b) => (b.popularity || 0) - (a.popularity || 0));
    } else if (state.sort === 'rating') {
      list = [...list].sort((a, b) => (b.rating || 0) - (a.rating || 0));
    } else if (state.sort === 'discount') {
      list = [...list].sort((a, b) => {
        const dA = a.originalPrice ? (a.originalPrice - a.price) / a.originalPrice : 0;
        const dB = b.originalPrice ? (b.originalPrice - b.price) / b.originalPrice : 0;
        return dB - dA;
      });
    }

    return list;
  }

  function applyAndRender({ pushHistory = false, scrollTarget = null, skipUrlSync = false } = {}) {
    const allProducts = getAllProducts();
    renderFilterSidebar(allProducts);

    const filtered = filterAndSort(allProducts);
    const totalPages = Math.max(1, Math.ceil(filtered.length / perPage));
    if (state.page > totalPages) state.page = totalPages;

    if (!skipUrlSync) {
      syncUrl(pushHistory);
    }

    const start = (state.page - 1) * perPage;
    const paged = filtered.slice(start, start + perPage);

    if (activeSummaryEl) {
      if (mode === 'search' && state.q.trim()) {
        activeSummaryEl.textContent = `Search Results for "${state.q.trim()}"`;
      } else if (state.brand !== 'All') {
        activeSummaryEl.textContent = state.brand;
      } else if (state.category !== 'All') {
        activeSummaryEl.textContent = state.category;
      } else if (state.tag === 'new') {
        activeSummaryEl.textContent = 'New Arrivals';
      } else if (state.tag === 'bestseller') {
        activeSummaryEl.textContent = 'Bestsellers';
      } else if (state.tag === 'trending') {
        activeSummaryEl.textContent = 'Trending Formulations';
      } else {
        activeSummaryEl.textContent = mode === 'search' ? 'Search the Collection' : 'All Beauty & Cosmetics';
      }
    }

    if (countEl) {
      countEl.textContent = `Showing ${filtered.length} product${filtered.length === 1 ? '' : 's'}`;
    }

    renderProductGrid(
      gridEl,
      paged,
      state.q
        ? `No products matched "${state.q}". Try clearing filters or searching another term.`
        : 'No products matched your selected filters.',
    );

    if (paginationEl) {
      if (totalPages <= 1) {
        paginationEl.innerHTML = '';
      } else {
        let btns = '';
        for (let i = 1; i <= totalPages; i += 1) {
          btns += `<button type="button" class="page-btn ${i === state.page ? 'is-active' : ''}" data-page="${i}">${i}</button>`;
        }
        paginationEl.innerHTML = btns;
        paginationEl.querySelectorAll('button').forEach((b) => {
          b.addEventListener('click', () => {
            state.page = parseInt(b.dataset.page || '1', 10);
            applyAndRender({ pushHistory: true, scrollTarget: 'top' });
          });
        });
      }
    }

    if (scrollTarget) {
      scrollCatalogIntoView(scrollTarget);
    }
  }

  // Event bindings
  const catalogSearchForm = document.getElementById('catalog-search-form');
  if (catalogSearchForm && searchInput) {
    catalogSearchForm.addEventListener('submit', (e) => {
      e.preventDefault();
      state.q = searchInput.value;
      state.page = 1;
      applyAndRender({ pushHistory: true, scrollTarget: 'results' });
    });
    searchInput.addEventListener('input', () => {
      state.q = searchInput.value;
      state.page = 1;
      applyAndRender({ pushHistory: false });
    });
  }

  if (newCheck) {
    newCheck.addEventListener('change', () => {
      state.tag = newCheck.checked ? 'new' : '';
      state.page = 1;
      applyAndRender({ pushHistory: true, scrollTarget: 'results' });
    });
  }
  if (discountCheck) {
    discountCheck.addEventListener('change', () => {
      state.discountOnly = discountCheck.checked;
      state.page = 1;
      applyAndRender({ pushHistory: true, scrollTarget: 'results' });
    });
  }
  if (stockCheck) {
    stockCheck.addEventListener('change', () => {
      state.inStockOnly = stockCheck.checked;
      state.page = 1;
      applyAndRender({ pushHistory: true, scrollTarget: 'results' });
    });
  }
  if (sortSelect) {
    sortSelect.addEventListener('change', () => {
      state.sort = sortSelect.value;
      state.page = 1;
      applyAndRender({ pushHistory: true, scrollTarget: 'results' });
    });
  }
  if (clearBtn) {
    clearBtn.addEventListener('click', () => {
      state.q = '';
      state.category = 'All';
      state.brand = 'All';
      state.priceRange = 'all';
      state.tag = '';
      state.discountOnly = false;
      state.inStockOnly = false;
      state.sort = 'featured';
      state.page = 1;
      applyAndRender({ pushHistory: true, scrollTarget: 'top' });
    });
  }

  window.addEventListener('popstate', () => {
    readStateFromUrl();
    applyAndRender({ skipUrlSync: true, scrollTarget: 'top' });
  });

  window.addEventListener('pageshow', (e) => {
    if (e.persisted) {
      readStateFromUrl();
      applyAndRender({ skipUrlSync: true });
    }
  });

  window.addEventListener('storage', (e) => {
    if (!e.key || e.key === STORAGE_KEYS.PRODUCTS || e.key === STORAGE_KEYS.GUEST_WISHLIST || e.key === STORAGE_KEYS.WISHLISTS_BY_USER) {
      applyAndRender({ skipUrlSync: true });
    }
  });

  applyAndRender({ skipUrlSync: true });
}

if (document.body.dataset.page === 'products') {
  initCatalogPage({ mode: 'products' });
}
