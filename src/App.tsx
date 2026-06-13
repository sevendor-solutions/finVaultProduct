import { useEffect, useMemo, useState } from 'react';
import { AUTH_CREDENTIALS, AUTH_USER } from './constants/auth';
import {
  ACCOUNT_SUMMARY,
  BANK_CARD,
  BUDGET_CATEGORIES,
  QUICK_ACTIONS,
  SAVINGS_VAULTS,
  TRANSACTIONS,
} from './constants/mockData';
import type { SecuritySettings, UserSession } from './types/index';
import { SidebarNav } from './components/SidebarNav';
import { TopHeader } from './components/TopHeader';
import { Toast } from './components/Toast';
import AnalyticsScreen from './screens/AnalyticsScreen';
import DashboardScreen from './screens/DashboardScreen';
import LedgerScreen from './screens/LedgerScreen';
import LoginScreen from './screens/LoginScreen';
import SecurityScreen from './screens/SecurityScreen';

type ViewKey = 'dashboard' | 'ledger' | 'security' | 'analytics';

type ToastVariant = 'success' | 'error' | 'info';

const INITIAL_SETTINGS: SecuritySettings = {
  freezeCard: false,
  allowInternational: true,
  dailyAtmLimit: 450,
};

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [activeView, setActiveView] = useState<ViewKey>('dashboard');
  const [session, setSession] = useState<UserSession | null>(null);
  const [securitySettings, setSecuritySettings] = useState<SecuritySettings>(INITIAL_SETTINGS);
  const [toast, setToast] = useState<{ message: string; variant: ToastVariant } | null>(null);
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const timer = window.setInterval(() => setCurrentTime(new Date()), 1000);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    if (!toast) return;
    const timeout = window.setTimeout(() => setToast(null), 4200);
    return () => window.clearTimeout(timeout);
  }, [toast]);

  const handleLogin = (email: string, password: string) => {
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email)) {
      return 'Enter a valid email address.';
    }
    if (email !== AUTH_CREDENTIALS.email || password !== AUTH_CREDENTIALS.password) {
      return 'Credentials do not match our secure records.';
    }

    setSession(AUTH_USER);
    setIsAuthenticated(true);
    setToast({ message: 'Welcome back, premium member.', variant: 'success' });
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setSession(null);
    setActiveView('dashboard');
    setToast({ message: 'You have signed out successfully.', variant: 'info' });
  };

  const currentDate = useMemo(
    () => currentTime.toLocaleDateString('en-US', { weekday: 'long', month: 'short', day: 'numeric' }),
    [currentTime],
  );

  const currentClock = useMemo(
    () => currentTime.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit', second: '2-digit' }),
    [currentTime],
  );

  return (
    <div className="min-h-screen bg-[#0b132b] text-slate-100">
      {toast ? <Toast message={toast.message} variant={toast.variant} onClose={() => setToast(null)} /> : null}
      {isAuthenticated ? (
        <div className="relative flex min-h-screen overflow-hidden">
          <SidebarNav active={activeView} onNavigate={setActiveView} onLogout={handleLogout} />
          <main className="flex-1 px-4 pb-44 pt-8 lg:px-10 lg:pb-10">
            <div className="mx-auto w-full max-w-[1600px]">
              <TopHeader currentTime={currentClock} currentDate={currentDate} session={session ?? AUTH_USER} />
              <div className="glass-panel border border-white/10 p-6 shadow-2xl shadow-slate-950/30 lg:p-8">
                {activeView === 'dashboard' && (
                  <DashboardScreen summary={ACCOUNT_SUMMARY} card={BANK_CARD} quickActions={QUICK_ACTIONS} />
                )}
                {activeView === 'ledger' && <LedgerScreen transactions={TRANSACTIONS} />}
                {activeView === 'security' && (
                  <SecurityScreen settings={securitySettings} onUpdateSettings={setSecuritySettings} />
                )}
                {activeView === 'analytics' && <AnalyticsScreen budgets={BUDGET_CATEGORIES} savings={SAVINGS_VAULTS} />}
              </div>
            </div>
          </main>
        </div>
      ) : (
        <LoginScreen onLogin={handleLogin} />
      )}
    </div>
  );
}

export default App;
