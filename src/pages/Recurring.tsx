import { useState } from 'react';
import {
  Plus,
  Edit2,
  Trash2,
  Calendar,
  Repeat,
  Check,
  X,
  Pause,
  Play,
  Clock,
  TrendingUp,
  AlertCircle,
} from 'lucide-react';
import { useRecurringStore, type RecurringExpense, type RecurrenceFrequency } from '@/store/recurringStore';
import { EXPENSE_CATEGORIES } from '@/constants/categories';
import { PAYMENT_METHODS } from '@/constants/paymentMethods';
import { formatCurrency, formatDate } from '@/utils/formatters';

const FREQUENCY_OPTIONS: { value: RecurrenceFrequency; label: string }[] = [
  { value: 'daily', label: 'Daily' },
  { value: 'weekly', label: 'Weekly' },
  { value: 'biweekly', label: 'Every 2 Weeks' },
  { value: 'monthly', label: 'Monthly' },
  { value: 'yearly', label: 'Yearly' },
];

interface FormData {
  name: string;
  amount: string;
  category: string;
  frequency: RecurrenceFrequency;
  startDate: string;
  notes: string;
  paymentMethod: string;
}

const initialFormData: FormData = {
  name: '',
  amount: '',
  category: 'utilities',
  frequency: 'monthly',
  startDate: new Date().toISOString().split('T')[0],
  notes: '',
  paymentMethod: 'bank_transfer',
};

