import type { Transaction, Budget, Goal, DashboardSummary } from '@/types';

// Helper to create dates as ISO strings
const daysAgo = (days: number): string => {
  const date = new Date();
  date.setDate(date.getDate() - days);
  return date.toISOString().split('T')[0];
};

// ===== MOCK TRANSACTIONS =====
export const MOCK_TRANSACTIONS: Transaction[] = [
  // Today
  {
    id: '1',
    type: 'expense',
    amount: 150,
    category: 'food',
    description: 'Coffee with team',
    date: daysAgo(0),
    paymentMethod: 'upi',
    createdAt: daysAgo(0),
    updatedAt: daysAgo(0),
  },
  {
    id: '2',
    type: 'expense',
    amount: 500,
    category: 'transport',
    description: 'Uber to office',
    date: daysAgo(0),
    paymentMethod: 'upi',
    createdAt: daysAgo(0),
    updatedAt: daysAgo(0),
  },
  {
    id: '3',
    type: 'expense',
    amount: 1200,
    category: 'food',
    description: 'Lunch at restaurant',
    date: daysAgo(0),
    paymentMethod: 'card',
    createdAt: daysAgo(0),
    updatedAt: daysAgo(0),
  },
  
  // Yesterday
  {
    id: '4',
    type: 'expense',
    amount: 2500,
    category: 'groceries',
    description: 'Weekly groceries',
    date: daysAgo(1),
    paymentMethod: 'card',
    createdAt: daysAgo(1),
    updatedAt: daysAgo(1),
  },
  {
    id: '5',
    type: 'expense',
    amount: 800,
    category: 'entertainment',
    description: 'Netflix subscription',
    date: daysAgo(1),
    paymentMethod: 'card',
    createdAt: daysAgo(1),
    updatedAt: daysAgo(1),
  },
  {
    id: '6',
    type: 'income',
    amount: 50000,
    category: 'salary',
    description: 'Monthly salary',
    date: daysAgo(1),
    paymentMethod: 'bank',
    createdAt: daysAgo(1),
    updatedAt: daysAgo(1),
  },
  
  // This week
  {
    id: '7',
    type: 'expense',
    amount: 3500,
    category: 'bills',
    description: 'Electricity bill',
    date: daysAgo(3),
    paymentMethod: 'upi',
    createdAt: daysAgo(3),
    updatedAt: daysAgo(3),
  },
  {
    id: '8',
    type: 'expense',
    amount: 1500,
    category: 'health',
    description: 'Medicine',
    date: daysAgo(4),
    paymentMethod: 'cash',
    createdAt: daysAgo(4),
    updatedAt: daysAgo(4),
  },
  {
    id: '9',
    type: 'expense',
    amount: 4500,
    category: 'shopping',
    description: 'New shoes',
    date: daysAgo(5),
    paymentMethod: 'card',
    createdAt: daysAgo(5),
    updatedAt: daysAgo(5),
  },
  {
    id: '10',
    type: 'income',
    amount: 15000,
    category: 'freelance',
    description: 'Freelance project payment',
    date: daysAgo(5),
    paymentMethod: 'bank',
    createdAt: daysAgo(5),
    updatedAt: daysAgo(5),
  },
  
  // Last week
  {
    id: '11',
    type: 'expense',
    amount: 2000,
    category: 'education',
    description: 'Online course',
    date: daysAgo(7),
    paymentMethod: 'card',
    createdAt: daysAgo(7),
    updatedAt: daysAgo(7),
  },
  {
    id: '12',
    type: 'expense',
    amount: 600,
    category: 'transport',
    description: 'Metro card recharge',
    date: daysAgo(8),
    paymentMethod: 'upi',
    createdAt: daysAgo(8),
    updatedAt: daysAgo(8),
  },
  {
    id: '13',
    type: 'expense',
    amount: 8000,
    category: 'travel',
    description: 'Weekend trip',
    date: daysAgo(10),
    paymentMethod: 'card',
    createdAt: daysAgo(10),
    updatedAt: daysAgo(10),
  },
  {
    id: '14',
    type: 'expense',
    amount: 350,
    category: 'food',
    description: 'Snacks',
    date: daysAgo(12),
    paymentMethod: 'cash',
    createdAt: daysAgo(12),
    updatedAt: daysAgo(12),
  },
  {
    id: '15',
    type: 'income',
    amount: 5000,
    category: 'investment',
    description: 'Dividend income',
    date: daysAgo(14),
    paymentMethod: 'bank',
    createdAt: daysAgo(14),
    updatedAt: daysAgo(14),
  },
];

// ===== MOCK BUDGETS =====
export const MOCK_BUDGETS: Budget[] = [
  { id: '1', category: 'food', limit: 10000, spent: 6500, period: 'monthly', color: '#ef4444', icon: 'food' },
  { id: '2', category: 'transport', limit: 5000, spent: 3200, period: 'monthly', color: '#f59e0b', icon: 'transport' },
  { id: '3', category: 'shopping', limit: 8000, spent: 7200, period: 'monthly', color: '#8b5cf6', icon: 'shopping' },
  { id: '4', category: 'bills', limit: 6000, spent: 3500, period: 'monthly', color: '#06b6d4', icon: 'bills' },
  { id: '5', category: 'entertainment', limit: 3000, spent: 2100, period: 'monthly', color: '#ec4899', icon: 'entertainment' },
  { id: '6', category: 'health', limit: 4000, spent: 1500, period: 'monthly', color: '#22c55e', icon: 'health' },
  { id: '7', category: 'groceries', limit: 6000, spent: 4500, period: 'monthly', color: '#84cc16', icon: 'groceries' },
  { id: '8', category: 'education', limit: 5000, spent: 6000, period: 'monthly', color: '#3b82f6', icon: 'education' },
];

// ===== MOCK GOALS =====
export const MOCK_GOALS: Goal[] = [
  {
    id: '1',
    name: 'Emergency Fund',
    icon: '🏦',
    targetAmount: 100000,
    currentAmount: 45000,
    deadline: '2026-12-31',
    color: '#3b82f6',
  },
  {
    id: '2',
    name: 'New Laptop',
    icon: '💻',
    targetAmount: 80000,
    currentAmount: 35000,
    deadline: '2026-06-30',
    color: '#8b5cf6',
  },
  {
    id: '3',
    name: 'Vacation Trip',
    icon: '✈️',
    targetAmount: 50000,
    currentAmount: 20000,
    deadline: '2026-08-15',
    color: '#ec4899',
  },
  {
    id: '4',
    name: 'Fitness Equipment',
    icon: '🏋️',
    targetAmount: 25000,
    currentAmount: 25000,
    deadline: '2026-03-01',
    color: '#22c55e',
  },
];

// ===== HELPER FUNCTIONS =====
export function calculateSummary(transactions: Transaction[]): DashboardSummary {
  const income = transactions
    .filter((t) => t.type === 'income')
    .reduce((sum, t) => sum + t.amount, 0);
  
  const expense = transactions
    .filter((t) => t.type === 'expense')
    .reduce((sum, t) => sum + t.amount, 0);
  
  return {
    income,
    expense,
    balance: income - expense,
  };
}
