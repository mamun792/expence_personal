import { useState } from 'react';
import {
  Download,
  FileText,
  FileSpreadsheet,
  Check,
  Loader2,
  Filter,
  ChevronDown,
} from 'lucide-react';
import { useTransactionStore } from '@/store/transactionStore';
import { useBudgetStore } from '@/store/budgetStore';
import { useGoalStore } from '@/store/goalStore';
import { formatDate } from '@/utils/formatters';
import { EXPENSE_CATEGORIES, INCOME_CATEGORIES } from '@/constants/categories';

type ExportFormat = 'csv' | 'json';
type ExportDataType = 'transactions' | 'budgets' | 'goals' | 'all';
type DateRange = 'all' | 'thisMonth' | 'lastMonth' | 'last3Months' | 'thisYear' | 'custom';

interface ExportOptions {
  format: ExportFormat;
  dataType: ExportDataType;
  dateRange: DateRange;
  customStartDate: string;
  customEndDate: string;
  includeCategories: boolean;
}

const initialOptions: ExportOptions = {
  format: 'csv',
  dataType: 'transactions',
  dateRange: 'thisMonth',
  customStartDate: '',
  customEndDate: '',
  includeCategories: true,
};

export default function Export() {
  const { transactions } = useTransactionStore();
  const { budgets } = useBudgetStore();
  const { goals } = useGoalStore();

  const [options, setOptions] = useState<ExportOptions>(initialOptions);
  const [isExporting, setIsExporting] = useState(false);
  const [exportSuccess, setExportSuccess] = useState(false);
  const [showFilters, setShowFilters] = useState(false);

  const getCategoryName = (categoryId: string) => {
    const allCategories = [...EXPENSE_CATEGORIES, ...INCOME_CATEGORIES];
    return allCategories.find((c) => c.id === categoryId)?.name || categoryId;
  };

  const getDateRange = () => {
    const now = new Date();
    const today = now.toISOString().split('T')[0];

    switch (options.dateRange) {
      case 'thisMonth': {
        const start = new Date(now.getFullYear(), now.getMonth(), 1);
        return { start: start.toISOString().split('T')[0], end: today };
      }
      case 'lastMonth': {
        const start = new Date(now.getFullYear(), now.getMonth() - 1, 1);
        const end = new Date(now.getFullYear(), now.getMonth(), 0);
        return { start: start.toISOString().split('T')[0], end: end.toISOString().split('T')[0] };
      }
      case 'last3Months': {
        const start = new Date(now.getFullYear(), now.getMonth() - 3, 1);
        return { start: start.toISOString().split('T')[0], end: today };
      }
      case 'thisYear': {
        const start = new Date(now.getFullYear(), 0, 1);
        return { start: start.toISOString().split('T')[0], end: today };
      }
      case 'custom':
        return { start: options.customStartDate, end: options.customEndDate };
      default:
        return { start: '', end: '' };
    }
  };

  const filterTransactions = () => {
    if (options.dateRange === 'all') return transactions;

    const { start, end } = getDateRange();
    return transactions.filter((t) => {
      const date = t.date;
      return date >= start && date <= end;
    });
  };

  const generateCSV = () => {
    const filteredTransactions = filterTransactions();
    const lines: string[] = [];

    if (options.dataType === 'transactions' || options.dataType === 'all') {
      lines.push('=== TRANSACTIONS ===');
      lines.push('Date,Type,Category,Description,Amount,Payment Method,Notes');

      filteredTransactions.forEach((t) => {
        const category = options.includeCategories ? getCategoryName(t.category) : t.category;
        lines.push(
          `${t.date},${t.type},${category},"${t.description}",${t.amount},${t.paymentMethod || ''},"${t.notes || ''}"`
        );
      });
      lines.push('');
    }

    if (options.dataType === 'budgets' || options.dataType === 'all') {
      lines.push('=== BUDGETS ===');
      lines.push('Category,Limit,Spent,Remaining,Period');

      budgets.forEach((b) => {
        const category = options.includeCategories ? getCategoryName(b.category) : b.category;
        lines.push(`${category},${b.limit},${b.spent},${b.limit - b.spent},${b.period}`);
      });
      lines.push('');
    }

    if (options.dataType === 'goals' || options.dataType === 'all') {
      lines.push('=== GOALS ===');
      lines.push('Name,Target,Current,Progress,Deadline');

      goals.forEach((g) => {
        const progress = ((g.currentAmount / g.targetAmount) * 100).toFixed(1);
        lines.push(`"${g.name}",${g.targetAmount},${g.currentAmount},${progress}%,${g.deadline || ''}`);
      });
    }

    return lines.join('\n');
  };

  const generateJSON = () => {
    const filteredTransactions = filterTransactions();
    const data: Record<string, unknown> = {};

    if (options.dataType === 'transactions' || options.dataType === 'all') {
      data.transactions = filteredTransactions.map((t) => ({
        ...t,
        categoryName: options.includeCategories ? getCategoryName(t.category) : undefined,
      }));
    }

    if (options.dataType === 'budgets' || options.dataType === 'all') {
      data.budgets = budgets.map((b) => ({
        ...b,
        categoryName: options.includeCategories ? getCategoryName(b.category) : undefined,
      }));
    }

    if (options.dataType === 'goals' || options.dataType === 'all') {
      data.goals = goals;
    }

    data.exportedAt = new Date().toISOString();
    data.dateRange = options.dateRange === 'all' ? 'all' : getDateRange();

    return JSON.stringify(data, null, 2);
  };

  const handleExport = async () => {
    setIsExporting(true);
    setExportSuccess(false);

    // Simulate processing time
    await new Promise((resolve) => setTimeout(resolve, 1000));

    try {
      const content = options.format === 'csv' ? generateCSV() : generateJSON();
      const mimeType = options.format === 'csv' ? 'text/csv' : 'application/json';
      const extension = options.format;

      const blob = new Blob([content], { type: mimeType });
      const url = URL.createObjectURL(blob);

      const a = document.createElement('a');
      a.href = url;
      a.download = `expense-tracker-export-${new Date().toISOString().split('T')[0]}.${extension}`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);

      setExportSuccess(true);
      setTimeout(() => setExportSuccess(false), 3000);
    } catch (error) {
      console.error('Export failed:', error);
    } finally {
      setIsExporting(false);
    }
  };

  const filteredCount = filterTransactions().length;

  return (
    <div className="min-h-screen bg-gray-50 pb-24 md:pb-8">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 px-4 py-6">
        <div className="max-w-2xl mx-auto">
          <h1 className="text-2xl font-bold text-gray-900">Export Data</h1>
          <p className="text-gray-500 text-sm mt-1">
            Download your financial data in CSV or JSON format
          </p>
        </div>
      </div>

      <div className="max-w-2xl mx-auto px-4 py-6">
        {/* Format Selection */}
        <div className="bg-white rounded-xl p-4 border border-gray-200 mb-4">
          <h2 className="font-medium text-gray-900 mb-3">Export Format</h2>
          <div className="grid grid-cols-2 gap-3">
            <button
              onClick={() => setOptions({ ...options, format: 'csv' })}
              className={`p-4 rounded-xl border-2 flex items-center gap-3 transition-all ${
                options.format === 'csv'
                  ? 'border-blue-500 bg-blue-50'
                  : 'border-gray-200 hover:border-gray-300'
              }`}
            >
              <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                options.format === 'csv' ? 'bg-blue-100' : 'bg-gray-100'
              }`}>
                <FileSpreadsheet className={`w-5 h-5 ${
                  options.format === 'csv' ? 'text-blue-600' : 'text-gray-500'
                }`} />
              </div>
              <div className="text-left">
                <p className="font-medium text-gray-900">CSV</p>
                <p className="text-xs text-gray-500">For Excel, Sheets</p>
              </div>
            </button>

            <button
              onClick={() => setOptions({ ...options, format: 'json' })}
              className={`p-4 rounded-xl border-2 flex items-center gap-3 transition-all ${
                options.format === 'json'
                  ? 'border-blue-500 bg-blue-50'
                  : 'border-gray-200 hover:border-gray-300'
              }`}
            >
              <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                options.format === 'json' ? 'bg-blue-100' : 'bg-gray-100'
              }`}>
                <FileText className={`w-5 h-5 ${
                  options.format === 'json' ? 'text-blue-600' : 'text-gray-500'
                }`} />
              </div>
              <div className="text-left">
                <p className="font-medium text-gray-900">JSON</p>
                <p className="text-xs text-gray-500">For developers</p>
              </div>
            </button>
          </div>
        </div>

        {/* Data Type Selection */}
        <div className="bg-white rounded-xl p-4 border border-gray-200 mb-4">
          <h2 className="font-medium text-gray-900 mb-3">Data to Export</h2>
          <div className="space-y-2">
            {[
              { value: 'transactions', label: 'Transactions', count: transactions.length },
              { value: 'budgets', label: 'Budgets', count: budgets.length },
              { value: 'goals', label: 'Goals', count: goals.length },
              { value: 'all', label: 'All Data', count: null },
            ].map((item) => (
              <button
                key={item.value}
                onClick={() => setOptions({ ...options, dataType: item.value as ExportDataType })}
                className={`w-full p-3 rounded-lg border flex items-center justify-between transition-all ${
                  options.dataType === item.value
                    ? 'border-blue-500 bg-blue-50'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
              >
                <span className={options.dataType === item.value ? 'text-blue-700 font-medium' : 'text-gray-700'}>
                  {item.label}
                </span>
                {item.count !== null && (
                  <span className="text-sm text-gray-500">{item.count} items</span>
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Date Range (for transactions) */}
        {(options.dataType === 'transactions' || options.dataType === 'all') && (
          <div className="bg-white rounded-xl p-4 border border-gray-200 mb-4">
            <div className="flex items-center justify-between mb-3">
              <h2 className="font-medium text-gray-900">Date Range</h2>
              <button
                onClick={() => setShowFilters(!showFilters)}
                className="text-sm text-blue-600 flex items-center gap-1"
              >
                <Filter className="w-4 h-4" />
                <ChevronDown className={`w-4 h-4 transition-transform ${showFilters ? 'rotate-180' : ''}`} />
              </button>
            </div>

            <div className="grid grid-cols-2 gap-2">
              {[
                { value: 'thisMonth', label: 'This Month' },
                { value: 'lastMonth', label: 'Last Month' },
                { value: 'last3Months', label: 'Last 3 Months' },
                { value: 'thisYear', label: 'This Year' },
                { value: 'all', label: 'All Time' },
                { value: 'custom', label: 'Custom Range' },
              ].map((item) => (
                <button
                  key={item.value}
                  onClick={() => setOptions({ ...options, dateRange: item.value as DateRange })}
                  className={`p-2 rounded-lg border text-sm transition-all ${
                    options.dateRange === item.value
                      ? 'border-blue-500 bg-blue-50 text-blue-700 font-medium'
                      : 'border-gray-200 text-gray-600 hover:border-gray-300'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>

            {options.dateRange === 'custom' && (
              <div className="grid grid-cols-2 gap-3 mt-3 pt-3 border-t border-gray-100">
                <div>
                  <label className="text-sm text-gray-600">Start Date</label>
                  <input
                    type="date"
                    value={options.customStartDate}
                    onChange={(e) => setOptions({ ...options, customStartDate: e.target.value })}
                    className="w-full mt-1 px-3 py-2 border border-gray-300 rounded-lg text-sm"
                  />
                </div>
                <div>
                  <label className="text-sm text-gray-600">End Date</label>
                  <input
                    type="date"
                    value={options.customEndDate}
                    onChange={(e) => setOptions({ ...options, customEndDate: e.target.value })}
                    className="w-full mt-1 px-3 py-2 border border-gray-300 rounded-lg text-sm"
                  />
                </div>
              </div>
            )}

            {showFilters && (
              <div className="mt-3 pt-3 border-t border-gray-100">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={options.includeCategories}
                    onChange={(e) => setOptions({ ...options, includeCategories: e.target.checked })}
                    className="w-4 h-4 rounded border-gray-300 text-blue-600"
                  />
                  <span className="text-sm text-gray-700">Include category names</span>
                </label>
              </div>
            )}
          </div>
        )}

        {/* Preview */}
        <div className="bg-white rounded-xl p-4 border border-gray-200 mb-6">
          <h2 className="font-medium text-gray-900 mb-3">Export Preview</h2>
          <div className="bg-gray-50 rounded-lg p-4 space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-gray-500">Format:</span>
              <span className="font-medium text-gray-900">{options.format.toUpperCase()}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-500">Data:</span>
              <span className="font-medium text-gray-900">
                {options.dataType === 'all' ? 'All Data' : options.dataType.charAt(0).toUpperCase() + options.dataType.slice(1)}
              </span>
            </div>
            {(options.dataType === 'transactions' || options.dataType === 'all') && (
              <>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-500">Transactions:</span>
                  <span className="font-medium text-gray-900">{filteredCount} records</span>
                </div>
                {options.dateRange !== 'all' && (
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-500">Date Range:</span>
                    <span className="font-medium text-gray-900">
                      {options.dateRange === 'custom'
                        ? `${formatDate(options.customStartDate)} - ${formatDate(options.customEndDate)}`
                        : options.dateRange.replace(/([A-Z])/g, ' $1').trim()}
                    </span>
                  </div>
                )}
              </>
            )}
          </div>
        </div>

        {/* Export Button */}
        <button
          onClick={handleExport}
          disabled={isExporting || (options.dataType === 'transactions' && filteredCount === 0)}
          className={`w-full py-4 rounded-xl font-medium flex items-center justify-center gap-2 transition-all ${
            exportSuccess
              ? 'bg-green-600 text-white'
              : 'bg-blue-600 text-white hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed'
          }`}
        >
          {isExporting ? (
            <>
              <Loader2 className="w-5 h-5 animate-spin" />
              Exporting...
            </>
          ) : exportSuccess ? (
            <>
              <Check className="w-5 h-5" />
              Downloaded Successfully!
            </>
          ) : (
            <>
              <Download className="w-5 h-5" />
              Download {options.format.toUpperCase()}
            </>
          )}
        </button>

        {filteredCount === 0 && options.dataType === 'transactions' && (
          <p className="text-center text-sm text-gray-500 mt-2">
            No transactions found for the selected date range
          </p>
        )}
      </div>
    </div>
  );
}
