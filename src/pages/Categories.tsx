import { useState } from 'react';
import {
  Plus,
  Edit2,
  Trash2,
  GripVertical,
  Check,
  X,
  RotateCcw,
  Palette,
  Tag,
} from 'lucide-react';
import { useCategoryStore } from '@/store/categoryStore';
import { useTransactionStore } from '@/store/transactionStore';
import type { Category, TransactionType } from '@/types';
import { formatCurrency } from '@/utils/formatters';
import * as Icons from 'lucide-react';

// Available icons for categories
const AVAILABLE_ICONS = [
  'ShoppingCart', 'Home', 'Car', 'Utensils', 'Film', 'Heart',
  'Plane', 'GraduationCap', 'Shirt', 'Gift', 'Smartphone', 'Coffee',
  'Music', 'Gamepad2', 'Book', 'Dumbbell', 'PawPrint', 'Baby',
  'Briefcase', 'Landmark', 'TrendingUp', 'Wallet', 'CreditCard', 'PiggyBank',
  'DollarSign', 'Coins', 'Building', 'Package', 'Zap', 'Wifi',
];

// Available colors
const AVAILABLE_COLORS = [
  '#ef4444', '#f97316', '#f59e0b', '#eab308', '#84cc16', '#22c55e',
  '#10b981', '#14b8a6', '#06b6d4', '#0ea5e9', '#3b82f6', '#6366f1',
  '#8b5cf6', '#a855f7', '#d946ef', '#ec4899', '#f43f5e', '#64748b',
];

interface CategoryFormData {
  name: string;
  icon: string;
  color: string;
  type: TransactionType;
}

const initialFormData: CategoryFormData = {
  name: '',
  icon: 'Tag',
  color: '#3b82f6',
  type: 'expense',
};

