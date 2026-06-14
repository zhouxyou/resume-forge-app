/**
 * Storage utility for ResumeForge.
 * All keys use the prefix 'resumeforge_'.
 */

const PREFIX = 'resumeforge_';

/**
 * Save data to localStorage.
 * @param {string} key - The storage key (without prefix).
 * @param {*} value - The value to store (will be JSON serialized).
 */
export function saveToStorage(key, value) {
  try {
    const serialized = JSON.stringify(value);
    localStorage.setItem(PREFIX + key, serialized);
  } catch (err) {
    console.error(`Failed to save ${key} to localStorage:`, err);
  }
}

/**
 * Load data from localStorage.
 * @param {string} key - The storage key (without prefix).
 * @param {*} defaultValue - Default value if key doesn't exist.
 * @returns {*} The parsed value or defaultValue.
 */
export function loadFromStorage(key, defaultValue = null) {
  try {
    const serialized = localStorage.getItem(PREFIX + key);
    if (serialized === null) {
      return defaultValue;
    }
    return JSON.parse(serialized);
  } catch (err) {
    console.error(`Failed to load ${key} from localStorage:`, err);
    return defaultValue;
  }
}

/**
 * Remove a key from localStorage.
 * @param {string} key - The storage key (without prefix).
 */
export function removeFromStorage(key) {
  try {
    localStorage.removeItem(PREFIX + key);
  } catch (err) {
    console.error(`Failed to remove ${key} from localStorage:`, err);
  }
}

/**
 * Clear all ResumeForge data from localStorage.
 */
export function clearAllStorage() {
  try {
    const keysToRemove = [];
    for (let i = 0; i < localStorage.length; i++) {
      const key = localStorage.key(i);
      if (key && key.startsWith(PREFIX)) {
        keysToRemove.push(key);
      }
    }
    keysToRemove.forEach((key) => localStorage.removeItem(key));
  } catch (err) {
    console.error('Failed to clear localStorage:', err);
  }
}
