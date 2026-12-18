/**
 * AUVYRA Virtual Beauty Studio Demo (beauty-studio.html)
 * Canvas-based visual overlay demonstration — clearly labelled as a visual demo, not AI facial tracking.
 */

import { initHeader } from '../components/header.js';
import { initFooter } from '../components/footer.js';
import { getProductById } from '../data/products.js';
import { addToCart } from '../utils/cart.js';
import { resolveAssetUrl, formatCurrency, escapeHtml } from '../utils/helpers.js';
import { showToast } from '../utils/notifications.js';

initHeader('');
initFooter();

const DEFAULT_PORTRAIT = '/src/assets/images/beauty_studio_portrait_1797609849127.jpg';

const SHADE_LIBRARY = {
  lipstick: [
    { name: 'Bare (Off)', hex: null, productId: 'GC-MK-001' },
    { name: 'Rosewood Dusk', hex: 'rgba(158, 75, 75, 0.45)', swatch: '#9E4B4B', productId: 'GC-MK-001' },
    { name: 'Terracotta Silk', hex: 'rgba(180, 93, 71, 0.46)', swatch: '#B45D47', productId: 'GC-MK-001' },
    { name: 'Velvet Crimson', hex: 'rgba(138, 36, 49, 0.52)', swatch: '#8A2431', productId: 'GC-MK-001' },
    { name: 'Spiced Fig', hex: 'rgba(125, 60, 69, 0.48)', swatch: '#7D3C45', productId: 'GC-MK-002' },
  ],
  blush: [
    { name: 'Bare (Off)', hex: null, productId: 'GC-MK-008' },
    { name: 'Rose Terracotta', hex: 'rgba(198, 123, 112, 0.34)', swatch: '#C67B70', productId: 'GC-MK-008' },
    { name: 'Petal Flush', hex: 'rgba(217, 140, 148, 0.32)', swatch: '#D98C94', productId: 'GC-MK-008' },
    { name: 'Apricot Glow', hex: 'rgba(216, 141, 109, 0.32)', swatch: '#D88D6D', productId: 'GC-MK-008' },
  ],
  eyeliner: [
    { name: 'Bare (Off)', hex: null, productId: 'GC-MK-006' },
    { name: 'Calligraphy Black', hex: 'rgba(23, 23, 22, 0.72)', swatch: '#171716', productId: 'GC-MK-006' },
    { name: 'Bronze Umber', hex: 'rgba(90, 65, 50, 0.65)', swatch: '#5A4132', productId: 'GC-MK-006' },
  ],
};

const canvas = document.getElementById('studio-canvas');
const ctx = canvas ? canvas.getContext('2d') : null;
const uploadInput = document.getElementById('studio-upload');
const categoryTabs = document.querySelectorAll('.studio-cat-btn');
const shadePickerMount = document.getElementById('studio-shade-picker');
const compareToggle = document.getElementById('studio-compare-btn');
const resetBtn = document.getElementById('studio-reset-btn');
const addCartBtn = document.getElementById('studio-add-cart-btn');
const activeProductEl = document.getElementById('studio-active-product');

const state = {
  activeCategory: 'lipstick',
  lipstick: SHADE_LIBRARY.lipstick[1],
  blush: SHADE_LIBRARY.blush[1],
  eyeliner: SHADE_LIBRARY.eyeliner[0],
  showBefore: false,
  imgSrc: resolveAssetUrl(DEFAULT_PORTRAIT),
  loadedImage: null,
};

function loadPortrait(src) {
  const img = new Image();
  img.crossOrigin = 'anonymous';
  img.onload = () => {
    state.loadedImage = img;
    drawCanvas();
  };
  img.src = src;
}

