/**
 * AUVYRA LocalStorage & SessionStorage Persistence Layer
 * Strictly browser-only storage with customer-ID isolation and safe JSON parsing.
 */

export const STORAGE_KEYS = {
  USERS: 'glowcart_users',
  SESSION: 'glowcart_session',
  PRODUCTS: 'glowcart_products',
  GUEST_CART: 'glowcart_guest_cart',
  GUEST_WISHLIST: 'glowcart_guest_wishlist',
  ORDERS: 'glowcart_orders',
  ADMIN_SESSION: 'glowcart_admin_session',
  CARTS_BY_USER: 'glowcart_customer_carts',
  WISHLISTS_BY_USER: 'glowcart_customer_wishlists',
  ADDRESSES_BY_USER: 'glowcart_customer_addresses',
  CONTACT_MESSAGES: 'glowcart_contact_messages',
  NEWSLETTER: 'glowcart_newsletter_subscribers',
  ANNOUNCEMENT_DISMISSED: 'glowcart_announcement_dismissed',
};

/**
 * Safely retrieve and parse JSON data from localStorage (or sessionStorage).
 */
export function getStorageData(key, fallback = null, useSession = false) {
  try {
    const store = useSession ? window.sessionStorage : window.localStorage;
    const raw = store.getItem(key);
    if (raw === null || raw === undefined || raw === '') {
      return fallback;
    }
    const parsed = JSON.parse(raw);
    return parsed === null ? fallback : parsed;
  } catch (err) {
    console.warn(`[AUVYRA Storage] Could not read key "${key}":`, err);
    return fallback;
  }
}

/**
 * Safely serialize and store data in localStorage (or sessionStorage).
 */
export function setStorageData(key, value, useSession = false) {
  try {
    const store = useSession ? window.sessionStorage : window.localStorage;
    store.setItem(key, JSON.stringify(value));
    return true;
  } catch (err) {
    console.error(`[AUVYRA Storage] Could not write key "${key}":`, err);
    return false;
  }
}

/**
 * Remove a key from localStorage (or sessionStorage).
 */
export function removeStorageData(key, useSession = false) {
  try {
    const store = useSession ? window.sessionStorage : window.localStorage;
    store.removeItem(key);
    return true;
  } catch (err) {
    console.warn(`[AUVYRA Storage] Could not remove key "${key}":`, err);
    return false;
  }
}

/**
 * Retrieve cart items for a specific customer ID.
 */
export function getCustomerCart(customerId) {
  if (!customerId) return [];
  const map = getStorageData(STORAGE_KEYS.CARTS_BY_USER, {});
  const items = map && typeof map === 'object' ? map[customerId] : [];
  return Array.isArray(items) ? items : [];
}

/**
 * Save cart items strictly under the given customer ID.
 */
export function saveCustomerCart(customerId, items) {
  if (!customerId) return false;
  const map = getStorageData(STORAGE_KEYS.CARTS_BY_USER, {});
  const safeMap = map && typeof map === 'object' && !Array.isArray(map) ? map : {};
  safeMap[customerId] = Array.isArray(items) ? items : [];
  return setStorageData(STORAGE_KEYS.CARTS_BY_USER, safeMap);
}

/**
 * Retrieve wishlist product IDs for a specific customer ID.
 */
export function getCustomerWishlist(customerId) {
  if (!customerId) return [];
  const map = getStorageData(STORAGE_KEYS.WISHLISTS_BY_USER, {});
  const items = map && typeof map === 'object' ? map[customerId] : [];
  return Array.isArray(items) ? items : [];
}

/**
 * Save wishlist product IDs strictly under the given customer ID.
 */
export function saveCustomerWishlist(customerId, productIds) {
  if (!customerId) return false;
  const map = getStorageData(STORAGE_KEYS.WISHLISTS_BY_USER, {});
  const safeMap = map && typeof map === 'object' && !Array.isArray(map) ? map : {};
  safeMap[customerId] = Array.isArray(productIds) ? productIds : [];
  return setStorageData(STORAGE_KEYS.WISHLISTS_BY_USER, safeMap);
}

/**
 * Retrieve orders belonging strictly to a specific customer ID.
 */
export function getCustomerOrders(customerId) {
  if (!customerId) return [];
  const allOrders = getStorageData(STORAGE_KEYS.ORDERS, []);
  if (!Array.isArray(allOrders)) return [];
  return allOrders
    .filter((order) => order && order.customerId === customerId)
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
}

/**
 * Save or update the global orders store while enforcing customer ownership.
 */
export function saveCustomerOrders(customerId, customerOrders) {
  if (!customerId || !Array.isArray(customerOrders)) return false;
  const allOrders = getStorageData(STORAGE_KEYS.ORDERS, []);
  const otherOrders = Array.isArray(allOrders)
    ? allOrders.filter((order) => order && order.customerId !== customerId)
    : [];
  const sanitized = customerOrders.map((order) => ({ ...order, customerId }));
  return setStorageData(STORAGE_KEYS.ORDERS, [...sanitized, ...otherOrders]);
}

/**
 * Retrieve saved delivery addresses for a specific customer ID.
 */
export function getCustomerAddresses(customerId) {
  if (!customerId) return [];
  const map = getStorageData(STORAGE_KEYS.ADDRESSES_BY_USER, {});
  const list = map && typeof map === 'object' ? map[customerId] : [];
  return Array.isArray(list) ? list : [];
}

/**
 * Save delivery addresses strictly under a customer ID.
 */
export function saveCustomerAddresses(customerId, addresses) {
  if (!customerId) return false;
  const map = getStorageData(STORAGE_KEYS.ADDRESSES_BY_USER, {});
  const safeMap = map && typeof map === 'object' && !Array.isArray(map) ? map : {};
  safeMap[customerId] = Array.isArray(addresses) ? addresses : [];
  return setStorageData(STORAGE_KEYS.ADDRESSES_BY_USER, safeMap);
}
