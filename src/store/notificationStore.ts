import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export type NotificationType = 'budget_alert' | 'goal_progress' | 'recurring_due' | 'tip' | 'achievement';

export interface Notification {
  id: string;
  type: NotificationType;
  title: string;
  message: string;
  isRead: boolean;
  createdAt: string;
  actionUrl?: string;
  data?: Record<string, unknown>;
}

export interface NotificationSettings {
  budgetAlerts: boolean;
  budgetThreshold: number; // Percentage (e.g., 80 = 80%)
  goalReminders: boolean;
  recurringReminders: boolean;
  recurringReminderDays: number; // Days before due
  tips: boolean;
  achievements: boolean;
  pushEnabled: boolean;
  emailEnabled: boolean;
}

interface NotificationStore {
  notifications: Notification[];
  settings: NotificationSettings;
  
  // Actions
  addNotification: (notification: Omit<Notification, 'id' | 'isRead' | 'createdAt'>) => void;
  markAsRead: (id: string) => void;
  markAllAsRead: () => void;
  deleteNotification: (id: string) => void;
  clearAll: () => void;
  updateSettings: (settings: Partial<NotificationSettings>) => void;
  
  // Selectors
  getUnreadCount: () => number;
}

const defaultSettings: NotificationSettings = {
  budgetAlerts: true,
  budgetThreshold: 80,
  goalReminders: true,
  recurringReminders: true,
  recurringReminderDays: 3,
  tips: true,
  achievements: true,
  pushEnabled: false,
  emailEnabled: false,
};

const initialNotifications: Notification[] = [
  {
    id: 'notif_1',
    type: 'budget_alert',
    title: 'Budget Warning',
    message: 'You\'ve used 85% of your Food budget this month.',
    isRead: false,
    createdAt: new Date().toISOString(),
    actionUrl: '/budget',
  },
  {
    id: 'notif_2',
    type: 'goal_progress',
    title: 'Goal Update',
    message: 'You\'re 60% towards your Emergency Fund goal! Keep going!',
    isRead: false,
    createdAt: new Date(Date.now() - 86400000).toISOString(),
    actionUrl: '/goals',
  },
  {
    id: 'notif_3',
    type: 'recurring_due',
    title: 'Bill Due Soon',
    message: 'Netflix subscription is due in 2 days.',
    isRead: true,
    createdAt: new Date(Date.now() - 172800000).toISOString(),
    actionUrl: '/recurring',
  },
  {
    id: 'notif_4',
    type: 'achievement',
    title: '🏆 Achievement Unlocked!',
    message: 'You\'ve tracked 50 transactions! You\'re a budgeting pro!',
    isRead: true,
    createdAt: new Date(Date.now() - 259200000).toISOString(),
  },
  {
    id: 'notif_5',
    type: 'tip',
    title: '💡 Money Tip',
    message: 'Consider setting up automatic transfers to your savings goal.',
    isRead: true,
    createdAt: new Date(Date.now() - 432000000).toISOString(),
  },
];

export const useNotificationStore = create<NotificationStore>()(
  persist(
    (set, get) => ({
      notifications: initialNotifications,
      settings: defaultSettings,

      addNotification: (notificationData) => {
        const newNotification: Notification = {
          ...notificationData,
          id: `notif_${Date.now()}`,
          isRead: false,
          createdAt: new Date().toISOString(),
        };

        set((state) => ({
          notifications: [newNotification, ...state.notifications],
        }));
      },

      markAsRead: (id) => {
        set((state) => ({
          notifications: state.notifications.map((n) =>
            n.id === id ? { ...n, isRead: true } : n
          ),
        }));
      },

      markAllAsRead: () => {
        set((state) => ({
          notifications: state.notifications.map((n) => ({ ...n, isRead: true })),
        }));
      },

      deleteNotification: (id) => {
        set((state) => ({
          notifications: state.notifications.filter((n) => n.id !== id),
        }));
      },

      clearAll: () => {
        set({ notifications: [] });
      },

      updateSettings: (newSettings) => {
        set((state) => ({
          settings: { ...state.settings, ...newSettings },
        }));
      },

      getUnreadCount: () => {
        return get().notifications.filter((n) => !n.isRead).length;
      },
    }),
    {
      name: 'expense-tracker-notifications',
    }
  )
);
