# Design Document: Travel Expense Tracker

## Overview

The Travel Expense Tracker is a client-side Vue 3 application that enables users to manage expenses for a single trip. The application follows a composable-based architecture where all business logic resides in reusable composable functions, while Vue components remain purely presentational. Data persistence is achieved through browser localStorage, eliminating the need for backend services.

The application provides three main functional areas:
1. Trip configuration (budget and destination setup)
2. Expense management (create, read, update, delete operations)
3. Data visualization (budget summary and category-based pie chart)

The architecture emphasizes separation of concerns, with composables handling state management, validation, and persistence, while components focus solely on rendering UI and emitting user events.

## Architecture

### High-Level Architecture

```
┌─────────────────────────────────────────────────────────┐
│                     Vue Application                      │
│                                                          │
│  ┌────────────────────────────────────────────────────┐ │
│  │           Presentational Components                │ │
│  │  ┌──────────┐ ┌──────────┐ ┌──────────────────┐  │ │
│  │  │  Budget  │ │ Expense  │ │   Category       │  │ │
│  │  │  Setup   │ │   List   │ │   Chart          │  │ │
│  │  └────┬─────┘ └────┬─────┘ └────┬─────────────┘  │ │
│  │       │            │             │                 │ │
│  │       └────────────┴─────────────┘                 │ │
│  │                    │                                │ │
│  │                    ▼                                │ │
│  │         ┌──────────────────────┐                   │ │
│  │         │   App.vue (Root)     │                   │ │
│  │         └──────────┬───────────┘                   │ │
│  └────────────────────┼────────────────────────────────┘ │
│                       │                                   │
│  ┌────────────────────┼────────────────────────────────┐ │
│  │                    ▼        Composables Layer       │ │
│  │  ┌─────────────────────────────────────────────┐   │ │
│  │  │         useTripBudget()                     │   │ │
│  │  │  - budget state                             │   │ │
│  │  │  - destination state                        │   │ │
│  │  │  - setBudget()                              │   │ │
│  │  └─────────────────┬───────────────────────────┘   │ │
│  │                    │                                │ │
│  │  ┌─────────────────▼───────────────────────────┐   │ │
│  │  │         useExpenses()                       │   │ │
│  │  │  - expenses state                           │   │ │
│  │  │  - addExpense()                             │   │ │
│  │  │  - updateExpense()                          │   │ │
│  │  │  - deleteExpense()                          │   │ │
│  │  │  - totalSpent computed                      │   │ │
│  │  │  - remainingBudget computed                 │   │ │
│  │  │  - categoryTotals computed                  │   │ │
│  │  └─────────────────┬───────────────────────────┘   │ │
│  │                    │                                │ │
│  │  ┌─────────────────▼───────────────────────────┐   │ │
│  │  │         useStorage()                        │   │ │
│  │  │  - saveToStorage()                          │   │ │
│  │  │  - loadFromStorage()                        │   │ │
│  │  └─────────────────┬───────────────────────────┘   │ │
│  └────────────────────┼────────────────────────────────┘ │
│                       │                                   │
│                       ▼                                   │
│              ┌─────────────────┐                         │
│              │  localStorage   │                         │
│              └─────────────────┘                         │
└─────────────────────────────────────────────────────────┘
```

### Component Structure

The application uses a flat component hierarchy with conditional rendering instead of routing:

- **App.vue**: Root component that orchestrates the application state and view management
- **BudgetSetup.vue**: Presentational component for trip budget and destination configuration
- **ExpenseForm.vue**: Presentational component for adding/editing expenses
- **ExpenseList.vue**: Presentational component for displaying expense items
- **ExpenseItem.vue**: Presentational component for individual expense display with actions
- **BudgetSummary.vue**: Presentational component for displaying spending totals
- **CategoryChart.vue**: Presentational component for pie chart visualization using Chart.js

### Composable Structure

Business logic is organized into three main composables:

1. **useTripBudget**: Manages trip budget and destination state
2. **useExpenses**: Manages expense CRUD operations and computed aggregations
3. **useStorage**: Handles localStorage persistence operations

## Components and Interfaces

### Composables

#### useTripBudget()

Manages trip budget configuration and validation.

```javascript
export function useTripBudget() {
  const budget = ref(0)
  const destination = ref('')
  
  function setBudget(amount, dest) {
    // Validates amount >= 0
    // Updates budget and destination
    // Triggers storage save
  }
  
  function loadBudget() {
    // Loads from storage
  }
  
  return {
    budget: readonly(budget),
    destination: readonly(destination),
    setBudget,
    loadBudget
  }
}
```

**Responsibilities:**
- Validate budget amount (must not be negative)
- Maintain budget and destination state
- Coordinate with storage layer for persistence

#### useExpenses(budget)

