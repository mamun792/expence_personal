import { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, Check } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/common/Card';
import { Button } from '@/components/common/Button';
import { Input } from '@/components/forms/Input';
import { Textarea } from '@/components/forms/Textarea';
import { Select } from '@/components/forms/Select';
import { CategorySelector } from '@/components/forms/CategorySelector';
import { useTransactionStore } from '@/store/transactionStore';
import { EXPENSE_CATEGORIES, INCOME_CATEGORIES } from '@/constants/categories';
import { PAYMENT_METHODS } from '@/constants/paymentMethods';
import type { TransactionType } from '@/types';
import { cn } from '@/utils/cn';
import { useKeyboardShortcuts } from '@/hooks/useKeyboardShortcuts';

export default function AddTransaction() {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  const { transactions, addTransaction, updateTransaction } = useTransactionStore();

  // Find existing transaction if editing
  const existingTransaction = id
    ? transactions.find((t) => t.id === id)
    : undefined;

  // Form state
  const [type, setType] = useState<TransactionType>(
    existingTransaction?.type || 'expense'
  );
  const [amount, setAmount] = useState(
    existingTransaction?.amount.toString() || ''
  );
  const [category, setCategory] = useState(existingTransaction?.category || '');
  const [description, setDescription] = useState(
    existingTransaction?.description || ''
  );
  const [date, setDate] = useState(
    existingTransaction?.date ||
      new Date().toISOString().split('T')[0]
  );
  const [paymentMethod, setPaymentMethod] = useState(
    existingTransaction?.paymentMethod || 'cash'
  );
  const [errors, setErrors] = useState<Record<string, string>>({});

  // Get categories based on type
  const categories = type === 'expense' ? EXPENSE_CATEGORIES : INCOME_CATEGORIES;

  // Reset category when type changes
  const handleTypeChange = (newType: TransactionType) => {
    setType(newType);
    setCategory(''); // Reset category when switching types
  };

  // Setup keyboard shortcuts
  useKeyboardShortcuts({
    onEscape: () => navigate('/transactions'),
  });

  // Validate form
  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!amount || parseFloat(amount) <= 0) {
      newErrors.amount = 'Please enter a valid amount';
    }

    if (!category) {
      newErrors.category = 'Please select a category';
    }

    if (!date) {
      newErrors.date = 'Please select a date';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Handle submit
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) return;

    const transactionData = {
      type,
      amount: parseFloat(amount),
      category,
      description: description.trim() || undefined,
      date,
      paymentMethod,
    };

    if (existingTransaction) {
      updateTransaction(existingTransaction.id, transactionData);
    } else {
      addTransaction(transactionData);
    }

    navigate('/transactions');
  };

  return (
    <div className="max-w-2xl mx-auto space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon" onClick={() => navigate(-1)}>
          <ArrowLeft className="w-5 h-5" />
        </Button>
        <h1 className="text-2xl font-bold text-gray-900">
          {existingTransaction ? 'Edit Transaction' : 'Add Transaction'}
        </h1>
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit}>
        <Card>
          <CardHeader>
            <CardTitle>Transaction Details</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Transaction Type Toggle */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Transaction Type
              </label>
              <div className="flex rounded-lg bg-gray-100 p-1">
                <button
                  type="button"
                  onClick={() => handleTypeChange('expense')}
                  className={cn(
                    'flex-1 py-2.5 px-4 rounded-md text-sm font-medium transition-colors',
                    type === 'expense'
                      ? 'bg-danger-600 text-white shadow-sm'
                      : 'text-gray-600 hover:text-gray-900'
                  )}
                >
                  💸 Expense
                </button>
                <button
                  type="button"
                  onClick={() => handleTypeChange('income')}
                  className={cn(
                    'flex-1 py-2.5 px-4 rounded-md text-sm font-medium transition-colors',
                    type === 'income'
                      ? 'bg-success-600 text-white shadow-sm'
                      : 'text-gray-600 hover:text-gray-900'
                  )}
                >
                  💰 Income
                </button>
              </div>
            </div>

            {/* Amount */}
            <Input
              label="Amount"
              type="number"
              placeholder="0.00"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              error={errors.amount}
              className="text-2xl font-semibold"
              min="0"
              step="0.01"
            />

            {/* Category */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Category
              </label>
              <CategorySelector
                categories={categories}
                value={category}
                onChange={setCategory}
              />
              {errors.category && (
                <p className="text-sm text-danger-600 mt-1">{errors.category}</p>
              )}
            </div>

            {/* Date */}
            <Input
              label="Date"
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              error={errors.date}
            />

            {/* Payment Method */}
            <Select
              label="Payment Method"
              value={paymentMethod}
              onChange={(value) => setPaymentMethod(value)}
              options={PAYMENT_METHODS.map((pm) => ({
                value: pm.id,
                label: `${pm.icon} ${pm.name}`,
              }))}
            />

            {/* Description */}
            <Textarea
              label="Description (Optional)"
              placeholder="Add a note..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows={3}
            />

            {/* Submit Button */}
            <div className="flex gap-3 pt-4">
              <Button
                type="button"
                variant="outline"
                className="flex-1"
                onClick={() => navigate(-1)}
              >
                Cancel
              </Button>
              <Button type="submit" className="flex-1">
                <Check className="w-4 h-4 mr-2" />
                {existingTransaction ? 'Update' : 'Save'} Transaction
              </Button>
            </div>
          </CardContent>
        </Card>
      </form>
    </div>
  );
}
