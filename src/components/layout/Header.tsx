import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Menu, Search, Bell, X, User, Settings as SettingsIcon } from 'lucide-react';
import { Button } from '../common/Button';
import { useNotificationStore } from '@/store/notificationStore';
import { useAuthStore } from '@/store/authStore';

interface HeaderProps {
  onMenuClick?: () => void;
  showMenuButton?: boolean;
}

export function Header({ onMenuClick, showMenuButton = false }: HeaderProps) {
  const [showSearch, setShowSearch] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const navigate = useNavigate();
  const unreadCount = useNotificationStore((state) => state.getUnreadCount());
  const user = useAuthStore((state) => state.user);

  const handleSearch = () => {
    if (searchQuery.trim()) {
      navigate(`/transactions?search=${encodeURIComponent(searchQuery)}`);
      setShowSearch(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSearch();
    }
  };

  return (
    <header className="sticky top-0 h-16 bg-white border-b border-gray-200 z-20">
      <div className="h-full px-4 lg:px-6 flex items-center justify-between gap-4">
        {/* Left Section */}
        <div className="flex items-center gap-3">
          {showMenuButton && (
            <Button
              variant="ghost"
              size="icon"
              onClick={onMenuClick}
              className="lg:hidden"
              aria-label="Toggle menu"
            >
              <Menu className="w-5 h-5" />
            </Button>
          )}

          {/* Mobile Logo - only show when no search */}
          {!showSearch && (
            <Link to="/" className="flex items-center gap-2 lg:hidden">
              <span className="text-xl">💰</span>
              <span className="font-bold text-gray-900">ExpenseTracker</span>
            </Link>
          )}
        </div>

        {/* Search Bar - Desktop */}
        <div className="hidden lg:flex flex-1 max-w-md">
          <div className="relative w-full">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search transactions..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onKeyPress={handleKeyPress}
              className="w-full pl-10 pr-4 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all"
            />
          </div>
        </div>

        {/* Search Bar - Mobile (Expanded) */}
        {showSearch && (
          <div className="flex-1 lg:hidden animate-fade-in">
            <div className="relative w-full">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onKeyPress={handleKeyPress}
                autoFocus
                className="w-full pl-10 pr-4 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              />
            </div>
          </div>
        )}

        {/* Right Section */}
        <div className="flex items-center gap-2">
          {/* Mobile Search Toggle */}
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setShowSearch(!showSearch)}
            className="lg:hidden"
            aria-label={showSearch ? 'Close search' : 'Open search'}
          >
            {showSearch ? (
              <X className="w-5 h-5" />
            ) : (
              <Search className="w-5 h-5" />
            )}
          </Button>

          {/* Notifications */}
          <Button
            variant="ghost"
            size="icon"
            className="relative"
            aria-label="Notifications"
            onClick={() => navigate('/notifications')}
          >
            <Bell className="w-5 h-5" />
            {/* Notification badge */}
            {unreadCount > 0 && (
              <span className="absolute top-1 right-1 w-4 h-4 bg-danger-500 rounded-full text-white text-xs flex items-center justify-center">
                {unreadCount > 9 ? '9+' : unreadCount}
              </span>
            )}
          </Button>



          {/* Settings - Desktop */}
          <Button
            variant="ghost"
            size="icon"
            className="hidden lg:flex"
            aria-label="Settings"
            onClick={() => navigate('/settings')}
          >
            <SettingsIcon className="w-5 h-5 text-gray-500 hover:text-gray-900" />
          </Button>

          {/* User Menu */}
          <Button
            variant="ghost"
            size="icon"
            className="hidden lg:flex"
            aria-label="User menu"
            onClick={() => navigate('/profile')}
          >
            <div className="w-8 h-8 bg-primary-100 rounded-full flex items-center justify-center">
              {user?.avatar ? (
                <span className="text-lg">{user.avatar}</span>
              ) : (
                <User className="w-4 h-4 text-primary-600" />
              )}
            </div>
          </Button>
        </div>
      </div>
    </header >
  );
}
