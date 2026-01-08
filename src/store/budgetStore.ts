import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { Budget } from '@/types';
import { MOCK_BUDGETS } from '@/data/mockData';

interface BudgetState {
  budgets: Budget[];
  isLoading: boolean;
  
  // Actions
  addBudget: (budget: Omit<Budget, 'id' | 'spent'>) => void;
  updateBudget: (id: string, updates: Partial<Budget>) => void;
  deleteBudget: (id: string) => void;
  updateSpent: (category: string, amount: number) => void;
  resetMonthlyBudgets: () => void;
  
  // Selectors
  getBudgetByCategory: (category: string) => Budget | undefined;
  getTotalBudget: () => number;
  getTotalSpent: () => number;
  getOverBudgetCategories: () => Budget[];
}

export const useBudgetStore = create<BudgetState>()(
  persist(
    (set, get) => ({
      budgets: MOCK_BUDGETS,
      isLoading: false,

      addBudget: (budgetData) => {
        const newBudget: Budget = {
          ...budgetData,
          id: `budget_${Date.now()}`,
          spent: 0,
        };

        set((state) => ({
          budgets: [...state.budgets, newBudget],
        }));
      },

      updateBudget: (id, updates) => {
        set((state) => ({
          budgets: state.budgets.map((budget) =>
            budget.id === id ? { ...budget, ...updates } : budget
          ),
        }));
      },

      deleteBudget: (id) => {
        set((state) => ({
          budgets: state.budgets.filter((budget) => budget.id !== id),
        }));
      },

      updateSpent: (category, amount) => {
        set((state) => ({
          budgets: state.budgets.map((budget) =>
            budget.category === category
              ? { ...budget, spent: budget.spent + amount }
              : budget
          ),
        }));
      },

      resetMonthlyBudgets: () => {
        set((state) => ({
          budgets: state.budgets.map((budget) => ({
            ...budget,
            spent: 0,
          })),
        }));
      },

      getBudgetByCategory: (category) => {
        return get().budgets.find((budget) => budget.category === category);
      },

      getTotalBudget: () => {
        return get().budgets.reduce((total, budget) => total + budget.limit, 0);
      },

      getTotalSpent: () => {
        return get().budgets.reduce((total, budget) => total + budget.spent, 0);
      },

      getOverBudgetCategories: () => {
        return get().budgets.filter((budget) => budget.spent > budget.limit);
      },
    }),
    {
      name: 'expense-tracker-budgets',
    }
  )
);
