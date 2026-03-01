<template>
  <div class="expense-form">
    <form @submit.prevent="handleSubmit">
      <div class="form-group">
        <label for="name">Name *</label>
        <input
          id="name"
          v-model="localExpense.name"
          type="text"
          placeholder="Enter expense name"
          required
        />
      </div>

      <div class="form-group">
        <label for="description">Description</label>
        <input
          id="description"
          v-model="localExpense.description"
          type="text"
          placeholder="Enter description (optional)"
        />
      </div>

      <div class="form-group">
        <label for="amount">Amount (PHP) *</label>
        <input
          id="amount"
          v-model.number="localExpense.amount"
          type="number"
          step="0.01"
          placeholder="Enter amount"
          required
        />
      </div>

      <div class="form-group">
        <label for="category">Category *</label>
        <select
          id="category"
          v-model="localExpense.category"
          required
        >
          <option value="" disabled>Select a category</option>
          <option
            v-for="cat in categories"
            :key="cat"
            :value="cat"
          >
            {{ cat }}
          </option>
        </select>
      </div>

      <div class="form-group">
        <label for="dateAdded">Date *</label>
        <input
          id="dateAdded"
          v-model="localExpense.dateAdded"
          type="date"
          required
        />
      </div>

      <div v-if="errorMessage" class="error-message">
        {{ errorMessage }}
      </div>

      <div class="form-actions">
        <button type="submit" class="btn-submit">
          {{ expense ? 'Update Expense' : 'Add Expense' }}
        </button>
        <button
          v-if="expense"
          type="button"
          class="btn-cancel"
          @click="handleCancel"
        >
          Cancel
        </button>
      </div>
    </form>
  </div>
</template>

<script setup>
import { ref, watch } from 'vue'

const props = defineProps({
  expense: {
    type: Object,
    default: null
  },
  categories: {
    type: Array,
    required: true
  },
  error: {
    type: String,
    default: ''
  }
})

const emit = defineEmits(['submit', 'cancel'])

// Initialize local expense data
const localExpense = ref({
  name: '',
  description: '',
  amount: '',
  category: '',
  dateAdded: new Date().toISOString().split('T')[0]
})

const errorMessage = ref(props.error)

// Watch for expense prop changes (when editing different expense)
watch(() => props.expense, (newExpense) => {
  if (newExpense) {
    localExpense.value = {
      name: newExpense.name || '',
      description: newExpense.description || '',
      amount: newExpense.amount || '',
      category: newExpense.category || '',
      dateAdded: newExpense.dateAdded ? newExpense.dateAdded.split('T')[0] : new Date().toISOString().split('T')[0]
    }
  } else {
    // Reset form when expense is cleared
    localExpense.value = {
      name: '',
      description: '',
      amount: '',
      category: '',
      dateAdded: new Date().toISOString().split('T')[0]
    }
  }
}, { immediate: true })

// Watch for error prop changes from parent
watch(() => props.error, (newError) => {
  errorMessage.value = newError
})

// Clear error message when user corrects input (Requirement 9.4)
watch(localExpense, () => {
  if (errorMessage.value) {
    errorMessage.value = ''
  }
}, { deep: true })

function handleSubmit() {
  // Emit expense data to parent for validation and processing
  emit('submit', {
    ...localExpense.value,
    dateAdded: new Date(localExpense.value.dateAdded).toISOString()
  })
}

function handleCancel() {
  emit('cancel')
}
</script>

<style scoped>
.expense-form {
  padding: 0;
}

.form-group {
  margin-bottom: 1rem;
}

label {
  display: block;
  margin-bottom: 0.5rem;
  font-weight: 500;
  color: #555;
}

input,
select {
  width: 100%;
  padding: 0.75rem;
  border: 1px solid #ddd;
  border-radius: 4px;
  font-size: 1rem;
  transition: border-color 0.2s;
}

input:focus,
select:focus {
  outline: none;
  border-color: #42b883;
  box-shadow: 0 0 0 3px rgba(66, 184, 131, 0.1);
}

select {
  cursor: pointer;
}

.form-actions {
  display: flex;
  gap: 1rem;
  margin-top: 1.5rem;
}

button {
  flex: 1;
  padding: 0.75rem;
  border: none;
  border-radius: 4px;
  font-size: 1rem;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s;
}

.btn-submit {
  background-color: #42b883;
  color: white;
}

.btn-submit:hover {
  background-color: #35a372;
  transform: translateY(-1px);
  box-shadow: 0 2px 8px rgba(66, 184, 131, 0.3);
}

.btn-cancel {
  background-color: #6c757d;
  color: white;
}

.btn-cancel:hover {
  background-color: #5a6268;
  transform: translateY(-1px);
  box-shadow: 0 2px 8px rgba(108, 117, 125, 0.3);
}

.error-message {
  color: #d32f2f;
  font-size: 0.875rem;
  margin-top: 0.5rem;
  padding: 0.5rem;
  background-color: #ffebee;
  border-radius: 4px;
}
</style>
