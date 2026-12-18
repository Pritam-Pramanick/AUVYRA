/**
 * AUVYRA Customer-Isolated Wishlist Module
 */

import {
  STORAGE_KEYS,
  getStorageData,
  setStorageData,
  removeStorageData,
  getCustomerWishlist,
  saveCustomerWishlist,
} from './storage.js';
import { getProductById } from '../data/products.js';
import { addToCart } from './cart.js';

function getSessionUserId() {
  const session =
    getStorageData(STORAGE_KEYS.SESSION, null, true) ||
    getStorageData(STORAGE_KEYS.SESSION, null, false);
  return session && session.customerId ? session.customerId : null;
}

function notifyWishlistChanged() {
  window.dispatchEvent(new CustomEvent('glowcart:wishlist-updated'));
}

export function getActiveWishlist() {
  const customerId = getSessionUserId();
  if (customerId) {
    return getCustomerWishlist(customerId);
  }
  const guest = getStorageData(STORAGE_KEYS.GUEST_WISHLIST, []);
  return Array.isArray(guest) ? guest : [];
}

function saveActiveWishlist(ids) {
  const customerId = getSessionUserId();
  if (customerId) {
    saveCustomerWishlist(customerId, ids);
  } else {
    setStorageData(STORAGE_KEYS.GUEST_WISHLIST, ids);
  }
  notifyWishlistChanged();
}

export function isInWishlist(productId) {
  return getActiveWishlist().includes(productId);
}

export function toggleWishlist(productId) {
  const product = getProductById(productId);
  if (!product) return { ok: false, added: false, message: 'Product not found.' };

  const current = [...getActiveWishlist()];
  const idx = current.indexOf(productId);
  let added = false;

  if (idx >= 0) {
    current.splice(idx, 1);
  } else {
    current.push(productId);
    added = true;
  }

  saveActiveWishlist(current);
  return {
    ok: true,
    added,
    message: added
      ? `${product.name} saved to your wishlist.`
      : `${product.name} removed from your wishlist.`,
  };
}

export function removeFromWishlist(productId) {
  const current = getActiveWishlist().filter((id) => id !== productId);
  saveActiveWishlist(current);
  return { ok: true };
}

export function moveWishlistToCart(productId) {
  const res = addToCart(productId, 1);
  if (!res.ok) return res;
  removeFromWishlist(productId);
  return { ok: true, message: 'Moved from wishlist to your shopping bag.' };
}

export function getWishlistCount() {
  return getActiveWishlist().filter((id) => Boolean(getProductById(id))).length;
}

export function mergeGuestWishlistToCustomer(customerId) {
  if (!customerId) return;
  const guestIds = getStorageData(STORAGE_KEYS.GUEST_WISHLIST, []);
  if (!Array.isArray(guestIds) || guestIds.length === 0) return;

  const customerIds = getCustomerWishlist(customerId);
  const merged = Array.from(new Set([...customerIds, ...guestIds]));
  saveCustomerWishlist(customerId, merged);
  removeStorageData(STORAGE_KEYS.GUEST_WISHLIST);
  notifyWishlistChanged();
}
