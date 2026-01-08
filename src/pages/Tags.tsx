import { useState } from 'react';
import {
  Plus,
  Edit2,
  Trash2,
  Check,
  X,
  Tag,
  Hash,
} from 'lucide-react';
import { useTagStore, type Tag as TagType } from '@/store/tagStore';
import { useTransactionStore } from '@/store/transactionStore';

const AVAILABLE_COLORS = [
  '#ef4444', '#f97316', '#f59e0b', '#eab308', '#84cc16', '#22c55e',
  '#10b981', '#14b8a6', '#06b6d4', '#0ea5e9', '#3b82f6', '#6366f1',
  '#8b5cf6', '#a855f7', '#d946ef', '#ec4899', '#f43f5e', '#64748b',
];

export default function Tags() {
  const { tags, addTag, updateTag, deleteTag } = useTagStore();
  const { transactions } = useTransactionStore();

  const [isAdding, setIsAdding] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formName, setFormName] = useState('');
  const [formColor, setFormColor] = useState('#3b82f6');
  const [showColorPicker, setShowColorPicker] = useState(false);
  const [deleteConfirmId, setDeleteConfirmId] = useState<string | null>(null);

  // Get usage count for a tag
  const getTagUsage = (tagId: string) => {
    return transactions.filter((t) => t.tags?.includes(tagId)).length;
  };

  const handleAdd = () => {
    setFormName('');
    setFormColor('#3b82f6');
    setIsAdding(true);
    setEditingId(null);
  };

  const handleEdit = (tag: TagType) => {
    setFormName(tag.name);
    setFormColor(tag.color);
    setEditingId(tag.id);
    setIsAdding(false);
  };

  const handleSave = () => {
    if (!formName.trim()) return;

    if (editingId) {
      updateTag(editingId, { name: formName, color: formColor });
    } else {
      addTag(formName, formColor);
    }

    handleCancel();
  };

  const handleCancel = () => {
    setFormName('');
    setFormColor('#3b82f6');
    setIsAdding(false);
    setEditingId(null);
    setShowColorPicker(false);
  };

  const handleDelete = (id: string) => {
    deleteTag(id);
    setDeleteConfirmId(null);
  };

  const renderForm = () => (
    <div className="bg-white rounded-xl p-4 border border-gray-200 mb-4">
      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Tag Name
          </label>
          <div className="flex gap-3">
            <input
              type="text"
              value={formName}
              onChange={(e) => setFormName(e.target.value)}
              placeholder="Enter tag name"
              className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              autoFocus
            />
            <div className="relative">
              <button
                onClick={() => setShowColorPicker(!showColorPicker)}
                className="w-10 h-10 rounded-lg border-2 border-gray-300"
                style={{ backgroundColor: formColor }}
              />
              {showColorPicker && (
                <div className="absolute right-0 z-10 mt-2 p-3 bg-white rounded-xl shadow-lg border border-gray-200">
                  <div className="grid grid-cols-6 gap-2">
                    {AVAILABLE_COLORS.map((color) => (
                      <button
                        key={color}
                        onClick={() => {
                          setFormColor(color);
                          setShowColorPicker(false);
                        }}
                        className={`w-7 h-7 rounded-lg ${
                          formColor === color ? 'ring-2 ring-offset-2 ring-gray-400' : ''
                        }`}
                        style={{ backgroundColor: color }}
                      />
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="flex gap-2">
          <button
            onClick={handleSave}
            disabled={!formName.trim()}
            className="flex-1 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
          >
            <Check className="w-4 h-4" />
            {editingId ? 'Update Tag' : 'Add Tag'}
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
          <h1 className="text-2xl font-bold text-gray-900">Tags</h1>
          <p className="text-gray-500 text-sm mt-1">
            Create and manage tags for your transactions
          </p>
        </div>
      </div>

      <div className="max-w-2xl mx-auto px-4 py-6">
        {/* Info Card */}
        <div className="bg-blue-50 border border-blue-200 rounded-xl p-4 mb-6">
          <div className="flex gap-3">
            <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center shrink-0">
              <Hash className="w-5 h-5 text-blue-600" />
            </div>
            <div>
              <h3 className="font-medium text-blue-900">What are tags?</h3>
              <p className="text-sm text-blue-700 mt-1">
                Tags help you organize and filter your transactions beyond categories.
                You can add multiple tags to each transaction for better tracking.
              </p>
            </div>
          </div>
        </div>

        {/* Add Button */}
        {!isAdding && !editingId && (
          <button
            onClick={handleAdd}
            className="w-full py-3 mb-4 border-2 border-dashed border-gray-300 rounded-xl text-gray-500 hover:border-blue-500 hover:text-blue-500 flex items-center justify-center gap-2 transition-colors"
          >
            <Plus className="w-5 h-5" />
            Add New Tag
          </button>
        )}

        {/* Form */}
        {(isAdding || editingId) && renderForm()}

        {/* Tags Grid */}
        <div className="grid grid-cols-2 gap-3">
          {tags.map((tag) => {
            if (editingId === tag.id) return null;

            const usage = getTagUsage(tag.id);

            return (
              <div
                key={tag.id}
                className="bg-white rounded-xl p-4 border border-gray-200"
              >
                <div className="flex items-start justify-between mb-3">
                  <div
                    className="px-3 py-1.5 rounded-full text-sm font-medium text-white"
                    style={{ backgroundColor: tag.color }}
                  >
                    {tag.name}
                  </div>
                </div>

                <p className="text-sm text-gray-500 mb-3">
                  Used in {usage} transaction{usage !== 1 ? 's' : ''}
                </p>

                <div className="flex gap-2">
                  <button
                    onClick={() => handleEdit(tag)}
                    className="flex-1 py-1.5 text-sm text-gray-600 bg-gray-100 rounded-lg hover:bg-gray-200 flex items-center justify-center gap-1"
                  >
                    <Edit2 className="w-3.5 h-3.5" />
                    Edit
                  </button>
                  <button
                    onClick={() => setDeleteConfirmId(tag.id)}
                    className="flex-1 py-1.5 text-sm text-red-600 bg-red-50 rounded-lg hover:bg-red-100 flex items-center justify-center gap-1"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    Delete
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {tags.length === 0 && !isAdding && (
          <div className="text-center py-12">
            <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Tag className="w-8 h-8 text-gray-400" />
            </div>
            <h3 className="font-medium text-gray-900 mb-1">No tags yet</h3>
            <p className="text-gray-500 text-sm">
              Create your first tag to start organizing
            </p>
          </div>
        )}
      </div>

      {/* Delete Confirmation Modal */}
      {deleteConfirmId && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 px-4">
          <div className="bg-white rounded-2xl p-6 max-w-sm w-full">
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Delete Tag?</h3>
            <p className="text-gray-500 mb-6">
              This will remove the tag. It will also be removed from all transactions.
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
