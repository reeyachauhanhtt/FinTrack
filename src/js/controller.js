import {
  state,
  loadTransactions,
  addTransaction,
  updateTransaction,
  deleteTransaction,
} from './models/transactionModel.js';
import { deleteAllTransactions } from './models/transactionModel.js';

import { renderAllTransactions } from './views/transactionView.js';

import {
  renderRecentTransactions,
  updateSummary,
} from './views/dashboardView.js';

import {
  renderReportSummary,
  renderCategoryChart,
  renderMonthlyChart,
  renderBalanceChart,
} from './views/reportsView.js';

import { getTheme, setTheme } from './services/settingsService.js';
import { setCurrency, getCurrency } from './services/settingsService.js';

// ===============================================
// ACTION FEEDBACK MODAL
// ===============================================
const actionModal = document.getElementById('actionModal');
const actionMessage = document.getElementById('actionMessage');

const showActionMessage = (message) => {
  if (!actionModal) return;

  actionMessage.textContent = message;
  actionModal.classList.remove('hidden');

  setTimeout(() => {
    actionModal.classList.add('hidden');
  }, 2500);
};

// ===============================================
// FILTER STATE
// ===============================================
let filters = {
  type: 'all',
  search: '',
  sortBy: 'date-desc',
};

// ===============================================
// FILTER / SEARCH / SORT CONTROLS
// ===============================================
const initFilterControls = () => {
  const typeFilter = document.getElementById('typeFilter');
  const searchInput = document.getElementById('searchInput');
  const sortBy = document.getElementById('sortBy');

  if (!typeFilter || !searchInput || !sortBy) return;

  typeFilter.addEventListener('change', () => {
    filters.type = typeFilter.value;
    refreshUI();
  });

  searchInput.addEventListener('input', () => {
    filters.search = searchInput.value;
    refreshUI();
  });

  sortBy.addEventListener('change', () => {
    filters.sortBy = sortBy.value;
    refreshUI();
  });
};

// ===============================================
// FILTER ICON TOGGLE (Show / Hide Controls)
// ===============================================
const initFilterUI = () => {
  const filterIcon = document.getElementById('filterIcon');
  const searchIcon = document.getElementById('searchIcon');
  const sortIcon = document.getElementById('sortIcon');

  const typeFilter = document.getElementById('typeFilter');
  const searchInput = document.getElementById('searchInput');
  const sortBy = document.getElementById('sortBy');

  const controls = [typeFilter, searchInput, sortBy];

  const closeAll = () => {
    controls.forEach(el => el?.classList.add('hidden'));
  };

  // Toggle buttons
  filterIcon?.addEventListener('click', (e) => {
    e.stopPropagation();
    closeAll();
    typeFilter?.classList.toggle('hidden');
  });

  searchIcon?.addEventListener('click', (e) => {
    e.stopPropagation();
    closeAll();
    searchInput?.classList.toggle('hidden');
  });

  sortIcon?.addEventListener('click', (e) => {
    e.stopPropagation();
    closeAll();
    sortBy?.classList.toggle('hidden');
  });

  // Prevent closing when clicking inside controls
  controls.forEach(control => {
    control?.addEventListener('click', (e) => e.stopPropagation());
  });

  // Close when clicking outside
  document.addEventListener('click', () => {
    closeAll();
  });
};
// ===============================================
// PAGE SWITCHING
// ===============================================
const pages = document.querySelectorAll('.page');
const navTriggers = document.querySelectorAll('[data-page]');

const showPage = (pageName) => {
  pages.forEach((page) => {
    page.classList.add('hidden');
    page.classList.remove('active');
  });

  const target = document.querySelector(`.page--${pageName}`);
  if (target) {
    target.classList.remove('hidden');
    target.classList.add('active');
  }

  if (pageName === 'reports') controlReports();
};

navTriggers.forEach((item) => {
  item.addEventListener('click', () => {
    showPage(item.dataset.page);
  });
});

// ===============================================
// REPORT CONTROL
// ===============================================
export const controlReports = () => {
  renderReportSummary();
  renderCategoryChart();
  renderMonthlyChart();
  renderBalanceChart();
};

// ===============================================
// ADD / EDIT TRANSACTION (OPTIMISTIC UI)
// ===============================================
let editingTransactionId = null;
const form = document.getElementById('transactionForm');

if (form) {
  form.addEventListener('submit', async (e) => {
    e.preventDefault();

    const amount = Number(document.getElementById('amount').value);
    const type = document.getElementById('type').value;
    const category = document.getElementById('category').value;
    const note = document.getElementById('note').value;
    const date = document.getElementById('date').value;

    if (!amount || amount <= 0) {
      alert('Enter valid amount');
      return;
    }

    let message = '';

    if (editingTransactionId) {
      const updatedTx = {
        id: editingTransactionId,
        amount,
        type,
        category,
        note,
        date,
      };

      state.transactions = state.transactions.map((tx) =>
        tx.id === editingTransactionId ? updatedTx : tx
      );

      refreshUI();
      updateTransaction(updatedTx);

      message = 'Transaction updated successfully';

      editingTransactionId = null;
      document.querySelector('.page--form .topbar__title').textContent =
        'Add Transaction';
    } else {
      const newTx = {
        id: Date.now().toString(),
        amount,
        type,
        category,
        note,
        date,
      };

      state.transactions.push(newTx);
      refreshUI();

      // Background API
      addTransaction(newTx);

      message = 'Transaction added successfully';
    }

    form.reset();
    showPage('transactions');
    showActionMessage(message);
  });
}

