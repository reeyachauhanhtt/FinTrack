import { TransactionAPI } from '../api/transactionApi.js';

export const state = {
  transactions: [],
  editingId: null,
};

// ================================
// Load Transactions
// ================================
export const loadTransactions = async () => {
  try {
    state.transactions = await TransactionAPI.getAll();
  } catch (err) {
    console.error('Error loading transactions:', err);
    state.transactions = [];
  }
};

// ================================
// ADD Transaction
// ================================
export const addTransaction = async (transaction) => {
  try {
    await TransactionAPI.add(transaction);
  } catch (err) {
    console.error('Error adding transaction:', err);
  }
};

// ================================
// UPDATE Transaction
// ================================
export const updateTransaction = async (updatedTx) => {
  try {
    await TransactionAPI.update(updatedTx.id, updatedTx);
  } catch (err) {
    console.error('Error updating transaction:', err);
  }
};

// ================================
// DELETE Transaction
// ================================
export const deleteTransaction = async (id) => {
  try {
    await TransactionAPI.delete(id);
  } catch (err) {
    console.error('Error deleting transaction:', err);
  }
};

// ================================
// DELETE ALL Transaction
// ================================
export const deleteAllTransactions = async () => {
  await TransactionAPI.deleteAll();
  state.transactions = [];
};
