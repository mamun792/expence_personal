import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { Category, TransactionType } from '@/types';
import { EXPENSE_CATEGORIES, INCOME_CATEGORIES } from '@/constants/categories';

interface CategoryState {
  expenseCategories: Category[];
  incomeCategories: Category[];
  
  // Actions
  addCategory: (category: Omit<Category, 'id'>) => void;
  updateCategory: (id: string, updates: Partial<Category>) => void;
  deleteCategory: (id: string) => void;
  reorderCategories: (type: TransactionType, categories: Category[]) => void;
  resetToDefaults: () => void;
  
  // Selectors
  getCategoryById: (id: string) => Category | undefined;
  getCategoriesByType: (type: TransactionType) => Category[];
}

export const useCategoryStore = create<CategoryState>()(
  persist(
    (set, get) => ({
      expenseCategories: EXPENSE_CATEGORIES,
      incomeCategories: INCOME_CATEGORIES,

      addCategory: (categoryData) => {
        const newCategory: Category = {
          ...categoryData,
          id: `cat_${Date.now()}`,
        };

        set((state) => ({
          expenseCategories:
            categoryData.type === 'expense'
              ? [...state.expenseCategories, newCategory]
              : state.expenseCategories,
          incomeCategories:
            categoryData.type === 'income'
              ? [...state.incomeCategories, newCategory]
              : state.incomeCategories,
        }));
      },

      updateCategory: (id, updates) => {
        set((state) => ({
          expenseCategories: state.expenseCategories.map((cat) =>
            cat.id === id ? { ...cat, ...updates } : cat
          ),
          incomeCategories: state.incomeCategories.map((cat) =>
            cat.id === id ? { ...cat, ...updates } : cat
          ),
        }));
      },

      deleteCategory: (id) => {
        set((state) => ({
          expenseCategories: state.expenseCategories.filter((cat) => cat.id !== id),
          incomeCategories: state.incomeCategories.filter((cat) => cat.id !== id),
        }));
      },

      reorderCategories: (type, categories) => {
        set((state) => ({
          expenseCategories:
            type === 'expense' ? categories : state.expenseCategories,
          incomeCategories:
            type === 'income' ? categories : state.incomeCategories,
        }));
      },

      resetToDefaults: () => {
        set({
          expenseCategories: EXPENSE_CATEGORIES,
          incomeCategories: INCOME_CATEGORIES,
        });
      },

      getCategoryById: (id) => {
        const { expenseCategories, incomeCategories } = get();
        return (
          expenseCategories.find((cat) => cat.id === id) ||
          incomeCategories.find((cat) => cat.id === id)
        );
      },

      getCategoriesByType: (type) => {
        const { expenseCategories, incomeCategories } = get();
        return type === 'expense' ? expenseCategories : incomeCategories;
      },
    }),
    {
      name: 'expense-tracker-categories',
    }
  )
);
