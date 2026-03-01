v# Implementation Plan: Travel Expense Tracker

## Overview

This implementation plan builds a single-trip expense tracker using Vue 3 Composition API, Vite, and localStorage. The architecture follows a composable-first approach where all business logic resides in reusable composables, while components remain purely presentational. The implementation progresses from foundational utilities and composables through component development, culminating in full integration and data visualization.

## Tasks

- [x] 1. Set up project structure and constants
  - Initialize Vite + Vue 3 project with JavaScript
  - Create directory structure: `src/composables/`, `src/components/`, `src/constants/`
  - Define EXPENSE_CATEGORIES constant array in `src/constants/categories.js`
  - _Requirements: 10.4, 2.2_

- [x] 2. Implement storage composable
  - [x] 2.1 Create useStorage composable in `src/composables/useStorage.js`
    - Implement `saveToStorage(key, data)` function with JSON serialization
    - Implement `loadFromStorage(key, defaultValue)` function with JSON deserialization
    - Add error handling for QuotaExceededError and parse errors
    - _Requirements: 8.3, 8.4_

- [x] 3. Implement trip budget composable
  - [x] 3.1 Create useTripBudget composable in `src/composables/useTripBudget.js`
    - Define reactive `budget` and `destination` refs
    - Implement `setBudget(amount, dest)` with validation (amount >= 0)
    - Implement `loadBudget()` to load from storage using useStorage
    - Return readonly refs and functions
    - _Requirements: 1.1, 1.2, 1.3, 8.1, 8.3, 9.1_

- [x] 4. Implement expenses composable
  - [x] 4.1 Create useExpenses composable in `src/composables/useExpenses.js`
    - Define reactive `expenses` ref (array)
    - Implement `addExpense(expense)` with validation (amount > 0, required fields)
    - Implement `updateExpense(id, updatedExpense)` with validation
    - Implement `deleteExpense(id)` to remove expense
    - Implement `loadExpenses()` to load from storage using useStorage
    - _Requirements: 2.1, 2.3, 2.4, 3.1, 3.2, 3.3, 4.2, 8.2, 8.4, 9.2, 9.3_

  - [x] 4.2 Add computed properties to useExpenses
    - Implement `totalSpent` computed (sum all expense amounts, 0 if empty)
    - Implement `remainingBudget` computed (budget - totalSpent)
    - Implement `categoryTotals` computed (group by category and sum)
    - _Requirements: 5.1, 5.2, 5.5, 7.2_

- [x] 5. Checkpoint - Verify composables
  - Ensure composables are working correctly with basic manual tests, ask the user if questions arise.

- [x] 6. Implement BudgetSetup component
  - [x] 6.1 Create BudgetSetup.vue in `src/components/`
    - Define props: `budget` (Number), `destination` (String)
    - Create form with input fields for budget and destination
    - Emit `submit` event with `{ budget, destination }` object
    - Display validation error messages (passed from parent)
    - _Requirements: 1.1, 9.1, 9.4_

- [x] 7. Implement BudgetSummary component
  - [x] 7.1 Create BudgetSummary.vue in `src/components/`
    - Define props: `budget`, `totalSpent`, `remainingBudget` (all Numbers)
    - Display all three values formatted with PHP currency (₱)
    - _Requirements: 1.4, 5.3, 5.4, 2.6_

- [x] 8. Implement expense form component
  - [x] 8.1 Create ExpenseForm.vue in `src/components/`
    - Define props: `expense` (Object, optional), `categories` (Array)
    - Create form with fields: name, description, amount, category, dateAdded
    - Populate fields with expense data when editing (if expense prop provided)
    - Emit `submit` event with expense object
    - Emit `cancel` event when user cancels editing
    - Display validation error messages (passed from parent)
    - _Requirements: 2.1, 3.1, 9.2, 9.3, 9.4_

- [x] 9. Implement expense display components
  - [x] 9.1 Create ExpenseItem.vue in `src/components/`
    - Define props: `expense` (Object with id, name, description, amount, category, dateAdded)
    - Display all expense fields with amount formatted as PHP currency
    - Provide edit and delete action buttons
    - Emit `edit` event with expense id
    - Emit `delete` event with expense id
    - _Requirements: 6.2, 2.6_

  - [x] 9.2 Create ExpenseList.vue in `src/components/`
    - Define props: `expenses` (Array)
    - Render ExpenseItem component for each expense
    - Display empty state message when expenses array is empty
    - Forward `edit` and `delete` events from ExpenseItem children
    - _Requirements: 6.1, 6.3, 6.4_

