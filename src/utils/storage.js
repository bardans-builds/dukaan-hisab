import { getSampleTransactions } from '../data/sampleData';
import { getTodayDateString } from './formatters';

const STORAGE_KEY = 'dukaan_hisab_transactions_v2';
const HAS_SEEDED_KEY = 'dukaan_hisab_seeded_v2';

/**
 * Loads transactions from localStorage.
 * If first launch, seeds sample transactions and persists them.
 * @returns {Array}
 */
export function loadTransactions() {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    const hasSeeded = localStorage.getItem(HAS_SEEDED_KEY);

    if (stored !== null) {
      const parsed = JSON.parse(stored);
      if (Array.isArray(parsed)) {
        return parsed;
      }
    }

    // First time launch: seed sample transactions
    const initialData = getSampleTransactions();
    saveTransactions(initialData);
    localStorage.setItem(HAS_SEEDED_KEY, 'true');
    return initialData;
  } catch (error) {
    console.error('Error loading transactions from localStorage:', error);
    return getSampleTransactions();
  }
}

/**
 * Saves transactions to localStorage
 * @param {Array} transactions
 */
export function saveTransactions(transactions) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(transactions));
  } catch (error) {
    console.error('Error saving transactions to localStorage:', error);
  }
}

/**
 * Resets the demo data to fresh initial sample transactions
 * @returns {Array}
 */
export function resetDemoTransactions() {
  const freshSamples = getSampleTransactions();
  saveTransactions(freshSamples);
  localStorage.setItem(HAS_SEEDED_KEY, 'true');
  return freshSamples;
}

/**
 * Clears all data completely
 * @returns {Array}
 */
export function clearAllTransactions() {
  saveTransactions([]);
  return [];
}

/**
 * Calculates core financial summary metrics from a list of transactions
 * Formula: Estimated Profit = Total Income - Total Expenses
 * @param {Array} transactions
 * @param {string|null} filterDate - Optional YYYY-MM-DD to filter for specific day (e.g. today)
 * @returns {Object}
 */
export function calculateFinancialMetrics(transactions = [], filterDate = null) {
  const filtered = filterDate
    ? transactions.filter((t) => t.date === filterDate)
    : transactions;

  let totalIncome = 0;
  let totalExpenses = 0;
  let cashIncome = 0;
  let upiIncome = 0;
  let cashExpense = 0;
  let upiExpense = 0;

  filtered.forEach((tx) => {
    const amount = Number(tx.amount) || 0;
    if (tx.type === 'INCOME') {
      totalIncome += amount;
      if (tx.paymentMethod === 'CASH') cashIncome += amount;
      if (tx.paymentMethod === 'UPI') upiIncome += amount;
    } else if (tx.type === 'EXPENSE') {
      totalExpenses += amount;
      if (tx.paymentMethod === 'CASH') cashExpense += amount;
      if (tx.paymentMethod === 'UPI') upiExpense += amount;
    }
  });

  const estimatedProfit = totalIncome - totalExpenses;

  return {
    totalIncome,
    totalExpenses,
    estimatedProfit,
    transactionCount: filtered.length,
    cashIncome,
    upiIncome,
    cashExpense,
    upiExpense,
    totalCash: cashIncome - cashExpense,
    totalUPI: upiIncome - upiExpense,
  };
}

/**
 * Helper to get today's financial metrics
 * @param {Array} transactions
 */
export function getTodayMetrics(transactions = []) {
  const todayStr = getTodayDateString();
  return calculateFinancialMetrics(transactions, todayStr);
}
