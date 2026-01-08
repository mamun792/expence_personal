import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export type RecurrenceFrequency = 'daily' | 'weekly' | 'biweekly' | 'monthly' | 'yearly';

export interface RecurringExpense {
  id: string;
  name: string;
  amount: number;
  category: string;
  frequency: RecurrenceFrequency;
  startDate: string;
  endDate?: string;
  lastProcessed?: string;
  nextDueDate: string;
  isActive: boolean;
  notes?: string;
  paymentMethod?: string;
  createdAt: string;
}

interface RecurringStore {
  recurringExpenses: RecurringExpense[];
  
  // Actions
  addRecurring: (expense: Omit<RecurringExpense, 'id' | 'createdAt' | 'nextDueDate'>) => void;
  updateRecurring: (id: string, updates: Partial<RecurringExpense>) => void;
  deleteRecurring: (id: string) => void;
  toggleActive: (id: string) => void;
  markAsProcessed: (id: string) => void;
  
  // Selectors
  getUpcoming: (days: number) => RecurringExpense[];
  getMonthlyTotal: () => number;
}

const calculateNextDueDate = (startDate: string, frequency: RecurrenceFrequency, lastProcessed?: string): string => {
  const baseDate = lastProcessed ? new Date(lastProcessed) : new Date(startDate);
  const nextDate = new Date(baseDate);
  
  switch (frequency) {
    case 'daily':
      nextDate.setDate(nextDate.getDate() + 1);
      break;
    case 'weekly':
      nextDate.setDate(nextDate.getDate() + 7);
      break;
    case 'biweekly':
      nextDate.setDate(nextDate.getDate() + 14);
      break;
    case 'monthly':
      nextDate.setMonth(nextDate.getMonth() + 1);
      break;
    case 'yearly':
      nextDate.setFullYear(nextDate.getFullYear() + 1);
      break;
  }
  
  // If next date is in the past, calculate from today
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  
  if (nextDate < today) {
    return calculateNextDueDate(today.toISOString(), frequency);
  }
  
  return nextDate.toISOString().split('T')[0];
};

export const useRecurringStore = create<RecurringStore>()(
  persist(
    (set, get) => ({
      recurringExpenses: [
        {
          id: 'rec_1',
          name: 'Netflix Subscription',
          amount: 499,
          category: 'entertainment',
          frequency: 'monthly',
          startDate: '2024-01-01',
          nextDueDate: '2025-02-01',
          isActive: true,
          notes: 'Premium plan',
          paymentMethod: 'credit_card',
          createdAt: '2024-01-01T00:00:00.000Z',
        },
        {
          id: 'rec_2',
          name: 'Gym Membership',
          amount: 1500,
          category: 'healthcare',
          frequency: 'monthly',
          startDate: '2024-01-15',
          nextDueDate: '2025-02-15',
          isActive: true,
          paymentMethod: 'bank_transfer',
          createdAt: '2024-01-15T00:00:00.000Z',
        },
        {
          id: 'rec_3',
          name: 'Internet Bill',
          amount: 999,
          category: 'utilities',
          frequency: 'monthly',
          startDate: '2024-01-10',
          nextDueDate: '2025-02-10',
          isActive: true,
          paymentMethod: 'bank_transfer',
          createdAt: '2024-01-10T00:00:00.000Z',
        },
        {
          id: 'rec_4',
          name: 'Spotify Family',
          amount: 179,
          category: 'entertainment',
          frequency: 'monthly',
          startDate: '2024-02-01',
          nextDueDate: '2025-02-01',
          isActive: true,
          paymentMethod: 'credit_card',
          createdAt: '2024-02-01T00:00:00.000Z',
        },
      ],

      addRecurring: (expenseData) => {
        const nextDueDate = calculateNextDueDate(expenseData.startDate, expenseData.frequency);
        const newExpense: RecurringExpense = {
          ...expenseData,
          id: `rec_${Date.now()}`,
          nextDueDate,
          createdAt: new Date().toISOString(),
        };

        set((state) => ({
          recurringExpenses: [...state.recurringExpenses, newExpense],
        }));
      },

      updateRecurring: (id, updates) => {
        set((state) => ({
          recurringExpenses: state.recurringExpenses.map((exp) => {
            if (exp.id !== id) return exp;
            
            const updated = { ...exp, ...updates };
            
            // Recalculate next due date if frequency or start date changed
            if (updates.frequency || updates.startDate) {
              updated.nextDueDate = calculateNextDueDate(
                updated.startDate,
                updated.frequency,
                updated.lastProcessed
              );
            }
            
            return updated;
          }),
        }));
      },

      deleteRecurring: (id) => {
        set((state) => ({
          recurringExpenses: state.recurringExpenses.filter((exp) => exp.id !== id),
        }));
      },

      toggleActive: (id) => {
        set((state) => ({
          recurringExpenses: state.recurringExpenses.map((exp) =>
            exp.id === id ? { ...exp, isActive: !exp.isActive } : exp
          ),
        }));
      },

      markAsProcessed: (id) => {
        set((state) => ({
          recurringExpenses: state.recurringExpenses.map((exp) => {
            if (exp.id !== id) return exp;
            
            const today = new Date().toISOString().split('T')[0];
            const nextDueDate = calculateNextDueDate(exp.startDate, exp.frequency, today);
            
            return {
              ...exp,
              lastProcessed: today,
              nextDueDate,
            };
          }),
        }));
      },

      getUpcoming: (days) => {
        const { recurringExpenses } = get();
        const today = new Date();
        const futureDate = new Date();
        futureDate.setDate(today.getDate() + days);

        return recurringExpenses
          .filter((exp) => {
            if (!exp.isActive) return false;
            const dueDate = new Date(exp.nextDueDate);
            return dueDate <= futureDate;
          })
          .sort((a, b) => new Date(a.nextDueDate).getTime() - new Date(b.nextDueDate).getTime());
      },

      getMonthlyTotal: () => {
        const { recurringExpenses } = get();
        
        return recurringExpenses
          .filter((exp) => exp.isActive)
          .reduce((total, exp) => {
            switch (exp.frequency) {
              case 'daily':
                return total + exp.amount * 30;
              case 'weekly':
                return total + exp.amount * 4;
              case 'biweekly':
                return total + exp.amount * 2;
              case 'monthly':
                return total + exp.amount;
              case 'yearly':
                return total + exp.amount / 12;
              default:
                return total;
            }
          }, 0);
      },
    }),
    {
      name: 'expense-tracker-recurring',
    }
  )
);
