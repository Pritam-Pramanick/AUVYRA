/**
 * AUVYRA Homepage Controller (index.html)
 * Coordinates Multi-Slide Hero, Categories, 7 Horizontal Product Carousels,
 * Recommended Grid, All Partner Brands, and Lightweight Scroll Reveal.
 */

import { initHeader } from '../components/header.js';
import { initFooter } from '../components/footer.js';
import { renderProductGrid } from '../components/product-card.js';
import { renderProductCarousel } from '../components/product-carousel.js';
import { getAllProducts, CATEGORIES, BRANDS } from '../data/products.js';
import {
  pageUrl,
  resolveAssetUrl,
  escapeHtml,
  attachImageFallback,
  calcDiscountPercent,
} from '../utils/helpers.js';

initHeader('home');
initFooter();

const products = getAllProducts();

// Section 1: Multi-Slide Hero Banner
initHeroSlider();

// Section 2: Shop by Category (All 6 Categories)
const catGrid = document.getElementById('home-category-grid');
if (catGrid) {
  catGrid.innerHTML = CATEGORIES.map((cat) => {
    const count = products.filter((p) => p.category === cat.id).length;
    return `
      <a href="${pageUrl(`products.html?category=${encodeURIComponent(cat.id)}`)}" class="category-card">
        <div class="category-card-img">
          <img src="${resolveAssetUrl(cat.image)}" alt="${escapeHtml(cat.name)} collection" loading="lazy" decoding="async" referrerpolicy="no-referrer" />
        </div>
        <div class="category-card-body">
          <div class="category-card-title">${escapeHtml(cat.name)}</div>
          <div class="category-card-count">${count} curated essentials</div>
        </div>
      </a>
    `;
  }).join('');

  catGrid.querySelectorAll('img').forEach((img, idx) => {
    attachImageFallback(img, {
      name: CATEGORIES[idx]?.name,
      brand: 'AUVYRA',
      category: CATEGORIES[idx]?.id,
    });
  });
}

// Section 3: Trending Products Carousel
const trending = products
  .filter((p) => p.tags && p.tags.includes('trending'))
  .sort((a, b) => (b.popularity || 0) - (a.popularity || 0))
  .slice(0, 10);

renderProductCarousel(document.getElementById('home-trending-carousel'), {
  eyebrow: 'Most Explored',
  title: 'Trending Products',
  description: 'Editor-tested formulations gaining momentum this season.',
  viewAllHref: 'products.html?tag=trending',
  viewAllLabel: 'View All Trending',
  products: trending,
});

// Section 4: Best Sellers Carousel
const bestsellers = products
  .filter((p) => p.tags && p.tags.includes('bestseller'))
  .sort((a, b) => (b.popularity || 0) - (a.popularity || 0))
  .slice(0, 10);

renderProductCarousel(document.getElementById('home-bestsellers-carousel'), {
  eyebrow: 'Customer Favourites',
  title: 'Best Sellers',
  description: 'Highly rated signature essentials loved across skin tones and routines.',
  viewAllHref: 'products.html?tag=bestseller',
  viewAllLabel: 'View All Bestsellers',
  products: bestsellers,
  cardOptions: { badgeOverride: 'Bestseller' },
});

// Section 5: New Arrivals Carousel
const newArrivals = products
  .filter((p) => p.tags && p.tags.includes('new'))
  .slice(0, 10);

renderProductCarousel(document.getElementById('home-new-arrivals-carousel'), {
  eyebrow: 'Fresh Releases',
  title: 'New Arrivals',
  description: 'Recently bottled lip tints, calming barriers, and cold-pressed rituals.',
  viewAllHref: 'products.html?tag=new',
  viewAllLabel: 'View All New Arrivals',
  products: newArrivals,
  cardOptions: { badgeOverride: 'New' },
});

// Section 6: Today's Best Deals Carousel
const bestDeals = products
  .filter((p) => p.originalPrice && p.originalPrice > p.price)
  .sort(
    (a, b) =>
      calcDiscountPercent(b.price, b.originalPrice) - calcDiscountPercent(a.price, a.originalPrice),
  )
  .slice(0, 10);

renderProductCarousel(document.getElementById('home-deals-carousel'), {
  eyebrow: 'Limited Seasonal Offers',
  title: "Today's Best Deals",
  description: 'Special pricing on studio lipsticks, clinical serums, and gift-ready sets.',
  viewAllHref: 'offers.html',
  viewAllLabel: 'View All Deals',
  products: bestDeals,
  cardOptions: { badgeOverride: 'SALE' },
});

// Section 7: Makeup Collection Carousel
const makeupCollection = products.filter((p) => p.category === 'Makeup').slice(0, 10);

renderProductCarousel(document.getElementById('home-makeup-carousel'), {
  eyebrow: 'Colour & Complexion',
  title: 'Makeup Collection',
  description: 'Lipstick, serum foundation, concealer, mascara, eyeliner, blush, and eyeshadow.',
  viewAllHref: 'products.html?category=Makeup',
  viewAllLabel: 'View All Makeup',
  products: makeupCollection,
});

// Section 8: Skincare Collection Carousel
const skincareCollection = products.filter((p) => p.category === 'Skincare').slice(0, 10);

renderProductCarousel(document.getElementById('home-skincare-carousel'), {
  eyebrow: 'Barrier & Radiance',
  title: 'Skincare Collection',
  description: 'Gentle face washes, stabilized serums, ceramide moisturizers, SPF, toners, and masks.',
  viewAllHref: 'products.html?category=Skincare',
  viewAllLabel: 'View All Skincare',
  products: skincareCollection,
});

