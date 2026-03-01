/**
 * useStorage composable
 * Provides localStorage abstraction for data persistence
 * 
 * Validates: Requirements 8.1, 8.2, 8.3, 8.4
 */

export function useStorage() {
  /**
   * Check if localStorage is available
   * @returns {boolean} True if localStorage is available, false otherwise
   */
  function isStorageAvailable() {
    try {
      const testKey = '__storage_test__'
      localStorage.setItem(testKey, 'test')
      localStorage.removeItem(testKey)
      return true
    } catch (error) {
      return false
    }
  }
  /**
   * Save data to localStorage with JSON serialization
   * @param {string} key - Storage key
   * @param {*} data - Data to store (will be JSON serialized)
   * @throws {Error} When storage quota is exceeded
   */
  function saveToStorage(key, data) {
    try {
      const serialized = JSON.stringify(data)
      localStorage.setItem(key, serialized)
    } catch (error) {
      if (error.name === 'QuotaExceededError') {
        console.error('Storage quota exceeded:', error)
        throw new Error('Unable to save data. Storage quota exceeded.')
      }
      throw error
    }
  }

  /**
   * Load data from localStorage with JSON deserialization
   * @param {string} key - Storage key
   * @param {*} defaultValue - Default value to return if key not found or parse error
   * @returns {*} Parsed data or defaultValue
   */
  function loadFromStorage(key, defaultValue) {
    try {
      const item = localStorage.getItem(key)
      
      if (item === null) {
        return defaultValue
      }
      
      return JSON.parse(item)
    } catch (error) {
      console.error('Error loading from storage:', error)
      console.info('Unable to load previous data. Starting fresh.')
      return defaultValue
    }
  }

  return {
    saveToStorage,
    loadFromStorage,
    isStorageAvailable
  }
}
