/**
 * AUVYRA Visual Search Demo Controller (visual-search.html)
 * Strictly client-side simulated color-tone & catalog matching — no external AI service or API keys.
 */

import { initHeader } from '../components/header.js';
import { initFooter } from '../components/footer.js';
import { renderProductGrid } from '../components/product-card.js';
import { getAllProducts } from '../data/products.js';
import { showToast } from '../utils/notifications.js';

initHeader('');
initFooter();

const fileInput = document.getElementById('vs-file-input');
const previewWrap = document.getElementById('vs-preview-wrap');
const previewImg = document.getElementById('vs-preview-img');
const removeBtn = document.getElementById('vs-remove-btn');
const searchBtn = document.getElementById('vs-search-btn');
const statusEl = document.getElementById('vs-status');
const resultsGrid = document.getElementById('vs-results-grid');
const toneSelect = document.getElementById('vs-tone-focus');

let loadedDataUrl = '';

fileInput?.addEventListener('change', (e) => {
  const file = e.target.files?.[0];
  if (!file) return;
  if (!file.type.startsWith('image/')) {
    showToast('Please select a valid image file (JPG, PNG, or WebP).', 'error');
    return;
  }
  const reader = new FileReader();
  reader.onload = () => {
    loadedDataUrl = String(reader.result || '');
    if (previewImg) previewImg.src = loadedDataUrl;
    if (previewWrap) previewWrap.style.display = 'block';
    if (searchBtn) searchBtn.disabled = false;
    if (statusEl) statusEl.textContent = `Loaded "${file.name}" for simulated visual matching.`;
  };
  reader.readAsDataURL(file);
});

removeBtn?.addEventListener('click', () => {
  loadedDataUrl = '';
  if (fileInput) fileInput.value = '';
  if (previewImg) previewImg.src = '';
  if (previewWrap) previewWrap.style.display = 'none';
  if (searchBtn) searchBtn.disabled = true;
  if (resultsGrid) resultsGrid.innerHTML = '';
  if (statusEl) statusEl.textContent = 'Upload a beauty product or shade reference image to begin.';
});

function sampleAverageTone(imgSrc) {
  return new Promise((resolve) => {
    const img = new Image();
    img.onload = () => {
      try {
        const canvas = document.createElement('canvas');
        canvas.width = 24;
        canvas.height = 24;
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, 24, 24);
        const data = ctx.getImageData(0, 0, 24, 24).data;
        let r = 0, g = 0, b = 0;
        const total = data.length / 4;
        for (let i = 0; i < data.length; i += 4) {
          r += data[i];
          g += data[i + 1];
          b += data[i + 2];
        }
        resolve({ r: r / total, g: g / total, b: b / total });
      } catch {
        resolve({ r: 190, g: 140, b: 120 });
      }
    };
    img.onerror = () => resolve({ r: 190, g: 140, b: 120 });
    img.src = imgSrc;
  });
}

searchBtn?.addEventListener('click', async () => {
  if (!loadedDataUrl) {
    showToast('Please upload an image first.', 'error');
    return;
  }

  searchBtn.disabled = true;
  if (statusEl) {
    statusEl.textContent = 'Running simulated visual color & category match (browser demo)...';
  }
  if (resultsGrid) {
    resultsGrid.innerHTML = `<div class="empty-state" style="grid-column:1/-1;padding:2.5rem 1rem;"><p>Analyzing image palette locally in browser...</p></div>`;
  }

  const rgb = await sampleAverageTone(loadedDataUrl);
  const focus = toneSelect?.value || 'auto';

  window.setTimeout(() => {
    const products = getAllProducts();
    let matched;

    if (focus !== 'auto') {
      matched = products.filter((p) => p.category === focus).slice(0, 4);
    } else if (rgb.r > rgb.b + 35 && rgb.r > 130) {
      // Warm rose / terracotta / amber palette -> Makeup & Fragrance
      matched = products
        .filter((p) => ['Lipstick', 'Blush', 'Serum', 'Eau de Parfum'].includes(p.subcategory))
        .slice(0, 4);
    } else if (rgb.g >= rgb.r - 10) {
      // Botanical / neutral greens -> Skincare & Haircare
      matched = products
        .filter((p) => p.category === 'Skincare' || p.category === 'Haircare')
        .slice(0, 4);
    } else {
      matched = products.filter((p) => p.tags.includes('bestseller')).slice(0, 4);
    }

    if (statusEl) {
      statusEl.textContent = `Simulated Match Complete: Showing ${matched.length} curated AUVYRA recommendations (demo logic).`;
    }
    renderProductGrid(resultsGrid, matched);
    searchBtn.disabled = false;
  }, 650);
});
