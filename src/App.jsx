import { useEffect } from 'react';
import clsx from 'clsx';
import useStore from './store/useStore';
import Header from './components/Header';
import StatsCards from './components/StatsCards';
import TransactionList from './components/TransactionList';
import InsightsPanel from './components/InsightsPanel';
import TransactionModal from './components/TransactionModal';

export default function App() {
  const { darkMode } = useStore();

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
      document.documentElement.classList.remove('light');
      document.body.style.background = '#080b14';
      document.body.style.color = '#e2e8f0';
    } else {
      document.documentElement.classList.remove('dark');
      document.documentElement.classList.add('light');
      document.body.style.background = '#f8fafc';
      document.body.style.color = '#1e293b';
    }
  }, [darkMode]);

  return (
    <div className={clsx(
      'min-h-screen transition-colors duration-300',
      darkMode ? 'bg-surface-950 text-slate-200' : 'bg-slate-50 text-slate-800'
    )}>
      <Header />

      <main className="max-w-[1400px] mx-auto px-4 sm:px-6 py-6 flex flex-col gap-6">
        {/* Stats Row */}
        <StatsCards />

        {/* Main Content: Transactions + Insights */}
        <div className="grid grid-cols-1 xl:grid-cols-[1fr_380px] gap-6 items-start">
          <TransactionList />
          <InsightsPanel />
        </div>
      </main>

      {/* Modal */}
      <TransactionModal />
    </div>
  );
}
