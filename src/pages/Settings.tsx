import { useState } from 'react';
import {
  User,
  Palette,
  Bell,
  Shield,
  Download,
  Upload,
  Trash2,
  ChevronRight,
  Moon,
  Sun,
  Check,
  RotateCcw,
} from 'lucide-react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/common/Card';
import { Button } from '@/components/common/Button';
import { useUIStore } from '@/store/uiStore';
import { useTransactionStore } from '@/store/transactionStore';
import { cn } from '@/utils/cn';

const currencies = [
  { code: 'BDT', symbol: '৳', name: 'Bangladeshi Taka' },
  { code: 'USD', symbol: '$', name: 'US Dollar' },
  { code: 'EUR', symbol: '€', name: 'Euro' },
  { code: 'GBP', symbol: '£', name: 'British Pound' },
  { code: 'INR', symbol: '₹', name: 'Indian Rupee' },
];

const dateFormats = [
  { value: 'DD/MM/YYYY', label: 'DD/MM/YYYY (31/12/2024)' },
  { value: 'MM/DD/YYYY', label: 'MM/DD/YYYY (12/31/2024)' },
  { value: 'YYYY-MM-DD', label: 'YYYY-MM-DD (2024-12-31)' },
];

export default function Settings() {
  const { theme, setTheme, currency, setCurrency, dateFormat, setDateFormat } = useUIStore();
  const { addDemoData } = useTransactionStore();
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [showResetConfirm, setShowResetConfirm] = useState(false);

  const handleExportData = () => {
    const data = {
      transactions: localStorage.getItem('expense-tracker-transactions'),
      budgets: localStorage.getItem('expense-tracker-budgets'),
      goals: localStorage.getItem('expense-tracker-goals'),
      ui: localStorage.getItem('expense-tracker-ui'),
      exportedAt: new Date().toISOString(),
    };

    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `expense-tracker-backup-${new Date().toISOString().split('T')[0]}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleImportData = () => {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = '.json';
    input.onchange = (e) => {
      const file = (e.target as HTMLInputElement).files?.[0];
      if (file) {
        const reader = new FileReader();
        reader.onload = (event) => {
          try {
            const data = JSON.parse(event.target?.result as string);
            if (data.transactions) {
              localStorage.setItem('expense-tracker-transactions', data.transactions);
            }
            if (data.budgets) {
              localStorage.setItem('expense-tracker-budgets', data.budgets);
            }
            if (data.goals) {
              localStorage.setItem('expense-tracker-goals', data.goals);
            }
            alert('Data imported successfully! Please refresh the page.');
          } catch {
            alert('Failed to import data. Invalid file format.');
          }
        };
        reader.readAsText(file);
      }
    };
    input.click();
  };

  const handleClearData = () => {
    localStorage.removeItem('expense-tracker-transactions');
    localStorage.removeItem('expense-tracker-budgets');
    localStorage.removeItem('expense-tracker-goals');
    setShowDeleteConfirm(false);
    alert('All data cleared! Please refresh the page.');
  };

  const handleResetDemoData = () => {
    // Add sample transactions
    addDemoData?.();
    setShowResetConfirm(false);
    alert('Demo data loaded! Please refresh the page.');
  };

  return (
    <div className="max-w-2xl mx-auto space-y-6 animate-fade-in">
      {/* Page Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Settings</h1>
        <p className="text-gray-500 mt-1">Customize your experience</p>
      </div>

      {/* Profile Section */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <User className="w-5 h-5" />
            Profile
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-full bg-primary-100 flex items-center justify-center">
              <User className="w-8 h-8 text-primary-600" />
            </div>
            <div>
              <h3 className="font-semibold text-gray-900">Guest User</h3>
              <p className="text-sm text-gray-500">
                Sign in to sync your data across devices
              </p>
            </div>
          </div>
          <Button variant="outline" className="mt-4 w-full">
            Sign In / Create Account
          </Button>
        </CardContent>
      </Card>

      {/* Appearance */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Palette className="w-5 h-5" />
            Appearance
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {/* Theme */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-3">
              Theme
            </label>
            <div className="grid grid-cols-3 gap-3">
              {([
                { value: 'light', label: 'Light', icon: Sun },
                { value: 'dark', label: 'Dark', icon: Moon },
                { value: 'system', label: 'System', icon: null },
              ] as const).map((t) => (
                <button
                  key={t.value}
                  onClick={() => setTheme(t.value)}
                  className={cn(
                    'flex items-center justify-center gap-2 py-3 px-4 rounded-lg border transition-all',
                    theme === t.value
                      ? 'border-primary-500 bg-primary-50 text-primary-600'
                      : 'border-gray-200 hover:border-gray-300'
                  )}
                >
                  {t.icon && <t.icon className="w-4 h-4" />}
                  {t.label}
                </button>
              ))}
            </div>
          </div>

          {/* Currency */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-3">
              Currency
            </label>
            <div className="space-y-2">
              {currencies.map((c) => (
                <button
                  key={c.code}
                  onClick={() => setCurrency(c.code as any)}
                  className={cn(
                    'w-full flex items-center justify-between p-3 rounded-lg border transition-all',
                    currency === c.code
                      ? 'border-primary-500 bg-primary-50'
                      : 'border-gray-200 hover:border-gray-300'
                  )}
                >
                  <div className="flex items-center gap-3">
                    <span className="text-xl font-semibold">{c.symbol}</span>
                    <div className="text-left">
                      <p className="font-medium">{c.code}</p>
                      <p className="text-sm text-gray-500">{c.name}</p>
                    </div>
                  </div>
                  {currency === c.code && (
                    <Check className="w-5 h-5 text-primary-600" />
                  )}
                </button>
              ))}
            </div>
          </div>

          {/* Date Format */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-3">
              Date Format
            </label>
            <div className="space-y-2">
              {dateFormats.map((df) => (
                <button
                  key={df.value}
                  onClick={() => setDateFormat(df.value as any)}
                  className={cn(
                    'w-full flex items-center justify-between p-3 rounded-lg border transition-all',
                    dateFormat === df.value
                      ? 'border-primary-500 bg-primary-50'
                      : 'border-gray-200 hover:border-gray-300'
                  )}
                >
                  <span>{df.label}</span>
                  {dateFormat === df.value && (
                    <Check className="w-5 h-5 text-primary-600" />
                  )}
                </button>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Notifications */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Bell className="w-5 h-5" />
            Notifications
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium">Budget Alerts</p>
                <p className="text-sm text-gray-500">
                  Get notified when approaching budget limits
                </p>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input type="checkbox" className="sr-only peer" defaultChecked />
                <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary-600"></div>
              </label>
            </div>

            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium">Weekly Summary</p>
                <p className="text-sm text-gray-500">
                  Receive weekly spending reports
                </p>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input type="checkbox" className="sr-only peer" />
                <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary-600"></div>
              </label>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Data Management */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Shield className="w-5 h-5" />
            Data Management
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <Button
            variant="outline"
            className="w-full justify-between"
            onClick={handleExportData}
          >
            <span className="flex items-center gap-2">
              <Download className="w-4 h-4" />
              Export Data
            </span>
            <ChevronRight className="w-4 h-4" />
          </Button>

          <Button
            variant="outline"
            className="w-full justify-between"
            onClick={handleImportData}
          >
            <span className="flex items-center gap-2">
              <Upload className="w-4 h-4" />
              Import Data
            </span>
            <ChevronRight className="w-4 h-4" />
          </Button>

          <Button            variant="outline"
            className="w-full justify-between"
            onClick={() => setShowResetConfirm(true)}
          >
            <span className="flex items-center gap-2">
              <RotateCcw className="w-4 h-4" />
              Load Demo Data
            </span>
            <ChevronRight className="w-4 h-4" />
          </Button>
          <Button            variant="outline"
            className="w-full justify-between text-danger-600 hover:bg-danger-50"
            onClick={() => setShowDeleteConfirm(true)}
          >
            <span className="flex items-center gap-2">
              <Trash2 className="w-4 h-4" />
              Clear All Data
            </span>
            <ChevronRight className="w-4 h-4" />
          </Button>
        </CardContent>
      </Card>

      {/* App Info */}
      <Card>
        <CardContent className="pt-6">
          <div className="text-center text-sm text-gray-500">
            <p className="font-medium text-gray-900">Expense Tracker</p>
            <p>Version 1.0.0</p>
            <p className="mt-2">Made with ❤️ using React & Tailwind CSS</p>
          </div>
        </CardContent>
      </Card>

      {/* Delete Confirmation Modal */}
      {showResetConfirm && (
        <>
          <div
            className="fixed inset-0 bg-black/50 z-40 animate-fade-in"
            onClick={() => setShowResetConfirm(false)}
          />
          <div className="fixed inset-x-4 top-1/2 -translate-y-1/2 z-50 sm:inset-x-auto sm:left-1/2 sm:-translate-x-1/2 sm:w-full sm:max-w-sm animate-scale-in">
            <Card>
              <CardContent className="pt-6 text-center">
                <div className="w-12 h-12 mx-auto bg-primary-100 rounded-full flex items-center justify-center mb-4">
                  <RotateCcw className="w-6 h-6 text-primary-600" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  Load Demo Data?
                </h3>
                <p className="text-gray-500 mb-6">
                  This will add sample transactions, budgets, and goals to your app for testing purposes.
                </p>
                <div className="flex gap-3">
                  <Button
                    variant="outline"
                    className="flex-1"
                    onClick={() => setShowResetConfirm(false)}
                  >
                    Cancel
                  </Button>
                  <Button
                    variant="primary"
                    className="flex-1"
                    onClick={handleResetDemoData}
                  >
                    Load Demo
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </>
      )}

      {/* Delete Confirmation Modal */}
      {showDeleteConfirm && (
        <>
          <div
            className="fixed inset-0 bg-black/50 z-40 animate-fade-in"
            onClick={() => setShowDeleteConfirm(false)}
          />
          <div className="fixed inset-x-4 top-1/2 -translate-y-1/2 z-50 sm:inset-x-auto sm:left-1/2 sm:-translate-x-1/2 sm:w-full sm:max-w-sm animate-scale-in">
            <Card>
              <CardContent className="pt-6 text-center">
                <div className="w-12 h-12 mx-auto bg-danger-100 rounded-full flex items-center justify-center mb-4">
                  <Trash2 className="w-6 h-6 text-danger-600" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  Clear All Data?
                </h3>
                <p className="text-gray-500 mb-6">
                  This will permanently delete all your transactions, budgets, and
                  goals. This action cannot be undone.
                </p>
                <div className="flex gap-3">
                  <Button
                    variant="outline"
                    className="flex-1"
                    onClick={() => setShowDeleteConfirm(false)}
                  >
                    Cancel
                  </Button>
                  <Button
                    variant="danger"
                    className="flex-1"
                    onClick={handleClearData}
                  >
                    Delete All
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </>
      )}
    </div>
  );
}
