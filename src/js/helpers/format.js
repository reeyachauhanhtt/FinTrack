import { getCurrency } from '../services/settingsService.js';

// ================================
// Date Formatting
// ================================
export const formatDate = (dateString) => {
  if (!dateString) return '-';

  const date = new Date(dateString);

  return new Intl.DateTimeFormat('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  }).format(date);
};

// ================================
// Exchange Rates (Base = INR)
// ================================
const exchangeRates = {
  INR: 1,
  USD: 0.012,
  EUR: 0.011,
  GBP: 0.0095,
};

// ================================
// Convert Amount (INR → Selected Currency)
// ================================
export const convertAmount = (amount) => {
  const currency = getCurrency() || 'INR';
  const rate = exchangeRates[currency] || 1;
  return amount * rate;
};

// ================================
// Currency Formatter
// ================================
export const formatCurrency = (amount) => {
  const currency = getCurrency() || 'INR';

  // Convert from base INR
  const convertedAmount = convertAmount(amount);

  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: currency,
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(convertedAmount);
};
