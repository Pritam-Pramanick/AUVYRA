/**
 * AUVYRA Customer Address & Order Management Module
 * Strictly enforces customerId ownership across addresses and orders.
 */

import {
  getCustomerAddresses,
  saveCustomerAddresses,
  getCustomerOrders,
  saveCustomerOrders,
  STORAGE_KEYS,
  getStorageData,
  setStorageData,
} from './storage.js';
import { calculateCartTotals, clearActiveCart } from './cart.js';
import { getAllProducts, saveAllProducts } from '../data/products.js';

export function getAddresses(customerId) {
  return getCustomerAddresses(customerId);
}

export function getDefaultAddress(customerId) {
  const list = getAddresses(customerId);
  return list.find((a) => a.isDefault) || list[0] || null;
}

export function addAddress(customerId, addressInput) {
  const list = [...getAddresses(customerId)];
  const shouldBeDefault = list.length === 0 || Boolean(addressInput.isDefault);

  const normalized = list.map((addr) =>
    shouldBeDefault ? { ...addr, isDefault: false } : addr,
  );

  const newAddr = {
    addressId: `ADDR-${Date.now().toString().slice(-5)}${Math.random().toString(36).slice(2, 4).toUpperCase()}`,
    fullName: String(addressInput.fullName || '').trim(),
    mobile: String(addressInput.mobile || '').trim(),
    houseNumber: String(addressInput.houseNumber || '').trim(),
    street: String(addressInput.street || '').trim(),
    area: String(addressInput.area || '').trim(),
    city: String(addressInput.city || '').trim(),
    state: String(addressInput.state || '').trim(),
    pinCode: String(addressInput.pinCode || '').trim(),
    addressType: addressInput.addressType === 'Work' ? 'Work' : 'Home',
    isDefault: shouldBeDefault,
    createdAt: new Date().toISOString(),
  };

  normalized.push(newAddr);
  saveCustomerAddresses(customerId, normalized);
  return { ok: true, address: newAddr };
}

export function updateAddress(customerId, addressId, addressInput) {
  const list = [...getAddresses(customerId)];
  const idx = list.findIndex((a) => a.addressId === addressId);
  if (idx < 0) return { ok: false, message: 'Address not found.' };

  const makeDefault = Boolean(addressInput.isDefault) || list[idx].isDefault;
  const updatedList = list.map((addr, i) => {
    if (i === idx) {
      return {
        ...addr,
        fullName: String(addressInput.fullName || '').trim(),
        mobile: String(addressInput.mobile || '').trim(),
        houseNumber: String(addressInput.houseNumber || '').trim(),
        street: String(addressInput.street || '').trim(),
        area: String(addressInput.area || '').trim(),
        city: String(addressInput.city || '').trim(),
        state: String(addressInput.state || '').trim(),
        pinCode: String(addressInput.pinCode || '').trim(),
        addressType: addressInput.addressType === 'Work' ? 'Work' : 'Home',
        isDefault: makeDefault,
      };
    }
    return makeDefault ? { ...addr, isDefault: false } : addr;
  });

  saveCustomerAddresses(customerId, updatedList);
  return { ok: true };
}

export function deleteAddress(customerId, addressId) {
  const remaining = getAddresses(customerId).filter((a) => a.addressId !== addressId);
  if (remaining.length > 0 && !remaining.some((a) => a.isDefault)) {
    remaining[0].isDefault = true;
  }
  saveCustomerAddresses(customerId, remaining);
  return { ok: true };
}

export function setDefaultAddress(customerId, addressId) {
  const updated = getAddresses(customerId).map((a) => ({
    ...a,
    isDefault: a.addressId === addressId,
  }));
  saveCustomerAddresses(customerId, updated);
  return { ok: true };
}

/**
 * Create a demo order from the customer's active cart with full price recalculation & snapshots.
 */
