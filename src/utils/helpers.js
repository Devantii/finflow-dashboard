import { format, startOfMonth, endOfMonth, isWithinInterval } from 'date-fns';
import { CATEGORY_COLORS } from '../data/mockData';

// ─── Money Formatting ───────────────────────────────────────────────────────

export const formatCurrency = (amount, compact = false) => {
  if (compact && amount >= 100000) {
    return `₹${(amount / 100000).toFixed(1)}L`;
  }
  if (compact && amount >= 1000) {
    return `₹${(amount / 1000).toFixed(1)}K`;
  }
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount);
};

// ─── Aggregate Calculations ──────────────────────────────────────────────────

export const calcTotalIncome = (transactions) =>
  transactions
    .filter((t) => t.type === 'income')
    .reduce((sum, t) => sum + t.amount, 0);

export const calcTotalExpenses = (transactions) =>
  transactions
    .filter((t) => t.type === 'expense')
    .reduce((sum, t) => sum + t.amount, 0);

export const calcNetBalance = (transactions) =>
  calcTotalIncome(transactions) - calcTotalExpenses(transactions);

export const calcSavingsRate = (transactions) => {
  const income = calcTotalIncome(transactions);
  const expenses = calcTotalExpenses(transactions);
  if (income === 0) return 0;
  return Math.round(((income - expenses) / income) * 100);
};

// ─── Category Analytics ───────────────────────────────────────────────────────

export const calcSpendingByCategory = (transactions) => {
  const map = {};
  transactions
    .filter((t) => t.type === 'expense')
    .forEach((t) => {
      map[t.category] = (map[t.category] || 0) + t.amount;
    });
  return Object.entries(map)
    .map(([category, amount]) => ({
      category,
      amount,
      color: CATEGORY_COLORS[category] || '#636e72',
    }))
    .sort((a, b) => b.amount - a.amount);
};

export const findHighestSpendingCategory = (transactions) => {
  const byCategory = calcSpendingByCategory(transactions);
  return byCategory[0] || null;
};

// ─── Monthly Comparison ───────────────────────────────────────────────────────

export const getMonthlyTransactions = (transactions, date) => {
  const start = startOfMonth(date);
  const end = endOfMonth(date);
  return transactions.filter((t) =>
    isWithinInterval(new Date(t.date), { start, end })
  );
};

export const calcMonthlyComparison = (transactions) => {
  const now = new Date();
  const lastMonth = new Date(now.getFullYear(), now.getMonth() - 1, 1);

  const currentMonthTx = getMonthlyTransactions(transactions, now);
  const lastMonthTx = getMonthlyTransactions(transactions, lastMonth);

  const currentExpenses = calcTotalExpenses(currentMonthTx);
  const lastExpenses = calcTotalExpenses(lastMonthTx);
  const currentIncome = calcTotalIncome(currentMonthTx);
  const lastIncome = calcTotalIncome(lastMonthTx);

  const expenseChange =
    lastExpenses === 0
      ? 100
      : Math.round(((currentExpenses - lastExpenses) / lastExpenses) * 100);

  const incomeChange =
    lastIncome === 0
      ? 100
      : Math.round(((currentIncome - lastIncome) / lastIncome) * 100);

  return {
    currentMonth: format(now, 'MMMM yyyy'),
    lastMonth: format(lastMonth, 'MMMM yyyy'),
    currentExpenses,
    lastExpenses,
    currentIncome,
    lastIncome,
    expenseChange,
    incomeChange,
  };
};

// ─── Monthly Bar Chart Data ───────────────────────────────────────────────────

export const buildMonthlyChartData = (transactions) => {
  const months = [];
  const now = new Date();
  for (let i = 5; i >= 0; i--) {
    const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
    const monthTx = getMonthlyTransactions(transactions, d);
    months.push({
      month: format(d, 'MMM'),
      income: calcTotalIncome(monthTx),
      expenses: calcTotalExpenses(monthTx),
    });
  }
  return months;
};

// ─── Smart Insights ────────────────────────────────────────────────────────────

export const generateInsights = (transactions) => {
  const insights = [];
  const comparison = calcMonthlyComparison(transactions);
  const topCategory = findHighestSpendingCategory(transactions);

  if (comparison.expenseChange > 0) {
    insights.push({
      type: 'warning',
      text: `Spending increased by ${comparison.expenseChange}% vs last month. Keep an eye on your budget!`,
    });
  } else if (comparison.expenseChange < 0) {
    insights.push({
      type: 'success',
      text: `Great job! Spending decreased by ${Math.abs(comparison.expenseChange)}% compared to last month.`,
    });
  }

  if (topCategory) {
    insights.push({
      type: 'info',
      text: `Most money spent on ${topCategory.category} — ${formatCurrency(topCategory.amount, true)} this month.`,
    });
  }

  const savingsRate = calcSavingsRate(transactions);
  if (savingsRate > 30) {
    insights.push({
      type: 'success',
      text: `Excellent! Your savings rate is ${savingsRate}% — well above the recommended 20%.`,
    });
  } else if (savingsRate < 10) {
    insights.push({
      type: 'warning',
      text: `Your savings rate is only ${savingsRate}%. Try to reduce discretionary spending.`,
    });
  }

  return insights;
};

// ─── Filtering & Sorting ──────────────────────────────────────────────────────

export const filterAndSort = (transactions, { search, category, sortBy }) => {
  let result = [...transactions];

  if (search) {
    const q = search.toLowerCase();
    result = result.filter(
      (t) =>
        t.title.toLowerCase().includes(q) ||
        t.category.toLowerCase().includes(q)
    );
  }

  if (category && category !== 'All') {
    result = result.filter((t) => t.category === category);
  }

  switch (sortBy) {
    case 'date-desc':
      result.sort((a, b) => new Date(b.date) - new Date(a.date));
      break;
    case 'date-asc':
      result.sort((a, b) => new Date(a.date) - new Date(b.date));
      break;
    case 'amount-desc':
      result.sort((a, b) => b.amount - a.amount);
      break;
    case 'amount-asc':
      result.sort((a, b) => a.amount - b.amount);
      break;
    case 'category':
      result.sort((a, b) => a.category.localeCompare(b.category));
      break;
    default:
      result.sort((a, b) => new Date(b.date) - new Date(a.date));
  }

  return result;
};

// ─── CSV / JSON Export ────────────────────────────────────────────────────────

export const exportCSV = (transactions) => {
  const header = ['ID', 'Title', 'Amount', 'Category', 'Date', 'Type'];
  const rows = transactions.map((t) => [
    t.id,
    `"${t.title}"`,
    t.amount,
    t.category,
    t.date,
    t.type,
  ]);
  const csv = [header, ...rows].map((r) => r.join(',')).join('\n');
  const blob = new Blob([csv], { type: 'text/csv' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `finflow-transactions-${format(new Date(), 'yyyy-MM-dd')}.csv`;
  a.click();
  URL.revokeObjectURL(url);
};

export const exportJSON = (transactions) => {
  const json = JSON.stringify(transactions, null, 2);
  const blob = new Blob([json], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `finflow-transactions-${format(new Date(), 'yyyy-MM-dd')}.json`;
  a.click();
  URL.revokeObjectURL(url);
};

// ─── ID Generator ─────────────────────────────────────────────────────────────

export const generateId = () =>
  Date.now().toString(36) + Math.random().toString(36).slice(2);
