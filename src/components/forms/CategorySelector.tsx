import { cn } from '@/utils/cn';
import type { Category } from '@/types';

interface CategorySelectorProps {
  categories: Category[];
  value?: string;
  onChange: (categoryId: string) => void;
  columns?: 4 | 5 | 6;
}

export function CategorySelector({
  categories,
  value,
  onChange,
  columns = 4,
}: CategorySelectorProps) {
  const gridCols = {
    4: 'grid-cols-4',
    5: 'grid-cols-5',
    6: 'grid-cols-6',
  };

  return (
    <div className={cn('grid gap-3', gridCols[columns])}>
      {categories.map((category) => (
        <button
          key={category.id}
          type="button"
          onClick={() => onChange(category.id)}
          className={cn(
            'flex flex-col items-center p-3 rounded-xl border-2 transition-all duration-150',
            'hover:border-gray-300 focus:outline-none focus:ring-2 focus:ring-primary-500',
            value === category.id
              ? 'border-primary-500 bg-primary-50'
              : 'border-gray-200 bg-white'
          )}
        >
          <span className="text-2xl mb-1">{category.icon}</span>
          <span className="text-xs text-gray-600 text-center truncate w-full">
            {category.name.split(' ')[0]}
          </span>
        </button>
      ))}
    </div>
  );
}
