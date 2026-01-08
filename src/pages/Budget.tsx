import { useState, useMemo } from 'react';
import { Plus, Edit2, Trash2, TrendingUp, TrendingDown } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/common/Card';
import { Button } from '@/components/common/Button';
import { Badge } from '@/components/common/Badge';
import { ProgressBar } from '@/components/common/ProgressBar';
import { EmptyState } from '@/components/common/EmptyState';
import { Input } from '@/components/forms/Input';
import { Select } from '@/components/forms/Select';
import { useBudgetStore } from '@/store/budgetStore';
import { useTransactionStore } from '@/store/transactionStore';
import { formatCurrency } from '@/utils/formatters';
import { EXPENSE_CATEGORIES } from '@/constants/categories';
import type { Budget } from '@/types';
import { cn } from '@/utils/cn';

// Modal component for add/edit budget
function BudgetModal({
  isOpen,
  onClose,
  budget,
  onSave,
}: {
  isOpen: boolean;
  onClose: () => void;
  budget?: Budget;
  onSave: (data: Omit<Budget, 'id' | 'spent'>) => void;
}) {
  const [category, setCategory] = useState(budget?.category || '');
  const [limit, setLimit] = useState(budget?.limit.toString() || '');
  const [period, setPeriod] = useState<Budget['period']>(budget?.period || 'monthly');
  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const newErrors: Record<string, string> = {};
    if (!category) newErrors.category = 'Please select a category';
    if (!limit || parseFloat(limit) <= 0) newErrors.limit = 'Please enter a valid amount';
    
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    const selectedCat = EXPENSE_CATEGORIES.find((c) => c.id === category);
    
    onSave({
      category,
      limit: parseFloat(limit),
      period,
      color: selectedCat?.color || '#6B7280',
      icon: selectedCat?.icon || '📊',
    });
    
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div className="absolute inset-0 bg-black/50" onClick={onClose} />
      <Card className="relative z-10 w-full max-w-md mx-4 animate-scale-in">
        <CardHeader>
          <CardTitle>{budget ? 'Edit Budget' : 'Add Budget'}</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <Select
              label="Category"
              value={category}
              onChange={(value) => setCategory(value)}
              options={[
                { value: '', label: 'Select a category' },
                ...EXPENSE_CATEGORIES.map((c) => ({
                  value: c.id,
                  label: `${c.icon} ${c.name}`,
                })),
              ]}
              error={errors.category}
            />

            <Input
              label="Budget Limit"
              type="number"
              placeholder="0.00"
              value={limit}
              onChange={(e) => setLimit(e.target.value)}
              error={errors.limit}
              min="0"
              step="0.01"
            />

            <Select
              label="Period"
              value={period}
              onChange={(value) => setPeriod(value as Budget['period'])}
              options={[
                { value: 'weekly', label: 'Weekly' },
                { value: 'monthly', label: 'Monthly' },
                { value: 'yearly', label: 'Yearly' },
              ]}
            />

            <div className="flex gap-3 pt-4">
              <Button type="button" variant="outline" className="flex-1" onClick={onClose}>
                Cancel
              </Button>
              <Button type="submit" className="flex-1">
                {budget ? 'Update' : 'Create'} Budget
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}

