import { useState, useMemo, useCallback } from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  AreaChart,
  Area,
} from 'recharts';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/common/Card';
import { Button } from '@/components/common/Button';
import { useTransactionStore } from '@/store/transactionStore';
import { formatCurrency } from '@/utils/formatters';
import { EXPENSE_CATEGORIES, INCOME_CATEGORIES } from '@/constants/categories';
import { cn } from '@/utils/cn';

type TimeRange = '7days' | '30days' | '90days' | '12months';

const TIME_RANGES: { value: TimeRange; label: string }[] = [
  { value: '7days', label: '7 Days' },
  { value: '30days', label: '30 Days' },
  { value: '90days', label: '90 Days' },
  { value: '12months', label: '12 Months' },
];

export default function Reports() {
  const { transactions } = useTransactionStore();
  const [timeRange, setTimeRange] = useState<TimeRange>('30days');

  // Get date range - wrapped in useCallback for stable reference
  const getDateRange = useCallback(() => {
    const end = new Date();
    const start = new Date();

    switch (timeRange) {
      case '7days':
        start.setDate(start.getDate() - 7);
        break;
      case '30days':
        start.setDate(start.getDate() - 30);
        break;
      case '90days':
        start.setDate(start.getDate() - 90);
        break;
      case '12months':
        start.setMonth(start.getMonth() - 12);
        break;
    }

    return { start, end };
  }, [timeRange]);

  // Filter transactions by date range
  const filteredTransactions = useMemo(() => {
    const { start, end } = getDateRange();
    return transactions.filter((txn) => {
      const date = new Date(txn.date);
      return date >= start && date <= end;
    });
  }, [transactions, getDateRange]);

  // Calculate summary
  const summary = useMemo(() => {
    const income = filteredTransactions
      .filter((t) => t.type === 'income')
      .reduce((sum, t) => sum + t.amount, 0);
    const expense = filteredTransactions
      .filter((t) => t.type === 'expense')
      .reduce((sum, t) => sum + t.amount, 0);
    return { income, expense, balance: income - expense };
  }, [filteredTransactions]);

  // Category breakdown data for pie chart
  const categoryData = useMemo(() => {
    const expensesByCategory: Record<string, number> = {};

    filteredTransactions
      .filter((t) => t.type === 'expense')
      .forEach((txn) => {
        expensesByCategory[txn.category] = (expensesByCategory[txn.category] || 0) + txn.amount;
      });

    return Object.entries(expensesByCategory)
      .map(([categoryId, amount]) => {
        const category = EXPENSE_CATEGORIES.find((c) => c.id === categoryId);
        return {
          name: category?.name || categoryId,
          value: amount,
          color: category?.color || '#6B7280',
        };
      })
      .sort((a, b) => b.value - a.value);
  }, [filteredTransactions]);

  // Income category breakdown
  const incomeCategoryData = useMemo(() => {
    const incomeByCategory: Record<string, number> = {};

    filteredTransactions
      .filter((t) => t.type === 'income')
      .forEach((txn) => {
        incomeByCategory[txn.category] = (incomeByCategory[txn.category] || 0) + txn.amount;
      });

    return Object.entries(incomeByCategory)
      .map(([categoryId, amount]) => {
        const category = INCOME_CATEGORIES.find((c) => c.id === categoryId);
        return {
          name: category?.name || categoryId,
          value: amount,
          color: category?.color || '#10B981',
        };
      })
      .sort((a, b) => b.value - a.value);
  }, [filteredTransactions]);

  // Daily/Monthly trend data
  const trendData = useMemo(() => {
    const isMonthly = timeRange === '12months';
    const data: Record<string, { income: number; expense: number; date: string }> = {};

    // Initialize dates
    if (isMonthly) {
      for (let i = 0; i < 12; i++) {
        const d = new Date();
        d.setMonth(d.getMonth() - i);
        const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;
        data[key] = { income: 0, expense: 0, date: d.toLocaleDateString('en-US', { month: 'short', year: 'numeric' }) };
      }
    } else {
      const days = timeRange === '7days' ? 7 : timeRange === '30days' ? 30 : 90;
      for (let i = 0; i < days; i++) {
        const d = new Date();
        d.setDate(d.getDate() - i);
        const key = d.toISOString().split('T')[0];
        data[key] = { income: 0, expense: 0, date: d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }) };
      }
    }

    // Fill in transaction data
    filteredTransactions.forEach((txn) => {
      const txnDate = new Date(txn.date);
      const key = isMonthly
        ? `${txnDate.getFullYear()}-${String(txnDate.getMonth() + 1).padStart(2, '0')}`
        : txn.date;

      if (data[key]) {
        if (txn.type === 'income') {
          data[key].income += txn.amount;
        } else {
          data[key].expense += txn.amount;
        }
      }
    });

    return Object.entries(data)
      .sort((a, b) => a[0].localeCompare(b[0]))
      .map(([, value]) => value);
  }, [filteredTransactions, timeRange]);

  // Top expenses
  const topExpenses = useMemo(() => {
    return filteredTransactions
      .filter((t) => t.type === 'expense')
      .sort((a, b) => b.amount - a.amount)
      .slice(0, 5)
      .map((txn) => {
        const category = EXPENSE_CATEGORIES.find((c) => c.id === txn.category);
        return {
          ...txn,
          categoryName: category?.name || txn.category,
          categoryIcon: category?.icon || '💸',
          categoryColor: category?.color || '#6B7280',
        };
      });
  }, [filteredTransactions]);

  // Custom tooltip formatter - handle undefined
  const tooltipFormatter = (value: number | string | (number | string)[] | undefined): string => {
    if (typeof value === 'number') {
      return formatCurrency(value);
    }
    return String(value ?? '');
  };

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Reports</h1>
          <p className="text-gray-500 mt-1">Analyze your financial data</p>
        </div>
        <div className="flex gap-2 flex-wrap">
          {TIME_RANGES.map((range) => (
            <Button
              key={range.value}
              variant={timeRange === range.value ? 'primary' : 'outline'}
              size="sm"
              onClick={() => setTimeRange(range.value)}
            >
              {range.label}
            </Button>
          ))}
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Card className="bg-linear-to-br from-success-500 to-success-600 text-white">
          <CardContent className="pt-4">
            <p className="text-success-100 text-sm">Total Income</p>
            <p className="text-3xl font-bold mt-1">{formatCurrency(summary.income)}</p>
          </CardContent>
        </Card>

        <Card className="bg-linear-to-br from-danger-500 to-danger-600 text-white">
          <CardContent className="pt-4">
            <p className="text-danger-100 text-sm">Total Expenses</p>
            <p className="text-3xl font-bold mt-1">{formatCurrency(summary.expense)}</p>
          </CardContent>
        </Card>

        <Card
          className={cn(
            'text-white',
            summary.balance >= 0
              ? 'bg-linear-to-br from-primary-500 to-primary-600'
              : 'bg-linear-to-br from-warning-500 to-warning-600'
          )}
        >
          <CardContent className="pt-4">
            <p className="text-white/80 text-sm">Net Balance</p>
            <p className="text-3xl font-bold mt-1">{formatCurrency(summary.balance)}</p>
          </CardContent>
        </Card>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Income vs Expense Trend */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Income vs Expenses Over Time</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={trendData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="date" tick={{ fontSize: 12 }} />
                  <YAxis tick={{ fontSize: 12 }} tickFormatter={(value) => `$${value}`} />
                  <Tooltip formatter={tooltipFormatter} />
                  <Legend />
                  <Area
                    type="monotone"
                    dataKey="income"
                    name="Income"
                    stroke="#10B981"
                    fill="#10B98133"
                    strokeWidth={2}
                  />
                  <Area
                    type="monotone"
                    dataKey="expense"
                    name="Expense"
                    stroke="#EF4444"
                    fill="#EF444433"
                    strokeWidth={2}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {/* Expense by Category Pie Chart */}
        <Card>
          <CardHeader>
            <CardTitle>Expenses by Category</CardTitle>
          </CardHeader>
          <CardContent>
            {categoryData.length > 0 ? (
              <div className="h-80">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={categoryData}
                      dataKey="value"
                      nameKey="name"
                      cx="50%"
                      cy="50%"
                      outerRadius={100}
                      label={({ name, percent }) => `${name} (${((percent ?? 0) * 100).toFixed(0)}%)`}
                      labelLine={false}
                    >
                      {categoryData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip formatter={tooltipFormatter} />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            ) : (
              <div className="h-80 flex items-center justify-center text-gray-500">
                No expense data for this period
              </div>
            )}
          </CardContent>
        </Card>

        {/* Income by Category Pie Chart */}
        <Card>
          <CardHeader>
            <CardTitle>Income by Category</CardTitle>
          </CardHeader>
          <CardContent>
            {incomeCategoryData.length > 0 ? (
              <div className="h-80">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={incomeCategoryData}
                      dataKey="value"
                      nameKey="name"
                      cx="50%"
                      cy="50%"
                      outerRadius={100}
                      label={({ name, percent }) => `${name} (${((percent ?? 0) * 100).toFixed(0)}%)`}
                      labelLine={false}
                    >
                      {incomeCategoryData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip formatter={tooltipFormatter} />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            ) : (
              <div className="h-80 flex items-center justify-center text-gray-500">
                No income data for this period
              </div>
            )}
          </CardContent>
        </Card>

        {/* Category Comparison Bar Chart */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Category Comparison</CardTitle>
          </CardHeader>
          <CardContent>
            {categoryData.length > 0 ? (
              <div className="h-80">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={categoryData} layout="vertical">
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis type="number" tickFormatter={(value) => `$${value}`} />
                    <YAxis type="category" dataKey="name" width={120} tick={{ fontSize: 12 }} />
                    <Tooltip formatter={tooltipFormatter} />
                    <Bar dataKey="value" name="Amount">
                      {categoryData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
            ) : (
              <div className="h-80 flex items-center justify-center text-gray-500">
                No expense data for this period
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Top Expenses */}
      <Card>
        <CardHeader>
          <CardTitle>Top 5 Expenses</CardTitle>
        </CardHeader>
        <CardContent>
          {topExpenses.length > 0 ? (
            <div className="space-y-4">
              {topExpenses.map((expense, index) => (
                <div key={expense.id} className="flex items-center gap-4">
                  <span className="text-lg font-bold text-gray-400 w-6">#{index + 1}</span>
                  <div
                    className="w-10 h-10 rounded-full flex items-center justify-center text-lg"
                    style={{ backgroundColor: `${expense.categoryColor}20` }}
                  >
                    {expense.categoryIcon}
                  </div>
                  <div className="flex-1">
                    <p className="font-medium text-gray-900">{expense.categoryName}</p>
                    <p className="text-sm text-gray-500">{expense.description || expense.date}</p>
                  </div>
                  <span className="font-semibold text-danger-600">
                    -{formatCurrency(expense.amount)}
                  </span>
                </div>
              ))}
            </div>
          ) : (
            <div className="py-8 text-center text-gray-500">
              No expenses for this period
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
