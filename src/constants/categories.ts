import type { Category } from '@/types';

export const EXPENSE_CATEGORIES: Category[] = [
  { id: 'food', name: 'Food & Dining', icon: '🍔', color: '#F59E0B', type: 'expense' },
  { id: 'transport', name: 'Transport', icon: '🚗', color: '#3B82F6', type: 'expense' },
  { id: 'shopping', name: 'Shopping', icon: '🛒', color: '#EC4899', type: 'expense' },
  { id: 'bills', name: 'Bills & Utilities', icon: '💳', color: '#8B5CF6', type: 'expense' },
  { id: 'health', name: 'Health', icon: '🏥', color: '#EF4444', type: 'expense' },
  { id: 'entertainment', name: 'Entertainment', icon: '🎬', color: '#F97316', type: 'expense' },
  { id: 'education', name: 'Education', icon: '🎓', color: '#14B8A6', type: 'expense' },
  { id: 'groceries', name: 'Groceries', icon: '🥦', color: '#22C55E', type: 'expense' },
  { id: 'travel', name: 'Travel', icon: '✈️', color: '#0EA5E9', type: 'expense' },
  { id: 'other', name: 'Other', icon: '📦', color: '#6B7280', type: 'expense' },
];

export const INCOME_CATEGORIES: Category[] = [
  { id: 'salary', name: 'Salary', icon: '💰', color: '#22C55E', type: 'income' },
  { id: 'freelance', name: 'Freelance', icon: '💻', color: '#3B82F6', type: 'income' },
  { id: 'business', name: 'Business', icon: '🏢', color: '#8B5CF6', type: 'income' },
  { id: 'investment', name: 'Investment', icon: '📈', color: '#F59E0B', type: 'income' },
  { id: 'gift', name: 'Gift', icon: '🎁', color: '#EC4899', type: 'income' },
  { id: 'other-income', name: 'Other', icon: '💵', color: '#6B7280', type: 'income' },
];

export const ALL_CATEGORIES = [...EXPENSE_CATEGORIES, ...INCOME_CATEGORIES];

export const getCategoryById = (id: string): Category | undefined => {
  return ALL_CATEGORIES.find(cat => cat.id === id);
};
