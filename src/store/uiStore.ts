import { create } from 'zustand';
import { persist } from 'zustand/middleware';

type Theme = 'light' | 'dark' | 'system';
type Currency = 'BDT' | 'USD' | 'EUR' | 'GBP' | 'INR';
type DateFormat = 'DD/MM/YYYY' | 'MM/DD/YYYY' | 'YYYY-MM-DD';

interface UIState {
  // Theme & Appearance
  theme: Theme;
  currency: Currency;
  dateFormat: DateFormat;
  
  // UI State
  sidebarOpen: boolean;
  isMobileMenuOpen: boolean;
  
  // Modals
  activeModal: string | null;
  modalData: Record<string, unknown> | null;
  
  // Notifications
  notifications: Notification[];
  
  // Actions
  setTheme: (theme: Theme) => void;
  setCurrency: (currency: Currency) => void;
  setDateFormat: (format: DateFormat) => void;
  toggleSidebar: () => void;
  setSidebarOpen: (open: boolean) => void;
  setMobileMenuOpen: (open: boolean) => void;
  openModal: (modalId: string, data?: Record<string, unknown>) => void;
  closeModal: () => void;
  addNotification: (notification: Omit<Notification, 'id' | 'createdAt'>) => void;
  markNotificationRead: (id: string) => void;
  clearNotifications: () => void;
}

interface Notification {
  id: string;
  type: 'success' | 'warning' | 'error' | 'info';
  title: string;
  message: string;
  read: boolean;
  createdAt: Date;
}

export const useUIStore = create<UIState>()(
  persist(
    (set) => ({
      // Default values
      theme: 'light',
      currency: 'BDT',
      dateFormat: 'DD/MM/YYYY',
      sidebarOpen: true,
      isMobileMenuOpen: false,
      activeModal: null,
      modalData: null,
      notifications: [],

      // Actions
      setTheme: (theme) => {
        set({ theme });
        // Apply theme to document
        if (theme === 'dark') {
          document.documentElement.classList.add('dark');
          document.body.classList.add('dark');
        } else if (theme === 'light') {
          document.documentElement.classList.remove('dark');
          document.body.classList.remove('dark');
        } else {
          // System theme
          const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
          if (prefersDark) {
            document.documentElement.classList.add('dark');
            document.body.classList.add('dark');
          } else {
            document.documentElement.classList.remove('dark');
            document.body.classList.remove('dark');
          }
        }
      },
      
      setCurrency: (currency) => set({ currency }),
      
      setDateFormat: (dateFormat) => set({ dateFormat }),
      
      toggleSidebar: () => set((state) => ({ sidebarOpen: !state.sidebarOpen })),
      
      setSidebarOpen: (open) => set({ sidebarOpen: open }),
      
      setMobileMenuOpen: (open) => set({ isMobileMenuOpen: open }),
      
      openModal: (modalId, data = {}) =>
        set({ activeModal: modalId, modalData: data }),
      
      closeModal: () => set({ activeModal: null, modalData: null }),
      
      addNotification: (notification) => {
        const newNotification: Notification = {
          ...notification,
          id: `notif_${Date.now()}`,
          read: false,
          createdAt: new Date(),
        };
        
        set((state) => ({
          notifications: [newNotification, ...state.notifications].slice(0, 50), // Keep last 50
        }));
      },
      
      markNotificationRead: (id) => {
        set((state) => ({
          notifications: state.notifications.map((n) =>
            n.id === id ? { ...n, read: true } : n
          ),
        }));
      },
      
      clearNotifications: () => set({ notifications: [] }),
    }),
    {
      name: 'expense-tracker-ui',
      partialize: (state) => ({
        theme: state.theme,
        currency: state.currency,
        dateFormat: state.dateFormat,
        sidebarOpen: state.sidebarOpen,
      }),
    }
  )
);

// Currency formatter helper based on store currency
export function useCurrencyFormatter() {
  const currency = useUIStore((state) => state.currency);
  
  const currencyConfig: Record<Currency, { locale: string; symbol: string }> = {
    BDT: { locale: 'bn-BD', symbol: '৳' },
    USD: { locale: 'en-US', symbol: '$' },
    EUR: { locale: 'de-DE', symbol: '€' },
    GBP: { locale: 'en-GB', symbol: '£' },
    INR: { locale: 'en-IN', symbol: '₹' },
  };
  
  const config = currencyConfig[currency];
  
  return (amount: number) => {
    return new Intl.NumberFormat(config.locale, {
      style: 'currency',
      currency,
      minimumFractionDigits: 0,
      maximumFractionDigits: 2,
    }).format(amount);
  };
}