Manages expense collection and provides computed aggregations.

```javascript
export function useExpenses(budget) {
  const expenses = ref([])
  
  const totalSpent = computed(() => {
    // Sum all expense amounts
  })
  
  const remainingBudget = computed(() => {
    // budget - totalSpent
  })
  
  const categoryTotals = computed(() => {
    // Group expenses by category and sum amounts
  })
  
  function addExpense(expense) {
    // Validates amount > 0
    // Validates required fields
    // Adds to expenses array
    // Triggers storage save
  }
  
  function updateExpense(id, updatedExpense) {
    // Validates amount > 0
    // Updates expense in array
    // Triggers storage save
  }
  
  function deleteExpense(id) {
    // Removes expense from array
    // Triggers storage save
  }
  
  function loadExpenses() {
    // Loads from storage
  }
  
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
```

**Responsibilities:**
- Validate expense data (amount > 0, required fields)
- Maintain expense collection state
- Calculate aggregations (total spent, remaining budget, category totals)
- Coordinate with storage layer for persistence

#### useStorage()

Provides localStorage abstraction for data persistence.

```javascript
export function useStorage() {
  function saveToStorage(key, data) {
    // Serializes data to JSON
    // Stores in localStorage
  }
  
  function loadFromStorage(key, defaultValue) {
    // Retrieves from localStorage
    // Deserializes JSON
    // Returns defaultValue if not found or parse error
  }
  
  return {
    saveToStorage,
    loadFromStorage
  }
}
```

**Responsibilities:**
- Serialize/deserialize data to/from JSON
- Handle localStorage API interactions
- Provide error handling for storage operations

### Constants

#### EXPENSE_CATEGORIES

A constant array defining available expense categories.

```javascript
export const EXPENSE_CATEGORIES = [
  'Food',
  'Transport',
  'Accommodation',
  'Entertainment',
  'Shopping',
  'Other'
]
```

### Components

All components follow the presentational pattern: they receive data via props and communicate changes via emitted events. No component directly manages business logic or storage.

#### BudgetSetup.vue

**Props:**
- `budget`: Number - Current budget amount
- `destination`: String - Current destination name

**Events:**
- `submit`: Emitted with `{ budget: Number, destination: String }` when form is submitted

**Responsibilities:**
- Render budget and destination input fields
- Emit submit event with form data
- Display validation errors passed from parent

#### ExpenseForm.vue

**Props:**
- `expense`: Object (optional) - Expense to edit (null for new expense)
- `categories`: Array - Available expense categories

**Events:**
- `submit`: Emitted with expense object `{ name, description, amount, category, dateAdded }`
- `cancel`: Emitted when user cancels editing

**Responsibilities:**
- Render expense input fields (name, description, amount, category, date)
- Populate fields with expense data when editing
- Emit submit event with form data
- Emit cancel event when editing is cancelled
- Display validation errors passed from parent

#### ExpenseList.vue

**Props:**
- `expenses`: Array - List of expense objects

**Events:**
- `edit`: Emitted with expense id when edit is clicked
- `delete`: Emitted with expense id when delete is clicked

**Responsibilities:**
- Render list of ExpenseItem components
- Display empty state when no expenses exist
- Forward edit/delete events from child components

#### ExpenseItem.vue

**Props:**
- `expense`: Object - Expense data `{ id, name, description, amount, category, dateAdded }`

**Events:**
- `edit`: Emitted with expense id
- `delete`: Emitted with expense id

**Responsibilities:**
- Render single expense details
- Format amount with PHP currency
- Provide edit and delete action buttons

#### BudgetSummary.vue

**Props:**
- `budget`: Number - Total budget
- `totalSpent`: Number - Total amount spent
- `remainingBudget`: Number - Remaining budget

**Responsibilities:**
- Display budget, total spent, and remaining budget
- Format amounts with PHP currency

#### CategoryChart.vue

**Props:**
- `categoryTotals`: Object - Map of category names to total amounts

**Responsibilities:**
- Render pie chart using Chart.js
- Display empty state when no data exists
- Use distinct colors for each category segment

## Data Models

### Trip

Represents the trip configuration.

```javascript
{
  budget: Number,        // Total budget amount (>= 0)
  destination: String    // Trip destination name
}
```

### Expense

Represents a single expense entry.

```javascript
{
  id: String,            // Unique identifier (UUID or timestamp-based)
  name: String,          // Expense name (required)
  description: String,   // Expense description (optional)
  amount: Number,        // Expense amount in PHP (> 0)
  category: String,      // Category from EXPENSE_CATEGORIES
  dateAdded: String      // ISO 8601 date string
}
```

### Storage Schema

Data is stored in localStorage using two keys:

