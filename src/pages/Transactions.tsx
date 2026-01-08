import { useState, useMemo, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  Search,
  MoreVertical,
  Edit,
  Trash2,
} from 'lucide-react';
import { Card, CardContent } from '@/components/common/Card';
import { Button } from '@/components/common/Button';
import { Badge } from '@/components/common/Badge';
import { EmptyState } from '@/components/common/EmptyState';
import { useTransactionStore } from '@/store/transactionStore';
import { formatCurrency, formatDate, getDateLabel } from '@/utils/formatters';
import { EXPENSE_CATEGORIES, INCOME_CATEGORIES } from '@/constants/categories';
import type { Transaction } from '@/types';
import { cn } from '@/utils/cn';

type FilterType = 'all' | 'expense' | 'income';

export default function Transactions() {
  const { transactions, deleteTransaction } = useTransactionStore();
  const [searchParams] = useSearchParams();
  const initialSearchQuery = searchParams.get('search') || '';
  const [searchQuery, setSearchQuery] = useState(initialSearchQuery);
  const [filterType, setFilterType] = useState<FilterType>('all');
  const [openMenu, setOpenMenu] = useState<string | null>(null);

  useEffect(() => {
    setSearchQuery(initialSearchQuery);
  }, [initialSearchQuery]);

  // Get category info
  const getCategoryInfo = (categoryId: string, type: 'expense' | 'income') => {
    const categories = type === 'expense' ? EXPENSE_CATEGORIES : INCOME_CATEGORIES;
    return categories.find((c) => c.id === categoryId);
  };

  // Filter and search transactions
  const filteredTransactions = useMemo(() => {
    return transactions.filter((txn) => {
      // Type filter
      if (filterType !== 'all' && txn.type !== filterType) {
        return false;
      }

      // Search query
      if (searchQuery) {
        const query = searchQuery.toLowerCase();
        const category = getCategoryInfo(txn.category, txn.type);
        const matchesCategory = category?.name.toLowerCase().includes(query);
        const matchesDescription = txn.description?.toLowerCase().includes(query);
        const matchesAmount = txn.amount.toString().includes(query);

        if (!matchesCategory && !matchesDescription && !matchesAmount) {
          return false;
        }
      }

      return true;
    });
  }, [transactions, filterType, searchQuery]);

  // Group transactions by date
  const groupedTransactions = useMemo(() => {
    const groups: Record<string, Transaction[]> = {};

    filteredTransactions.forEach((txn) => {
      const dateKey = formatDate(txn.date);
      if (!groups[dateKey]) {
        groups[dateKey] = [];
      }
      groups[dateKey].push(txn);
    });

    return Object.entries(groups).map(([date, items]) => ({
      date,
      label: getDateLabel(new Date(items[0].date)),
      transactions: items,
    }));
  }, [filteredTransactions]);

  // Handle delete
  const handleDelete = (id: string) => {
    if (confirm('Are you sure you want to delete this transaction?')) {
      deleteTransaction(id);
    }
    setOpenMenu(null);
  };

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Transactions</h1>
          <p className="text-gray-500 mt-1">
            {filteredTransactions.length} transaction{filteredTransactions.length !== 1 ? 's' : ''}
          </p>
        </div>
        <Link to="/add">
          <Button>Add Transaction</Button>
        </Link>
      </div>

      {/* Search and Filters */}
      <Card>
        <CardContent className="pt-4">
          <div className="flex flex-col sm:flex-row gap-3">
            {/* Search */}
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search transactions..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 bg-gray-50 border border-gray-200 rounded-lg text-sm placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              />
            </div>

            {/* Filter Buttons */}
            <div className="flex gap-2">
              <Button
                variant={filterType === 'all' ? 'primary' : 'outline'}
                size="sm"
                onClick={() => setFilterType('all')}
              >
                All
              </Button>
              <Button
                variant={filterType === 'expense' ? 'primary' : 'outline'}
                size="sm"
                onClick={() => setFilterType('expense')}
              >
                Expenses
              </Button>
              <Button
                variant={filterType === 'income' ? 'primary' : 'outline'}
                size="sm"
                onClick={() => setFilterType('income')}
              >
                Income
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Transaction List */}
      {groupedTransactions.length > 0 ? (
        <div className="space-y-4">
          {groupedTransactions.map((group) => (
            <div key={group.date}>
              {/* Date Header */}
              <div className="flex items-center justify-between mb-3">
                <p className="text-sm font-medium text-gray-500">{group.label}</p>
                <p className="text-xs text-gray-400">{group.date}</p>
              </div>

              {/* Transactions */}
              <Card>
                <div className="divide-y divide-gray-100">
                  {group.transactions.map((txn) => {
                    const category = getCategoryInfo(txn.category, txn.type);
                    const isExpense = txn.type === 'expense';

                    return (
                      <div
                        key={txn.id}
                        className="flex items-center justify-between p-4 hover:bg-gray-50 transition-colors"
                      >
                        <div className="flex items-center gap-3">
                          {/* Category Icon */}
                          <div
                            className="w-12 h-12 rounded-full flex items-center justify-center text-2xl shrink-0"
                            style={{ backgroundColor: `${category?.color || '#6B7280'}20` }}
                          >
                            {category?.icon || (isExpense ? '💸' : '💰')}
                          </div>

                          {/* Transaction Info */}
                          <div>
                            <p className="font-medium text-gray-900">
                              {category?.name || txn.category}
                            </p>
                            {txn.description && (
                              <p className="text-sm text-gray-500 line-clamp-1">
                                {txn.description}
                              </p>
                            )}
                            <div className="flex items-center gap-2 mt-1">
                              <Badge
                                variant={isExpense ? 'danger' : 'success'}
                                className="text-xs"
                              >
                                {isExpense ? 'Expense' : 'Income'}
                              </Badge>
                              <span className="text-xs text-gray-400">
                                via {txn.paymentMethod}
                              </span>
                            </div>
                          </div>
                        </div>

                        {/* Amount and Actions */}
                        <div className="flex items-center gap-3">
                          <span
                            className={cn(
                              'font-semibold text-lg',
                              isExpense ? 'text-danger-600' : 'text-success-600'
                            )}
                          >
                            {isExpense ? '-' : '+'}
                            {formatCurrency(txn.amount)}
                          </span>

                          {/* Action Menu */}
                          <div className="relative">
                            <Button
                              variant="ghost"
                              size="icon"
                              onClick={() =>
                                setOpenMenu(openMenu === txn.id ? null : txn.id)
                              }
                            >
                              <MoreVertical className="w-4 h-4" />
                            </Button>

                            {openMenu === txn.id && (
                              <>
                                <div
                                  className="fixed inset-0 z-10"
                                  onClick={() => setOpenMenu(null)}
                                />
                                <div className="absolute right-0 top-full mt-1 w-36 bg-white rounded-lg shadow-lg border border-gray-200 py-1 z-20 animate-scale-in">
                                  <Link
                                    to={`/edit/${txn.id}`}
                                    className="flex items-center gap-2 px-4 py-2 text-sm text-gray-700 hover:bg-gray-50"
                                    onClick={() => setOpenMenu(null)}
                                  >
                                    <Edit className="w-4 h-4" />
                                    Edit
                                  </Link>
                                  <button
                                    onClick={() => handleDelete(txn.id)}
                                    className="w-full flex items-center gap-2 px-4 py-2 text-sm text-danger-600 hover:bg-danger-50"
                                  >
                                    <Trash2 className="w-4 h-4" />
                                    Delete
                                  </button>
                                </div>
                              </>
                            )}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </Card>
            </div>
          ))}
        </div>
      ) : (
        <EmptyState
          icon="🔍"
          title="No transactions found"
          description={
            searchQuery || filterType !== 'all'
              ? 'Try adjusting your search or filters'
              : 'Start by adding your first transaction'
          }
          action={
            searchQuery || filterType !== 'all'
              ? {
                  label: 'Clear filters',
                  onClick: () => {
                    setSearchQuery('');
                    setFilterType('all');
                  },
                }
              : {
                  label: 'Add Transaction',
                  href: '/add',
                }
          }
        />
      )}
    </div>
  );
}
