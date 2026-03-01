<template>
  <div class="budget-summary">
    <div class="summary-card">
      <div class="icon-wrapper budget-icon">
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="5" width="20" height="14" rx="2"></rect><line x1="2" y1="10" x2="22" y2="10"></line></svg>
      </div>
      <div class="summary-content">
        <span class="label">Total Budget</span>
        <span class="value">₱{{ formatAmount(budget) }}</span>
      </div>
    </div>
    
    <div class="summary-card">
      <div class="icon-wrapper spent-icon">
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="1" x2="12" y2="23"></line><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path></svg>
      </div>
      <div class="summary-content">
        <span class="label">Total Spent</span>
        <span class="value">₱{{ formatAmount(totalSpent) }}</span>
      </div>
    </div>
    
    <div class="summary-card">
      <div class="icon-wrapper remaining-icon" :class="{ negative: remainingBudget < 0 }">
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 12V8H6a2 2 0 0 1-2-2c0-1.1.9-2 2-2h12v4"></path><path d="M4 6v12c0 1.1.9 2 2 2h14v-4"></path><path d="M18 12a2 2 0 0 0-2 2c0 1.1.9 2 2 2h4v-4h-4z"></path></svg>
      </div>
      <div class="summary-content">
        <span class="label">Remaining</span>
        <span class="value" :class="{ negative: remainingBudget < 0 }">
          ₱{{ formatAmount(remainingBudget) }}
        </span>
      </div>
    </div>
  </div>
</template>

<script setup>
defineProps({
  budget: {
    type: Number,
    required: true
  },
  totalSpent: {
    type: Number,
    required: true
  },
  remainingBudget: {
    type: Number,
    required: true
  }
})

function formatAmount(amount) {
  return amount.toFixed(2)
}
</script>

<style scoped>
.budget-summary {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 1.5rem;
  margin-bottom: 2rem;
}

.summary-card {
  display: flex;
  align-items: center;
  gap: 1rem;
  padding: 1.5rem;
  background: linear-gradient(135deg, var(--bg-primary) 0%, var(--bg-secondary) 100%);
  border-radius: 12px;
  box-shadow: var(--shadow-md);
  transition: all 0.3s ease;
  border: 1px solid var(--border-color);
}

.summary-card:hover {
  transform: translateY(-4px);
  box-shadow: var(--shadow-lg);
}

.icon-wrapper {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 48px;
  height: 48px;
  border-radius: 12px;
  flex-shrink: 0;
}

.budget-icon {
  background: linear-gradient(135deg, #dbeafe 0%, #bfdbfe 100%);
  color: #1e40af;
}

.spent-icon {
  background: linear-gradient(135deg, #fef3c7 0%, #fde68a 100%);
  color: #92400e;
}

.remaining-icon {
  background: linear-gradient(135deg, #d1fae5 0%, #a7f3d0 100%);
  color: #065f46;
}

.remaining-icon.negative {
  background: linear-gradient(135deg, #fee2e2 0%, #fecaca 100%);
  color: var(--danger-color);
}

.summary-content {
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
  flex: 1;
}

.label {
  font-size: 0.8125rem;
  color: var(--text-secondary);
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.value {
  font-size: 1.75rem;
  font-weight: 700;
  color: var(--text-primary);
  line-height: 1;
}

.value.negative {
  color: var(--danger-color);
}

@media (max-width: 640px) {
  .budget-summary {
    grid-template-columns: 1fr;
  }
  
  .value {
    font-size: 1.5rem;
  }
}
</style>
