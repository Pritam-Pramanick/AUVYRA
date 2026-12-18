/**
 * AUVYRA Customer-Isolated Shopping Cart Module
 * Supports guest cart and merges cleanly into customer-specific cart on login.
 */

import {
  STORAGE_KEYS,
  getStorageData,
  setStorageData,
  removeStorageData,
  getCustomerCart,
  saveCustomerCart,
} from './storage.js';
import { getProductById, COUPONS } from '../data/products.js';

export const FREE_SHIPPING_THRESHOLD = 999;
export const STANDARD_SHIPPING_FEE = 99;

function getSessionUserId() {
  const session =
    getStorageData(STORAGE_KEYS.SESSION, null, true) ||
    getStorageData(STORAGE_KEYS.SESSION, null, false);
  return session && session.customerId ? session.customerId : null;
}

function notifyCartChanged() {
  window.dispatchEvent(new CustomEvent('glowcart:cart-updated'));
}

export function getActiveCart() {
  const customerId = getSessionUserId();
  if (customerId) {
    return getCustomerCart(customerId);
  }
  const guest = getStorageData(STORAGE_KEYS.GUEST_CART, []);
  return Array.isArray(guest) ? guest : [];
}

function saveActiveCart(items) {
  const customerId = getSessionUserId();
  if (customerId) {
    saveCustomerCart(customerId, items);
  } else {
    setStorageData(STORAGE_KEYS.GUEST_CART, items);
  }
  notifyCartChanged();
}

export function addToCart(productId, quantity = 1, variantName = null) {
  const product = getProductById(productId);
  if (!product) {
    return { ok: false, message: 'Product could not be found.' };
  }
  if (product.stock <= 0) {
    return { ok: false, message: 'This item is currently out of stock.' };
  }

  const chosenVariant =
    variantName || (product.variants && product.variants[0] ? product.variants[0].name : 'Standard');
  const qtyToAdd = Math.max(1, parseInt(quantity, 10) || 1);
  const cart = [...getActiveCart()];

  const existingIndex = cart.findIndex(
    (item) => item.productId === productId && item.variant === chosenVariant,
  );

  if (existingIndex >= 0) {
    const nextQty = cart[existingIndex].quantity + qtyToAdd;
    if (nextQty > product.stock) {
      return {
        ok: false,
        message: `Only ${product.stock} unit(s) available in stock for ${product.name}.`,
      };
    }
    cart[existingIndex] = { ...cart[existingIndex], quantity: nextQty };
  } else {
    if (qtyToAdd > product.stock) {
      return {
        ok: false,
        message: `Only ${product.stock} unit(s) available in stock for ${product.name}.`,
      };
    }
    cart.push({
      productId,
      variant: chosenVariant,
      quantity: qtyToAdd,
      addedAt: new Date().toISOString(),
    });
  }

  saveActiveCart(cart);
  return { ok: true, message: `${product.name} added to your bag.`, cart };
}

export function updateCartItemQty(productId, variantName, nextQuantity) {
  const product = getProductById(productId);
  if (!product) return { ok: false, message: 'Product unavailable.' };

  const qty = parseInt(nextQuantity, 10);
  if (Number.isNaN(qty) || qty <= 0) {
    return removeFromCart(productId, variantName);
  }
  if (qty > product.stock) {
    return {
      ok: false,
      message: `Maximum ${product.stock} unit(s) available in stock.`,
    };
  }

  const cart = getActiveCart().map((item) => {
    if (item.productId === productId && item.variant === variantName) {
      return { ...item, quantity: qty };
    }
    return item;
  });

  saveActiveCart(cart);
  return { ok: true, cart };
}

export function removeFromCart(productId, variantName) {
  const cart = getActiveCart().filter(
    (item) => !(item.productId === productId && item.variant === variantName),
  );
  saveActiveCart(cart);
  return { ok: true, cart };
}

export function clearActiveCart() {
  saveActiveCart([]);
}

