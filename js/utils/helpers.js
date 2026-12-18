/**
 * AUVYRA Shared Helpers — Formatting, Path Resolution, Escaping, Studio SVG Fallbacks
 */

/**
 * Resolve relative paths seamlessly whether called from root pages or /admin/*.html
 */
export function getBasePath() {
  if (typeof document !== 'undefined' && document.body && document.body.hasAttribute('data-admin-page')) {
    return '../';
  }
  const path = window.location.pathname || '';
  return /\/admin(\/([^/]*\.html)?)?$/i.test(path) ? '../' : './';
}

/**
 * Build an internal page URL preserving base path for Live Server and Vite alike.
 */
export function pageUrl(relativePage) {
  const clean = relativePage.replace(/^\/+/, '');
  return `${getBasePath()}${clean}`;
}

/**
 * Resolve asset paths (handles /src/assets/... from root or admin subfolder).
 */
export function resolveAssetUrl(assetPath) {
  if (!assetPath) return '';
  if (assetPath.startsWith('data:') || assetPath.startsWith('http')) {
    return assetPath;
  }
  const clean = assetPath.replace(/^\/+/, '');
  return `${getBasePath()}${clean}`;
}

/**
 * Format prices in INR with clean tabular consistency.
 */
export function formatCurrency(amount) {
  const num = Number(amount) || 0;
  return `₹${num.toLocaleString('en-IN')}`;
}

/**
 * Calculate percentage discount.
 */
export function calcDiscountPercent(price, originalPrice) {
  if (!originalPrice || originalPrice <= price) return 0;
  return Math.round(((originalPrice - price) / originalPrice) * 100);
}

/**
 * Escape HTML entities to prevent XSS when interpolating user input or URL params.
 */
export function escapeHtml(str) {
  if (str === null || str === undefined) return '';
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

/**
 * Read a single query parameter safely.
 */
export function getQueryParam(name) {
  const params = new URLSearchParams(window.location.search);
  return params.get(name);
}

/**
 * Format ISO date string into readable editorial date.
 */
export function formatDate(isoString) {
  try {
    const date = new Date(isoString);
    return date.toLocaleDateString('en-IN', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    });
  } catch {
    return isoString || '';
  }
}

/**
 * Generate a luxury minimal studio vector illustration SVG data URI
 * tailored to each product's category, packaging type, and primary shade.
 */