export default function Categories() {
  const { expenseCategories, incomeCategories, addCategory, updateCategory, deleteCategory, resetToDefaults } = useCategoryStore();
  const { transactions } = useTransactionStore();
  
  const [activeTab, setActiveTab] = useState<TransactionType>('expense');
  const [isAddingCategory, setIsAddingCategory] = useState(false);
  const [editingCategoryId, setEditingCategoryId] = useState<string | null>(null);
  const [formData, setFormData] = useState<CategoryFormData>(initialFormData);
  const [showIconPicker, setShowIconPicker] = useState(false);
  const [showColorPicker, setShowColorPicker] = useState(false);
  const [showResetConfirm, setShowResetConfirm] = useState(false);
  const [deleteConfirmId, setDeleteConfirmId] = useState<string | null>(null);

  const categories = activeTab === 'expense' ? expenseCategories : incomeCategories;

  // Calculate spending per category
  const getCategoryStats = (categoryId: string) => {
    const categoryTransactions = transactions.filter(t => t.category === categoryId);
    const total = categoryTransactions.reduce((sum, t) => sum + t.amount, 0);
    const count = categoryTransactions.length;
    return { total, count };
  };

  const handleAddCategory = () => {
    setFormData({ ...initialFormData, type: activeTab });
    setIsAddingCategory(true);
    setEditingCategoryId(null);
  };

  const handleEditCategory = (category: Category) => {
    setFormData({
      name: category.name,
      icon: category.icon,
      color: category.color,
      type: category.type,
    });
    setEditingCategoryId(category.id);
    setIsAddingCategory(false);
  };

  const handleSave = () => {
    if (!formData.name.trim()) return;

    if (editingCategoryId) {
      updateCategory(editingCategoryId, formData);
    } else {
      addCategory(formData);
    }

    setFormData(initialFormData);
    setIsAddingCategory(false);
    setEditingCategoryId(null);
  };

  const handleCancel = () => {
    setFormData(initialFormData);
    setIsAddingCategory(false);
    setEditingCategoryId(null);
    setShowIconPicker(false);
    setShowColorPicker(false);
  };

  const handleDelete = (id: string) => {
    deleteCategory(id);
    setDeleteConfirmId(null);
  };

  const handleReset = () => {
    resetToDefaults();
    setShowResetConfirm(false);
  };

  const renderIcon = (iconName: string, className: string = 'w-5 h-5') => {
    const IconComponent = (Icons as unknown as Record<string, React.ComponentType<{ className?: string }>>)[iconName];
    return IconComponent ? <IconComponent className={className} /> : <Tag className={className} />;
  };

  const renderCategoryForm = () => (
    <div className="bg-white rounded-xl p-4 border border-gray-200 mb-4">
      <div className="space-y-4">
        {/* Name Input */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Category Name
          </label>
          <input
            type="text"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            placeholder="Enter category name"
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          />
        </div>

        {/* Icon & Color Pickers */}
        <div className="flex gap-4">
          {/* Icon Picker */}
          <div className="flex-1">
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Icon
            </label>
            <button
              onClick={() => {
                setShowIconPicker(!showIconPicker);
                setShowColorPicker(false);
              }}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg flex items-center gap-2 hover:bg-gray-50"
            >
              <div
                className="w-8 h-8 rounded-lg flex items-center justify-center"
                style={{ backgroundColor: formData.color + '20', color: formData.color }}
              >
                {renderIcon(formData.icon)}
              </div>
              <span className="text-gray-600">{formData.icon}</span>
            </button>
            
            {showIconPicker && (
              <div className="absolute z-10 mt-2 p-3 bg-white rounded-xl shadow-lg border border-gray-200 max-w-xs">
                <div className="grid grid-cols-6 gap-2">
                  {AVAILABLE_ICONS.map((icon) => (
                    <button
                      key={icon}
                      onClick={() => {
                        setFormData({ ...formData, icon });
                        setShowIconPicker(false);
                      }}
                      className={`w-10 h-10 rounded-lg flex items-center justify-center hover:bg-gray-100 ${
                        formData.icon === icon ? 'bg-blue-100 text-blue-600' : 'text-gray-600'
                      }`}
                    >
                      {renderIcon(icon)}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Color Picker */}
          <div className="flex-1">
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Color
            </label>
            <button
              onClick={() => {
                setShowColorPicker(!showColorPicker);
                setShowIconPicker(false);
              }}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg flex items-center gap-2 hover:bg-gray-50"
            >
              <div
                className="w-8 h-8 rounded-lg"
                style={{ backgroundColor: formData.color }}
              />
              <span className="text-gray-600">{formData.color}</span>
            </button>

            {showColorPicker && (
              <div className="absolute z-10 mt-2 p-3 bg-white rounded-xl shadow-lg border border-gray-200">
                <div className="grid grid-cols-6 gap-2">
                  {AVAILABLE_COLORS.map((color) => (
                    <button
                      key={color}
                      onClick={() => {
                        setFormData({ ...formData, color });
                        setShowColorPicker(false);
                      }}
                      className={`w-8 h-8 rounded-lg ${
                        formData.color === color ? 'ring-2 ring-offset-2 ring-gray-400' : ''
                      }`}
                      style={{ backgroundColor: color }}
                    />
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-2 pt-2">
          <button
            onClick={handleSave}
            disabled={!formData.name.trim()}
            className="flex-1 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
          >
            <Check className="w-4 h-4" />
            {editingCategoryId ? 'Update' : 'Add Category'}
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
          <div className="flex items-center justify-between mb-4">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Categories</h1>
              <p className="text-gray-500 text-sm mt-1">
                Manage your expense and income categories
              </p>
            </div>
            <button
              onClick={() => setShowResetConfirm(true)}
              className="p-2 text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded-lg"
              title="Reset to defaults"
            >
              <RotateCcw className="w-5 h-5" />
            </button>
          </div>

          {/* Tabs */}
          <div className="flex gap-2">
            <button
              onClick={() => setActiveTab('expense')}
              className={`flex-1 py-2 px-4 rounded-lg font-medium transition-colors ${
                activeTab === 'expense'
                  ? 'bg-red-100 text-red-700'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              Expenses ({expenseCategories.length})
            </button>
            <button
              onClick={() => setActiveTab('income')}
              className={`flex-1 py-2 px-4 rounded-lg font-medium transition-colors ${
                activeTab === 'income'
                  ? 'bg-green-100 text-green-700'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              Income ({incomeCategories.length})
            </button>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-2xl mx-auto px-4 py-6">
        {/* Add Category Button */}
        {!isAddingCategory && !editingCategoryId && (
          <button
            onClick={handleAddCategory}
            className="w-full py-3 mb-4 border-2 border-dashed border-gray-300 rounded-xl text-gray-500 hover:border-blue-500 hover:text-blue-500 flex items-center justify-center gap-2 transition-colors"
          >
            <Plus className="w-5 h-5" />
            Add New Category
          </button>
        )}

        {/* Category Form */}
        {(isAddingCategory || editingCategoryId) && renderCategoryForm()}

        {/* Categories List */}
        <div className="space-y-3">
          {categories.map((category) => {
            const stats = getCategoryStats(category.id);
            const isEditing = editingCategoryId === category.id;

            if (isEditing) return null; // Form is shown above

            return (
              <div
                key={category.id}
                className="bg-white rounded-xl p-4 border border-gray-200 flex items-center gap-4"
              >
                {/* Drag Handle */}
                <div className="text-gray-400 cursor-grab">
                  <GripVertical className="w-5 h-5" />
                </div>

                {/* Icon */}
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0"
                  style={{ backgroundColor: category.color + '20', color: category.color }}
                >
                  {renderIcon(category.icon, 'w-6 h-6')}
                </div>

                {/* Info */}
                <div className="flex-1 min-w-0">
                  <h3 className="font-medium text-gray-900 truncate">{category.name}</h3>
                  <p className="text-sm text-gray-500">
                    {stats.count} transactions • {formatCurrency(stats.total)}
                  </p>
                </div>

                {/* Actions */}
                <div className="flex gap-2">
                  <button
                    onClick={() => handleEditCategory(category)}
                    className="p-2 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                  >
                    <Edit2 className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => setDeleteConfirmId(category.id)}
                    className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {categories.length === 0 && (
          <div className="text-center py-12">
            <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Palette className="w-8 h-8 text-gray-400" />
            </div>
            <h3 className="font-medium text-gray-900 mb-1">No categories yet</h3>
            <p className="text-gray-500 text-sm">Add your first category to get started</p>
          </div>
        )}
      </div>

      {/* Delete Confirmation Modal */}
      {deleteConfirmId && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 px-4">
          <div className="bg-white rounded-2xl p-6 max-w-sm w-full">
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Delete Category?</h3>
            <p className="text-gray-500 mb-6">
              This will remove the category. Existing transactions will keep their category data.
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

      {/* Reset Confirmation Modal */}
      {showResetConfirm && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 px-4">
          <div className="bg-white rounded-2xl p-6 max-w-sm w-full">
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Reset Categories?</h3>
            <p className="text-gray-500 mb-6">
              This will reset all categories to their default values. Your custom categories will be lost.
            </p>
            <div className="flex gap-3">
              <button
                onClick={() => setShowResetConfirm(false)}
                className="flex-1 py-2 border border-gray-300 rounded-lg hover:bg-gray-50"
              >
                Cancel
              </button>
              <button
                onClick={handleReset}
                className="flex-1 py-2 bg-orange-600 text-white rounded-lg hover:bg-orange-700"
              >
                Reset
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
