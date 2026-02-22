import { formatDate, formatCurrency } from '../helpers/format.js';

// ================================================
// Recent Transactions View
// ================================================
const recentContainer = document.getElementById('recentTransactions');

export const renderRecentTransactions = (transactions = []) => {
  if (!recentContainer) return;

  if (transactions.length === 0) {
    recentContainer.innerHTML = `
      <div class="table-empty">
        No transactions yet
      </div>
    `;
    return;
  }

  const recent = [...transactions].reverse().slice(0, 5);

  recentContainer.innerHTML = `
    <table class="transaction-table">
      <thead>
        <tr>
          <th>Date</th>
          <th>Category</th>
          <th>Type</th>
          <th>Amount</th>
        </tr>
      </thead>
      <tbody>
        ${recent
          .map(
            (tx) => `
          <tr class="transaction-row">
            <td>${formatDate(tx.date) || '-'}</td>
            <td>${tx.category || '-'}</td>
            <td>${tx.type}</td>
            <td class="${tx.type}">
              ${tx.type === 'income' ? '+' : '-'} ${formatCurrency(tx.amount)}
            </td>
          </tr>
        `
          )
          .join('')}
      </tbody>
    </table>
  `;
};

// =====================================
// Summary View
// =====================================
const incomeEl = document.getElementById('totalIncome');
const expenseEl = document.getElementById('totalExpense');
const balanceEl = document.getElementById('totalBalance');

export const updateSummary = (transactions = []) => {
  let income = 0;
  let expense = 0;

  transactions.forEach((tx) => {
    if (tx.type === 'income') income += Number(tx.amount);
    else expense += Number(tx.amount);
  });

  const balance = income - expense;

  incomeEl.textContent = formatCurrency(income);
  expenseEl.textContent = formatCurrency(expense);
  balanceEl.textContent = formatCurrency(balance);
};
