import { useState, useEffect } from 'react';
import { Outlet, useNavigate, useLocation } from 'react-router-dom';
import { Sidebar } from './Sidebar';
import { BottomNavigation } from './BottomNavigation';
import { Header } from './Header';
import { FloatingActionButton } from './FloatingActionButton';
import { useMediaQuery } from '@/hooks/useMediaQuery';
import { cn } from '@/utils/cn';

export function AppLayout() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const isDesktop = useMediaQuery('(min-width: 1024px)');
  const navigate = useNavigate();
  const location = useLocation();

  // Check for onboarding completion
  useEffect(() => {
    const onboardingComplete = localStorage.getItem('onboarding_complete');
    const isOnOnboardingPage = location.pathname === '/onboarding';
    
    // Redirect to onboarding if not completed and not already there
    if (!onboardingComplete && !isOnOnboardingPage) {
      navigate('/onboarding', { replace: true });
    }
  }, [navigate, location.pathname]);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Desktop Sidebar */}
      {isDesktop && <Sidebar />}

      {/* Mobile Sidebar Overlay */}
      {!isDesktop && mobileMenuOpen && (
        <>
          <div
            className="fixed inset-0 bg-black/50 z-40 animate-fade-in"
            onClick={() => setMobileMenuOpen(false)}
          />
          <div className="fixed left-0 top-0 h-screen w-64 bg-white z-50 animate-slide-down">
            <Sidebar />
          </div>
        </>
      )}

      {/* Main Content Area */}
      <div
        className={cn(
          'flex flex-col min-h-screen transition-all duration-200',
          isDesktop && 'lg:ml-64'
        )}
      >
        {/* Header */}
        <Header
          showMenuButton={!isDesktop}
          onMenuClick={() => setMobileMenuOpen(true)}
        />

        {/* Page Content */}
        <main className="flex-1 p-4 lg:p-6 pb-24 lg:pb-6">
          <Outlet />
        </main>
      </div>

      {/* Floating Action Button */}
      <FloatingActionButton />

      {/* Mobile Bottom Navigation */}
      {!isDesktop && <BottomNavigation />}
    </div>
  );
}
