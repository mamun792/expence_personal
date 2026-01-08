import { cn } from '@/utils/cn';
import { calculatePercentage } from '@/utils/formatters';

interface ProgressBarProps {
  value: number;
  max: number;
  size?: 'sm' | 'md' | 'lg';
  showLabel?: boolean;
  className?: string;
  color?: string;
  style?: React.CSSProperties;
}

const getProgressColor = (percentage: number): string => {
  if (percentage <= 50) return 'bg-green-500';
  if (percentage <= 75) return 'bg-yellow-500';
  if (percentage <= 90) return 'bg-orange-500';
  if (percentage <= 100) return 'bg-red-500';
  return 'bg-red-700'; // Over budget
};

const sizeStyles = {
  sm: 'h-1.5',
  md: 'h-2',
  lg: 'h-3',
};

export function ProgressBar({
  value,
  max,
  size = 'md',
  showLabel = false,
  className,
  color,
  style,
}: ProgressBarProps) {
  const percentage = calculatePercentage(value, max);
  const displayPercentage = Math.min(percentage, 100);

  return (
    <div className={cn('w-full', className)} style={style}>
      <div className={cn('w-full bg-gray-200 rounded-full overflow-hidden', sizeStyles[size])}>
        <div
          className={cn(
            'h-full rounded-full transition-all duration-500 ease-out',
            color || getProgressColor(percentage)
          )}
          style={{ width: `${displayPercentage}%` }}
        />
      </div>
      {showLabel && (
        <div className="flex justify-between mt-1 text-xs text-gray-500">
          <span>{percentage}%</span>
          {percentage > 100 && (
            <span className="text-red-600 font-medium">Over budget!</span>
          )}
        </div>
      )}
    </div>
  );
}
