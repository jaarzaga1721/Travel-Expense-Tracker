<template>
  <div class="expense-list">
    <div v-if="expenses.length === 0" class="empty-state">
      <p>No expenses yet. Add your first expense to start tracking!</p>
    </div>

    <div v-else class="expense-items">
      <ExpenseItem
        v-for="expense in expenses"
        :key="expense.id"
        :expense="expense"
        @edit="handleEdit"
        @delete="handleDelete"
      />
    </div>
  </div>
</template>

<script setup>
import ExpenseItem from './ExpenseItem.vue'

defineProps({
  expenses: {
    type: Array,
    required: true
  }
})

const emit = defineEmits(['edit', 'delete'])

function handleEdit(expenseId) {
  emit('edit', expenseId)
}

function handleDelete(expenseId) {
  emit('delete', expenseId)
}
</script>

<style scoped>
.expense-list {
  margin-top: 1.5rem;
}

.empty-state {
  text-align: center;
  padding: 3rem 1rem;
  background-color: #f5f5f5;
  border-radius: 8px;
  color: #666;
}

.empty-state p {
  margin: 0;
  font-size: 1rem;
}

.expense-items {
  display: flex;
  flex-direction: column;
}
</style>
