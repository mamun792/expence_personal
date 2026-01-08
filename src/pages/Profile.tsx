import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ArrowLeft,
  Mail,
  Camera,
  LogOut,
  Trash2,
  Save,
  Calendar,
  Wallet,
  TrendingUp,
  Receipt,
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/common/Card';
import { Button } from '@/components/common/Button';
import { Input } from '@/components/forms/Input';
import { Select } from '@/components/forms/Select';
import { useAuthStore } from '@/store/authStore';
import { useTransactionStore } from '@/store/transactionStore';
import { formatCurrency } from '@/utils/formatters';
import { cn } from '@/utils/cn';

const CURRENCIES = [
  { value: 'BDT', label: '৳ BDT - Bangladeshi Taka' },
  { value: 'USD', label: '$ USD - US Dollar' },
  { value: 'EUR', label: '€ EUR - Euro' },
  { value: 'GBP', label: '£ GBP - British Pound' },
  { value: 'INR', label: '₹ INR - Indian Rupee' },
];

const AVATARS = ['👤', '👨', '👩', '🧑', '👨‍💻', '👩‍💻', '🧑‍💼', '👨‍💼', '👩‍💼', '🦸', '🦸‍♂️', '🦸‍♀️'];

export default function Profile() {
  const navigate = useNavigate();
  const { user, updateProfile, logout, isAuthenticated } = useAuthStore();
  const { transactions } = useTransactionStore();

  const [isEditing, setIsEditing] = useState(false);
  const [name, setName] = useState(user?.name || '');
  const [currency, setCurrency] = useState(user?.currency || 'BDT');
  const [avatar, setAvatar] = useState(user?.avatar || '👤');
  const [showAvatarPicker, setShowAvatarPicker] = useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);

  // Calculate stats
  const totalExpenses = transactions
    .filter((t) => t.type === 'expense')
    .reduce((sum, t) => sum + t.amount, 0);
  const totalIncome = transactions
    .filter((t) => t.type === 'income')
    .reduce((sum, t) => sum + t.amount, 0);
  const transactionCount = transactions.length;
  const memberSince = user?.createdAt || new Date().toISOString().split('T')[0];

  const handleSave = () => {
    updateProfile({ name, currency, avatar });
    setIsEditing(false);
  };

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const handleDeleteAccount = () => {
    // Clear all user data
    localStorage.removeItem('expense-tracker-auth');
    localStorage.removeItem('expense-tracker-transactions');
    localStorage.removeItem('expense-tracker-budgets');
    localStorage.removeItem('expense-tracker-goals');
    logout();
    navigate('/login');
  };

  if (!isAuthenticated || !user) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="text-center">
          <p className="text-gray-500 mb-4">Please login to view your profile</p>
          <Button onClick={() => navigate('/login')}>Go to Login</Button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon" onClick={() => navigate(-1)}>
          <ArrowLeft className="w-5 h-5" />
        </Button>
        <h1 className="text-2xl font-bold text-gray-900">Profile</h1>
      </div>

      {/* Profile Card */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex flex-col items-center">
            {/* Avatar */}
            <div className="relative">
              <div className="w-24 h-24 rounded-full bg-primary-100 flex items-center justify-center text-5xl">
                {avatar}
              </div>
              {isEditing && (
                <button
                  onClick={() => setShowAvatarPicker(!showAvatarPicker)}
                  className="absolute bottom-0 right-0 w-8 h-8 bg-primary-600 text-white rounded-full flex items-center justify-center shadow-lg hover:bg-primary-700"
                >
                  <Camera className="w-4 h-4" />
                </button>
              )}
            </div>

            {/* Avatar Picker */}
            {showAvatarPicker && isEditing && (
              <div className="mt-4 p-4 bg-gray-50 rounded-lg">
                <p className="text-sm text-gray-500 mb-2 text-center">Choose avatar</p>
                <div className="grid grid-cols-6 gap-2">
                  {AVATARS.map((a) => (
                    <button
                      key={a}
                      onClick={() => {
                        setAvatar(a);
                        setShowAvatarPicker(false);
                      }}
                      className={cn(
                        'w-10 h-10 rounded-lg flex items-center justify-center text-2xl transition-colors',
                        avatar === a
                          ? 'bg-primary-100 ring-2 ring-primary-500'
                          : 'bg-white hover:bg-gray-100'
                      )}
                    >
                      {a}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Name & Email */}
            {isEditing ? (
              <div className="mt-4 w-full max-w-sm space-y-4">
                <Input
                  label="Name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your name"
                />
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">
                    Email
                  </label>
                  <div className="flex items-center gap-2 px-4 py-2.5 bg-gray-100 rounded-lg text-gray-500">
                    <Mail className="w-4 h-4" />
                    {user.email}
                  </div>
                  <p className="text-xs text-gray-400 mt-1">Email cannot be changed</p>
                </div>
                <Select
                  label="Currency"
                  value={currency}
                  onChange={(value) => setCurrency(value)}
                  options={CURRENCIES}
                />
              </div>
            ) : (
              <div className="mt-4 text-center">
                <h2 className="text-xl font-semibold text-gray-900">{user.name}</h2>
                <p className="text-gray-500 flex items-center justify-center gap-1 mt-1">
                  <Mail className="w-4 h-4" />
                  {user.email}
                </p>
              </div>
            )}

            {/* Action Buttons */}
            <div className="flex gap-3 mt-6">
              {isEditing ? (
                <>
                  <Button variant="outline" onClick={() => setIsEditing(false)}>
                    Cancel
                  </Button>
                  <Button onClick={handleSave}>
                    <Save className="w-4 h-4 mr-2" />
                    Save Changes
                  </Button>
                </>
              ) : (
                <Button onClick={() => setIsEditing(true)}>
                  Edit Profile
                </Button>
              )}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <Card>
          <CardContent className="pt-4 text-center">
            <div className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-primary-100 text-primary-600 mb-2">
              <Receipt className="w-5 h-5" />
            </div>
            <p className="text-2xl font-bold text-gray-900">{transactionCount}</p>
            <p className="text-sm text-gray-500">Transactions</p>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-4 text-center">
            <div className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-success-100 text-success-600 mb-2">
              <TrendingUp className="w-5 h-5" />
            </div>
            <p className="text-2xl font-bold text-gray-900">{formatCurrency(totalIncome)}</p>
            <p className="text-sm text-gray-500">Total Income</p>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-4 text-center">
            <div className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-danger-100 text-danger-600 mb-2">
              <Wallet className="w-5 h-5" />
            </div>
            <p className="text-2xl font-bold text-gray-900">{formatCurrency(totalExpenses)}</p>
            <p className="text-sm text-gray-500">Total Expenses</p>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-4 text-center">
            <div className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-warning-100 text-warning-600 mb-2">
              <Calendar className="w-5 h-5" />
            </div>
            <p className="text-lg font-bold text-gray-900">
              {new Date(memberSince).toLocaleDateString('en-US', { month: 'short', year: 'numeric' })}
            </p>
            <p className="text-sm text-gray-500">Member Since</p>
          </CardContent>
        </Card>
      </div>

      {/* Account Actions */}
      <Card>
        <CardHeader>
          <CardTitle>Account</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <Button
            variant="outline"
            className="w-full justify-start text-danger-600 hover:bg-danger-50 hover:text-danger-700 hover:border-danger-200"
            onClick={handleLogout}
          >
            <LogOut className="w-4 h-4 mr-3" />
            Logout
          </Button>

          <Button
            variant="outline"
            className="w-full justify-start text-danger-600 hover:bg-danger-50 hover:text-danger-700 hover:border-danger-200"
            onClick={() => setShowDeleteConfirm(true)}
          >
            <Trash2 className="w-4 h-4 mr-3" />
            Delete Account
          </Button>
        </CardContent>
      </Card>

      {/* Delete Confirmation Modal */}
      {showDeleteConfirm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
          <div className="absolute inset-0 bg-black/50" onClick={() => setShowDeleteConfirm(false)} />
          <Card className="relative z-10 w-full max-w-sm mx-4 animate-scale-in">
            <CardContent className="pt-6 text-center">
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-danger-100 text-danger-600 mb-4">
                <Trash2 className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Delete Account?</h3>
              <p className="text-gray-500 text-sm mb-6">
                This action cannot be undone. All your data including transactions, budgets, and goals will be permanently deleted.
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
                  className="flex-1 bg-danger-600 hover:bg-danger-700"
                  onClick={handleDeleteAccount}
                >
                  Delete
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
}
