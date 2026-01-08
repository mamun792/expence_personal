import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface User {
  id: string;
  email: string;
  name: string;
  avatar?: string;
  currency: string;
  createdAt: string;
}

interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  error: string | null;

  // Actions
  login: (email: string, password: string) => Promise<boolean>;
  register: (name: string, email: string, password: string) => Promise<boolean>;
  logout: () => void;
  updateProfile: (updates: Partial<User>) => void;
  resetPassword: (email: string) => Promise<boolean>;
  clearError: () => void;
}

// Mock users for demo (in real app, this would be API calls)
const MOCK_USERS: { email: string; password: string; user: User }[] = [
  {
    email: 'demo@example.com',
    password: 'demo123',
    user: {
      id: 'user_1',
      email: 'demo@example.com',
      name: 'Demo User',
      avatar: undefined,
      currency: 'BDT',
      createdAt: '2024-01-01',
    },
  },
];

export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      user: null,
      isAuthenticated: false,
      isLoading: false,
      error: null,

      login: async (email, password) => {
        set({ isLoading: true, error: null });

        // Simulate API delay
        await new Promise((resolve) => setTimeout(resolve, 500));

        // Check mock users
        const foundUser = MOCK_USERS.find(
          (u) => u.email === email && u.password === password
        );

        if (foundUser) {
          set({
            user: foundUser.user,
            isAuthenticated: true,
            isLoading: false,
            error: null,
          });
          return true;
        }

        // Check registered users in localStorage
        const registeredUsers = JSON.parse(
          localStorage.getItem('registered_users') || '[]'
        );
        const registeredUser = registeredUsers.find(
          (u: { email: string; password: string }) =>
            u.email === email && u.password === password
        );

        if (registeredUser) {
          set({
            user: registeredUser.user,
            isAuthenticated: true,
            isLoading: false,
            error: null,
          });
          return true;
        }

        set({
          isLoading: false,
          error: 'Invalid email or password',
        });
        return false;
      },

      register: async (name, email, password) => {
        set({ isLoading: true, error: null });

        // Simulate API delay
        await new Promise((resolve) => setTimeout(resolve, 500));

        // Check if email already exists
        const registeredUsers = JSON.parse(
          localStorage.getItem('registered_users') || '[]'
        );
        const exists =
          registeredUsers.some((u: { email: string }) => u.email === email) ||
          MOCK_USERS.some((u) => u.email === email);

        if (exists) {
          set({
            isLoading: false,
            error: 'Email already registered',
          });
          return false;
        }

        // Create new user
        const newUser: User = {
          id: `user_${Date.now()}`,
          email,
          name,
          avatar: undefined,
          currency: 'BDT',
          createdAt: new Date().toISOString().split('T')[0],
        };

        // Save to localStorage
        registeredUsers.push({ email, password, user: newUser });
        localStorage.setItem('registered_users', JSON.stringify(registeredUsers));

        set({
          user: newUser,
          isAuthenticated: true,
          isLoading: false,
          error: null,
        });
        return true;
      },

      logout: () => {
        set({
          user: null,
          isAuthenticated: false,
          error: null,
        });
      },

      updateProfile: (updates) => {
        const { user } = get();
        if (user) {
          const updatedUser = { ...user, ...updates };
          set({ user: updatedUser });

          // Update in registered users
          const registeredUsers = JSON.parse(
            localStorage.getItem('registered_users') || '[]'
          );
          const userIndex = registeredUsers.findIndex(
            (u: { email: string }) => u.email === user.email
          );
          if (userIndex !== -1) {
            registeredUsers[userIndex].user = updatedUser;
            localStorage.setItem(
              'registered_users',
              JSON.stringify(registeredUsers)
            );
          }
        }
      },

      resetPassword: async (email) => {
        set({ isLoading: true, error: null });

        // Simulate API delay
        await new Promise((resolve) => setTimeout(resolve, 500));

        // Check if email exists
        const registeredUsers = JSON.parse(
          localStorage.getItem('registered_users') || '[]'
        );
        const exists =
          registeredUsers.some((u: { email: string }) => u.email === email) ||
          MOCK_USERS.some((u) => u.email === email);

        if (!exists) {
          set({
            isLoading: false,
            error: 'No account found with this email',
          });
          return false;
        }

        // In real app, send email
        set({ isLoading: false });
        return true;
      },

      clearError: () => {
        set({ error: null });
      },
    }),
    {
      name: 'expense-tracker-auth',
      partialize: (state) => ({
        user: state.user,
        isAuthenticated: state.isAuthenticated,
      }),
    }
  )
);
