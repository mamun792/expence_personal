import { useState, useMemo } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  TrendingUp,
  TrendingDown,
  Calendar as CalendarIcon,
} from 'lucide-react';
import { useTransactionStore } from '@/store/transactionStore';
import { EXPENSE_CATEGORIES, INCOME_CATEGORIES } from '@/constants/categories';
import { formatCurrency } from '@/utils/formatters';
import type { Transaction } from '@/types';

const DAYS_OF_WEEK = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const MONTHS = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
];

interface DayData {
  date: Date;
  isCurrentMonth: boolean;
  isToday: boolean;
  transactions: Transaction[];
  income: number;
  expenses: number;
}

export default function CalendarView() {
  const { transactions } = useTransactionStore();
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);

  const getCategoryInfo = (categoryId: string) => {
    const allCategories = [...EXPENSE_CATEGORIES, ...INCOME_CATEGORIES];
    return allCategories.find((c) => c.id === categoryId) || {
      name: 'Other',
      icon: 'HelpCircle',
      color: '#64748b',
    };
  };

  const calendarDays = useMemo(() => {
    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();

    // First day of month
    const firstDay = new Date(year, month, 1);
    // Last day of month
    const lastDay = new Date(year, month + 1, 0);
    // Days from previous month to show
    const startPadding = firstDay.getDay();
    // Days from next month to show
    const endPadding = 6 - lastDay.getDay();

    const days: DayData[] = [];
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    // Previous month days
    for (let i = startPadding - 1; i >= 0; i--) {
      const date = new Date(year, month, -i);
      days.push({
        date,
        isCurrentMonth: false,
        isToday: false,
        transactions: [],
        income: 0,
        expenses: 0,
      });
    }

    // Current month days
    for (let day = 1; day <= lastDay.getDate(); day++) {
      const date = new Date(year, month, day);
      const dateStr = date.toISOString().split('T')[0];

      const dayTransactions = transactions.filter((t) => t.date === dateStr);
      const income = dayTransactions
        .filter((t) => t.type === 'income')
        .reduce((sum, t) => sum + t.amount, 0);
      const expenses = dayTransactions
        .filter((t) => t.type === 'expense')
        .reduce((sum, t) => sum + t.amount, 0);

      days.push({
        date,
        isCurrentMonth: true,
        isToday: date.getTime() === today.getTime(),
        transactions: dayTransactions,
        income,
        expenses,
      });
    }

    // Next month days
    for (let i = 1; i <= endPadding; i++) {
      const date = new Date(year, month + 1, i);
      days.push({
        date,
        isCurrentMonth: false,
        isToday: false,
        transactions: [],
        income: 0,
        expenses: 0,
      });
    }

    return days;
  }, [currentDate, transactions]);

  const monthStats = useMemo(() => {
    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();
    const monthStart = `${year}-${String(month + 1).padStart(2, '0')}-01`;
    const monthEnd = `${year}-${String(month + 1).padStart(2, '0')}-31`;

    const monthTransactions = transactions.filter(
      (t) => t.date >= monthStart && t.date <= monthEnd
    );

    const income = monthTransactions
      .filter((t) => t.type === 'income')
      .reduce((sum, t) => sum + t.amount, 0);
    const expenses = monthTransactions
      .filter((t) => t.type === 'expense')
      .reduce((sum, t) => sum + t.amount, 0);

    return { income, expenses, net: income - expenses, count: monthTransactions.length };
  }, [currentDate, transactions]);

  const selectedDayData = useMemo(() => {
    if (!selectedDate) return null;
    return calendarDays.find(
      (d) => d.date.toDateString() === selectedDate.toDateString()
    );
  }, [selectedDate, calendarDays]);

  const goToPreviousMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1));
    setSelectedDate(null);
  };

  const goToNextMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1));
    setSelectedDate(null);
  };

  const goToToday = () => {
    setCurrentDate(new Date());
    setSelectedDate(new Date());
  };

  return (
    <div className="min-h-screen bg-gray-50 pb-24 md:pb-8">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 px-4 py-6">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Calendar</h1>
              <p className="text-gray-500 text-sm mt-1">
                View your transactions by date
              </p>
            </div>
            <button
              onClick={goToToday}
              className="px-4 py-2 text-sm font-medium text-blue-600 hover:bg-blue-50 rounded-lg"
            >
              Today
            </button>
          </div>

          {/* Month Navigation */}
          <div className="flex items-center justify-between">
            <button
              onClick={goToPreviousMonth}
              className="p-2 hover:bg-gray-100 rounded-lg"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <h2 className="text-lg font-semibold text-gray-900">
              {MONTHS[currentDate.getMonth()]} {currentDate.getFullYear()}
            </h2>
            <button
              onClick={goToNextMonth}
              className="p-2 hover:bg-gray-100 rounded-lg"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 py-6">
        {/* Month Stats */}
        <div className="grid grid-cols-3 gap-3 mb-6">
          <div className="bg-white rounded-xl p-4 border border-gray-200">
            <div className="flex items-center gap-2 mb-1">
              <TrendingUp className="w-4 h-4 text-green-500" />
              <span className="text-sm text-gray-500">Income</span>
            </div>
            <p className="text-lg font-bold text-green-600">
              {formatCurrency(monthStats.income)}
            </p>
          </div>
          <div className="bg-white rounded-xl p-4 border border-gray-200">
            <div className="flex items-center gap-2 mb-1">
              <TrendingDown className="w-4 h-4 text-red-500" />
              <span className="text-sm text-gray-500">Expenses</span>
            </div>
            <p className="text-lg font-bold text-red-600">
              {formatCurrency(monthStats.expenses)}
            </p>
          </div>
          <div className="bg-white rounded-xl p-4 border border-gray-200">
            <div className="flex items-center gap-2 mb-1">
              <CalendarIcon className="w-4 h-4 text-blue-500" />
              <span className="text-sm text-gray-500">Net</span>
            </div>
            <p className={`text-lg font-bold ${monthStats.net >= 0 ? 'text-green-600' : 'text-red-600'}`}>
              {monthStats.net >= 0 ? '+' : ''}{formatCurrency(monthStats.net)}
            </p>
          </div>
        </div>

        {/* Calendar Grid */}
        <div className="bg-white rounded-xl border border-gray-200 overflow-hidden mb-6">
          {/* Days of week header */}
          <div className="grid grid-cols-7 bg-gray-50 border-b border-gray-200">
            {DAYS_OF_WEEK.map((day) => (
              <div
                key={day}
                className="py-3 text-center text-sm font-medium text-gray-500"
              >
                {day}
              </div>
            ))}
          </div>

          {/* Calendar days */}
          <div className="grid grid-cols-7">
            {calendarDays.map((day, index) => {
              const hasTransactions = day.transactions.length > 0;
              const isSelected = selectedDate?.toDateString() === day.date.toDateString();

              return (
                <button
                  key={index}
                  onClick={() => setSelectedDate(day.date)}
                  className={`min-h-[80px] p-2 border-b border-r border-gray-100 text-left transition-colors ${
                    !day.isCurrentMonth
                      ? 'bg-gray-50 text-gray-400'
                      : isSelected
                      ? 'bg-blue-50'
                      : 'hover:bg-gray-50'
                  }`}
                >
                  <div className="flex items-center justify-between mb-1">
                    <span
                      className={`w-7 h-7 flex items-center justify-center rounded-full text-sm ${
                        day.isToday
                          ? 'bg-blue-600 text-white font-semibold'
                          : day.isCurrentMonth
                          ? 'text-gray-900'
                          : 'text-gray-400'
                      }`}
                    >
                      {day.date.getDate()}
                    </span>
                    {hasTransactions && (
                      <span className="w-2 h-2 bg-blue-500 rounded-full" />
                    )}
                  </div>

                  {day.isCurrentMonth && hasTransactions && (
                    <div className="space-y-1">
                      {day.income > 0 && (
                        <p className="text-xs text-green-600 font-medium truncate">
                          +{formatCurrency(day.income)}
                        </p>
                      )}
                      {day.expenses > 0 && (
                        <p className="text-xs text-red-600 font-medium truncate">
                          -{formatCurrency(day.expenses)}
                        </p>
                      )}
                    </div>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Selected Day Details */}
        {selectedDayData && (
          <div className="bg-white rounded-xl border border-gray-200 p-4">
            <h3 className="font-semibold text-gray-900 mb-4">
              {selectedDayData.date.toLocaleDateString('en-US', {
                weekday: 'long',
                year: 'numeric',
                month: 'long',
                day: 'numeric',
              })}
            </h3>

            {selectedDayData.transactions.length === 0 ? (
              <p className="text-gray-500 text-center py-6">
                No transactions on this day
              </p>
            ) : (
              <div className="space-y-3">
                {selectedDayData.transactions.map((transaction) => {
                  const category = getCategoryInfo(transaction.category);
                  return (
                    <div
                      key={transaction.id}
                      className="flex items-center gap-4 p-3 bg-gray-50 rounded-lg"
                    >
                      <div
                        className="w-10 h-10 rounded-lg flex items-center justify-center shrink-0"
                        style={{
                          backgroundColor: category.color + '20',
                          color: category.color,
                        }}
                      >
                        {transaction.type === 'income' ? (
                          <TrendingUp className="w-5 h-5" />
                        ) : (
                          <TrendingDown className="w-5 h-5" />
                        )}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="font-medium text-gray-900 truncate">
                          {transaction.description}
                        </p>
                        <p className="text-sm text-gray-500">{category.name}</p>
                      </div>
                      <p
                        className={`font-semibold ${
                          transaction.type === 'income'
                            ? 'text-green-600'
                            : 'text-red-600'
                        }`}
                      >
                        {transaction.type === 'income' ? '+' : '-'}
                        {formatCurrency(transaction.amount)}
                      </p>
                    </div>
                  );
                })}

                {/* Day Total */}
                <div className="pt-3 mt-3 border-t border-gray-200 flex justify-between">
                  <span className="font-medium text-gray-700">Day Total</span>
                  <span
                    className={`font-bold ${
                      selectedDayData.income - selectedDayData.expenses >= 0
                        ? 'text-green-600'
                        : 'text-red-600'
                    }`}
                  >
                    {selectedDayData.income - selectedDayData.expenses >= 0 ? '+' : ''}
                    {formatCurrency(selectedDayData.income - selectedDayData.expenses)}
                  </span>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
