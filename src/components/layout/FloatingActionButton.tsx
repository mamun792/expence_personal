import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Plus, X, ArrowDownLeft, ArrowUpRight } from 'lucide-react';
import { cn } from '@/utils/cn';

interface FloatingActionButtonProps {
  className?: string;
}

export function FloatingActionButton({ className }: FloatingActionButtonProps) {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => setIsOpen(!isOpen);

  return (
    <div className={cn('fixed right-4 bottom-20 lg:bottom-6 z-40', className)}>
      {/* Backdrop */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/20 z-30 animate-fade-in"
          onClick={() => setIsOpen(false)}
        />
      )}

      {/* Action Menu */}
      <div className="relative z-40">
        {/* Menu Items */}
        {isOpen && (
          <div className="absolute bottom-16 right-0 flex flex-col gap-3 animate-slide-up">
            {/* Add Income */}
            <Link
              to="/add?type=income"
              className="flex items-center gap-3 group"
              onClick={() => setIsOpen(false)}
            >
              <span className="bg-white px-3 py-2 rounded-lg shadow-md text-sm font-medium text-gray-700 opacity-0 group-hover:opacity-100 transition-opacity">
                Add Income
              </span>
              <div className="w-12 h-12 rounded-full bg-success-500 text-white flex items-center justify-center shadow-lg hover:bg-success-600 transition-colors">
                <ArrowDownLeft className="w-5 h-5" />
              </div>
            </Link>

            {/* Add Expense */}
            <Link
              to="/add?type=expense"
              className="flex items-center gap-3 group"
              onClick={() => setIsOpen(false)}
            >
              <span className="bg-white px-3 py-2 rounded-lg shadow-md text-sm font-medium text-gray-700 opacity-0 group-hover:opacity-100 transition-opacity">
                Add Expense
              </span>
              <div className="w-12 h-12 rounded-full bg-danger-500 text-white flex items-center justify-center shadow-lg hover:bg-danger-600 transition-colors">
                <ArrowUpRight className="w-5 h-5" />
              </div>
            </Link>
          </div>
        )}

        {/* Main FAB Button */}
        <button
          onClick={toggleMenu}
          className={cn(
            'w-14 h-14 rounded-full bg-primary-600 text-white flex items-center justify-center shadow-lg hover:bg-primary-700 focus:outline-none focus:ring-4 focus:ring-primary-200 transition-all duration-200',
            isOpen && 'rotate-45 bg-gray-600 hover:bg-gray-700'
          )}
          aria-label={isOpen ? 'Close menu' : 'Add transaction'}
        >
          {isOpen ? (
            <X className="w-6 h-6" />
          ) : (
            <Plus className="w-6 h-6" />
          )}
        </button>
      </div>
    </div>
  );
}