// Section 9: Haircare Collection Carousel
const haircareCollection = products.filter((p) => p.category === 'Haircare');

renderProductCarousel(document.getElementById('home-haircare-carousel'), {
  eyebrow: 'Scalp & Strand Rituals',
  title: 'Haircare Collection',
  description: 'Sulfate-free shampoos, conditioners, cold-pressed oils, serums, and repair masks.',
  viewAllHref: 'products.html?category=Haircare',
  viewAllLabel: 'View All Haircare',
  products: haircareCollection,
});

// Section 10: Recommended Products Grid (Cross-Category Discovery)
const priorityIds = new Set(
  products
    .filter((p) => ['Fragrance', 'Bath & Body', 'Beauty Tools'].includes(p.category))
    .map((p) => p.id),
);
const recommended = [
  ...products.filter((p) => priorityIds.has(p.id)),
  ...products
    .filter((p) => !priorityIds.has(p.id))
    .sort((a, b) => (b.rating || 0) - (a.rating || 0)),
].slice(0, 10);

renderProductGrid(document.getElementById('home-recommended-grid'), recommended);

// Section 11: Premium Brands (All 6 Partner Houses)
const brandGrid = document.getElementById('home-brands-grid');
if (brandGrid) {
  brandGrid.innerHTML = BRANDS.map((brand) => {
    const count = products.filter((p) => p.brand === brand.name).length;
    const initials = brand.name
      .split(' ')
      .map((part) => part[0])
      .join('')
      .slice(0, 2)
      .toUpperCase();
    return `
      <a href="${pageUrl(`products.html?brand=${encodeURIComponent(brand.name)}`)}" class="brand-card">
        <div>
          <div class="brand-card-top">
            <span class="brand-monogram" aria-hidden="true">${escapeHtml(initials)}</span>
            <span class="eyebrow" style="margin:0;">${escapeHtml(brand.origin)}</span>
          </div>
          <h3 style="margin-bottom:0.4rem;">${escapeHtml(brand.name)}</h3>
          <p class="muted" style="font-size:0.875rem;margin:0;">${escapeHtml(brand.focus)}</p>
        </div>
        <span class="brand-card-cta">Explore ${count} products →</span>
      </a>
    `;
  }).join('');
}

// Lightweight Below-the-Fold Scroll Reveal
initScrollReveal();

function initHeroSlider() {
  const slider = document.getElementById('home-hero-slider');
  const slides = slider ? Array.from(slider.querySelectorAll('.hero-slide')) : [];
  const dots = slider ? Array.from(slider.querySelectorAll('.hero-dot')) : [];
  const prevBtn = document.getElementById('hero-prev-btn');
  const nextBtn = document.getElementById('hero-next-btn');

  if (!slider || slides.length <= 1) return;

  let current = 0;
  let autoTimer = null;
  let touchStartX = 0;
  let touchStartY = 0;

  const prefersReduced =
    window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function goToSlide(index) {
    current = (index + slides.length) % slides.length;
    slides.forEach((slide, idx) => {
      const active = idx === current;
      slide.classList.toggle('is-active', active);
      slide.setAttribute('aria-hidden', String(!active));
    });
    dots.forEach((dot, idx) => {
      const active = idx === current;
      dot.classList.toggle('is-active', active);
      dot.setAttribute('aria-selected', String(active));
    });
  }

  function startAuto() {
    if (prefersReduced || autoTimer) return;
    autoTimer = window.setInterval(() => goToSlide(current + 1), 5800);
  }

  function stopAuto() {
    if (autoTimer) {
      window.clearInterval(autoTimer);
      autoTimer = null;
    }
  }

  prevBtn?.addEventListener('click', () => {
    stopAuto();
    goToSlide(current - 1);
  });

  nextBtn?.addEventListener('click', () => {
    stopAuto();
    goToSlide(current + 1);
  });

  dots.forEach((dot) => {
    dot.addEventListener('click', () => {
      stopAuto();
      const idx = parseInt(dot.dataset.slideTo || '0', 10);
      goToSlide(idx);
    });
  });

  slider.addEventListener('mouseenter', stopAuto, { passive: true });
  slider.addEventListener('mouseleave', startAuto, { passive: true });
  slider.addEventListener('focusin', stopAuto);
  slider.addEventListener('focusout', startAuto);

  slider.addEventListener(
    'touchstart',
    (e) => {
      if (e.touches && e.touches[0]) {
        touchStartX = e.touches[0].clientX;
        touchStartY = e.touches[0].clientY;
        stopAuto();
      }
    },
    { passive: true },
  );

  slider.addEventListener(
    'touchend',
    (e) => {
      if (!e.changedTouches || !e.changedTouches[0]) return;
      const dx = e.changedTouches[0].clientX - touchStartX;
      const dy = e.changedTouches[0].clientY - touchStartY;
      if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy)) {
        goToSlide(dx < 0 ? current + 1 : current - 1);
      }
    },
    { passive: true },
  );

  startAuto();
}

function initScrollReveal() {
  const sections = document.querySelectorAll('[data-reveal]');
  if (sections.length === 0) return;

  const prefersReduced =
    window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (prefersReduced || typeof window.IntersectionObserver !== 'function') {
    sections.forEach((s) => s.classList.add('is-revealed'));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.remove('gc-reveal-pending');
          entry.target.classList.add('is-revealed');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.04, rootMargin: '0px 0px -16px 0px' },
  );

  sections.forEach((s) => {
    const rect = s.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.95) {
      s.classList.add('is-revealed');
    } else {
      s.classList.add('gc-reveal-pending');
      observer.observe(s);
    }
  });
}
