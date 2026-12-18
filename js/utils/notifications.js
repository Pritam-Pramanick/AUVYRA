/**
 * AUVYRA Toast & Inline Notification System
 */

function ensureToastRegion() {
  let region = document.getElementById('gc-toast-region');
  if (!region) {
    region = document.createElement('div');
    region.id = 'gc-toast-region';
    region.className = 'toast-region';
    region.setAttribute('aria-live', 'polite');
    region.setAttribute('aria-atomic', 'true');
    document.body.appendChild(region);
  }
  return region;
}

export function showToast(message, type = 'default', durationMs = 3400) {
  const region = ensureToastRegion();
  const toast = document.createElement('div');
  toast.className = `toast ${type === 'error' ? 'toast-error' : ''}`;
  toast.setAttribute('role', 'status');

  const textSpan = document.createElement('span');
  textSpan.textContent = message;

  const closeBtn = document.createElement('button');
  closeBtn.type = 'button';
  closeBtn.className = 'toast-close';
  closeBtn.setAttribute('aria-label', 'Dismiss notification');
  closeBtn.textContent = '×';
  closeBtn.addEventListener('click', () => toast.remove());

  toast.appendChild(textSpan);
  toast.appendChild(closeBtn);
  region.appendChild(toast);

  window.setTimeout(() => {
    if (toast.parentNode) toast.remove();
  }, durationMs);
}

export function showBannerAlert(container, message, type = 'info') {
  if (!container) return;
  container.innerHTML = '';
  const div = document.createElement('div');
  div.className = `alert alert-${type}`;
  div.setAttribute('role', type === 'error' ? 'alert' : 'status');
  div.textContent = message;
  container.appendChild(div);
}
