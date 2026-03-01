---
inclusion: always
---
# Steering Document

## Project Goal
Build a single-trip Travel Expense Tracker using Vue 3 and Vite.
The app should allow users to set a trip budget, add/edit/delete expenses, and view a dashboard with totals, list of expenses, and a category pie chart.

## Non-Goals
- No authentication
- No backend or API
- No cloud deployment
- No multi-trip support
- No currency conversion
- No tasks related testing (unit tests, integration testing)

## Tech Stack
- Vue 3 (Composition API)
- Vite
- JavaScript
- localStorage for persistence
- Chart.js for pie chart visualization

## Architecture Rules
- All business logic must be placed inside composables.
- Components should remain as presentational as possible.
- Expense data must be stored in localStorage.
- No Vue Router; use conditional rendering instead.
- Use a constant list for expense categories.

## Quality Rules
- Expense amount must be greater than 0.
- Budget must not be negative.
- Handle empty states properly.
- Confirm before deleting an expense.
- Avoid hardcoded duplicate logic.