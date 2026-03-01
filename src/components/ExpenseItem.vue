<template>
  <div class="expense-item">
    <div class="expense-details">
      <div class="expense-header">
        <h3 class="expense-name">{{ expense.name }}</h3>
        <span class="expense-amount">₱{{ formatAmount(expense.amount) }}</span>
      </div>
      <p class="expense-description">{{ expense.description }}</p>
      <div class="expense-meta">
        <span class="expense-category">{{ expense.category }}</span>
        <span class="expense-date">{{ formatDate(expense.dateAdded) }}</span>
      </div>
    </div>
    <div class="expense-actions">
      <button class="btn-edit" @click="handleEdit">Edit</button>
      <button class="btn-delete" @click="handleDelete">Delete</button>
    </div>
  </div>
</template>

<script setup>
const props = defineProps({
  expense: {
    type: Object,
    required: true
  }
})

const emit = defineEmits(['edit', 'delete'])

function formatAmount(amount) {
  return amount.toFixed(2)
}

function formatDate(dateString) {
  const date = new Date(dateString)
  return date.toLocaleDateString('en-US', { 
    year: 'numeric', 
    month: 'short', 
    day: 'numeric' 
  })
}

function handleEdit() {
  emit('edit', props.expense.id)
}

function handleDelete() {
  emit('delete', props.expense.id)
}
</script>

<style scoped>
.expense-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1rem;
  background-color: #fff;
  border: 1px solid #ddd;
  border-radius: 8px;
  margin-bottom: 0.75rem;
}

.expense-details {
  flex: 1;
}

.expense-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 0.5rem;
}

.expense-name {
  margin: 0;
  font-size: 1.125rem;
  color: #333;
}

.expense-amount {
  font-size: 1.25rem;
  font-weight: bold;
  color: #4CAF50;
}

.expense-description {
  margin: 0 0 0.5rem 0;
  color: #666;
  font-size: 0.875rem;
}

.expense-meta {
  display: flex;
  gap: 1rem;
  font-size: 0.875rem;
}

.expense-category {
  padding: 0.25rem 0.75rem;
  background-color: #e3f2fd;
  color: #1976d2;
  border-radius: 12px;
  font-weight: 500;
}

.expense-date {
  color: #999;
}

.expense-actions {
  display: flex;
  gap: 0.5rem;
  margin-left: 1rem;
}

button {
  padding: 0.5rem 1rem;
  border: none;
  border-radius: 4px;
  font-size: 0.875rem;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s;
}

.btn-edit {
  background-color: #42b883;
  color: white;
}

.btn-edit:hover {
  background-color: #35a372;
  transform: translateY(-1px);
  box-shadow: 0 2px 8px rgba(66, 184, 131, 0.3);
}

.btn-delete {
  background-color: #e74c3c;
  color: white;
}

.btn-delete:hover {
  background-color: #c0392b;
  transform: translateY(-1px);
  box-shadow: 0 2px 8px rgba(231, 76, 60, 0.3);
}
</style>
