import { ref, readonly, computed } from 'vue'
import { useStorage } from './useStorage'
import { EXPENSE_CATEGORIES } from '../constants/categories'

/**
 * useExpenses composable
 * Manages expense CRUD operations and computed aggregations
 * 
 * Validates: Requirements 2.1, 2.3, 2.4, 3.1, 3.2, 3.3, 4.2, 5.1, 5.2, 5.5, 7.2, 8.2, 8.4, 9.2, 9.3
 */

const STORAGE_KEY = 'trip-expenses'

export function useExpenses(budget) {
  const expenses = ref([])
  const { saveToStorage, loadFromStorage } = useStorage()

  /**
   * Validate expense data
   * @param {Object} expense - Expense object to validate
   * @returns {Object|null} Error object if validation fails, null if successful
   */
  function validateExpense(expense) {
    // Check for required fields
    const requiredFields = ['name', 'amount', 'category', 'dateAdded']
    const missingFields = requiredFields.filter(field => !expense[field] && expense[field] !== 0)
    
    if (missingFields.length > 0) {
      return {
        error: true,
        message: `Please fill in all required fields: ${missingFields.join(', ')}`
      }
    }

    // Validate amount > 0
    if (expense.amount <= 0) {
      return {
        error: true,
        message: 'Amount must be greater than 0'
      }
    }

    // Validate category is in EXPENSE_CATEGORIES
    if (!EXPENSE_CATEGORIES.includes(expense.category)) {
      return {
        error: true,
        message: 'Please select a valid category'
      }
    }

    return null
  }

  /**
   * Add a new expense
   * @param {Object} expense - Expense object { name, description, amount, category, dateAdded }
   * @returns {Object|null} Error object if validation fails, null if successful
   */
  function addExpense(expense) {
    // Validate expense
    const validationError = validateExpense(expense)
    if (validationError) {
      return validationError
    }

    // Generate unique ID (timestamp-based)
    const newExpense = {
      id: `${Date.now()}-${Math.random().toString(36).substring(2, 11)}`,
      ...expense
    }

    // Add to expenses array
    expenses.value.push(newExpense)

    // Save to storage
    try {
      saveToStorage(STORAGE_KEY, expenses.value)
      return null
    } catch (error) {
      // Rollback on storage error
      expenses.value.pop()
      return {
        error: true,
        message: error.message
      }
    }
  }

  /**
   * Update an existing expense
   * @param {string} id - Expense ID
   * @param {Object} updatedExpense - Updated expense data
   * @returns {Object|null} Error object if validation fails, null if successful
   */
  function updateExpense(id, updatedExpense) {
    // Validate expense
    const validationError = validateExpense(updatedExpense)
    if (validationError) {
      return validationError
    }

    // Find expense index
    const index = expenses.value.findIndex(exp => exp.id === id)
    if (index === -1) {
      return {
        error: true,
        message: 'Expense not found'
      }
    }

    // Store old expense for rollback
    const oldExpense = { ...expenses.value[index] }

    // Update expense
    expenses.value[index] = {
      id,
      ...updatedExpense
    }

    // Save to storage
    try {
      saveToStorage(STORAGE_KEY, expenses.value)
      return null
    } catch (error) {
      // Rollback on storage error
      expenses.value[index] = oldExpense
      return {
        error: true,
        message: error.message
      }
    }
  }

  /**
   * Delete an expense
   * @param {string} id - Expense ID
   * @returns {Object|null} Error object if operation fails, null if successful
   */
  function deleteExpense(id) {
    // Find expense index
    const index = expenses.value.findIndex(exp => exp.id === id)
    if (index === -1) {
      return {
        error: true,
        message: 'Expense not found'
      }
    }

    // Store deleted expense for rollback
    const deletedExpense = expenses.value[index]

    // Remove from array
    expenses.value.splice(index, 1)

    // Save to storage
    try {
      saveToStorage(STORAGE_KEY, expenses.value)
      return null
    } catch (error) {
      // Rollback on storage error
      expenses.value.splice(index, 0, deletedExpense)
      return {
        error: true,
        message: error.message
      }
    }
  }

  /**
   * Load expenses from storage
   */
  function loadExpenses() {
    const data = loadFromStorage(STORAGE_KEY, [])
    expenses.value = data
  }

  /**
   * Computed: Total amount spent across all expenses
   * Returns 0 if no expenses exist
   */
  const totalSpent = computed(() => {
    if (expenses.value.length === 0) {
      return 0
    }
    return expenses.value.reduce((sum, expense) => sum + expense.amount, 0)
  })

  /**
   * Computed: Remaining budget (budget - totalSpent)
   */
  const remainingBudget = computed(() => {
    return budget.value - totalSpent.value
  })

  /**
   * Computed: Category totals (grouped by category and summed)
   * Returns object with category names as keys and total amounts as values
   */
  const categoryTotals = computed(() => {
    const totals = {}
    
    expenses.value.forEach(expense => {
      if (!totals[expense.category]) {
        totals[expense.category] = 0
      }
      totals[expense.category] += expense.amount
    })
    
    return totals
  })

  return {
    expenses: readonly(expenses),
    totalSpent,
    remainingBudget,
    categoryTotals,
    addExpense,
    updateExpense,
    deleteExpense,
    loadExpenses
  }
}
