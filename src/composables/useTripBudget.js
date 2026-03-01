import { ref, readonly } from 'vue'
import { useStorage } from './useStorage'

/**
 * useTripBudget composable
 * Manages trip budget configuration and validation
 * 
 * Validates: Requirements 1.1, 1.2, 1.3, 8.1, 8.3, 9.1
 */

const STORAGE_KEY = 'trip-budget'

export function useTripBudget() {
  const budget = ref(0)
  const destination = ref('')
  const { saveToStorage, loadFromStorage } = useStorage()

  /**
   * Set budget and destination with validation
   * @param {number} amount - Budget amount (must be >= 0)
   * @param {string} dest - Destination name
   * @returns {Object|null} Error object if validation fails, null if successful
   */
  function setBudget(amount, dest) {
    // Validate budget amount (must not be negative)
    if (amount < 0) {
      return {
        error: true,
        message: 'Budget cannot be negative'
      }
    }

    // Update state
    budget.value = amount
    destination.value = dest

    // Save to storage
    try {
      saveToStorage(STORAGE_KEY, {
        budget: amount,
        destination: dest
      })
      return null
    } catch (error) {
      return {
        error: true,
        message: error.message
      }
    }
  }

  /**
   * Load budget and destination from storage
   */
  function loadBudget() {
    const data = loadFromStorage(STORAGE_KEY, { budget: 0, destination: '' })
    budget.value = data.budget
    destination.value = data.destination
  }

  return {
    budget: readonly(budget),
    destination: readonly(destination),
    setBudget,
    loadBudget
  }
}
