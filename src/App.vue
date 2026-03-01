<script setup>
import { ref, onMounted } from 'vue'
import { useTripBudget } from './composables/useTripBudget'
import { useExpenses } from './composables/useExpenses'
import { useStorage } from './composables/useStorage'
import { EXPENSE_CATEGORIES } from './constants/categories'
import BudgetSetup from './components/BudgetSetup.vue'
import BudgetSummary from './components/BudgetSummary.vue'
import ExpenseForm from './components/ExpenseForm.vue'
import ExpenseList from './components/ExpenseList.vue'
import CategoryChart from './components/CategoryChart.vue'

// Initialize composables
const { budget, destination, setBudget, loadBudget } = useTripBudget()
const { expenses, totalSpent, remainingBudget, categoryTotals, addExpense, updateExpense, deleteExpense, loadExpenses } = useExpenses(budget)
const { isStorageAvailable } = useStorage()

// View state management
const isBudgetConfigured = ref(false)
const budgetError = ref('')
const expenseError = ref('')
const editingExpense = ref(null)
const storageAvailable = ref(true)

// Load data on mount
onMounted(() => {
  // Check storage availability
  storageAvailable.value = isStorageAvailable()
  
  loadBudget()
  loadExpenses()
  
  // Check if budget is configured
  if (budget.value > 0) {
    isBudgetConfigured.value = true
  }
})

// Handle budget setup submission
function handleBudgetSubmit({ budget: budgetAmount, destination: dest }) {
  budgetError.value = ''
  
  const result = setBudget(budgetAmount, dest)
  
  if (result && result.error) {
    budgetError.value = result.message
  } else {
    isBudgetConfigured.value = true
  }
}

// Handle expense form submission (add or update)
function handleExpenseSubmit(expense) {
  expenseError.value = ''
  
  let result
  if (editingExpense.value) {
    // Update existing expense
    result = updateExpense(editingExpense.value.id, expense)
  } else {
    // Add new expense
    result = addExpense(expense)
  }
  
  if (result && result.error) {
    expenseError.value = result.message
  } else {
    editingExpense.value = null
  }
}

// Handle expense edit
function handleExpenseEdit(id) {
  const expense = expenses.value.find(exp => exp.id === id)
  if (expense) {
    editingExpense.value = expense
    expenseError.value = ''
  }
}

// Handle expense edit cancel
function handleExpenseCancel() {
  editingExpense.value = null
  expenseError.value = ''
}

// Handle expense deletion with confirmation
function handleExpenseDelete(id) {
  const confirmed = confirm('Are you sure you want to delete this expense?')
  
  if (confirmed) {
    const result = deleteExpense(id)
    
    if (result && result.error) {
      alert(`Error deleting expense: ${result.message}`)
    }
  }
}
</script>

<template>
  <div class="app">
    <header>
      <h1>Travel Expense Tracker</h1>
    </header>

    <!-- Storage warning message -->
    <div v-if="!storageAvailable" class="storage-warning">
      Data persistence is unavailable. Your data will not be saved.
    </div>

    <main>
      <!-- Budget Setup View -->
      <div v-if="!isBudgetConfigured" class="budget-setup-view">
        <BudgetSetup
          :budget="budget"
          :destination="destination"
          :error="budgetError"
          @submit="handleBudgetSubmit"
        />
      </div>

      <!-- Dashboard View -->
      <div v-else class="dashboard-view">
        <div class="trip-header">
          <h2>{{ destination }}</h2>
        </div>

        <BudgetSummary
          :budget="budget"
          :totalSpent="totalSpent"
          :remainingBudget="remainingBudget"
        />

        <div class="dashboard-content">
          <div class="expense-section">
            <h3>{{ editingExpense ? 'Edit Expense' : 'Add Expense' }}</h3>
            <ExpenseForm
              :expense="editingExpense"
              :categories="EXPENSE_CATEGORIES"
              :error="expenseError"
              @submit="handleExpenseSubmit"
              @cancel="handleExpenseCancel"
            />

            <h3>Expenses</h3>
            <ExpenseList
              :expenses="expenses"
              @edit="handleExpenseEdit"
              @delete="handleExpenseDelete"
            />
          </div>

          <div class="chart-section">
            <h3>Spending by Category</h3>
            <CategoryChart :categoryTotals="categoryTotals" />
          </div>
        </div>
      </div>
    </main>
  </div>
</template>

<style scoped>
.app {
  max-width: 1400px;
  margin: 0 auto;
  padding: 2rem;
  min-height: 100vh;
}

header {
  text-align: center;
  margin-bottom: 3rem;
  padding: 2rem 0;
}

h1 {
  color: var(--bg-primary);
  font-size: 3rem;
  font-weight: 700;
  margin: 0;
  text-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  letter-spacing: -0.5px;
}

.storage-warning {
  background: linear-gradient(135deg, #fef3c7 0%, #fde68a 100%);
  color: #92400e;
  padding: 1rem 1.5rem;
  border-radius: 12px;
  margin-bottom: 2rem;
  text-align: center;
  font-weight: 500;
  box-shadow: var(--shadow-md);
  border: 1px solid #fcd34d;
}

.trip-header {
  text-align: center;
  margin-bottom: 2rem;
  padding: 1.5rem;
  background: linear-gradient(135deg, rgba(255, 255, 255, 0.95) 0%, rgba(255, 255, 255, 0.9) 100%);
  border-radius: 16px;
  box-shadow: var(--shadow-lg);
}

.trip-header h2 {
  color: #c96b7aff;
  font-size: 2.5rem;
  font-weight: 700;
  margin: 0;
  letter-spacing: -0.5px;
}

.budget-setup-view {
  max-width: 600px;
  margin: 0 auto;
  background: var(--bg-primary);
  border-radius: 20px;
  padding: 3rem;
  box-shadow: var(--shadow-xl);
}

.dashboard-view {
  width: 100%;
}

.dashboard-content {
  display: grid;
  grid-template-columns: 1.5fr 1fr;
  gap: 2rem;
  margin-top: 2rem;
}

.expense-section,
.chart-section {
  background: var(--bg-primary);
  padding: 2rem;
  border-radius: 16px;
  box-shadow: var(--shadow-lg);
  transition: transform 0.2s ease, box-shadow 0.2s ease;
}

.expense-section:hover,
.chart-section:hover {
  transform: translateY(-2px);
  box-shadow: var(--shadow-xl);
}

h3 {
  color: #a65865ff;
  font-size: 1.5rem;
  font-weight: 600;
  margin-top: 0;
  margin-bottom: 1.5rem;
  padding-bottom: 0.75rem;
  border-bottom: 2px solid var(--bg-tertiary);
}

@media (max-width: 1024px) {
  .dashboard-content {
    grid-template-columns: 1fr;
  }
  
  h1 {
    font-size: 2.5rem;
  }
  
  .trip-header h2 {
    font-size: 2rem;
  }
}

@media (max-width: 640px) {
  .app {
    padding: 1rem;
  }
  
  .budget-setup-view {
    padding: 2rem 1.5rem;
  }
  
  .expense-section,
  .chart-section {
    padding: 1.5rem;
  }
  
  h1 {
    font-size: 2rem;
  }
}
</style>
