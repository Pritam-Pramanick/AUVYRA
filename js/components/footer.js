/**
 * AUVYRA Shared Editorial Footer Component
 */

import { getCurrentUser } from '../utils/auth.js';
import { pageUrl } from '../utils/helpers.js';
import { isValidEmail } from '../utils/validation.js';
import { getStorageData, setStorageData, STORAGE_KEYS } from '../utils/storage.js';
import { showToast } from '../utils/notifications.js';

export function initFooter() {
  const mount = document.getElementById('site-footer-mount');
  if (!mount) return;

  const user = getCurrentUser();
  const accountHref = user ? pageUrl('account.html') : pageUrl('login.html');

  const chevronSvg = `
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true">
      <polyline points="6 9 12 15 18 9"/>
    </svg>
  `;

  mount.innerHTML = `
    <footer class="site-footer">
      <div class="footer-trust-bar">
        <div class="container footer-trust-grid">
          <div class="footer-trust-item">
            <span class="footer-trust-title">Complimentary Shipping</span>
            <span class="footer-trust-sub">Free nationwide delivery on orders ₹999+</span>
          </div>
          <div class="footer-trust-item">
            <span class="footer-trust-title">Cruelty-Free Formulations</span>
            <span class="footer-trust-sub">Dermatologically tested quiet-luxury beauty</span>
          </div>
          <div class="footer-trust-item">
            <span class="footer-trust-title">Atelier Privilege · GLOW15</span>
            <span class="footer-trust-sub">15% savings on orders ₹1,200 and above</span>
          </div>
        </div>
      </div>

      <div class="container">
        <div class="footer-grid">
          <div class="footer-brand-col">
            <a href="${pageUrl('index.html')}" class="footer-brand">AUVYRA</a>
            <p class="muted footer-brand-copy">
              Curated skincare, quiet-luxury cosmetics, botanical haircare, and fine fragrance crafted for modern daily rituals.
            </p>
            <div class="footer-studio-links">
              <a href="${pageUrl('beauty-studio.html')}">Virtual Beauty Studio</a>
              <span aria-hidden="true">·</span>
              <a href="${pageUrl('visual-search.html')}">Visual Search Demo</a>
            </div>
          </div>

          <div class="footer-col is-open" data-footer-col>
            <button type="button" class="footer-col-trigger" aria-expanded="true" aria-controls="gc-footer-links-shop">
              <span class="footer-col-title">Shop</span>
              <span class="footer-col-chevron">${chevronSvg}</span>
            </button>
            <ul class="footer-links" id="gc-footer-links-shop">
              <li><a href="${pageUrl('products.html')}">Products</a></li>
              <li><a href="${pageUrl('categories.html')}">Categories</a></li>
              <li><a href="${pageUrl('brands.html')}">Brands</a></li>
              <li><a href="${pageUrl('offers.html')}">Offers</a></li>
              <li><a href="${pageUrl('search.html')}">Search</a></li>
            </ul>
          </div>

          <div class="footer-col" data-footer-col>
            <button type="button" class="footer-col-trigger" aria-expanded="false" aria-controls="gc-footer-links-care">
              <span class="footer-col-title">Customer Care</span>
              <span class="footer-col-chevron">${chevronSvg}</span>
            </button>
            <ul class="footer-links" id="gc-footer-links-care">
              <li><a href="${accountHref}">My Account</a></li>
              <li><a href="${pageUrl('orders.html')}">My Orders</a></li>
              <li><a href="${pageUrl('wishlist.html')}">Wishlist</a></li>
              <li><a href="${pageUrl('cart.html')}">Shopping Bag</a></li>
              <li><a href="${pageUrl('admin/index.html')}">Admin Demo</a></li>
            </ul>
          </div>

          <div class="footer-col" data-footer-col>
            <button type="button" class="footer-col-trigger" aria-expanded="false" aria-controls="gc-footer-links-house">
              <span class="footer-col-title">House &amp; Policies</span>
              <span class="footer-col-chevron">${chevronSvg}</span>
            </button>
            <ul class="footer-links" id="gc-footer-links-house">
              <li><a href="${pageUrl('about.html')}">About Us</a></li>
              <li><a href="${pageUrl('contact.html')}">Contact Us</a></li>
              <li><a href="${pageUrl('privacy-policy.html')}">Privacy Policy</a></li>
              <li><a href="${pageUrl('terms.html')}">Terms &amp; Conditions</a></li>
              <li><a href="${pageUrl('return-policy.html')}">Return Policy</a></li>
            </ul>
          </div>

          <div class="footer-newsletter-col">
            <h2 class="footer-col-title">Atelier Notes</h2>
            <p class="muted" style="font-size:0.8125rem;margin-bottom:0.65rem;">
              Receive seasonal formulation releases and private member offers (local browser demo).
            </p>
            <form class="footer-newsletter-form" id="gc-footer-newsletter" novalidate>
              <label for="gc-newsletter-email" class="sr-only">Email address</label>
              <input
                type="email"
                id="gc-newsletter-email"
                class="form-control"
                placeholder="you@example.com"
                required
              />
              <button type="submit" class="btn btn-primary btn-sm">Join</button>
            </form>
            <div id="gc-newsletter-feedback" class="muted" style="font-size:0.78rem;margin-top:0.5rem;"></div>
          </div>
        </div>

        <div class="footer-bottom">
          <div class="footer-bottom-meta">
            <span>© 2026 AUVYRA Beauty Atelier. Browser-only interactive storefront demonstration.</span>
            <span>Free shipping above ₹999 · Cruelty-free formulations</span>
          </div>
          <button type="button" class="footer-top-btn" id="gc-footer-top-btn">Back to top ↑</button>
        </div>
      </div>
    </footer>
  `;

  // Mobile accordion toggle for footer link groups
  const footerCols = mount.querySelectorAll('[data-footer-col]');
  const syncAccordionA11y = () => {
    const isMobile = typeof window.matchMedia === 'function' && window.matchMedia('(max-width: 640px)').matches;
    footerCols.forEach((col) => {
      const trigger = col.querySelector('.footer-col-trigger');
      if (!trigger) return;
      if (!isMobile) {
        trigger.setAttribute('aria-expanded', 'true');
      } else {
        trigger.setAttribute('aria-expanded', String(col.classList.contains('is-open')));
      }
    });
  };

  footerCols.forEach((col) => {
    const trigger = col.querySelector('.footer-col-trigger');
    trigger?.addEventListener('click', () => {
      const isMobile = typeof window.matchMedia === 'function' && window.matchMedia('(max-width: 640px)').matches;
      if (!isMobile) return;
      const nextOpen = !col.classList.contains('is-open');
      col.classList.toggle('is-open', nextOpen);
      trigger.setAttribute('aria-expanded', String(nextOpen));
    });
  });

  syncAccordionA11y();
  window.addEventListener('resize', syncAccordionA11y, { passive: true });

  // Back to top button
  document.getElementById('gc-footer-top-btn')?.addEventListener('click', () => {
    const prefersReduced =
      typeof window.matchMedia === 'function' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: prefersReduced ? 'auto' : 'smooth' });
  });

  const newsletterForm = document.getElementById('gc-footer-newsletter');
  const emailInput = document.getElementById('gc-newsletter-email');
  const feedback = document.getElementById('gc-newsletter-feedback');

  if (newsletterForm && emailInput) {
    newsletterForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const email = emailInput.value.trim().toLowerCase();
      if (!isValidEmail(email)) {
        if (feedback) feedback.textContent = 'Please enter a valid email address.';
        return;
      }
      const subs = getStorageData(STORAGE_KEYS.NEWSLETTER, []);
      const list = Array.isArray(subs) ? subs : [];
      if (list.includes(email)) {
        if (feedback) {
          feedback.textContent = 'This email is already subscribed in this browser demo.';
        }
        showToast('Already subscribed to Atelier Notes.');
        return;
      }
      list.push(email);
      setStorageData(STORAGE_KEYS.NEWSLETTER, list);
      emailInput.value = '';
      if (feedback) {
        feedback.textContent = 'Subscribed in local browser demo. Welcome code: GLOW15.';
      }
      showToast('Subscribed to AUVYRA Atelier Notes.');
    });
  }
}