// ===============================================
// DELETE TRANSACTION
// ===============================================
const deleteModal = document.getElementById('deleteModal');
const confirmDeleteBtn = document.getElementById('confirmDelete');
const cancelDeleteBtn = document.getElementById('cancelDelete');

let deleteId = null;

document.addEventListener('click', (e) => {
  const btn = e.target.closest('.delete-btn');
  if (!btn) return;

  deleteId = Number(btn.dataset.id);
  deleteModal.classList.remove('hidden');
});

cancelDeleteBtn?.addEventListener('click', () => {
  deleteModal.classList.add('hidden');
  deleteId = null;
});

confirmDeleteBtn?.addEventListener('click', () => {
  if (!deleteId) return;
  state.transactions = state.transactions.filter((tx) => tx.id !== deleteId);

  refreshUI();
  deleteTransaction(deleteId);

  deleteModal.classList.add('hidden');
  deleteId = null;

  showActionMessage('Transaction deleted successfully');
});

deleteModal?.addEventListener('click', (e) => {
  if (e.target.classList.contains('modal__overlay')) {
    deleteModal.classList.add('hidden');
    deleteId = null;
  }
});

// ===============================================
// EDIT TRANSACTION
// ===============================================
document.addEventListener('click', (e) => {
  const btn = e.target.closest('.edit-btn');
  if (!btn) return;

  const id = Number(btn.dataset.id);
  const tx = state.transactions.find((t) => t.id === id);
  if (!tx) return;

  document.getElementById('amount').value = tx.amount;
  document.getElementById('type').value = tx.type;
  document.getElementById('category').value = tx.category;
  document.getElementById('note').value = tx.note;
  document.getElementById('date').value = tx.date;

  editingTransactionId = id;

  document.querySelector('.page--form .topbar__title').textContent =
    'Edit Transaction';

  showPage('form');
});

// ===============================================
// FILTER / SEARCH / SORT
// ===============================================
const getProcessedTransactions = () => {
  let data = [...state.transactions];

  if (filters.type !== 'all') {
    data = data.filter((tx) => tx.type === filters.type);
  }

  if (filters.search.trim()) {
    const keyword = filters.search.toLowerCase();
    data = data.filter(
      (tx) =>
        tx.category?.toLowerCase().includes(keyword) ||
        tx.note?.toLowerCase().includes(keyword)
    );
  }

  switch (filters.sortBy) {
    case 'date-desc':
      data.sort((a, b) => new Date(b.date) - new Date(a.date));
      break;
    case 'amount-desc':
      data.sort((a, b) => b.amount - a.amount);
      break;
  }

  return data;
};

const refreshUI = () => {
  const processed = getProcessedTransactions();
  renderAllTransactions(processed);
  renderRecentTransactions(state.transactions);
  updateSummary(state.transactions);
};

// ===============================================
// SETTINGS
// ===============================================
const initCurrency = () => {
  const select = document.getElementById('currencySetting');
  if (!select) return;

  select.value = getCurrency();

  select.addEventListener('change', () => {
    setCurrency(select.value);
    refreshUI();
    controlReports();
  });
};

const initTheme = () => {
  const btn = document.getElementById('themeToggle');
  if (!btn) return;

  const applyTheme = (theme) => {
    document.documentElement.setAttribute('data-theme', theme);
    setTheme(theme);
    btn.textContent = theme === 'dark' ? '🌞 Light Mode' : '🌙 Dark Mode';
  };

  applyTheme(getTheme() || 'light');

  btn.addEventListener('click', () => {
    const newTheme = getTheme() === 'dark' ? 'light' : 'dark';
    applyTheme(newTheme);
  });
};

// ===============================================
// DELETE ALL (SETTINGS)
// ===============================================

const deleteAllBtn = document.getElementById('deleteAllBtn');
const modal = document.getElementById('deleteAllModal');
const confirmBtn = document.getElementById('confirmDeleteAll');
const cancelBtn = document.getElementById('cancelDeleteAll');

if (deleteAllBtn) {
  deleteAllBtn.addEventListener('click', () => {
    modal.classList.remove('hidden');
  });
}

cancelBtn?.addEventListener('click', () => {
  modal.classList.add('hidden');
});

confirmBtn?.addEventListener('click', async () => {
  await deleteAllTransactions();
  modal.classList.add('hidden');
  refreshUI();
});

// ===============================================
// INIT
// ===============================================
export const init = async () => {
  const loader = document.getElementById('appLoader');
  loader?.classList.remove('hidden');

  await loadTransactions();

 initCurrency();
 initTheme();
 initFilterControls(); 
 initFilterUI(); 
 refreshUI();

  loader?.classList.add('hidden');
};

init();
