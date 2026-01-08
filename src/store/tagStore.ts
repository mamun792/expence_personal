import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface Tag {
  id: string;
  name: string;
  color: string;
  createdAt: string;
}

interface TagStore {
  tags: Tag[];
  
  // Actions
  addTag: (name: string, color?: string) => Tag;
  updateTag: (id: string, updates: Partial<Tag>) => void;
  deleteTag: (id: string) => void;
  
  // Selectors
  getTagById: (id: string) => Tag | undefined;
  getTagsByIds: (ids: string[]) => Tag[];
}

const DEFAULT_COLORS = [
  '#ef4444', '#f97316', '#f59e0b', '#22c55e', '#14b8a6',
  '#0ea5e9', '#6366f1', '#a855f7', '#ec4899', '#64748b',
];

const getRandomColor = () => {
  return DEFAULT_COLORS[Math.floor(Math.random() * DEFAULT_COLORS.length)];
};

const initialTags: Tag[] = [
  { id: 'tag_1', name: 'Essential', color: '#ef4444', createdAt: '2024-01-01T00:00:00.000Z' },
  { id: 'tag_2', name: 'Recurring', color: '#6366f1', createdAt: '2024-01-01T00:00:00.000Z' },
  { id: 'tag_3', name: 'Business', color: '#22c55e', createdAt: '2024-01-01T00:00:00.000Z' },
  { id: 'tag_4', name: 'Personal', color: '#0ea5e9', createdAt: '2024-01-01T00:00:00.000Z' },
  { id: 'tag_5', name: 'Impulse', color: '#f97316', createdAt: '2024-01-01T00:00:00.000Z' },
  { id: 'tag_6', name: 'Investment', color: '#a855f7', createdAt: '2024-01-01T00:00:00.000Z' },
];

export const useTagStore = create<TagStore>()(
  persist(
    (set, get) => ({
      tags: initialTags,

      addTag: (name, color) => {
        const newTag: Tag = {
          id: `tag_${Date.now()}`,
          name,
          color: color || getRandomColor(),
          createdAt: new Date().toISOString(),
        };

        set((state) => ({
          tags: [...state.tags, newTag],
        }));

        return newTag;
      },

      updateTag: (id, updates) => {
        set((state) => ({
          tags: state.tags.map((tag) =>
            tag.id === id ? { ...tag, ...updates } : tag
          ),
        }));
      },

      deleteTag: (id) => {
        set((state) => ({
          tags: state.tags.filter((tag) => tag.id !== id),
        }));
      },

      getTagById: (id) => {
        return get().tags.find((tag) => tag.id === id);
      },

      getTagsByIds: (ids) => {
        return get().tags.filter((tag) => ids.includes(tag.id));
      },
    }),
    {
      name: 'expense-tracker-tags',
    }
  )
);
