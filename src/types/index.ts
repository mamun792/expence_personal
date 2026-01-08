// ===== User =====
export interface User {
  id: string;
  email: string;
  name: string;
  avatar?: string;
  currency: string;
  createdAt: string;
}

// ===== Transaction =====
export type TransactionType = 'expense' | 'income';

export interface Transaction {
  id: string;
  type: TransactionType;
  amount: number;
  category: string;
  description?: string;
  date: string;
  paymentMethod: string;
  notes?: string;
  tags?: string[];
  createdAt: string;
  updatedAt: string;
}

// ===== Category =====
export interface Category {
  id: string;
  name: string;
  icon: string;
  color: string;
  type: TransactionType;
}

// ===== Budget =====
export interface Budget {
  id: string;
  category: string;
  limit: number;
  spent: number;
  period: 'monthly' | 'weekly' | 'yearly';
  color: string;
  icon: string;
}

// ===== Goal =====
export interface Goal {
  id: string;
  name: string;
  icon: string;
  targetAmount: number;
  currentAmount: number;
  deadline?: string;
  color?: string;
}

// ===== Payment Method =====
export interface PaymentMethod {
  id: string;
  name: string;
  type: 'cash' | 'card' | 'upi' | 'bank';
  icon: string;
}

// ===== Dashboard Summary =====
export interface DashboardSummary {
  income: number;
  expense: number;
  balance: number;
}

// ===== Grouped Transactions =====
export interface GroupedTransactions {
  date: string;
  label: string;
  transactions: Transaction[];
  total: number;
}
