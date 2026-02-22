import { state } from '../models/transactionModel.js';
import { formatCurrency } from '../helpers/format.js';

// =============================
// Elements
// =============================
const incomeEl = document.getElementById('reportIncome');
const expenseEl = document.getElementById('reportExpense');
const balanceEl = document.getElementById('reportBalance');

let categoryChart;

const colors = [
  '#4CAF50',
  '#F44336',
  '#2196F3',
  '#FF9800',
  '#9C27B0',
  '#009688',
  '#795548',
  '#607D8B',
];

// =============================
// Summary Cards
// =============================
export const renderReportSummary = () => {
  const transactions = state.transactions;
  if (!transactions) return;

  let income = 0;
  let expense = 0;

  transactions.forEach((tx) => {
    if (tx.type === 'income') income += Number(tx.amount);
    else expense += Number(tx.amount);
  });

  const balance = income - expense;

  if (incomeEl) incomeEl.textContent = formatCurrency(income);
  if (expenseEl) expenseEl.textContent = formatCurrency(expense);
  if (balanceEl) balanceEl.textContent = formatCurrency(balance);
};

// =============================
// Category Totals (Expense only)
// =============================
const getCategoryTotals = () => {
  const totals = {};

  state.transactions
    .filter((tx) => tx.type === 'expense')
    .forEach((tx) => {
      const cat = tx.category || 'Others';
      totals[cat] = (totals[cat] || 0) + Number(tx.amount);
    });

  return totals;
};

// =============================
// Custom Legend
// =============================
const renderCategoryLegend = (labels, values) => {
  const legend = document.getElementById('categoryLegend');
  if (!legend) return;

  legend.innerHTML = '';

  labels.forEach((label, i) => {
    legend.innerHTML += `
      <div class="category-item">
        <div class="category-left">
          <span class="category-color"
                style="background:${colors[i % colors.length]}"></span>
          <span>${label}</span>
        </div>
        <span>${formatCurrency(values[i])}</span>
      </div>
    `;
  });
};

// =============================
// Pie Chart
// =============================
export const renderCategoryChart = () => {
  const canvas = document.getElementById('categoryChart');
  if (!canvas) return;

  const data = getCategoryTotals();
  const labels = Object.keys(data);
  const values = Object.values(data);

  const legend = document.getElementById('categoryLegend');
  if (legend) legend.innerHTML = '';

  if (labels.length === 0) {
    if (legend) legend.innerHTML = '<p class="empty-text">No expense data</p>';
    return;
  }

  // =============================
  // Destroy previous chart
  // =============================

  if (categoryChart) categoryChart.destroy();

  categoryChart = new Chart(canvas, {
    type: 'doughnut',
    data: {
      labels,
      datasets: [
        {
          data: values,
          backgroundColor: labels.map((_, i) => colors[i % colors.length]),
          borderWidth: 1,
        },
      ],
    },
    options: {
      responsive: true,
      maintainAspectRatio: false, // REQUIRED
      cutout: '65%',
      plugins: {
        legend: { display: false },
        tooltip: {
          callbacks: {
            label: function (context) {
              return `${context.label}: ${formatCurrency(context.raw)}`;
            },
          },
        },
      },
    },
  });

  renderCategoryLegend(labels, values);
};

// =============================
//BARCHART
// =============================

const getMonthlyData = () => {
  const monthly = {};

  state.transactions.forEach((tx) => {
    const date = new Date(tx.date);
    const key = `${date.getFullYear()} - ${date.getMonth()}`;

    if (!monthly[key]) {
      monthly[key] = {
        income: 0,
        expense: 0,
      };
    }

    if (tx.type === 'income') {
      monthly[key].income += Number(tx.amount);
    } else {
      monthly[key].expense += Number(tx.amount);
    }
  });

  const sortedKeys = Object.keys(monthly).sort();

  const labels = sortedKeys.map((key) => {
    const [year, month] = key.split('-');
    return new Date(year, month).toLocaleString('default', {
      month: 'short',
      year: 'numeric',
    });
  });

  const incomeData = sortedKeys.map((k) => monthly[k].income);
  const expenseData = sortedKeys.map((k) => monthly[k].expense);

  let runningBalance = 0;
  const balanceData = sortedKeys.map((k) => {
    runningBalance += monthly[k].income - monthly[k].expense;
    return runningBalance;
  });

  return { labels, incomeData, expenseData, balanceData };
};

// =================================
//INCOME VS EXPENSE CHART {RIGHT}
// =================================

let monthlyChart;

export const renderMonthlyChart = () => {
  const canvas = document.getElementById('monthlyChart');

  if (!canvas) return;

  const { labels, incomeData, expenseData } = getMonthlyData();

  if (monthlyChart) monthlyChart.destroy();

  monthlyChart = new Chart(canvas, {
    type: 'bar',
    data: {
      labels,
      datasets: [
        {
          label: 'Income',
          data: incomeData,
          backgroundColor: '#7E57C2',
        },
        {
          label: 'Expense',
          data: expenseData,
          backgroundColor: '#42A5FS',
        },
      ],
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        tooltip: {
          callbacks: {
            label: function (context) {
              const label = context.dataset.label || '';
              return label + ': ' + formatCurrency(context.raw);
            },
          },
        },
      },
      scales: {
        y: {
          ticks: {
            callback: function (value) {
              return formatCurrency(value);
            },
          },
        },
      },
    },
  });
};

// =============================
//BALANCE TREND - AREA {LEFT}
// =============================

let balanceChart;

export const renderBalanceChart = () => {
  const canvas = document.getElementById('balanceChart');
  if (!canvas) return;

  const { labels, balanceData } = getMonthlyData();

  if (balanceChart) balanceChart.destroy();

  balanceChart = new Chart(canvas, {
    type: 'line',
    data: {
      labels,
      datasets: [
        {
          label: 'Balance',
          data: balanceData,
          borderColor: '#1E88E5',
          backgroundColor: 'rgba(30, 136, 229, 0.2)',
          fill: true,
          tension: 0.3,
          pointRadius: 4,
        },
      ],
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        tooltip: {
          callbacks: {
            label: function (context) {
              return 'Balance: ' + formatCurrency(context.raw);
            },
          },
        },
      },
      scales: {
        y: {
          ticks: {
            callback: function (value) {
              return formatCurrency(value);
            },
          },
        },
      },
    },
  });
};
