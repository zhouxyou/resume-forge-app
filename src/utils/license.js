/**
 * License verification utility for ResumeForge.
 * Uses a simple hash-based verification for demo purposes.
 */

import { saveToStorage, loadFromStorage } from './storage';

const LICENSE_KEY = 'license';
const PRO_KEY = 'is_pro';

/**
 * Simple hash function for license verification.
 * @param {string} input - The input string to hash.
 * @returns {string} A hex hash string.
 */
function simpleHash(input) {
  let hash = 0;
  for (let i = 0; i < input.length; i++) {
    const char = input.charCodeAt(i);
    hash = (hash << 5) - hash + char;
    hash = hash & hash; // Convert to 32-bit integer
  }
  return Math.abs(hash).toString(16).padStart(8, '0');
}

/**
 * Validate a license key.
 * A valid key must: start with "RF-" and pass hash verification.
 * @param {string} key - The license key to validate.
 * @returns {boolean} Whether the key is valid.
 */
export function validateLicense(key) {
  if (!key || typeof key !== 'string') return false;

  const trimmed = key.trim().toUpperCase();

  // Valid format: RF-XXXXXXXX-XXXXXXXX
  const pattern = /^RF-[A-Z0-9]{8}-[A-Z0-9]{8}$/;
  if (!pattern.test(trimmed)) return false;

  // Extract parts
  const parts = trimmed.split('-');
  const body = parts[1];
  const checksum = parts[2];

  // Verify checksum: hash of body should match checksum
  const expectedChecksum = simpleHash('RESUMEFORGE_' + body);
  return checksum === expectedChecksum.toUpperCase();
}

/**
 * Activate a license key.
 * @param {string} key - The license key.
 * @returns {boolean} Whether activation was successful.
 */
export function activateLicense(key) {
  if (validateLicense(key)) {
    saveToStorage(LICENSE_KEY, key.trim().toUpperCase());
    saveToStorage(PRO_KEY, true);
    return true;
  }
  return false;
}

/**
 * Check if the user has Pro status.
 * @returns {boolean} Whether the user is a Pro user.
 */
export function isProUser() {
  return loadFromStorage(PRO_KEY, false) === true;
}

/**
 * Get the stored license key.
 * @returns {string|null} The stored license key or null.
 */
export function getStoredLicense() {
  return loadFromStorage(LICENSE_KEY, null);
}

/**
 * Deactivate the current license.
 */
export function deactivateLicense() {
  saveToStorage(PRO_KEY, false);
  saveToStorage(LICENSE_KEY, null);
}

/**
 * Generate a valid license key (for testing/demo purposes).
 * @returns {string} A valid license key.
 */
export function generateDemoLicense() {
  const body = Array.from({ length: 8 }, () =>
    'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789'[Math.floor(Math.random() * 36)]
  ).join('');
  const checksum = simpleHash('RESUMEFORGE_' + body).toUpperCase();
  return `RF-${body}-${checksum}`;
}
