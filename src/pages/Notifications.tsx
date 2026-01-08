import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Bell,
  BellOff,
  Check,
  CheckCheck,
  Trash2,
  Settings,
  AlertTriangle,
  Target,
  Repeat,
  Lightbulb,
  Trophy,
  ChevronRight,
  X,
} from 'lucide-react';
import { useNotificationStore, type Notification, type NotificationType } from '@/store/notificationStore';
import { formatDate } from '@/utils/formatters';

const getNotificationIcon = (type: NotificationType) => {
  switch (type) {
    case 'budget_alert':
      return { icon: AlertTriangle, color: 'text-orange-500', bg: 'bg-orange-100' };
    case 'goal_progress':
      return { icon: Target, color: 'text-blue-500', bg: 'bg-blue-100' };
    case 'recurring_due':
      return { icon: Repeat, color: 'text-purple-500', bg: 'bg-purple-100' };
    case 'tip':
      return { icon: Lightbulb, color: 'text-yellow-500', bg: 'bg-yellow-100' };
    case 'achievement':
      return { icon: Trophy, color: 'text-green-500', bg: 'bg-green-100' };
    default:
      return { icon: Bell, color: 'text-gray-500', bg: 'bg-gray-100' };
  }
};

const getTimeAgo = (dateString: string) => {
  const now = new Date();
  const date = new Date(dateString);
  const diffMs = now.getTime() - date.getTime();
  const diffMins = Math.floor(diffMs / 60000);
  const diffHours = Math.floor(diffMins / 60);
  const diffDays = Math.floor(diffHours / 24);

  if (diffMins < 1) return 'Just now';
  if (diffMins < 60) return `${diffMins}m ago`;
  if (diffHours < 24) return `${diffHours}h ago`;
  if (diffDays < 7) return `${diffDays}d ago`;
  return formatDate(dateString);
};

