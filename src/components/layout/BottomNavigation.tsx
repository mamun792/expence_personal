import { NavLink, useLocation } from 'react-router-dom';
import { Home, Wallet, PieChart, CreditCard, MoreHorizontal } from 'lucide-react';
import { cn } from '@/utils/cn';
import { useState } from 'react';
import { useNotificationStore } from '@/store/notificationStore';

const mainNavItems = [
  { icon: Home, label: 'Home', href: '/' },
  { icon: Wallet, label: 'Transactions', href: '/transactions' },
  { icon: CreditCard, label: 'Budget', href: '/budget' },
  { icon: PieChart, label: 'Reports', href: '/reports' },
];

const moreNavItems = [
  { label: 'Calendar', href: '/calendar' },
  { label: 'Goals', href: '/goals' },
  { label: 'Recurring', href: '/recurring' },
  { label: 'Categories', href: '/categories' },
  { label: 'Tags', href: '/tags' },
  { label: 'Export', href: '/export' },
  { label: 'Notifications', href: '/notifications' },
  { label: 'Profile', href: '/profile' },
  { label: 'Settings', href: '/settings' },
];

export function BottomNavigation() {
  const location = useLocation();
  const [showMore, setShowMore] = useState(false);
  const unreadCount = useNotificationStore((state) => state.getUnreadCount());

  return (
    <>
      {/* More Menu Overlay */}
      {showMore && (
        <div
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={() => setShowMore(false)}
        />
      )}

      {/* More Menu */}
      {showMore && (
        <div className="fixed bottom-16 left-4 right-4 bg-white rounded-2xl shadow-xl border border-gray-200 z-50 lg:hidden p-2">
          <div className="grid grid-cols-3 gap-1">
            {moreNavItems.map((item) => {
              const isActive = location.pathname === item.href;
              const isNotifications = item.href === '/notifications';

              return (
                <NavLink
                  key={item.href}
                  to={item.href}
                  onClick={() => setShowMore(false)}
                  className={cn(
                    'flex items-center justify-center py-3 px-2 rounded-xl text-sm transition-colors relative',
                    isActive
                      ? 'bg-primary-50 text-primary-600 font-medium'
                      : 'text-gray-600 hover:bg-gray-50'
                  )}
                >
                  {item.label}
                  {isNotifications && unreadCount > 0 && (
                    <span className="absolute top-1 right-1 w-4 h-4 bg-red-500 text-white text-xs rounded-full flex items-center justify-center">
                      {unreadCount > 9 ? '9+' : unreadCount}
                    </span>
                  )}
                </NavLink>
              );
            })}
          </div>
        </div>
      )}

      {/* Bottom Navigation Bar */}
      <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 px-2 py-1 z-30 lg:hidden">
        <div className="flex items-center justify-around">
          {mainNavItems.map((item) => {
            const isActive =
              location.pathname === item.href ||
              (item.href !== '/' && location.pathname.startsWith(item.href));

            return (
              <NavLink
                key={item.href}
                to={item.href}
                className={cn(
                  'flex flex-col items-center py-2 px-3 min-w-[64px] transition-colors duration-150',
                  isActive ? 'text-primary-600' : 'text-gray-500 hover:text-gray-700'
                )}
              >
                <item.icon className={cn('w-6 h-6', isActive && 'stroke-[2.5]')} />
                <span className={cn('text-xs mt-1', isActive && 'font-medium')}>
                  {item.label}
                </span>
              </NavLink>
            );
          })}

          {/* More Button */}
          <button
            onClick={() => setShowMore(!showMore)}
            className={cn(
              'flex flex-col items-center py-2 px-3 min-w-[64px] transition-colors duration-150 relative',
              showMore ? 'text-primary-600' : 'text-gray-500 hover:text-gray-700'
            )}
          >
            <MoreHorizontal className={cn('w-6 h-6', showMore && 'stroke-[2.5]')} />
            <span className={cn('text-xs mt-1', showMore && 'font-medium')}>More</span>
            {unreadCount > 0 && (
              <span className="absolute top-1 right-2 w-4 h-4 bg-red-500 text-white text-xs rounded-full flex items-center justify-center">
                {unreadCount > 9 ? '9+' : unreadCount}
              </span>
            )}
          </button>
        </div>
      </nav>
    </>
  );
}