- [x] 10. Implement category chart component
  - [x] 10.1 Create CategoryChart.vue in `src/components/`
    - Install Chart.js dependency: `npm install chart.js`
    - Define props: `categoryTotals` (Object mapping category to amount)
    - Render pie chart using Chart.js with category data
    - Use distinct colors for each category segment
    - Display empty state when categoryTotals is empty or all values are 0
    - _Requirements: 7.1, 7.3, 7.4, 7.5_

- [x] 11. Checkpoint - Verify components
  - Ensure all components render correctly in isolation, ask the user if questions arise.

- [x] 12. Implement App.vue root component
  - [x] 12.1 Wire composables in App.vue
    - Import and initialize useTripBudget, useExpenses, useStorage composables
    - Pass budget ref to useExpenses
    - Call loadBudget() and loadExpenses() on component mount
    - Manage view state for conditional rendering (budget setup vs dashboard)
    - _Requirements: 10.1, 10.2, 10.3, 8.1, 8.2_

  - [x] 12.2 Integrate BudgetSetup component
    - Render BudgetSetup when no budget is configured
    - Handle `submit` event from BudgetSetup
    - Call setBudget() from useTripBudget composable
    - Handle validation errors and pass to BudgetSetup component
    - _Requirements: 1.2, 1.3, 9.1_

  - [x] 12.3 Integrate dashboard components
    - Render BudgetSummary with budget, totalSpent, remainingBudget props
    - Render ExpenseForm with categories constant
    - Render ExpenseList with expenses array
    - Render CategoryChart with categoryTotals computed
    - Use conditional rendering to show dashboard only when budget is configured
    - _Requirements: 1.4, 5.3, 5.4, 6.1, 7.1, 10.3_

  - [x] 12.4 Implement expense CRUD operations in App.vue
    - Handle `submit` event from ExpenseForm for adding expenses
    - Call addExpense() from useExpenses composable
    - Handle validation errors and pass to ExpenseForm component
    - Implement edit mode state to track expense being edited
    - Handle `edit` event from ExpenseList to populate ExpenseForm
    - Handle `submit` event from ExpenseForm for updating expenses
    - Call updateExpense() from useExpenses composable
    - Handle `cancel` event from ExpenseForm to exit edit mode
    - _Requirements: 2.3, 2.4, 2.5, 3.1, 3.2, 3.3, 3.4, 9.2, 9.3_

  - [x] 12.5 Implement expense deletion with confirmation
    - Handle `delete` event from ExpenseList
    - Display browser confirmation dialog: "Are you sure you want to delete this expense?"
    - Call deleteExpense() from useExpenses only if user confirms
    - Preserve expense if user cancels
    - _Requirements: 4.1, 4.2, 4.3, 4.4_

- [x] 13. Add error handling for storage operations
  - [x] 13.1 Implement storage availability check in App.vue
    - Check localStorage availability on app initialization
    - Display warning message if storage is unavailable
    - Allow app to continue with in-memory state only
    - _Requirements: 8.1, 8.2_

  - [x] 13.2 Add storage error handling in composables
    - Catch and handle QuotaExceededError in useStorage saveToStorage
    - Display error message to user when storage quota exceeded
    - Catch and handle JSON parse errors in useStorage loadFromStorage
    - Log parse errors to console and return default values
    - _Requirements: 8.5_

- [x] 14. Final integration and polish
  - [x] 14.1 Verify all requirements are met
    - Test budget setup flow with valid and invalid inputs
    - Test expense CRUD operations (add, edit, delete, cancel)
    - Verify dashboard updates reflect all changes immediately
    - Verify data persists across page reloads
    - Verify empty states display correctly
    - Verify PHP currency formatting on all amounts
    - _Requirements: All_

  - [x] 14.2 Add basic styling
    - Add minimal CSS for layout and readability
    - Ensure form inputs are clearly labeled
    - Style action buttons (edit, delete, submit, cancel)
    - Style validation error messages (red text)
    - Style empty state messages
    - _Requirements: 6.3, 9.3, 9.4_

- [x] 15. Final checkpoint
  - Ensure all functionality works end-to-end, ask the user if questions arise.

## Notes

- All business logic resides in composables; components are purely presentational
- No testing tasks per steering document requirements
- Data persistence uses localStorage with two keys: `trip-budget` and `trip-expenses`
- Validation occurs at composable level before state mutations
- Confirmation dialog uses native browser `confirm()` function
- PHP currency formatting can use Intl.NumberFormat or simple string concatenation
- Chart.js is the only external dependency beyond Vue 3 and Vite
- Each task references specific requirements for traceability
- Checkpoints ensure incremental validation and user feedback opportunities