export default function Notifications() {
  const navigate = useNavigate();
  const {
    notifications,
    settings,
    markAsRead,
    markAllAsRead,
    deleteNotification,
    clearAll,
    updateSettings,
    getUnreadCount,
  } = useNotificationStore();

  const [showSettings, setShowSettings] = useState(false);
  const [filter, setFilter] = useState<'all' | 'unread'>('all');
  const [showClearConfirm, setShowClearConfirm] = useState(false);

  const unreadCount = getUnreadCount();
  const filteredNotifications = filter === 'unread' 
    ? notifications.filter((n) => !n.isRead)
    : notifications;

  const handleNotificationClick = (notification: Notification) => {
    markAsRead(notification.id);
    if (notification.actionUrl) {
      navigate(notification.actionUrl);
    }
  };

  const renderNotification = (notification: Notification) => {
    const { icon: Icon, color, bg } = getNotificationIcon(notification.type);

    return (
      <div
        key={notification.id}
        className={`bg-white rounded-xl p-4 border transition-all ${
          notification.isRead ? 'border-gray-200' : 'border-blue-200 bg-blue-50/30'
        }`}
      >
        <div className="flex gap-4">
          {/* Icon */}
          <div className={`w-10 h-10 ${bg} rounded-full flex items-center justify-center shrink-0`}>
            <Icon className={`w-5 h-5 ${color}`} />
          </div>

          {/* Content */}
          <div className="flex-1 min-w-0">
            <div className="flex items-start justify-between gap-2">
              <h3 className={`font-medium ${notification.isRead ? 'text-gray-700' : 'text-gray-900'}`}>
                {notification.title}
              </h3>
              <span className="text-xs text-gray-400 shrink-0">
                {getTimeAgo(notification.createdAt)}
              </span>
            </div>
            <p className={`text-sm mt-1 ${notification.isRead ? 'text-gray-500' : 'text-gray-600'}`}>
              {notification.message}
            </p>

            {/* Actions */}
            <div className="flex items-center gap-3 mt-3">
              {notification.actionUrl && (
                <button
                  onClick={() => handleNotificationClick(notification)}
                  className="text-sm text-blue-600 hover:text-blue-700 flex items-center gap-1"
                >
                  View details <ChevronRight className="w-4 h-4" />
                </button>
              )}
              {!notification.isRead && (
                <button
                  onClick={() => markAsRead(notification.id)}
                  className="text-sm text-gray-500 hover:text-gray-700 flex items-center gap-1"
                >
                  <Check className="w-4 h-4" /> Mark as read
                </button>
              )}
              <button
                onClick={() => deleteNotification(notification.id)}
                className="text-sm text-gray-400 hover:text-red-600 flex items-center gap-1 ml-auto"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  };

  const renderSettings = () => (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 px-4">
      <div className="bg-white rounded-2xl p-6 max-w-md w-full max-h-[80vh] overflow-y-auto">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold text-gray-900">Notification Settings</h2>
          <button
            onClick={() => setShowSettings(false)}
            className="p-2 hover:bg-gray-100 rounded-lg"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="space-y-6">
          {/* Budget Alerts */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <div>
                <h3 className="font-medium text-gray-900">Budget Alerts</h3>
                <p className="text-sm text-gray-500">Get notified when approaching limits</p>
              </div>
              <button
                onClick={() => updateSettings({ budgetAlerts: !settings.budgetAlerts })}
                className={`w-12 h-6 rounded-full transition-colors ${
                  settings.budgetAlerts ? 'bg-blue-600' : 'bg-gray-300'
                }`}
              >
                <div
                  className={`w-5 h-5 bg-white rounded-full shadow transition-transform ${
                    settings.budgetAlerts ? 'translate-x-6' : 'translate-x-0.5'
                  }`}
                />
              </button>
            </div>
            {settings.budgetAlerts && (
              <div className="mt-3 pl-4 border-l-2 border-gray-200">
                <label className="text-sm text-gray-600">Alert at</label>
                <div className="flex items-center gap-2 mt-1">
                  <input
                    type="range"
                    min="50"
                    max="100"
                    value={settings.budgetThreshold}
                    onChange={(e) => updateSettings({ budgetThreshold: parseInt(e.target.value) })}
                    className="flex-1"
                  />
                  <span className="text-sm font-medium text-gray-700 w-12">
                    {settings.budgetThreshold}%
                  </span>
                </div>
              </div>
            )}
          </div>

          {/* Goal Reminders */}
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-medium text-gray-900">Goal Reminders</h3>
              <p className="text-sm text-gray-500">Progress updates on your goals</p>
            </div>
            <button
              onClick={() => updateSettings({ goalReminders: !settings.goalReminders })}
              className={`w-12 h-6 rounded-full transition-colors ${
                settings.goalReminders ? 'bg-blue-600' : 'bg-gray-300'
              }`}
            >
              <div
                className={`w-5 h-5 bg-white rounded-full shadow transition-transform ${
                  settings.goalReminders ? 'translate-x-6' : 'translate-x-0.5'
                }`}
              />
            </button>
          </div>

          {/* Recurring Reminders */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <div>
                <h3 className="font-medium text-gray-900">Bill Reminders</h3>
                <p className="text-sm text-gray-500">Upcoming recurring expenses</p>
              </div>
              <button
                onClick={() => updateSettings({ recurringReminders: !settings.recurringReminders })}
                className={`w-12 h-6 rounded-full transition-colors ${
                  settings.recurringReminders ? 'bg-blue-600' : 'bg-gray-300'
                }`}
              >
                <div
                  className={`w-5 h-5 bg-white rounded-full shadow transition-transform ${
                    settings.recurringReminders ? 'translate-x-6' : 'translate-x-0.5'
                  }`}
                />
              </button>
            </div>
            {settings.recurringReminders && (
              <div className="mt-3 pl-4 border-l-2 border-gray-200">
                <label className="text-sm text-gray-600">Remind me</label>
                <select
                  value={settings.recurringReminderDays}
                  onChange={(e) => updateSettings({ recurringReminderDays: parseInt(e.target.value) })}
                  className="mt-1 w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"
                >
                  <option value={1}>1 day before</option>
                  <option value={2}>2 days before</option>
                  <option value={3}>3 days before</option>
                  <option value={7}>1 week before</option>
                </select>
              </div>
            )}
          </div>

          {/* Tips */}
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-medium text-gray-900">Money Tips</h3>
              <p className="text-sm text-gray-500">Helpful financial tips</p>
            </div>
            <button
              onClick={() => updateSettings({ tips: !settings.tips })}
              className={`w-12 h-6 rounded-full transition-colors ${
                settings.tips ? 'bg-blue-600' : 'bg-gray-300'
              }`}
            >
              <div
                className={`w-5 h-5 bg-white rounded-full shadow transition-transform ${
                  settings.tips ? 'translate-x-6' : 'translate-x-0.5'
                }`}
              />
            </button>
          </div>

          {/* Achievements */}
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-medium text-gray-900">Achievements</h3>
              <p className="text-sm text-gray-500">Celebrate your milestones</p>
            </div>
            <button
              onClick={() => updateSettings({ achievements: !settings.achievements })}
              className={`w-12 h-6 rounded-full transition-colors ${
                settings.achievements ? 'bg-blue-600' : 'bg-gray-300'
              }`}
            >
              <div
                className={`w-5 h-5 bg-white rounded-full shadow transition-transform ${
                  settings.achievements ? 'translate-x-6' : 'translate-x-0.5'
                }`}
              />
            </button>
          </div>
        </div>

        <button
          onClick={() => setShowSettings(false)}
          className="w-full mt-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
        >
          Done
        </button>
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
              <h1 className="text-2xl font-bold text-gray-900">Notifications</h1>
              {unreadCount > 0 && (
                <p className="text-gray-500 text-sm mt-1">
                  {unreadCount} unread notification{unreadCount !== 1 ? 's' : ''}
                </p>
              )}
            </div>
            <button
              onClick={() => setShowSettings(true)}
              className="p-2 text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded-lg"
            >
              <Settings className="w-5 h-5" />
            </button>
          </div>

          {/* Actions Bar */}
          <div className="flex items-center justify-between">
            {/* Filters */}
            <div className="flex gap-2">
              <button
                onClick={() => setFilter('all')}
                className={`px-4 py-2 rounded-lg font-medium text-sm ${
                  filter === 'all'
                    ? 'bg-blue-100 text-blue-700'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                All
              </button>
              <button
                onClick={() => setFilter('unread')}
                className={`px-4 py-2 rounded-lg font-medium text-sm flex items-center gap-1 ${
                  filter === 'unread'
                    ? 'bg-blue-100 text-blue-700'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                Unread
                {unreadCount > 0 && (
                  <span className="w-5 h-5 bg-red-500 text-white text-xs rounded-full flex items-center justify-center">
                    {unreadCount}
                  </span>
                )}
              </button>
            </div>

            {/* Bulk Actions */}
            <div className="flex gap-2">
              {unreadCount > 0 && (
                <button
                  onClick={markAllAsRead}
                  className="px-3 py-2 text-sm text-gray-600 hover:text-gray-800 flex items-center gap-1"
                >
                  <CheckCheck className="w-4 h-4" /> Mark all read
                </button>
              )}
              {notifications.length > 0 && (
                <button
                  onClick={() => setShowClearConfirm(true)}
                  className="px-3 py-2 text-sm text-red-600 hover:text-red-700 flex items-center gap-1"
                >
                  <Trash2 className="w-4 h-4" /> Clear all
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Notifications List */}
      <div className="max-w-2xl mx-auto px-4 py-6">
        <div className="space-y-3">
          {filteredNotifications.map(renderNotification)}
        </div>

        {/* Empty State */}
        {filteredNotifications.length === 0 && (
          <div className="text-center py-12">
            <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              {filter === 'unread' ? (
                <CheckCheck className="w-8 h-8 text-gray-400" />
              ) : (
                <BellOff className="w-8 h-8 text-gray-400" />
              )}
            </div>
            <h3 className="font-medium text-gray-900 mb-1">
              {filter === 'unread' ? 'All caught up!' : 'No notifications'}
            </h3>
            <p className="text-gray-500 text-sm">
              {filter === 'unread'
                ? 'You\'ve read all your notifications'
                : 'You\'ll see updates about your budgets, goals, and bills here'}
            </p>
          </div>
        )}
      </div>

      {/* Settings Modal */}
      {showSettings && renderSettings()}

      {/* Clear All Confirmation Modal */}
      {showClearConfirm && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 px-4">
          <div className="bg-white rounded-2xl p-6 max-w-sm w-full">
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Clear All Notifications?</h3>
            <p className="text-gray-500 mb-6">
              This will permanently delete all your notifications.
            </p>
            <div className="flex gap-3">
              <button
                onClick={() => setShowClearConfirm(false)}
                className="flex-1 py-2 border border-gray-300 rounded-lg hover:bg-gray-50"
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  clearAll();
                  setShowClearConfirm(false);
                }}
                className="flex-1 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700"
              >
                Clear All
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
