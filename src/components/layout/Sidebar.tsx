import { NavLink, useLocation } from 'react-router-dom';
import {
  Home,
  Wallet,
  PieChart,
  Target,
  Settings,
  Receipt,
  CreditCard,
  TrendingUp,
  Repeat,
  Bell,
  Download,
  Calendar,
  Tag,
  FolderOpen,
  User,
} from 'lucide-react';
import { cn } from '@/utils/cn';
import { useNotificationStore } from '@/store/notificationStore';

const mainNavItems = [
  { icon: Home, label: 'Dashboard', href: '/' },
  { icon: Wallet, label: 'Transactions', href: '/transactions' },
  { icon: Calendar, label: 'Calendar', href: '/calendar' },
  { icon: TrendingUp, label: 'Income', href: '/income' },
  { icon: CreditCard, label: 'Budget', href: '/budget' },
  { icon: PieChart, label: 'Reports', href: '/reports' },
  { icon: Target, label: 'Goals', href: '/goals' },
  { icon: Repeat, label: 'Recurring', href: '/recurring' },
  { icon: FolderOpen, label: 'Categories', href: '/categories' },
  { icon: Tag, label: 'Tags', href: '/tags' },
  { icon: Receipt, label: 'Scan Receipt', href: '/scan' },
];

const secondaryNavItems = [
  { icon: Download, label: 'Export Data', href: '/export' },
];

const bottomNavItems = [
  { icon: Bell, label: 'Notifications', href: '/notifications', badge: true },
  { icon: User, label: 'Profile', href: '/profile' },
  { icon: Settings, label: 'Settings', href: '/settings' },
];

export function Sidebar() {
  const location = useLocation();
  const unreadCount = useNotificationStore((state) => state.getUnreadCount());

  return (
    <aside className="fixed left-0 top-0 h-screen w-64 bg-white border-r border-gray-200 flex flex-col z-30">
      {/* Logo */}
      <div className="h-16 flex items-center px-6 border-b border-gray-200">
        <span className="text-2xl">💰</span>
        <span className="ml-2 text-xl font-bold text-gray-900">ExpenseTracker</span>
      </div>

      {/* Main Navigation */}
      <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
        {mainNavItems.map((item) => {
          const isActive = location.pathname === item.href || 
            (item.href !== '/' && location.pathname.startsWith(item.href));
          
          return (
            <NavLink
              key={item.href}
              to={item.href}
              className={cn(
                'flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-150',
                isActive
                  ? 'bg-primary-50 text-primary-600 font-medium'
                  : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
              )}
            >
              <item.icon className="w-5 h-5" />
              <span>{item.label}</span>
            </NavLink>
          );
        })}

        {/* Divider */}
        <div className="my-4 border-t border-gray-200" />

        {/* Secondary Navigation */}
        {secondaryNavItems.map((item) => {
          const isActive = location.pathname === item.href;
          
          return (
            <NavLink
              key={item.href}
              to={item.href}
              className={cn(
                'flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-150',
                isActive
                  ? 'bg-primary-50 text-primary-600 font-medium'
                  : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
              )}
            >
              <item.icon className="w-5 h-5" />
              <span>{item.label}</span>
            </NavLink>
          );
        })}
      </nav>

      {/* Bottom Navigation */}
      <div className="p-4 border-t border-gray-200 space-y-1">
        {bottomNavItems.map((item) => {
          const isActive = location.pathname === item.href;
          const showBadge = 'badge' in item && item.badge && unreadCount > 0;
          
          return (
            <NavLink
              key={item.href}
              to={item.href}
              className={cn(
                'flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-150',
                isActive
                  ? 'bg-primary-50 text-primary-600 font-medium'
                  : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
              )}
            >
              <item.icon className="w-5 h-5" />
              <span className="flex-1">{item.label}</span>
              {showBadge && (
                <span className="w-5 h-5 bg-red-500 text-white text-xs rounded-full flex items-center justify-center">
                  {unreadCount > 9 ? '9+' : unreadCount}
                </span>
              )}
            </NavLink>
          );
        })}
      </div>
    </aside>
  );
}
