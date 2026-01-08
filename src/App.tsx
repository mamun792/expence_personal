import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import { lazy, Suspense, useEffect } from 'react';
import { AppLayout } from '@/components/layout';
import { PageLoader } from '@/components/common/Spinner';
import { useUIStore } from '@/store/uiStore';

// Lazy load pages for better performance
const Dashboard = lazy(() => import('@/pages/Dashboard'));
const Transactions = lazy(() => import('@/pages/Transactions'));
const AddTransaction = lazy(() => import('@/pages/AddTransaction'));
const Budget = lazy(() => import('@/pages/Budget'));
const Goals = lazy(() => import('@/pages/Goals'));
const Reports = lazy(() => import('@/pages/Reports'));
const Settings = lazy(() => import('@/pages/Settings'));
const Profile = lazy(() => import('@/pages/Profile'));
const Categories = lazy(() => import('@/pages/Categories'));
const RecurringExpenses = lazy(() => import('@/pages/RecurringExpenses'));
const Notifications = lazy(() => import('@/pages/Notifications'));
const Export = lazy(() => import('@/pages/Export'));
const CalendarView = lazy(() => import('@/pages/CalendarView'));
const Tags = lazy(() => import('@/pages/Tags'));
const Onboarding = lazy(() => import('@/pages/Onboarding'));
const ScanReceipt = lazy(() => import('@/pages/ScanReceipt'));
const ReviewTransactions = lazy(() => import('@/pages/transactions/ReviewTransactions'));
const BillReminders = lazy(() => import('@/pages/BillReminders'));
const AddBill = lazy(() => import('@/pages/AddBill'));

// Automation Settings Pages
const SettingsAutomation = lazy(() => import('@/pages/settings/SettingsAutomation'));
const SMSAutoCaptureSettings = lazy(() => import('@/pages/settings/SMSAutoCaptureSettings'));
const AutoCategorizationSettings = lazy(() => import('@/pages/settings/AutoCategorizationSettings'));
const SalaryDetectionSettings = lazy(() => import('@/pages/settings/SalaryDetectionSettings'));
const BankAccountsSettings = lazy(() => import('@/pages/settings/BankAccountsSettings'));
const ConnectBank = lazy(() => import('@/pages/settings/ConnectBank'));

// Auth pages
const Login = lazy(() => import('@/pages/auth/Login'));
const Register = lazy(() => import('@/pages/auth/Register'));
const ForgotPassword = lazy(() => import('@/pages/auth/ForgotPassword'));

// Wrapper for lazy loaded components
const LazyPage = ({ children }: { children: React.ReactNode }) => (
  <Suspense fallback={<PageLoader />}>{children}</Suspense>
);