/**
 * Merge guest cart into a logged-in customer's cart without duplicating quantities improperly.
 */
export function mergeGuestCartToCustomer(customerId) {
  if (!customerId) return;
  const guestCart = getStorageData(STORAGE_KEYS.GUEST_CART, []);
  if (!Array.isArray(guestCart) || guestCart.length === 0) return;

  const customerCart = [...getCustomerCart(customerId)];
  for (const guestItem of guestCart) {
    const product = getProductById(guestItem.productId);
    if (!product || product.stock <= 0) continue;

    const idx = customerCart.findIndex(
      (c) => c.productId === guestItem.productId && c.variant === guestItem.variant,
    );

    if (idx >= 0) {
      // Take the higher desired quantity clamped to available stock to avoid accidental doubling
      const mergedQty = Math.min(
        product.stock,
        Math.max(customerCart[idx].quantity, guestItem.quantity),
      );
      customerCart[idx] = { ...customerCart[idx], quantity: mergedQty };
    } else {
      customerCart.push({
        ...guestItem,
        quantity: Math.min(product.stock, Math.max(1, guestItem.quantity)),
      });
    }
  }

  saveCustomerCart(customerId, customerCart);
  removeStorageData(STORAGE_KEYS.GUEST_CART);
  notifyCartChanged();
}

export function getCartCount() {
  return getHydratedCartItems().reduce((sum, item) => sum + (Number(item.quantity) || 0), 0);
}

export function getHydratedCartItems() {
  const raw = getActiveCart();
  const hydrated = [];
  for (const item of raw) {
    const product = getProductById(item.productId);
    if (!product) continue;
    const qty = Math.min(Math.max(1, item.quantity), Math.max(1, product.stock));
    hydrated.push({
      ...item,
      quantity: qty,
      product,
      lineTotal: product.price * qty,
      lineOriginalTotal: (product.originalPrice || product.price) * qty,
      inStock: product.stock >= item.quantity && product.stock > 0,
    });
  }
  return hydrated;
}

export function validateCoupon(code, subtotal) {
  const clean = String(code || '').trim().toUpperCase();
  if (!clean) return { valid: false, message: 'Enter a coupon code.', discount: 0 };

  const coupon = COUPONS[clean];
  if (!coupon) {
    return { valid: false, message: `Coupon "${clean}" is not recognized.`, discount: 0 };
  }
  if (subtotal < coupon.minOrder) {
    return {
      valid: false,
      message: `${clean} requires a minimum bag total of ₹${coupon.minOrder.toLocaleString('en-IN')}.`,
      discount: 0,
    };
  }

  const discount =
    coupon.type === 'percent'
      ? Math.round((subtotal * coupon.value) / 100)
      : Math.min(subtotal, coupon.value);

  return {
    valid: true,
    code: coupon.code,
    label: coupon.label,
    discount,
    message: `${coupon.code} applied (${coupon.label}).`,
  };
}

export function calculateCartTotals(couponCode = '') {
  const items = getHydratedCartItems();
  const mrpTotal = items.reduce((sum, i) => sum + i.lineOriginalTotal, 0);
  const subtotal = items.reduce((sum, i) => sum + i.lineTotal, 0);
  const productSavings = Math.max(0, mrpTotal - subtotal);

  let couponDiscount = 0;
  let appliedCoupon = null;
  if (couponCode) {
    const res = validateCoupon(couponCode, subtotal);
    if (res.valid) {
      couponDiscount = res.discount;
      appliedCoupon = res.code;
    }
  }

  const discountedSubtotal = Math.max(0, subtotal - couponDiscount);
  const shipping =
    items.length === 0 || discountedSubtotal >= FREE_SHIPPING_THRESHOLD
      ? 0
      : STANDARD_SHIPPING_FEE;
  const total = discountedSubtotal + shipping;

  return {
    items,
    mrpTotal,
    subtotal,
    productSavings,
    couponDiscount,
    appliedCoupon,
    shipping,
    total,
  };
}
