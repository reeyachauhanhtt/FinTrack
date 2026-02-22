import { formatDate, formatCurrency } from '../helpers/format.js';

const allTransactionsContainer = document.getElementById('allTransactions');

export const renderAllTransactions = (data) => {
  if (!allTransactionsContainer) return;

  if (data.length === 0) {
    allTransactionsContainer.innerHTML =
      '<div class="table-empty">No transactions found</div>';
    return;
  }

  allTransactionsContainer.innerHTML = `
    <table class="transaction-table">
      <thead>
        <tr>
          <th>Date</th>
          <th>Category</th>
          <th>Note</th>
          <th>Type</th>
          <th>Amount</th>
          <th></th>
        </tr>
      </thead>
      <tbody>
        ${data
          .map(
            (tx) => `
          <tr class="transaction-row">
            <td>${formatDate(tx.date) || '-'}</td>
            <td>${tx.category || '-'}</td>
            <td>${tx.note || '-'}</td>
            <td>${tx.type}</td>
            <td class="${tx.type}">
              ${tx.type === 'income' ? '+' : '-'} ${formatCurrency(tx.amount)}
            </td>
            <td>
            <div class="table-actions"> 

            <!-- Edit --> 
            <button class="icon-btn edit-btn" data-id="${tx.id}" title="Edit"> 
            <svg viewBox="0 0 24 24" class="icon icon-edit">
            <path d="M3 17.25V21h3.75L19.81 7.94l-3.75-3.75L3 17.25zm17.71-10.04a1 1 0 0 0 0-1.41l-2.5-2.5a1 1 0 0 0-1.41 0l-1.83 1.83 3.75 3.75 1.99-2.08z"/> 
            </svg> 
            </button> 

            <!-- Delete --> 
            <button class="icon-btn delete-btn" data-id="${
              tx.id
            }" title="Delete"> 
            <svg viewBox="0 0 24 24" class="icon icon-delete"> 
            <path d="M6 7h12v14H6zM9 4h6l1 2H8l1-2zM4 6h16v2H4z"/> 
            </svg> 
            </button> 
             
            </div>
            </td>
          </tr>
        `
          )
          .join('')}
      </tbody>
    </table>
  `;
};
