import { Link } from 'react-router-dom';
import {
  ArrowUpRight,
  ArrowDownLeft,
  Wallet,
  TrendingUp,
  ChevronRight,
} from 'lucide-react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/common/Card';
import { ProgressBar } from '@/components/common/ProgressBar';
import { Badge } from '@/components/common/Badge';
import { useTransactionStore } from '@/store/transactionStore';
import { useBudgetStore } from '@/store/budgetStore';
import { useGoalStore } from '@/store/goalStore';
import { formatCurrency, formatRelativeDate, calculatePercentage } from '@/utils/formatters';
import { EXPENSE_CATEGORIES, INCOME_CATEGORIES } from '@/constants/categories';
import { cn } from '@/utils/cn';
import { SMSNotificationCard } from '@/components/dashboard/SMSNotificationCard';
import { BillRemindersWidget } from '@/components/dashboard/BillRemindersWidget';

export default function Dashboard() {
  const { transactions, getSummary } = useTransactionStore();
  const { budgets } = useBudgetStore();
  const { getActiveGoals } = useGoalStore();

  const summary = getSummary();
  const recentTransactions = transactions.slice(0, 5);
  const activeGoals = getActiveGoals();

  // Get category info helper
  const getCategoryInfo = (categoryId: string, type: 'expense' | 'income') => {
    const categories = type === 'expense' ? EXPENSE_CATEGORIES : INCOME_CATEGORIES;
    return categories.find((c) => c.id === categoryId);
  };

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Page Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
        <p className="text-gray-500 mt-1">Track your financial overview</p>
      </div>

      {/* SMS Notifications */}
      <SMSNotificationCard />

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Balance Card */}
        <Card className="bg-gradient-to-br from-primary-600 to-primary-700 text-white">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-primary-100 text-sm">Total Balance</p>
                <p className="text-2xl font-bold mt-1">
                  {formatCurrency(summary.balance)}
                </p>
              </div>
              <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
                <Wallet className="w-6 h-6" />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Income Card */}
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-500 text-sm">This Month Income</p>
                <p className="text-2xl font-bold text-success-600 mt-1">
                  {formatCurrency(summary.income)}
                </p>
              </div>
              <div className="w-12 h-12 bg-success-100 rounded-full flex items-center justify-center">
                <ArrowDownLeft className="w-6 h-6 text-success-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Expense Card */}
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-500 text-sm">This Month Expense</p>
                <p className="text-2xl font-bold text-danger-600 mt-1">
                  {formatCurrency(summary.expense)}
                </p>
              </div>
              <div className="w-12 h-12 bg-danger-100 rounded-full flex items-center justify-center">
                <ArrowUpRight className="w-6 h-6 text-danger-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Savings Rate Card */}
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-500 text-sm">Savings Rate</p>
                <p className="text-2xl font-bold text-primary-600 mt-1">
                  {summary.income > 0
                    ? `${Math.round(((summary.income - summary.expense) / summary.income) * 100)}%`
                    : '0%'}
                </p>
              </div>
              <div className="w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center">
                <TrendingUp className="w-6 h-6 text-primary-600" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Budget Progress */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle>Budget Progress</CardTitle>
          <Link
            to="/budget"
            className="text-sm text-primary-600 hover:text-primary-700 flex items-center gap-1"
          >
            View All <ChevronRight className="w-4 h-4" />
          </Link>
        </CardHeader>
        <CardContent className="space-y-4">
          {budgets.slice(0, 4).map((budget) => {
            const category = getCategoryInfo(budget.category, 'expense');

            return (
              <div key={budget.id} className="space-y-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div
                      className="w-8 h-8 rounded-lg flex items-center justify-center text-lg"
                      style={{ backgroundColor: `${category?.color || '#6B7280'}20` }}
                    >
                      {category?.icon || '📦'}
                    </div>
                    <span className="font-medium text-gray-900">
                      {category?.name || budget.category}
                    </span>
                  </div>
                  <div className="text-right text-sm">
                    <span className="font-medium">
                      {formatCurrency(budget.spent)}
                    </span>
                    <span className="text-gray-500">
                      {' / '}
                      {formatCurrency(budget.limit)}
                    </span>
                  </div>
                </div>
                <ProgressBar value={budget.spent} max={budget.limit} showLabel={false} />
              </div>
            );
          })}

          {budgets.length === 0 && (
            <p className="text-center text-gray-500 py-4">
              No budgets set yet.{' '}
              <Link to="/budget" className="text-primary-600 hover:underline">
                Create one
              </Link>
            </p>
          )}
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Transactions */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle>Recent Transactions</CardTitle>
            <Link
              to="/transactions"
              className="text-sm text-primary-600 hover:text-primary-700 flex items-center gap-1"
            >
              View All <ChevronRight className="w-4 h-4" />
            </Link>
          </CardHeader>
          <CardContent>
            <div className="divide-y divide-gray-100">
              {recentTransactions.map((txn) => {
                const category = getCategoryInfo(txn.category, txn.type);
                const isExpense = txn.type === 'expense';

                return (
                  <div
                    key={txn.id}
                    className="flex items-center justify-between py-3 first:pt-0 last:pb-0"
                  >
                    <div className="flex items-center gap-3">
                      <div
                        className="w-10 h-10 rounded-full flex items-center justify-center text-xl"
                        style={{ backgroundColor: `${category?.color || '#6B7280'}20` }}
                      >
                        {category?.icon || '📦'}
                      </div>
                      <div>
                        <p className="font-medium text-gray-900">
                          {category?.name || txn.category}
                        </p>
                        <p className="text-sm text-gray-500">
                          {formatRelativeDate(txn.date)}
                        </p>
                      </div>
                    </div>
                    <span
                      className={cn(
                        'font-semibold',
                        isExpense ? 'text-danger-600' : 'text-success-600'
                      )}
                    >
                      {isExpense ? '-' : '+'}
                      {formatCurrency(txn.amount)}
                    </span>
                  </div>
                );
              })}

              {recentTransactions.length === 0 && (
                <p className="text-center text-gray-500 py-4">
                  No transactions yet.
                </p>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Savings Goals & Bills */}
        <div className="space-y-6">
          <BillRemindersWidget />

          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle>Savings Goals</CardTitle>
              <Link
                to="/goals"
                className="text-sm text-primary-600 hover:text-primary-700 flex items-center gap-1"
              >
                View All <ChevronRight className="w-4 h-4" />
              </Link>
            </CardHeader>
            <CardContent className="space-y-4">
              {activeGoals.slice(0, 3).map((goal) => {
                const percentage = calculatePercentage(
                  goal.currentAmount,
                  goal.targetAmount
                );

                return (
                  <div key={goal.id} className="space-y-2">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span className="text-2xl">{goal.icon}</span>
                        <span className="font-medium text-gray-900">
                          {goal.name}
                        </span>
                      </div>
                      <Badge variant={percentage >= 100 ? 'success' : 'default'}>
                        {percentage}%
                      </Badge>
                    </div>
                    <ProgressBar
                      value={goal.currentAmount}
                      max={goal.targetAmount}
                      showLabel={false}
                    />
                    <div className="flex justify-between text-sm text-gray-500">
                      <span>Saved: {formatCurrency(goal.currentAmount)}</span>
                      <span>Target: {formatCurrency(goal.targetAmount)}</span>
                    </div>
                  </div>
                );
              })}

              {activeGoals.length === 0 && (
                <p className="text-center text-gray-500 py-4">
                  No active goals.{' '}
                  <Link to="/goals" className="text-primary-600 hover:underline">
                    Set a goal
                  </Link>
                </p>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