function drawCanvas() {
  if (!canvas || !ctx || !state.loadedImage) return;
  const img = state.loadedImage;
  const targetW = 480;
  const targetH = Math.round((img.height / img.width) * targetW) || 640;
  canvas.width = targetW;
  canvas.height = targetH;

  ctx.clearRect(0, 0, targetW, targetH);
  ctx.drawImage(img, 0, 0, targetW, targetH);

  if (!state.showBefore) {
    // Visual Blush Overlay (soft radial gradients on cheek zones)
    if (state.blush?.hex) {
      ctx.save();
      ctx.globalCompositeOperation = 'multiply';
      const drawCheek = (cx, cy) => {
        const grad = ctx.createRadialGradient(cx, cy, 4, cx, cy, 48);
        grad.addColorStop(0, state.blush.hex);
        grad.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(cx, cy, 48, 0, Math.PI * 2);
        ctx.fill();
      };
      drawCheek(targetW * 0.36, targetH * 0.51);
      drawCheek(targetW * 0.64, targetH * 0.51);
      ctx.restore();
    }

    // Visual Eyeliner Overlay (soft arched lash-line curves)
    if (state.eyeliner?.hex) {
      ctx.save();
      ctx.strokeStyle = state.eyeliner.hex;
      ctx.lineWidth = 2.6;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(targetW * 0.34, targetH * 0.375);
      ctx.quadraticCurveTo(targetW * 0.39, targetH * 0.362, targetW * 0.44, targetH * 0.378);
      ctx.stroke();

      ctx.beginPath();
      ctx.moveTo(targetW * 0.56, targetH * 0.378);
      ctx.quadraticCurveTo(targetW * 0.61, targetH * 0.362, targetW * 0.66, targetH * 0.375);
      ctx.stroke();
      ctx.restore();
    }

    // Visual Lipstick Overlay (soft curved lip polygon)
    if (state.lipstick?.hex) {
      ctx.save();
      ctx.globalCompositeOperation = 'multiply';
      ctx.fillStyle = state.lipstick.hex;
      ctx.filter = 'blur(1.5px)';
      ctx.beginPath();
      ctx.moveTo(targetW * 0.43, targetH * 0.608);
      ctx.quadraticCurveTo(targetW * 0.47, targetH * 0.592, targetW * 0.50, targetH * 0.598);
      ctx.quadraticCurveTo(targetW * 0.53, targetH * 0.592, targetW * 0.57, targetH * 0.608);
      ctx.quadraticCurveTo(targetW * 0.50, targetH * 0.638, targetW * 0.43, targetH * 0.608);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    }
  }

  // Label state subtly on corner
  ctx.save();
  ctx.fillStyle = 'rgba(28, 27, 26, 0.72)';
  ctx.fillRect(14, 14, 118, 28);
  ctx.fillStyle = '#F9F7F4';
  ctx.font = '12px sans-serif';
  ctx.fillText(state.showBefore ? 'Before (Original)' : 'After (Overlay Demo)', 22, 32);
  ctx.restore();
}

function renderShadePicker() {
  if (!shadePickerMount) return;
  const options = SHADE_LIBRARY[state.activeCategory] || [];
  const active = state[state.activeCategory];

  shadePickerMount.innerHTML = options
    .map(
      (opt, idx) => `
    <button type="button" class="shade-chip ${active?.name === opt.name ? 'is-active' : ''}" data-idx="${idx}">
      ${opt.swatch ? `<span class="swatch-dot" style="background-color:${opt.swatch}"></span>` : ''}
      <span>${escapeHtml(opt.name)}</span>
    </button>
  `,
    )
    .join('');

  shadePickerMount.querySelectorAll('.shade-chip').forEach((btn) => {
    btn.addEventListener('click', () => {
      const idx = parseInt(btn.dataset.idx || '0', 10);
      state[state.activeCategory] = options[idx];
      state.showBefore = false;
      if (compareToggle) compareToggle.textContent = 'View Before (Original)';
      renderShadePicker();
      updateSelectedProductSummary();
      drawCanvas();
    });
  });

  updateSelectedProductSummary();
}

function updateSelectedProductSummary() {
  const chosen = state[state.activeCategory];
  const prod = getProductById(chosen?.productId);
  if (activeProductEl && prod) {
    activeProductEl.innerHTML = `
      <strong>${escapeHtml(prod.name)}</strong> · ${escapeHtml(chosen.name)} · ${formatCurrency(prod.price)}
    `;
  }
}

categoryTabs.forEach((tab) => {
  tab.addEventListener('click', () => {
    categoryTabs.forEach((t) => t.classList.remove('is-active'));
    tab.classList.add('is-active');
    state.activeCategory = tab.dataset.cat || 'lipstick';
    renderShadePicker();
  });
});

uploadInput?.addEventListener('change', (e) => {
  const file = e.target.files?.[0];
  if (!file || !file.type.startsWith('image/')) {
    showToast('Select a JPG or PNG portrait image.', 'error');
    return;
  }
  const reader = new FileReader();
  reader.onload = () => {
    loadPortrait(String(reader.result || ''));
    showToast('Face photo loaded for visual studio preview.');
  };
  reader.readAsDataURL(file);
});

compareToggle?.addEventListener('click', () => {
  state.showBefore = !state.showBefore;
  compareToggle.textContent = state.showBefore ? 'Show Virtual Look' : 'View Before (Original)';
  drawCanvas();
});

resetBtn?.addEventListener('click', () => {
  state.lipstick = SHADE_LIBRARY.lipstick[0];
  state.blush = SHADE_LIBRARY.blush[0];
  state.eyeliner = SHADE_LIBRARY.eyeliner[0];
  state.showBefore = false;
  if (compareToggle) compareToggle.textContent = 'View Before (Original)';
  loadPortrait(resolveAssetUrl(DEFAULT_PORTRAIT));
  renderShadePicker();
  showToast('Studio look reset.');
});

addCartBtn?.addEventListener('click', () => {
  const chosen = state[state.activeCategory];
  const prod = getProductById(chosen?.productId);
  if (!prod) return;
  const variantMatch =
    chosen.hex && prod.variants?.some((v) => v.name === chosen.name)
      ? chosen.name
      : prod.variants?.[0]?.name || null;
  const res = addToCart(prod.id, 1, variantMatch);
  showToast(res.message, res.ok ? 'default' : 'error');
});

renderShadePicker();
loadPortrait(state.imgSrc);
