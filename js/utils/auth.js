/**
 * AUVYRA Demo Authentication Module
 * Uses Web Crypto API (SHA-256 + per-user random salt) for browser-only demo authentication.
 * NOTE: Client-side authentication is strictly for frontend demonstration and is NOT secure for production.
 */

import {
  STORAGE_KEYS,
  getStorageData,
  setStorageData,
  removeStorageData,
} from './storage.js';
import { mergeGuestCartToCustomer } from './cart.js';
import { mergeGuestWishlistToCustomer } from './wishlist.js';
import { pageUrl } from './helpers.js';

function bufferToHex(buffer) {
  return Array.from(new Uint8Array(buffer))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
}

function generateSalt() {
  if (window.crypto && window.crypto.getRandomValues) {
    const arr = new Uint8Array(16);
    window.crypto.getRandomValues(arr);
    return bufferToHex(arr);
  }
  return `${Date.now().toString(16)}_${Math.random().toString(16).slice(2)}`;
}

/**
 * Hash a password with Web Crypto SHA-256 + salt (with deterministic fallback if subtle is unavailable).
 */
export async function hashPassword(password, salt = generateSalt()) {
  const payload = `${salt}:${password}`;
  if (window.crypto && window.crypto.subtle) {
    const encoded = new TextEncoder().encode(payload);
    const digest = await window.crypto.subtle.digest('SHA-256', encoded);
    return {
      algorithm: 'SHA-256',
      salt,
      hash: bufferToHex(digest),
    };
  }
  // Fallback for non-secure origins where crypto.subtle may be disabled
  let h = 2166136261;
  for (let i = 0; i < payload.length; i += 1) {
    h ^= payload.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return {
    algorithm: 'FNV-FALLBACK',
    salt,
    hash: (h >>> 0).toString(16),
  };
}

export async function verifyPassword(password, storedRecord) {
  if (!storedRecord || !storedRecord.salt || !storedRecord.hash) return false;
  const check = await hashPassword(password, storedRecord.salt);
  return check.hash === storedRecord.hash;
}

function getUsersList() {
  const users = getStorageData(STORAGE_KEYS.USERS, []);
  return Array.isArray(users) ? users : [];
}

function saveUsersList(users) {
  return setStorageData(STORAGE_KEYS.USERS, users);
}

function generateCustomerId() {
  const rand = Math.random().toString(36).slice(2, 6).toUpperCase();
  return `GC-CUST-${Date.now().toString().slice(-5)}${rand}`;
}

export async function registerUser({ fullName, email, mobile, password }) {
  const cleanEmail = String(email || '').trim().toLowerCase();
  const cleanName = String(fullName || '').trim();
  const cleanMobile = String(mobile || '').trim();

  const users = getUsersList();
  const duplicate = users.find((u) => u.email.toLowerCase() === cleanEmail);
  if (duplicate) {
    return { ok: false, message: 'An account with this email address already exists.' };
  }

  const passwordRecord = await hashPassword(password);
  const newUser = {
    customerId: generateCustomerId(),
    role: 'customer',
    fullName: cleanName,
    email: cleanEmail,
    mobile: cleanMobile,
    passwordHash: passwordRecord,
    createdAt: new Date().toISOString(),
  };

  users.push(newUser);
  saveUsersList(users);

  return {
    ok: true,
    user: sanitizeUser(newUser),
    message: 'Your AUVYRA demo account has been created.',
  };
}

export async function loginUser({ email, password, rememberMe = true }) {
  const cleanEmail = String(email || '').trim().toLowerCase();
  const users = getUsersList();
  const found = users.find((u) => u.email.toLowerCase() === cleanEmail);

  if (!found) {
    return {
      ok: false,
      code: 'NOT_FOUND',
      message: 'No demo account was found for that email address. Please create an account first.',
    };
  }

  const valid = await verifyPassword(password, found.passwordHash);
  if (!valid) {
    return {
      ok: false,
      code: 'INVALID_CREDENTIALS',
      message: 'Incorrect email or password. Please verify your credentials and try again.',
    };
  }

  const sessionPayload = {
    customerId: found.customerId,
    role: 'customer',
    loggedInAt: new Date().toISOString(),
    rememberMe: Boolean(rememberMe),
  };

  // Clear previous session slots cleanly before writing active session
  removeStorageData(STORAGE_KEYS.SESSION, true);
  removeStorageData(STORAGE_KEYS.SESSION, false);

  if (rememberMe) {
    setStorageData(STORAGE_KEYS.SESSION, sessionPayload, false);
  } else {
    setStorageData(STORAGE_KEYS.SESSION, sessionPayload, true);
  }

  mergeGuestCartToCustomer(found.customerId);
  mergeGuestWishlistToCustomer(found.customerId);

  window.dispatchEvent(new CustomEvent('glowcart:auth-updated'));
  return { ok: true, user: sanitizeUser(found) };
}

export function getActiveSession() {
  return (
    getStorageData(STORAGE_KEYS.SESSION, null, true) ||
    getStorageData(STORAGE_KEYS.SESSION, null, false)
  );
}

export function getCurrentUser() {
  const session = getActiveSession();
  if (!session || !session.customerId) return null;
  const users = getUsersList();
  const user = users.find((u) => u.customerId === session.customerId);
  return user ? sanitizeUser(user) : null;
}

export function isLoggedIn() {
  return Boolean(getCurrentUser());
}

export function logoutUser(redirectHome = true) {
  removeStorageData(STORAGE_KEYS.SESSION, true);
  removeStorageData(STORAGE_KEYS.SESSION, false);
  window.dispatchEvent(new CustomEvent('glowcart:auth-updated'));
  window.dispatchEvent(new CustomEvent('glowcart:cart-updated'));
  window.dispatchEvent(new CustomEvent('glowcart:wishlist-updated'));

  if (redirectHome) {
    window.location.href = `${pageUrl('index.html')}?loggedOut=1`;
  }
}

export function requireLogin() {
  const user = getCurrentUser();
  if (user) return user;

  const currentRelative =
    window.location.pathname.split('/').pop() + window.location.search;
  const target = encodeURIComponent(currentRelative || 'account.html');
  window.location.replace(`${pageUrl('login.html')}?redirect=${target}`);
  return null;
}

export function updateUserProfile(customerId, { fullName, mobile }) {
  const users = getUsersList();
  const idx = users.findIndex((u) => u.customerId === customerId);
  if (idx < 0) return { ok: false, message: 'Account record not found.' };

  users[idx] = {
    ...users[idx],
    fullName: String(fullName || '').trim(),
    mobile: String(mobile || '').trim(),
    updatedAt: new Date().toISOString(),
  };
  saveUsersList(users);
  window.dispatchEvent(new CustomEvent('glowcart:auth-updated'));
  return { ok: true, user: sanitizeUser(users[idx]), message: 'Profile details updated.' };
}

export function findDemoUserByEmail(email) {
  const cleanEmail = String(email || '').trim().toLowerCase();
  const user = getUsersList().find((u) => u.email.toLowerCase() === cleanEmail);
  return user ? sanitizeUser(user) : null;
}

export async function resetDemoPassword(email, newPassword) {
  const cleanEmail = String(email || '').trim().toLowerCase();
  const users = getUsersList();
  const idx = users.findIndex((u) => u.email.toLowerCase() === cleanEmail);
  if (idx < 0) {
    return { ok: false, message: 'No registered demo account matches that email.' };
  }
  const newHash = await hashPassword(newPassword);
  users[idx] = { ...users[idx], passwordHash: newHash, updatedAt: new Date().toISOString() };
  saveUsersList(users);
  return { ok: true, message: 'Demo password updated. You may now sign in.' };
}

export function getAllDemoUsers() {
  return getUsersList().map(sanitizeUser);
}

function sanitizeUser(user) {
  if (!user) return null;
  const { passwordHash: _omitted, ...safe } = user;
  return safe;
}

/* ==========================================================================
   Separate Admin Demo Authentication (Never accepts customer accounts)
   ========================================================================== */
const DEMO_ADMIN_EMAIL = 'studio-admin@auvyra.demo';
const DEMO_ADMIN_PASSCODE = 'GlowStudio#2026';

export function getDemoAdminHint() {
  return { email: DEMO_ADMIN_EMAIL, passcode: DEMO_ADMIN_PASSCODE };
}

export function loginAdmin(email, passcode) {
  const cleanEmail = String(email || '').trim().toLowerCase();
  if (cleanEmail !== DEMO_ADMIN_EMAIL || passcode !== DEMO_ADMIN_PASSCODE) {
    return {
      ok: false,
      message: 'Invalid administrator credentials. Standard customer accounts cannot access admin tools.',
    };
  }
  const adminSession = {
    role: 'admin',
    email: DEMO_ADMIN_EMAIL,
    name: 'Merchandising Admin (Demo)',
    loggedInAt: new Date().toISOString(),
  };
  setStorageData(STORAGE_KEYS.ADMIN_SESSION, adminSession, true);
  return { ok: true, admin: adminSession };
}

export function getAdminSession() {
  const session = getStorageData(STORAGE_KEYS.ADMIN_SESSION, null, true);
  if (session && session.role === 'admin') {
    return session;
  }
  return null;
}

export function logoutAdmin() {
  removeStorageData(STORAGE_KEYS.ADMIN_SESSION, true);
  window.location.href = pageUrl('admin/index.html');
}

export function requireAdmin() {
  const admin = getAdminSession();
  if (admin) return admin;
  window.location.replace(pageUrl('admin/index.html'));
  return null;
}
