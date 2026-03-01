<template>
  <div class="budget-setup">
    <h2>Set Up Your Trip</h2>
    <p class="subtitle">Enter your destination and budget to start tracking expenses</p>
    <form @submit.prevent="handleSubmit">
      <div class="form-group">
        <label for="destination">
          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg>
          Destination
        </label>
        <input
          id="destination"
          v-model="localDestination"
          type="text"
          placeholder="e.g., Tokyo, Japan"
        />
      </div>

      <div class="form-group">
        <label for="budget">
          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="1" x2="12" y2="23"></line><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path></svg>
          Budget (PHP)
        </label>
        <input
          id="budget"
          v-model.number="localBudget"
          type="number"
          step="0.01"
          placeholder="Enter your budget"
          required
        />
      </div>

      <div v-if="errorMessage" class="error-message">
        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="8" x2="12" y2="12"></line><line x1="12" y1="16" x2="12.01" y2="16"></line></svg>
        {{ errorMessage }}
      </div>

      <button type="submit" class="btn-primary">
        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 11 12 14 22 4"></polyline><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"></path></svg>
        Start Tracking
      </button>
    </form>
  </div>
</template>

<script setup>
import { ref, watch } from 'vue'

const props = defineProps({
  budget: {
    type: Number,
    default: 0
  },
  destination: {
    type: String,
    default: ''
  },
  error: {
    type: String,
    default: ''
  }
})

const emit = defineEmits(['submit'])

const localBudget = ref(props.budget)
const localDestination = ref(props.destination)
const errorMessage = ref(props.error)

// Watch for error prop changes from parent
watch(() => props.error, (newError) => {
  errorMessage.value = newError
})

// Clear error message when user corrects input (Requirement 9.4)
watch([localBudget, localDestination], () => {
  if (errorMessage.value) {
    errorMessage.value = ''
  }
})

function handleSubmit() {
  // Basic client-side validation
  if (localBudget.value < 0) {
    errorMessage.value = 'Budget cannot be negative'
    return
  }

  emit('submit', {
    budget: localBudget.value,
    destination: localDestination.value
  })
}
</script>

<style scoped>
.budget-setup {
  width: 100%;
}

h2 {
  margin-bottom: 0.5rem;
  color: var(--text-primary);
  font-size: 2rem;
  font-weight: 700;
  text-align: center;
}

.subtitle {
  text-align: center;
  color: var(--text-secondary);
  margin-bottom: 2rem;
  font-size: 0.95rem;
}

.form-group {
  margin-bottom: 1.5rem;
}

label {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  margin-bottom: 0.625rem;
  font-weight: 600;
  color: var(--text-primary);
  font-size: 0.875rem;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

label svg {
  color: var(--primary-color);
}

input {
  width: 100%;
  padding: 0.875rem 1rem;
  border: 2px solid var(--border-color);
  border-radius: 10px;
  font-size: 1rem;
  transition: all 0.2s ease;
  background: var(--bg-secondary);
}

input:hover {
  border-color: var(--text-light);
}

input:focus {
  outline: none;
  border-color: var(--primary-color);
  background: var(--bg-primary);
  box-shadow: 0 0 0 4px rgba(16, 185, 129, 0.1);
}

input::placeholder {
  color: var(--text-light);
}

.btn-primary {
  width: 100%;
  padding: 1rem;
  background: linear-gradient(135deg, var(--primary-color) 0%, var(--primary-hover) 100%);
  color: white;
  border: none;
  border-radius: 10px;
  font-size: 1.05rem;
  font-weight: 600;
  cursor: pointer;
  margin-top: 1rem;
  transition: all 0.3s ease;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  box-shadow: 0 4px 12px rgba(16, 185, 129, 0.3);
}

.btn-primary:hover {
  transform: translateY(-2px);
  box-shadow: 0 6px 20px rgba(16, 185, 129, 0.4);
}

.btn-primary:active {
  transform: translateY(0);
}

.error-message {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  color: var(--danger-color);
  font-size: 0.875rem;
  margin-top: 0.75rem;
  padding: 0.75rem 1rem;
  background: linear-gradient(135deg, #fee2e2 0%, #fecaca 100%);
  border-radius: 8px;
  border-left: 4px solid var(--danger-color);
}

.error-message svg {
  flex-shrink: 0;
}
</style>