**Key: `trip-budget`**
```javascript
{
  budget: Number,
  destination: String
}
```

**Key: `trip-expenses`**
```javascript
[
  {
    id: String,
    name: String,
    description: String,
    amount: Number,
    category: String,
    dateAdded: String
  },
  // ... more expenses
]
```

## Correctness Properties


*A property is a characteristic or behavior that should hold true across all valid executions of a system—essentially, a formal statement about what the system should do. Properties serve as the bridge between human-readable specifications and machine-verifiable correctness guarantees.*

### Property 1: Budget validation rejects negative amounts

*For any* budget amount that is negative, the validation should reject the submission and display an error message indicating that the budget cannot be negative.

**Validates: Requirements 1.2, 9.1**

### Property 2: Expense amount validation rejects non-positive amounts

*For any* expense amount that is zero or negative, the validation should reject the submission and display an error message indicating that the amount must be greater than zero.

**Validates: Requirements 2.3, 3.2, 9.2**

### Property 3: Required field validation

*For any* expense submission where required fields (name, amount, category, dateAdded) are missing, the validation should reject the submission and display an error message indicating which fields are missing.

**Validates: Requirements 9.3**

### Property 4: Error clearing on input correction

*For any* form with validation errors, when the user corrects the invalid input to make it valid, the error messages should be cleared.

**Validates: Requirements 9.4**

### Property 5: Trip configuration storage round-trip

*For any* valid trip configuration (budget and destination), storing the configuration to localStorage and then loading it back should produce an equivalent trip configuration with the same budget amount and destination string.

**Validates: Requirements 1.3, 8.1, 8.3**

### Property 6: Expense data storage round-trip

*For any* list of valid expenses, storing the expense list to localStorage and then loading it back should produce an equivalent expense list where each expense has the same id, name, description, amount, category, and dateAdded values.

**Validates: Requirements 2.4, 3.3, 4.2, 8.2, 8.4, 8.5**

### Property 7: Total spent calculation

*For any* list of expenses, the calculated total spent should equal the sum of all expense amounts. When the expense list is empty, the total spent should be 0.

**Validates: Requirements 5.1, 5.5**

### Property 8: Remaining budget calculation

*For any* budget amount and list of expenses, the calculated remaining budget should equal the budget amount minus the total spent (sum of all expense amounts).

**Validates: Requirements 5.2**

### Property 9: Category totals calculation

*For any* list of expenses, the calculated category totals should group expenses by category and sum the amounts for each category, such that the sum of all category totals equals the total spent.

**Validates: Requirements 7.2**

### Property 10: Expense edit field population

*For any* expense selected for editing, all input fields (name, description, amount, category, dateAdded) should be populated with the current values from that expense.

**Validates: Requirements 3.1**

### Property 11: Deletion cancellation preserves state

*For any* expense, when deletion is initiated but then cancelled, the expense should remain in the expense list with all fields unchanged.

**Validates: Requirements 4.4**

### Property 12: Expense display includes all fields

*For any* expense in the expense list, the rendered display should include the expense name, description, amount formatted with PHP currency, category, and date added.

**Validates: Requirements 6.2**

### Property 13: PHP currency formatting

*For any* numeric amount displayed in the application (budget, expense amount, total spent, remaining budget), the formatted output should include "PHP" or "₱" currency indicator.

**Validates: Requirements 2.6**

### Property 14: Dashboard reflects expense additions

*For any* valid expense added to the system, the dashboard should immediately display the new expense in the expense list and update the total spent and remaining budget calculations.

**Validates: Requirements 2.5**

### Property 15: Dashboard reflects expense modifications

*For any* expense that is modified with valid data, the dashboard should immediately display the updated expense details in the expense list and update the total spent and remaining budget calculations if the amount changed.

**Validates: Requirements 3.4**

### Property 16: Dashboard reflects expense deletions

*For any* expense that is deleted, the dashboard should immediately remove the expense from the expense list and update the total spent and remaining budget calculations.

**Validates: Requirements 4.3**

### Property 17: Budget and destination display

*For any* trip configuration with a budget and destination, the dashboard should display both the budget amount (formatted with PHP currency) and the destination string.

**Validates: Requirements 1.4**

### Property 18: All expenses displayed in list

*For any* list of expenses, the dashboard expense list should display all expenses from the list, with no expenses missing or duplicated.

**Validates: Requirements 6.1**

### Property 19: Pie chart generation from expenses

*For any* non-empty list of expenses, the application should generate a pie chart with segments corresponding to each category that has expenses, where each segment represents the category total.

**Validates: Requirements 7.1**

## Error Handling

### Validation Errors

The application handles validation errors at the composable level before state mutations occur:

1. **Budget Validation**:
   - Negative budget amounts are rejected with error message: "Budget cannot be negative"
   - Empty destination is allowed (optional field)

