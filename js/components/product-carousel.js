/**
 * AUVYRA Reusable Horizontal Product Carousel Component
 * CSS Scroll-Snap + Accessible Desktop Arrow Controls + Touch Swipe Support
 */

import { createProductCard } from './product-card.js';
import { pageUrl, escapeHtml } from '../utils/helpers.js';

let carouselCounter = 0;

export function renderProductCarousel(mountEl, config = {}) {
  if (!mountEl) return;

  const {
    eyebrow = '',
    title = 'Featured Collection',
    description = '',
    viewAllHref = 'products.html',
    viewAllLabel = 'View All',
    products = [],
    emptyMessage = 'No products available in this collection right now.',
    cardOptions = {},
  } = config;

  carouselCounter += 1;
  const trackId = `gc-carousel-track-${carouselCounter}`;

  if (!products || products.length === 0) {
    mountEl.innerHTML = `
      <div class="section-header">
        <div>
          ${eyebrow ? `<span class="eyebrow">${escapeHtml(eyebrow)}</span>` : ''}
          <h2>${escapeHtml(title)}</h2>
          ${description ? `<p class="carousel-subtitle">${escapeHtml(description)}</p>` : ''}
        </div>
        <a href="${pageUrl(viewAllHref)}" class="section-header-link">${escapeHtml(viewAllLabel)}</a>
      </div>
      <div class="empty-state">
        <p>${escapeHtml(emptyMessage)}</p>
      </div>
    `;
    return;
  }

  mountEl.innerHTML = `
    <div class="section-header carousel-section-header">
      <div class="carousel-heading-group">
        ${eyebrow ? `<span class="eyebrow">${escapeHtml(eyebrow)}</span>` : ''}
        <h2>${escapeHtml(title)}</h2>
        ${description ? `<p class="carousel-subtitle">${escapeHtml(description)}</p>` : ''}
      </div>
      <div class="carousel-header-actions">
        <div class="carousel-nav-group" aria-label="${escapeHtml(title)} slider controls">
          <button type="button" class="carousel-arrow-btn gc-prev-btn" aria-label="Previous ${escapeHtml(title)}" aria-controls="${trackId}">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><polyline points="15 18 9 12 15 6"/></svg>
          </button>
          <button type="button" class="carousel-arrow-btn gc-next-btn" aria-label="Next ${escapeHtml(title)}" aria-controls="${trackId}">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><polyline points="9 18 15 12 9 6"/></svg>
          </button>
        </div>
        <a href="${pageUrl(viewAllHref)}" class="section-header-link">${escapeHtml(viewAllLabel)}</a>
      </div>
    </div>

    <div class="gc-carousel-viewport">
      <div
        class="gc-carousel-track"
        id="${trackId}"
        tabindex="0"
        role="region"
        aria-roledescription="carousel"
        aria-label="${escapeHtml(title)}"
      ></div>
    </div>
  `;

  const track = mountEl.querySelector('.gc-carousel-track');
  const prevBtn = mountEl.querySelector('.gc-prev-btn');
  const nextBtn = mountEl.querySelector('.gc-next-btn');

  if (!track) return;

  const fragment = document.createDocumentFragment();
  products.forEach((product) => {
    const card = createProductCard(product, cardOptions);
    card.classList.add('gc-carousel-item');
    fragment.appendChild(card);
  });
  track.appendChild(fragment);

  const updateArrowStates = () => {
    if (!prevBtn || !nextBtn) return;
    const maxScroll = Math.max(0, track.scrollWidth - track.clientWidth);
    prevBtn.disabled = track.scrollLeft <= 4;
    nextBtn.disabled = track.scrollLeft >= maxScroll - 4;
  };

  const scrollByStep = (direction) => {
    const firstCard = track.querySelector('.gc-carousel-item');
    const cardWidth = firstCard ? firstCard.getBoundingClientRect().width + 16 : 260;
    const visibleCount = Math.max(1, Math.floor(track.clientWidth / cardWidth));
    const step = cardWidth * Math.max(1, visibleCount - (visibleCount > 2 ? 1 : 0));
    const prefersReduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    track.scrollBy({
      left: direction * step,
      behavior: prefersReduced ? 'auto' : 'smooth',
    });
  };

  prevBtn?.addEventListener('click', () => scrollByStep(-1));
  nextBtn?.addEventListener('click', () => scrollByStep(1));

  track.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      scrollByStep(1);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      scrollByStep(-1);
    }
  });

  let rafPending = false;
  track.addEventListener(
    'scroll',
    () => {
      if (rafPending) return;
      rafPending = true;
      window.requestAnimationFrame(() => {
        updateArrowStates();
        rafPending = false;
      });
    },
    { passive: true },
  );

  window.addEventListener('resize', updateArrowStates, { passive: true });
  window.requestAnimationFrame(updateArrowStates);
}
