import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { Transaction, TransactionType, DashboardSummary } from '@/types';
import { MOCK_TRANSACTIONS, calculateSummary } from '@/data/mockData';

interface TransactionFilters {
  type: TransactionType | 'all';
  category: string | null;
  dateRange: {
    start: Date | null;
    end: Date | null;
  };
  searchQuery: string;
}

interface TransactionState {
  transactions: Transaction[];
  filters: TransactionFilters;
  isLoading: boolean;
  
  // Actions
  addTransaction: (transaction: Omit<Transaction, 'id' | 'createdAt' | 'updatedAt'>) => void;
  updateTransaction: (id: string, updates: Partial<Transaction>) => void;
  deleteTransaction: (id: string) => void;
  setFilter: <K extends keyof TransactionFilters>(key: K, value: TransactionFilters[K]) => void;
  resetFilters: () => void;
  addDemoData: () => void;
  
  // Selectors (computed)
  getFilteredTransactions: () => Transaction[];
  getSummary: () => DashboardSummary;
  getTransactionById: (id: string) => Transaction | undefined;
}

const defaultFilters: TransactionFilters = {
  type: 'all',
  category: null,
  dateRange: {
    start: null,
    end: null,
  },
  searchQuery: '',
};

export const useTransactionStore = create<TransactionState>()(
  persist(
    (set, get) => ({
      transactions: MOCK_TRANSACTIONS,
      filters: defaultFilters,
      isLoading: false,

      addTransaction: (transactionData) => {
        const newTransaction: Transaction = {
          ...transactionData,
          id: `txn_${Date.now()}`,
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        };

        set((state) => ({
          transactions: [newTransaction, ...state.transactions],
        }));
      },

      updateTransaction: (id, updates) => {
        set((state) => ({
          transactions: state.transactions.map((txn) =>
            txn.id === id
              ? { ...txn, ...updates, updatedAt: new Date().toISOString() }
              : txn
          ),
        }));
      },

      deleteTransaction: (id) => {
        set((state) => ({
          transactions: state.transactions.filter((txn) => txn.id !== id),
        }));
      },

      setFilter: (key, value) => {
        set((state) => ({
          filters: { ...state.filters, [key]: value },
        }));
      },

      resetFilters: () => {
        set({ filters: defaultFilters });
      },

      addDemoData: () => {
        set({ transactions: MOCK_TRANSACTIONS });
      },

      getFilteredTransactions: () => {
        const { transactions, filters } = get();
        
        return transactions.filter((txn) => {
          // Type filter
          if (filters.type !== 'all' && txn.type !== filters.type) {
            return false;
          }

          // Category filter
          if (filters.category && txn.category !== filters.category) {
            return false;
          }

          // Date range filter
          if (filters.dateRange.start && new Date(txn.date) < filters.dateRange.start) {
            return false;
          }
          if (filters.dateRange.end && new Date(txn.date) > filters.dateRange.end) {
            return false;
          }

          // Search query
          if (filters.searchQuery) {
            const query = filters.searchQuery.toLowerCase();
            const matchesDescription = txn.description?.toLowerCase().includes(query);
            const matchesCategory = txn.category.toLowerCase().includes(query);
            const matchesAmount = txn.amount.toString().includes(query);
            
            if (!matchesDescription && !matchesCategory && !matchesAmount) {
              return false;
            }
          }

          return true;
        });
      },

      getSummary: () => {
        const { transactions } = get();
        return calculateSummary(transactions);
      },

      getTransactionById: (id) => {
        return get().transactions.find((txn) => txn.id === id);
      },
    }),
    {
      name: 'expense-tracker-transactions',
      partialize: (state) => ({
        transactions: state.transactions,
      }),
    }
  )
);