export function createProductArtworkSvg(product) {
  const name = escapeHtml(product?.name || 'AUVYRA Edition');
  const brand = escapeHtml((product?.brand || 'ATELIER').toUpperCase());
  const sub = escapeHtml(product?.subcategory || product?.category || 'Beauty');
  const accent = product?.variants?.[0]?.hex || '#C5A059';
  const shape = product?.svgShape || inferShape(product?.subcategory || product?.category || '');

  let vesselSvg = '';
  if (shape === 'lipstick') {
    vesselSvg = `
      <rect x="165" y="190" width="70" height="165" rx="4" fill="#D4B575" stroke="#1C1B1A" stroke-width="1.5"/>
      <rect x="174" y="145" width="52" height="50" fill="#E3C98D" stroke="#1C1B1A" stroke-width="1.5"/>
      <path d="M180 145 L180 96 C180 78 220 72 220 98 L220 145 Z" fill="${accent}" stroke="#1C1B1A" stroke-width="1.5"/>
    `;
  } else if (shape === 'serum') {
    vesselSvg = `
      <rect x="188" y="88" width="24" height="36" rx="10" fill="#1C1B1A"/>
      <rect x="174" y="120" width="52" height="22" rx="2" fill="#C5A059" stroke="#1C1B1A" stroke-width="1.5"/>
      <rect x="148" y="142" width="104" height="210" rx="12" fill="#D9A86C" fill-opacity="0.35" stroke="#1C1B1A" stroke-width="1.5"/>
      <rect x="158" y="182" width="84" height="118" fill="#F9F7F4" stroke="#DED9D0" stroke-width="1"/>
      <text x="200" y="226" text-anchor="middle" font-family="Georgia, serif" font-size="12" fill="#1C1B1A">${brand}</text>
      <text x="200" y="248" text-anchor="middle" font-family="sans-serif" font-size="9" fill="#6E6A63">${sub}</text>
    `;
  } else if (shape === 'compact') {
    vesselSvg = `
      <circle cx="200" cy="228" r="102" fill="#E8E1D5" stroke="#1C1B1A" stroke-width="1.5"/>
      <circle cx="200" cy="228" r="78" fill="${accent}" fill-opacity="0.88" stroke="#1C1B1A" stroke-width="1.2"/>
      <circle cx="200" cy="228" r="78" fill="none" stroke="#F9F7F4" stroke-opacity="0.35" stroke-width="4"/>
    `;
  } else if (shape === 'perfume') {
    vesselSvg = `
      <rect x="176" y="92" width="48" height="44" rx="2" fill="#C5A059" stroke="#1C1B1A" stroke-width="1.5"/>
      <rect x="132" y="136" width="136" height="206" rx="10" fill="#E7D8B5" fill-opacity="0.45" stroke="#1C1B1A" stroke-width="1.5"/>
      <rect x="148" y="176" width="104" height="104" fill="#F9F7F4" stroke="#DED9D0" stroke-width="1"/>
      <text x="200" y="222" text-anchor="middle" font-family="Georgia, serif" font-size="14" fill="#1C1B1A">${brand}</text>
      <text x="200" y="244" text-anchor="middle" font-family="sans-serif" font-size="9" fill="#6E6A63">EAU DE PARFUM</text>
    `;
  } else if (shape === 'jar') {
    vesselSvg = `
      <rect x="128" y="182" width="144" height="36" rx="6" fill="#D8C39A" stroke="#1C1B1A" stroke-width="1.5"/>
      <rect x="122" y="218" width="156" height="122" rx="10" fill="#F9F7F4" stroke="#1C1B1A" stroke-width="1.5"/>
      <rect x="144" y="246" width="112" height="66" fill="#EFECE6" stroke="#DED9D0" stroke-width="1"/>
      <text x="200" y="276" text-anchor="middle" font-family="Georgia, serif" font-size="12" fill="#1C1B1A">${brand}</text>
      <text x="200" y="294" text-anchor="middle" font-family="sans-serif" font-size="9" fill="#6E6A63">${sub}</text>
    `;
  } else if (shape === 'palette') {
    vesselSvg = `
      <rect x="96" y="152" width="208" height="162" rx="8" fill="#E8E1D5" stroke="#1C1B1A" stroke-width="1.5"/>
      <rect x="116" y="172" width="48" height="52" rx="3" fill="#D7B49E" stroke="#1C1B1A" stroke-width="1"/>
      <rect x="176" y="172" width="48" height="52" rx="3" fill="#A67458" stroke="#1C1B1A" stroke-width="1"/>
      <rect x="236" y="172" width="48" height="52" rx="3" fill="#7D4E3D" stroke="#1C1B1A" stroke-width="1"/>
      <rect x="116" y="238" width="48" height="52" rx="3" fill="#C5A059" stroke="#1C1B1A" stroke-width="1"/>
      <rect x="176" y="238" width="48" height="52" rx="3" fill="#8D5852" stroke="#1C1B1A" stroke-width="1"/>
      <rect x="236" y="238" width="48" height="52" rx="3" fill="#3D2B27" stroke="#1C1B1A" stroke-width="1"/>
    `;
  } else if (shape === 'brush') {
    vesselSvg = `
      <path d="M180 155 C170 95 230 95 220 155 Z" fill="#8D6E63" stroke="#1C1B1A" stroke-width="1.5"/>
      <rect x="184" y="155" width="32" height="44" fill="#C5A059" stroke="#1C1B1A" stroke-width="1.5"/>
      <rect x="189" y="199" width="22" height="158" rx="4" fill="#1C1B1A"/>
    `;
  } else {
    vesselSvg = `
      <rect x="168" y="100" width="64" height="34" rx="4" fill="#1C1B1A"/>
      <rect x="142" y="134" width="116" height="218" rx="10" fill="#F9F7F4" stroke="#1C1B1A" stroke-width="1.5"/>
      <rect x="156" y="178" width="88" height="114" fill="#EFECE6" stroke="#DED9D0" stroke-width="1"/>
      <text x="200" y="224" text-anchor="middle" font-family="Georgia, serif" font-size="12" fill="#1C1B1A">${brand}</text>
      <text x="200" y="246" text-anchor="middle" font-family="sans-serif" font-size="9" fill="#6E6A63">${sub}</text>
    `;
  }

  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 480" width="400" height="480">
      <defs>
        <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#F5F2EC"/>
          <stop offset="100%" stop-color="#E7E1D6"/>
        </linearGradient>
      </defs>
      <rect width="400" height="480" fill="url(#bg)"/>
      <rect x="52" y="346" width="296" height="22" rx="2" fill="#DED7CA" stroke="#C8C0B1" stroke-width="1"/>
      ${vesselSvg}
      <text x="200" y="424" text-anchor="middle" font-family="Georgia, serif" font-size="13" fill="#1C1B1A">${name.slice(0, 32)}</text>
      <text x="200" y="446" text-anchor="middle" font-family="sans-serif" font-size="10" letter-spacing="2" fill="#6E6A63">${brand}</text>
    </svg>
  `.trim();

  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
}

function inferShape(sub) {
  const s = sub.toLowerCase();
  if (s.includes('lipstick') || s.includes('kajal') || s.includes('liner') || s.includes('mascara')) return 'lipstick';
  if (s.includes('serum') || s.includes('oil') || s.includes('elixir') || s.includes('toner') || s.includes('essence')) return 'serum';
  if (s.includes('blush') || s.includes('compact') || s.includes('highlighter')) return 'compact';
  if (s.includes('palette')) return 'palette';
  if (s.includes('perfume') || s.includes('parfum') || s.includes('toilette') || s.includes('mist')) return 'perfume';
  if (s.includes('cream') || s.includes('mask') || s.includes('butter') || s.includes('scrub') || s.includes('moisturizer')) return 'jar';
  if (s.includes('brush') || s.includes('sponge') || s.includes('tool') || s.includes('curler')) return 'brush';
  return 'bottle';
}

/**
 * Attach safe image fallback so broken URLs never show blank frames.
 */
export function attachImageFallback(imgEl, product) {
  if (!imgEl) return;
  imgEl.addEventListener(
    'error',
    () => {
      if (imgEl.dataset.fallbackApplied === 'true') return;
      imgEl.dataset.fallbackApplied = 'true';
      imgEl.src = createProductArtworkSvg(product);
    },
    { once: true },
  );
}