export default function BudgetPage() {
  const { budgets, addBudget, updateBudget, deleteBudget } = useBudgetStore();
  const { transactions } = useTransactionStore();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingBudget, setEditingBudget] = useState<Budget | undefined>();

  // Calculate spent amounts for each budget from transactions
  const budgetsWithSpent = useMemo(() => {
    const now = new Date();
    const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);
    const startOfWeek = new Date(now);
    startOfWeek.setDate(now.getDate() - now.getDay());
    const startOfYear = new Date(now.getFullYear(), 0, 1);

    return budgets.map((budget) => {
      // Get start date based on period
      let periodStart: Date;
      switch (budget.period) {
        case 'weekly':
          periodStart = startOfWeek;
          break;
        case 'yearly':
          periodStart = startOfYear;
          break;
        default:
          periodStart = startOfMonth;
      }

      // Calculate spent from transactions
      const spent = transactions
        .filter((txn) => {
          return (
            txn.type === 'expense' &&
            txn.category === budget.category &&
            new Date(txn.date) >= periodStart
          );
        })
        .reduce((sum, txn) => sum + txn.amount, 0);

      return { ...budget, spent };
    });
  }, [budgets, transactions]);

  // Summary calculations
  const totalBudget = budgetsWithSpent.reduce((sum, b) => sum + b.limit, 0);
  const totalSpent = budgetsWithSpent.reduce((sum, b) => sum + b.spent, 0);
  const remainingBudget = totalBudget - totalSpent;
  const overallProgress = totalBudget > 0 ? (totalSpent / totalBudget) * 100 : 0;

  // Handle add/edit
  const handleOpenModal = (budget?: Budget) => {
    setEditingBudget(budget);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setEditingBudget(undefined);
    setIsModalOpen(false);
  };

  const handleSaveBudget = (data: Omit<Budget, 'id' | 'spent'>) => {
    if (editingBudget) {
      updateBudget(editingBudget.id, data);
    } else {
      addBudget(data);
    }
  };

  // Handle delete
  const handleDelete = (id: string) => {
    if (confirm('Are you sure you want to delete this budget?')) {
      deleteBudget(id);
    }
  };

  // Get category info
  const getCategoryInfo = (categoryId: string) => {
    return EXPENSE_CATEGORIES.find((c) => c.id === categoryId);
  };

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Budget</h1>
          <p className="text-gray-500 mt-1">Manage your spending limits</p>
        </div>
        <Button onClick={() => handleOpenModal()}>
          <Plus className="w-4 h-4 mr-2" />
          Add Budget
        </Button>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {/* Total Budget */}
        <Card className="bg-linear-to-br from-primary-500 to-primary-600 text-white">
          <CardContent className="pt-4">
            <p className="text-primary-100 text-sm">Total Budget</p>
            <p className="text-3xl font-bold mt-1">{formatCurrency(totalBudget)}</p>
            <p className="text-primary-200 text-sm mt-2">
              {budgets.length} budget{budgets.length !== 1 ? 's' : ''} active
            </p>
          </CardContent>
        </Card>

        {/* Total Spent */}
        <Card className="bg-linear-to-br from-danger-500 to-danger-600 text-white">
          <CardContent className="pt-4">
            <div className="flex items-center gap-2 text-danger-100 text-sm">
              <TrendingDown className="w-4 h-4" />
              <span>Total Spent</span>
            </div>
            <p className="text-3xl font-bold mt-1">{formatCurrency(totalSpent)}</p>
            <p className="text-danger-200 text-sm mt-2">
              {overallProgress.toFixed(0)}% of budget used
            </p>
          </CardContent>
        </Card>

        {/* Remaining */}
        <Card
          className={cn(
            'text-white',
            remainingBudget >= 0
              ? 'bg-linear-to-br from-success-500 to-success-600'
              : 'bg-linear-to-br from-warning-500 to-warning-600'
          )}
        >
          <CardContent className="pt-4">
            <div className="flex items-center gap-2 text-white/80 text-sm">
              <TrendingUp className="w-4 h-4" />
              <span>Remaining</span>
            </div>
            <p className="text-3xl font-bold mt-1">
              {formatCurrency(Math.abs(remainingBudget))}
            </p>
            <p className="text-white/80 text-sm mt-2">
              {remainingBudget >= 0 ? 'left to spend' : 'over budget!'}
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Budget List */}
      {budgetsWithSpent.length > 0 ? (
        <Card>
          <CardHeader>
            <CardTitle>Budget Categories</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              {budgetsWithSpent.map((budget) => {
                const category = getCategoryInfo(budget.category);
                const progress = budget.limit > 0 ? (budget.spent / budget.limit) * 100 : 0;
                const remaining = budget.limit - budget.spent;
                const isOverBudget = remaining < 0;

                return (
                  <div key={budget.id} className="space-y-3">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div
                          className="w-10 h-10 rounded-full flex items-center justify-center text-xl"
                          style={{ backgroundColor: `${category?.color || '#6B7280'}20` }}
                        >
                          {category?.icon || budget.icon}
                        </div>
                        <div>
                          <p className="font-medium text-gray-900">
                            {category?.name || budget.category}
                          </p>
                          <p className="text-sm text-gray-500 capitalize">{budget.period}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <Badge variant={isOverBudget ? 'danger' : progress > 80 ? 'warning' : 'success'}>
                          {isOverBudget ? 'Over Budget' : `${progress.toFixed(0)}%`}
                        </Badge>
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => handleOpenModal(budget)}
                        >
                          <Edit2 className="w-4 h-4" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => handleDelete(budget.id)}
                        >
                          <Trash2 className="w-4 h-4 text-danger-600" />
                        </Button>
                      </div>
                    </div>

                    <ProgressBar
                      value={Math.min(progress, 100)}
                      max={100}
                      color={
                        isOverBudget
                          ? 'bg-danger-600'
                          : progress > 80
                          ? 'bg-warning-500'
                          : 'bg-success-600'
                      }
                    />

                    <div className="flex justify-between text-sm">
                      <span className="text-gray-500">
                        Spent: <span className="font-medium text-gray-900">{formatCurrency(budget.spent)}</span>
                      </span>
                      <span className="text-gray-500">
                        Limit: <span className="font-medium text-gray-900">{formatCurrency(budget.limit)}</span>
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>
      ) : (
        <EmptyState
          icon="💰"
          title="No budgets yet"
          description="Create your first budget to start tracking your spending limits"
          action={{
            label: 'Add Budget',
            onClick: () => handleOpenModal(),
          }}
        />
      )}

      {/* Modal */}
      <BudgetModal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        budget={editingBudget}
        onSave={handleSaveBudget}
      />
    </div>
  );
}