2. **Expense Validation**:
   - Amount <= 0 is rejected with error message: "Amount must be greater than 0"
   - Missing required fields (name, amount, category) are rejected with error message: "Please fill in all required fields: [field names]"
   - Invalid category (not in EXPENSE_CATEGORIES) is rejected with error message: "Please select a valid category"

3. **Error State Management**:
   - Validation errors are returned from composable functions as error objects
   - Components display error messages to users
   - Error messages are cleared when user modifies the invalid input
   - Validation occurs before any state mutation or storage operation

### Storage Errors

The application handles localStorage errors gracefully:

1. **Storage Quota Exceeded**:
   - Catch QuotaExceededError when saving
   - Display error message: "Unable to save data. Storage quota exceeded."
   - Maintain current in-memory state

2. **Storage Unavailable**:
   - Check for localStorage availability on app initialization
   - If unavailable, display warning: "Data persistence is unavailable. Your data will not be saved."
   - Continue with in-memory state only

3. **Parse Errors**:
   - Catch JSON parse errors when loading from storage
   - Log error to console for debugging
   - Return default values (empty budget/expenses)
   - Display info message: "Unable to load previous data. Starting fresh."

### User Confirmation

The application requires user confirmation for destructive actions:

1. **Expense Deletion**:
   - Display confirmation dialog: "Are you sure you want to delete this expense?"
   - Provide "Confirm" and "Cancel" options
   - Only proceed with deletion if user confirms
   - No confirmation needed for cancelling an edit operation

## Testing Strategy

### Important Note

Per the project steering document, testing implementation is explicitly excluded from the project scope. This section documents the testing approach for reference and future use, but no test code will be created during the implementation phase.

### Testing Approach Overview

If testing were to be implemented in the future, the application would benefit from a dual testing approach combining unit tests for specific scenarios and property-based tests for universal behaviors.

### Recommended Testing Framework

- **Unit Testing**: Vitest (Vite's native test runner)
- **Property-Based Testing**: fast-check (JavaScript property-based testing library)
- **Component Testing**: @vue/test-utils for Vue component testing
- **Minimum Iterations**: 100 iterations per property test

### Unit Testing Focus Areas

Unit tests would cover:

1. **Specific Examples**:
   - Budget setup with valid values (e.g., budget: 10000, destination: "Tokyo")
   - Expense creation with all fields populated
   - Expense editing workflow (select, modify, save)

2. **Edge Cases**:
   - Empty expense list displays empty state message
   - Empty expense list shows total spent as 0
   - Empty expense list shows empty chart state
   - Deletion cancellation preserves expense

3. **Integration Points**:
   - App.vue orchestrates composables correctly
   - Components emit events with correct payloads
   - Confirmation dialog appears on delete initiation

4. **Error Conditions**:
   - Storage quota exceeded handling
   - Storage unavailable handling
   - JSON parse error handling

### Property-Based Testing Focus Areas

Property tests would verify universal behaviors across randomized inputs. Each property test would:
- Run minimum 100 iterations with randomized data
- Reference the design document property in a comment tag
- Use fast-check generators for data creation

**Property Test Configuration Example**:
```javascript
// Feature: travel-expense-tracker, Property 7: Total spent calculation
test('total spent equals sum of all expense amounts', () => {
  fc.assert(
    fc.property(
      fc.array(expenseGenerator()),
      (expenses) => {
        const total = calculateTotalSpent(expenses)
        const expected = expenses.reduce((sum, e) => sum + e.amount, 0)
        expect(total).toBe(expected)
      }
    ),
    { numRuns: 100 }
  )
})
```

**Properties That Would Be Tested**:

All 19 correctness properties defined in this document would be implemented as property-based tests, including:
- Validation properties (1-4)
- Storage round-trip properties (5-6)
- Calculation properties (7-9)
- UI behavior properties (10-19)

### Test Organization Structure

```
tests/
├── unit/
│   ├── composables/
│   │   ├── useTripBudget.test.js
│   │   ├── useExpenses.test.js
│   │   └── useStorage.test.js
│   └── components/
│       ├── BudgetSetup.test.js
│       ├── ExpenseForm.test.js
│       ├── ExpenseList.test.js
│       ├── ExpenseItem.test.js
│       ├── BudgetSummary.test.js
│       └── CategoryChart.test.js
└── properties/
    ├── validation.properties.test.js
    ├── storage.properties.test.js
    ├── calculations.properties.test.js
    └── ui.properties.test.js
```

### Coverage Goals

If testing were implemented:
- Composables: 100% line coverage (all business logic)
- Components: 90% line coverage (focus on logic, not purely presentational code)
- Property tests: All 19 correctness properties
- Unit tests: All edge cases and examples
