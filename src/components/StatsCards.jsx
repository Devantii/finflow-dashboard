import { TrendingUp, TrendingDown, Wallet, PiggyBank } from 'lucide-react';
import clsx from 'clsx';
import useStore from '../store/useStore';
import {
  calcTotalIncome,
  calcTotalExpenses,
  calcNetBalance,
  calcSavingsRate,
  formatCurrency,
} from '../utils/helpers';

const StatCard = ({ icon: Icon, label, value, sub, trend, color, darkMode, delay }) => (
  <div className={clsx(
    'card card-hover p-5 flex flex-col gap-3 animate-slide-up opacity-0',
    delay
  )} style={{ animationFillMode: 'forwards' }}>
    <div className="flex items-start justify-between">
      <div className={clsx(
        'w-10 h-10 rounded-xl flex items-center justify-center',
        color
      )}>
        <Icon size={18} />
      </div>
      {trend !== undefined && (
        <span className={clsx(
          'text-xs font-medium px-2 py-1 rounded-lg',
          trend >= 0
            ? 'text-accent-green bg-accent-green/10'
            : 'text-accent-red bg-accent-red/10'
        )}>
          {trend >= 0 ? '+' : ''}{trend}%
        </span>
      )}
    </div>
    <div>
      <p className={clsx(
        'text-xs font-medium uppercase tracking-widest mb-1',
        darkMode ? 'text-slate-500' : 'text-slate-400'
      )}>
        {label}
      </p>
      <p className={clsx(
        'font-mono text-2xl font-semibold tracking-tight',
        darkMode ? 'text-white' : 'text-slate-900'
      )}>
        {value}
      </p>
      {sub && (
        <p className={clsx(
          'text-xs mt-1',
          darkMode ? 'text-slate-500' : 'text-slate-400'
        )}>
          {sub}
        </p>
      )}
    </div>
  </div>
);

export default function StatsCards() {
  const { transactions, darkMode } = useStore();

  const income = calcTotalIncome(transactions);
  const expenses = calcTotalExpenses(transactions);
  const balance = calcNetBalance(transactions);
  const savingsRate = calcSavingsRate(transactions);

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
      <StatCard
        icon={Wallet}
        label="Net Balance"
        value={formatCurrency(balance, true)}
        sub="Total available funds"
        color={darkMode ? 'bg-brand-500/15 text-brand-400' : 'bg-brand-50 text-brand-600'}
        darkMode={darkMode}
        delay="animate-stagger-1"
      />
      <StatCard
        icon={TrendingUp}
        label="Total Income"
        value={formatCurrency(income, true)}
        sub="All incoming funds"
        color={darkMode ? 'bg-accent-green/10 text-accent-green' : 'bg-green-50 text-green-600'}
        darkMode={darkMode}
        delay="animate-stagger-2"
      />
      <StatCard
        icon={TrendingDown}
        label="Total Expenses"
        value={formatCurrency(expenses, true)}
        sub="All outgoing funds"
        color={darkMode ? 'bg-accent-red/10 text-accent-red' : 'bg-red-50 text-red-600'}
        darkMode={darkMode}
        delay="animate-stagger-3"
      />
      <StatCard
        icon={PiggyBank}
        label="Savings Rate"
        value={`${savingsRate}%`}
        sub={savingsRate >= 20 ? '✓ Above target' : '↓ Below 20% target'}
        trend={savingsRate - 20}
        color={darkMode ? 'bg-accent-purple/10 text-accent-purple' : 'bg-purple-50 text-purple-600'}
        darkMode={darkMode}
        delay="animate-stagger-4"
      />
    </div>
  );
}