export default function Recurring() {
  const {
    recurringExpenses,
    addRecurring,
    updateRecurring,
    deleteRecurring,
    toggleActive,
    markAsProcessed,
    getMonthlyTotal,
    getUpcoming,
  } = useRecurringStore();

  const [isAdding, setIsAdding] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formData, setFormData] = useState<FormData>(initialFormData);
  const [deleteConfirmId, setDeleteConfirmId] = useState<string | null>(null);
  const [filter, setFilter] = useState<'all' | 'active' | 'paused'>('all');

  const monthlyTotal = getMonthlyTotal();
  const upcomingExpenses = getUpcoming(7);
  const activeCount = recurringExpenses.filter((e) => e.isActive).length;
  const pausedCount = recurringExpenses.filter((e) => !e.isActive).length;

  const filteredExpenses = recurringExpenses.filter((exp) => {
    if (filter === 'active') return exp.isActive;
    if (filter === 'paused') return !exp.isActive;
    return true;
  });

  const getCategoryInfo = (categoryId: string) => {
    return EXPENSE_CATEGORIES.find((c) => c.id === categoryId) || {
      name: 'Other',
      icon: 'HelpCircle',
      color: '#64748b',
    };
  };

  const handleAdd = () => {
    setFormData(initialFormData);
    setIsAdding(true);
    setEditingId(null);
  };

  const handleEdit = (expense: RecurringExpense) => {
    setFormData({
      name: expense.name,
      amount: expense.amount.toString(),
      category: expense.category,
      frequency: expense.frequency,
      startDate: expense.startDate,
      notes: expense.notes || '',
      paymentMethod: expense.paymentMethod || 'bank_transfer',
    });
    setEditingId(expense.id);
    setIsAdding(false);
  };

  const handleSave = () => {
    if (!formData.name.trim() || !formData.amount) return;

    const expenseData = {
      name: formData.name,
      amount: parseFloat(formData.amount),
      category: formData.category,
      frequency: formData.frequency,
      startDate: formData.startDate,
      notes: formData.notes || undefined,
      paymentMethod: formData.paymentMethod,
      isActive: true,
    };

    if (editingId) {
      updateRecurring(editingId, expenseData);
    } else {
      addRecurring(expenseData);
    }

    handleCancel();
  };

  const handleCancel = () => {
    setFormData(initialFormData);
    setIsAdding(false);
    setEditingId(null);
  };

  const handleDelete = (id: string) => {
    deleteRecurring(id);
    setDeleteConfirmId(null);
  };

  const getDaysUntilDue = (nextDueDate: string) => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const due = new Date(nextDueDate);
    const diffTime = due.getTime() - today.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  };

  const renderForm = () => (
    <div className="bg-white rounded-xl p-4 border border-gray-200 mb-6">
      <h3 className="font-semibold text-gray-900 mb-4">
        {editingId ? 'Edit Recurring Expense' : 'Add Recurring Expense'}
      </h3>

      <div className="space-y-4">
        {/* Name */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Name</label>
          <input
            type="text"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            placeholder="e.g., Netflix, Rent, Internet"
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          />
        </div>

        {/* Amount & Frequency */}
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Amount (৳)</label>
            <input
              type="number"
              value={formData.amount}
              onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
              placeholder="0.00"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Frequency</label>
            <select
              value={formData.frequency}
              onChange={(e) => setFormData({ ...formData, frequency: e.target.value as RecurrenceFrequency })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            >
              {FREQUENCY_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Category & Payment Method */}
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Category</label>
            <select
              value={formData.category}
              onChange={(e) => setFormData({ ...formData, category: e.target.value })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            >
              {EXPENSE_CATEGORIES.map((cat) => (
                <option key={cat.id} value={cat.id}>
                  {cat.name}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Payment Method</label>
            <select
              value={formData.paymentMethod}
              onChange={(e) => setFormData({ ...formData, paymentMethod: e.target.value })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            >
              {PAYMENT_METHODS.map((method) => (
                <option key={method.id} value={method.id}>
                  {method.name}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Start Date */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Start Date</label>
          <input
            type="date"
            value={formData.startDate}
            onChange={(e) => setFormData({ ...formData, startDate: e.target.value })}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          />
        </div>

        {/* Notes */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Notes (Optional)</label>
          <input
            type="text"
            value={formData.notes}
            onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
            placeholder="Add a note..."
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          />
        </div>

        {/* Actions */}
        <div className="flex gap-2 pt-2">
          <button
            onClick={handleSave}
            disabled={!formData.name.trim() || !formData.amount}
            className="flex-1 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
          >
            <Check className="w-4 h-4" />
            {editingId ? 'Update' : 'Add'}
          </button>
          <button
            onClick={handleCancel}
            className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50 pb-24 md:pb-8">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 px-4 py-6">
        <div className="max-w-2xl mx-auto">
          <h1 className="text-2xl font-bold text-gray-900">Recurring Expenses</h1>
          <p className="text-gray-500 text-sm mt-1">
            Manage your bills and subscriptions
          </p>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="max-w-2xl mx-auto px-4 py-6">
        <div className="grid grid-cols-2 gap-4 mb-6">
          <div className="bg-white rounded-xl p-4 border border-gray-200">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                <TrendingUp className="w-5 h-5 text-blue-600" />
              </div>
              <div>
                <p className="text-sm text-gray-500">Monthly Total</p>
                <p className="text-lg font-bold text-gray-900">
                  {formatCurrency(monthlyTotal)}
                </p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl p-4 border border-gray-200">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center">
                <Clock className="w-5 h-5 text-orange-600" />
              </div>
              <div>
                <p className="text-sm text-gray-500">Due This Week</p>
                <p className="text-lg font-bold text-gray-900">{upcomingExpenses.length}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Upcoming Section */}
        {upcomingExpenses.length > 0 && (
          <div className="bg-orange-50 border border-orange-200 rounded-xl p-4 mb-6">
            <div className="flex items-center gap-2 mb-3">
              <AlertCircle className="w-5 h-5 text-orange-600" />
              <h3 className="font-medium text-orange-800">Upcoming This Week</h3>
            </div>
            <div className="space-y-2">
              {upcomingExpenses.slice(0, 3).map((exp) => {
                const daysUntil = getDaysUntilDue(exp.nextDueDate);
                return (
                  <div
                    key={exp.id}
                    className="flex items-center justify-between bg-white rounded-lg p-3"
                  >
                    <div>
                      <p className="font-medium text-gray-900">{exp.name}</p>
                      <p className="text-sm text-gray-500">
                        {daysUntil === 0
                          ? 'Due today'
                          : daysUntil === 1
                          ? 'Due tomorrow'
                          : `Due in ${daysUntil} days`}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="font-semibold text-gray-900">{formatCurrency(exp.amount)}</p>
                      <button
                        onClick={() => markAsProcessed(exp.id)}
                        className="text-xs text-blue-600 hover:underline"
                      >
                        Mark as paid
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Filter Tabs */}
        <div className="flex gap-2 mb-4">
          <button
            onClick={() => setFilter('all')}
            className={`px-4 py-2 rounded-lg font-medium ${
              filter === 'all'
                ? 'bg-blue-100 text-blue-700'
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
          >
            All ({recurringExpenses.length})
          </button>
          <button
            onClick={() => setFilter('active')}
            className={`px-4 py-2 rounded-lg font-medium ${
              filter === 'active'
                ? 'bg-green-100 text-green-700'
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
          >
            Active ({activeCount})
          </button>
          <button
            onClick={() => setFilter('paused')}
            className={`px-4 py-2 rounded-lg font-medium ${
              filter === 'paused'
                ? 'bg-gray-200 text-gray-700'
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
          >
            Paused ({pausedCount})
          </button>
        </div>

        {/* Add Button */}
        {!isAdding && !editingId && (
          <button
            onClick={handleAdd}
            className="w-full py-3 mb-4 border-2 border-dashed border-gray-300 rounded-xl text-gray-500 hover:border-blue-500 hover:text-blue-500 flex items-center justify-center gap-2 transition-colors"
          >
            <Plus className="w-5 h-5" />
            Add Recurring Expense
          </button>
        )}

        {/* Form */}
        {(isAdding || editingId) && renderForm()}

        {/* Expenses List */}
        <div className="space-y-3">
          {filteredExpenses.map((expense) => {
            if (editingId === expense.id) return null;
            
            const category = getCategoryInfo(expense.category);
            const daysUntil = getDaysUntilDue(expense.nextDueDate);

            return (
              <div
                key={expense.id}
                className={`bg-white rounded-xl p-4 border ${
                  expense.isActive ? 'border-gray-200' : 'border-gray-300 opacity-60'
                }`}
              >
                <div className="flex items-start gap-4">
                  {/* Category Icon */}
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0"
                    style={{ backgroundColor: category.color + '20', color: category.color }}
                  >
                    <Repeat className="w-6 h-6" />
                  </div>

                  {/* Info */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between">
                      <div>
                        <h3 className="font-medium text-gray-900">{expense.name}</h3>
                        <p className="text-sm text-gray-500">
                          {FREQUENCY_OPTIONS.find((f) => f.value === expense.frequency)?.label} •{' '}
                          {category.name}
                        </p>
                      </div>
                      <p className="font-semibold text-gray-900">
                        {formatCurrency(expense.amount)}
                      </p>
                    </div>

                    <div className="flex items-center gap-4 mt-2 text-sm">
                      <span className="flex items-center gap-1 text-gray-500">
                        <Calendar className="w-4 h-4" />
                        Next: {formatDate(expense.nextDueDate)}
                        {daysUntil <= 3 && daysUntil >= 0 && (
                          <span className="ml-1 text-orange-600">
                            ({daysUntil === 0 ? 'Today' : `${daysUntil}d`})
                          </span>
                        )}
                      </span>
                    </div>

                    {expense.notes && (
                      <p className="text-sm text-gray-400 mt-1">{expense.notes}</p>
                    )}
                  </div>
                </div>

                {/* Actions */}
                <div className="flex gap-2 mt-3 pt-3 border-t border-gray-100">
                  <button
                    onClick={() => toggleActive(expense.id)}
                    className={`flex items-center gap-1 px-3 py-1.5 rounded-lg text-sm ${
                      expense.isActive
                        ? 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                        : 'bg-green-100 text-green-600 hover:bg-green-200'
                    }`}
                  >
                    {expense.isActive ? (
                      <>
                        <Pause className="w-4 h-4" /> Pause
                      </>
                    ) : (
                      <>
                        <Play className="w-4 h-4" /> Resume
                      </>
                    )}
                  </button>
                  <button
                    onClick={() => handleEdit(expense)}
                    className="flex items-center gap-1 px-3 py-1.5 rounded-lg text-sm bg-blue-100 text-blue-600 hover:bg-blue-200"
                  >
                    <Edit2 className="w-4 h-4" /> Edit
                  </button>
                  <button
                    onClick={() => setDeleteConfirmId(expense.id)}
                    className="flex items-center gap-1 px-3 py-1.5 rounded-lg text-sm bg-red-100 text-red-600 hover:bg-red-200"
                  >
                    <Trash2 className="w-4 h-4" /> Delete
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {filteredExpenses.length === 0 && (
          <div className="text-center py-12">
            <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Repeat className="w-8 h-8 text-gray-400" />
            </div>
            <h3 className="font-medium text-gray-900 mb-1">No recurring expenses</h3>
            <p className="text-gray-500 text-sm">
              {filter === 'all'
                ? 'Add your first bill or subscription'
                : filter === 'active'
                ? 'No active recurring expenses'
                : 'No paused recurring expenses'}
            </p>
          </div>
        )}
      </div>

      {/* Delete Confirmation Modal */}
      {deleteConfirmId && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 px-4">
          <div className="bg-white rounded-2xl p-6 max-w-sm w-full">
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Delete Recurring Expense?</h3>
            <p className="text-gray-500 mb-6">
              This will permanently remove this recurring expense. Past transactions won't be affected.
            </p>
            <div className="flex gap-3">
              <button
                onClick={() => setDeleteConfirmId(null)}
                className="flex-1 py-2 border border-gray-300 rounded-lg hover:bg-gray-50"
              >
                Cancel
              </button>
              <button
                onClick={() => handleDelete(deleteConfirmId)}
                className="flex-1 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
