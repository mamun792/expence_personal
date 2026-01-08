import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { Goal } from '@/types';
import { MOCK_GOALS } from '@/data/mockData';

interface GoalState {
  goals: Goal[];
  isLoading: boolean;
  
  // Actions
  addGoal: (goal: Omit<Goal, 'id' | 'currentAmount'>) => void;
  updateGoal: (id: string, updates: Partial<Goal>) => void;
  deleteGoal: (id: string) => void;
  contributeToGoal: (id: string, amount: number) => void;
  
  // Selectors
  getGoalById: (id: string) => Goal | undefined;
  getActiveGoals: () => Goal[];
  getCompletedGoals: () => Goal[];
  getTotalSaved: () => number;
  getTotalTarget: () => number;
}

export const useGoalStore = create<GoalState>()(
  persist(
    (set, get) => ({
      goals: MOCK_GOALS,
      isLoading: false,

      addGoal: (goalData) => {
        const newGoal: Goal = {
          ...goalData,
          id: `goal_${Date.now()}`,
          currentAmount: 0,
        };

        set((state) => ({
          goals: [...state.goals, newGoal],
        }));
      },

      updateGoal: (id, updates) => {
        set((state) => ({
          goals: state.goals.map((goal) =>
            goal.id === id ? { ...goal, ...updates } : goal
          ),
        }));
      },

      deleteGoal: (id) => {
        set((state) => ({
          goals: state.goals.filter((goal) => goal.id !== id),
        }));
      },

      contributeToGoal: (id, amount) => {
        set((state) => ({
          goals: state.goals.map((goal) =>
            goal.id === id
              ? {
                  ...goal,
                  currentAmount: Math.min(
                    goal.currentAmount + amount,
                    goal.targetAmount
                  ),
                }
              : goal
          ),
        }));
      },

      getGoalById: (id) => {
        return get().goals.find((goal) => goal.id === id);
      },

      getActiveGoals: () => {
        return get().goals.filter(
          (goal) => goal.currentAmount < goal.targetAmount
        );
      },

      getCompletedGoals: () => {
        return get().goals.filter(
          (goal) => goal.currentAmount >= goal.targetAmount
        );
      },

      getTotalSaved: () => {
        return get().goals.reduce((total, goal) => total + goal.currentAmount, 0);
      },

      getTotalTarget: () => {
        return get().goals.reduce((total, goal) => total + goal.targetAmount, 0);
      },
    }),
    {
      name: 'expense-tracker-goals',
    }
  )
);