// Router configuration
const router = createBrowserRouter([
  {
    path: '/',
    element: <AppLayout />,
    children: [
      {
        index: true,
        element: (
          <LazyPage>
            <Dashboard />
          </LazyPage>
        ),
      },
      {
        path: 'transactions',
        element: (
          <LazyPage>
            <Transactions />
          </LazyPage>
        ),
      },
      {
        path: 'add',
        element: (
          <LazyPage>
            <AddTransaction />
          </LazyPage>
        ),
      },
      {
        path: 'edit/:id',
        element: (
          <LazyPage>
            <AddTransaction />
          </LazyPage>
        ),
      },
      {
        path: 'income',
        element: (
          <LazyPage>
            <Transactions />
          </LazyPage>
        ),
      },
      {
        path: 'budget',
        element: (
          <LazyPage>
            <Budget />
          </LazyPage>
        ),
      },
      {
        path: 'goals',
        element: (
          <LazyPage>
            <Goals />
          </LazyPage>
        ),
      },
      {
        path: 'reports',
        element: (
          <LazyPage>
            <Reports />
          </LazyPage>
        ),
      },
      {
        path: 'settings',
        children: [
          {
            index: true,
            element: (
              <LazyPage>
                <Settings />
              </LazyPage>
            ),
          },
          {
            path: 'automation',
            children: [
              {
                index: true,
                element: (
                  <LazyPage>
                    <SettingsAutomation />
                  </LazyPage>
                ),
              },
              {
                path: 'sms',
                element: (
                  <LazyPage>
                    <SMSAutoCaptureSettings />
                  </LazyPage>
                ),
              },
              {
                path: 'categorization',
                element: (
                  <LazyPage>
                    <AutoCategorizationSettings />
                  </LazyPage>
                ),
              },
              {
                path: 'salary',
                element: (
                  <LazyPage>
                    <SalaryDetectionSettings />
                  </LazyPage>
                ),
              },
            ],
          },
          {
            path: 'banks',
            children: [
              {
                index: true,
                element: (
                  <LazyPage>
                    <BankAccountsSettings />
                  </LazyPage>
                ),
              },
              {
                path: 'connect',
                element: (
                  <LazyPage>
                    <ConnectBank />
                  </LazyPage>
                ),
              },
            ],
          },
        ],
        // Keep old direct settings route access as redirect or handle in index if needed
        // but since we nested it, the path 'settings' now has children.
        // We moved the original <Settings /> to be the index of /settings
      },
      {
        path: 'scan',
        element: (
          <LazyPage>
            <ScanReceipt />
          </LazyPage>
        ),
      },
      {
        path: 'profile',
        element: (
          <LazyPage>
            <Profile />
          </LazyPage>
        ),
      },
      {
        path: 'categories',
        element: (
          <LazyPage>
            <Categories />
          </LazyPage>
        ),
      },
      {
        path: 'recurring',
        element: (
          <LazyPage>
            <RecurringExpenses />
          </LazyPage>
        ),
      },
      {
        path: 'transactions/review',
        element: (
          <LazyPage>
            <ReviewTransactions />
          </LazyPage>
        ),
      },
      {
        path: 'bills',
        element: (
          <LazyPage>
            <BillReminders />
          </LazyPage>
        ),
      },
      {
        path: 'bills/add',
        element: (
          <LazyPage>
            <AddBill />
          </LazyPage>
        ),
      },
      {
        path: 'notifications',
        element: (
          <LazyPage>
            <Notifications />
          </LazyPage>
        ),
      },
      {
        path: 'export',
        element: (
          <LazyPage>
            <Export />
          </LazyPage>
        ),
      },
      {
        path: 'calendar',
        element: (
          <LazyPage>
            <CalendarView />
          </LazyPage>
        ),
      },
      {
        path: 'tags',
        element: (
          <LazyPage>
            <Tags />
          </LazyPage>
        ),
      },
    ],
  },
  // Auth routes (outside of AppLayout)
  {
    path: '/login',
    element: (
      <LazyPage>
        <Login />
      </LazyPage>
    ),
  },
  {
    path: '/register',
    element: (
      <LazyPage>
        <Register />
      </LazyPage>
    ),
  },
  {
    path: '/forgot-password',
    element: (
      <LazyPage>
        <ForgotPassword />
      </LazyPage>
    ),
  },
  {
    path: '/onboarding',
    element: (
      <LazyPage>
        <Onboarding />
      </LazyPage>
    ),
  },
  // Automation Routes

]);

export function App() {
  const { theme } = useUIStore();

  useEffect(() => {
    // Apply saved theme on app initialization
    const htmlElement = document.documentElement;
    const bodyElement = document.body;

    if (theme === 'dark') {
      htmlElement.classList.add('dark');
      bodyElement.classList.add('dark');
    } else if (theme === 'light') {
      htmlElement.classList.remove('dark');
      bodyElement.classList.remove('dark');
    } else {
      // System preference
      if (window.matchMedia('(prefers-color-scheme: dark)').matches) {
        htmlElement.classList.add('dark');
        bodyElement.classList.add('dark');
      } else {
        htmlElement.classList.remove('dark');
        bodyElement.classList.remove('dark');
      }
    }
  }, [theme]);

  return <RouterProvider router={router} />;
}

export default App;