export function createCustomerOrder({
  customer,
  address,
  paymentMethod,
  couponCode = '',
}) {
  if (!customer || !customer.customerId) {
    return { ok: false, message: 'Please log in before placing an order.' };
  }
  if (!address) {
    return { ok: false, message: 'Please select or add a delivery address.' };
  }

  const totals = calculateCartTotals(couponCode);
  if (totals.items.length === 0) {
    return { ok: false, message: 'Your shopping bag is empty.' };
  }

  // Re-verify live product availability right before order creation
  const catalog = getAllProducts();
  for (const cartItem of totals.items) {
    const prod = catalog.find((p) => p.id === cartItem.productId);
    if (!prod || prod.stock < cartItem.quantity) {
      return {
        ok: false,
        message: `${cartItem.product.name} no longer has ${cartItem.quantity} unit(s) available.`,
      };
    }
  }

  // Decrement demo inventory cleanly
  const nextCatalog = catalog.map((prod) => {
    const matchedItems = totals.items.filter((ci) => ci.productId === prod.id);
    if (matchedItems.length === 0) return prod;
    const deducted = matchedItems.reduce((sum, ci) => sum + ci.quantity, 0);
    return { ...prod, stock: Math.max(0, prod.stock - deducted) };
  });
  saveAllProducts(nextCatalog);

  const orderId = `GC-ORD-${Date.now().toString().slice(-6)}${Math.floor(10 + Math.random() * 89)}`;
  const isCod = paymentMethod === 'Cash on Delivery (Demo)';

  const orderRecord = {
    orderId,
    customerId: customer.customerId,
    customerName: customer.fullName,
    customerEmail: customer.email,
    customerMobile: customer.mobile,
    createdAt: new Date().toISOString(),
    status: 'Placed',
    paymentMethod,
    paymentStatus: isCod ? 'Pay on Delivery (Demo)' : 'Simulated Demo Confirmation (Not Charged)',
    couponCode: totals.appliedCoupon,
    pricing: {
      mrpTotal: totals.mrpTotal,
      subtotal: totals.subtotal,
      productSavings: totals.productSavings,
      couponDiscount: totals.couponDiscount,
      shipping: totals.shipping,
      total: totals.total,
    },
    addressSnapshot: {
      fullName: address.fullName,
      mobile: address.mobile,
      houseNumber: address.houseNumber,
      street: address.street,
      area: address.area,
      city: address.city,
      state: address.state,
      pinCode: address.pinCode,
      addressType: address.addressType,
    },
    items: totals.items.map((item) => ({
      productId: item.productId,
      name: item.product.name,
      brand: item.product.brand,
      variant: item.variant,
      price: item.product.price,
      quantity: item.quantity,
      lineTotal: item.lineTotal,
      image: item.product.image,
    })),
  };

  const existingCustomerOrders = getCustomerOrders(customer.customerId);
  saveCustomerOrders(customer.customerId, [orderRecord, ...existingCustomerOrders]);

  // Clear customer's cart only after successful order creation
  clearActiveCart();

  return { ok: true, order: orderRecord };
}

/**
 * Retrieve a specific order ONLY if it belongs to the logged-in customer.
 */
export function getOrderByIdForCustomer(orderId, customerId) {
  if (!orderId || !customerId) return { status: 'not_found', order: null };
  const allOrders = getStorageData(STORAGE_KEYS.ORDERS, []);
  if (!Array.isArray(allOrders)) return { status: 'not_found', order: null };

  const match = allOrders.find((o) => o && o.orderId === orderId);
  if (!match) return { status: 'not_found', order: null };
  if (match.customerId !== customerId) {
    return { status: 'forbidden', order: null };
  }
  return { status: 'ok', order: match };
}

export function getAllOrdersAdmin() {
  const allOrders = getStorageData(STORAGE_KEYS.ORDERS, []);
  return Array.isArray(allOrders)
    ? [...allOrders].sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
    : [];
}

export function updateOrderStatusAdmin(orderId, nextStatus) {
  const allOrders = getStorageData(STORAGE_KEYS.ORDERS, []);
  if (!Array.isArray(allOrders)) return false;
  const updated = allOrders.map((o) =>
    o && o.orderId === orderId ? { ...o, status: nextStatus } : o,
  );
  return setStorageData(STORAGE_KEYS.ORDERS, updated);
}
