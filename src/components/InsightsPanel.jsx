import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, Legend
} from 'recharts';
import { TrendingUp, TrendingDown, Lightbulb, AlertTriangle, CheckCircle, Info } from 'lucide-react';
import clsx from 'clsx';
import useStore from '../store/useStore';
import {
  calcMonthlyComparison,
  calcSpendingByCategory,
  buildMonthlyChartData,
  generateInsights,
  formatCurrency,
} from '../utils/helpers';
import { CATEGORY_ICONS } from '../data/mockData';

const CustomTooltip = ({ active, payload, darkMode }) => {
  if (!active || !payload?.length) return null;
  return (
    <div className={clsx(
      'rounded-xl border px-3 py-2 shadow-xl text-xs',
      darkMode ? 'bg-surface-800 border-surface-600/60 text-slate-200' : 'bg-white border-slate-200 text-slate-700'
    )}>
      {payload.map((p) => (
        <div key={p.name} className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full" style={{ background: p.color }} />
          <span>{p.name}: {formatCurrency(p.value, true)}</span>
        </div>
      ))}
    </div>
  );
};

const InsightCard = ({ insight, darkMode }) => {
  const icons = {
    warning: <AlertTriangle size={14} className="text-accent-yellow flex-shrink-0 mt-0.5" />,
    success: <CheckCircle size={14} className="text-accent-green flex-shrink-0 mt-0.5" />,
    info: <Info size={14} className="text-accent-blue flex-shrink-0 mt-0.5" />,
  };
  const colors = {
    warning: darkMode ? 'border-accent-yellow/20 bg-accent-yellow/5' : 'border-yellow-200 bg-yellow-50',
    success: darkMode ? 'border-accent-green/20 bg-accent-green/5' : 'border-green-200 bg-green-50',
    info: darkMode ? 'border-accent-blue/20 bg-accent-blue/5' : 'border-blue-200 bg-blue-50',
  };

  return (
    <div className={clsx(
      'flex gap-2.5 rounded-xl border p-3',
      colors[insight.type]
    )}>
      {icons[insight.type]}
      <p className={clsx(
        'text-xs leading-relaxed',
        darkMode ? 'text-slate-300' : 'text-slate-600'
      )}>
        {insight.text}
      </p>
    </div>
  );
};

export default function InsightsPanel() {
  const { transactions, darkMode } = useStore();

  const comparison = calcMonthlyComparison(transactions);
  const categoryData = calcSpendingByCategory(transactions).slice(0, 6);
  const monthlyData = buildMonthlyChartData(transactions);
  const insights = generateInsights(transactions);

  const axisColor = darkMode ? '#475569' : '#94a3b8';
  const gridColor = darkMode ? '#1c2540' : '#f1f5f9';

  return (
    <div className="flex flex-col gap-4">
      {/* Smart Insights */}
      <div className={clsx('card p-5 animate-slide-up opacity-0 animate-stagger-2')} style={{ animationFillMode: 'forwards' }}>
        <div className="flex items-center gap-2 mb-4">
          <Lightbulb size={16} className="text-accent-yellow" />
          <h3 className={clsx('font-semibold text-sm', darkMode ? 'text-white' : 'text-slate-900')}>
            Smart Insights
          </h3>
        </div>
        <div className="flex flex-col gap-2">
          {insights.map((ins, i) => (
            <InsightCard key={i} insight={ins} darkMode={darkMode} />
          ))}
        </div>
      </div>

      {/* Monthly Comparison */}
      <div className={clsx('card p-5 animate-slide-up opacity-0 animate-stagger-3')} style={{ animationFillMode: 'forwards' }}>
        <h3 className={clsx('font-semibold text-sm mb-4', darkMode ? 'text-white' : 'text-slate-900')}>
          Monthly Comparison
        </h3>
        <div className="grid grid-cols-2 gap-3 mb-4">
          <CompStat
            label="This Month Income"
            value={formatCurrency(comparison.currentIncome, true)}
            change={comparison.incomeChange}
            type="income"
            darkMode={darkMode}
          />
          <CompStat
            label="This Month Spending"
            value={formatCurrency(comparison.currentExpenses, true)}
            change={comparison.expenseChange}
            type="expense"
            darkMode={darkMode}
          />
        </div>

        {/* Bar Chart */}
        <div className="h-44">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={monthlyData} barSize={12} barGap={3}>
              <XAxis
                dataKey="month"
                tick={{ fill: axisColor, fontSize: 11 }}
                axisLine={false}
                tickLine={false}
              />
              <YAxis
                tick={{ fill: axisColor, fontSize: 10 }}
                axisLine={false}
                tickLine={false}
                tickFormatter={(v) => formatCurrency(v, true)}
                width={50}
              />
              <Tooltip content={<CustomTooltip darkMode={darkMode} />} cursor={{ fill: darkMode ? '#ffffff08' : '#00000005' }} />
              <Bar dataKey="income" name="Income" fill="#10e8a4" radius={[4, 4, 0, 0]} opacity={0.8} />
              <Bar dataKey="expenses" name="Expenses" fill="#ff5572" radius={[4, 4, 0, 0]} opacity={0.8} />
            </BarChart>
          </ResponsiveContainer>
        </div>
        <div className="flex justify-center gap-4 mt-2">
          <LegendDot color="#10e8a4" label="Income" />
          <LegendDot color="#ff5572" label="Expenses" />
        </div>
      </div>

      {/* Category Breakdown */}
      <div className={clsx('card p-5 animate-slide-up opacity-0 animate-stagger-4')} style={{ animationFillMode: 'forwards' }}>
        <h3 className={clsx('font-semibold text-sm mb-4', darkMode ? 'text-white' : 'text-slate-900')}>
          Spending by Category
        </h3>

        {categoryData.length === 0 ? (
          <p className={clsx('text-xs text-center py-8', darkMode ? 'text-slate-500' : 'text-slate-400')}>
            No expense data available
          </p>
        ) : (
          <>
            {/* Pie Chart */}
            <div className="h-40">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={categoryData}
                    dataKey="amount"
                    nameKey="category"
                    cx="50%"
                    cy="50%"
                    innerRadius={40}
                    outerRadius={65}
                    paddingAngle={2}
                  >
                    {categoryData.map((entry, i) => (
                      <Cell key={i} fill={entry.color} strokeWidth={0} />
                    ))}
                  </Pie>
                  <Tooltip content={<CustomTooltip darkMode={darkMode} />} />
                </PieChart>
              </ResponsiveContainer>
            </div>

            {/* Category List */}
            <div className="flex flex-col gap-2 mt-3">
              {categoryData.map((cat) => {
                const total = categoryData.reduce((s, c) => s + c.amount, 0);
                const pct = total > 0 ? Math.round((cat.amount / total) * 100) : 0;
                return (
                  <div key={cat.category} className="flex items-center gap-3">
                    <span className="text-sm flex-shrink-0">{CATEGORY_ICONS[cat.category] || '📦'}</span>
                    <div className="flex-1 min-w-0">
                      <div className="flex justify-between items-center mb-1">
                        <span className={clsx('text-xs truncate', darkMode ? 'text-slate-400' : 'text-slate-600')}>
                          {cat.category}
                        </span>
                        <span className={clsx('text-xs font-mono ml-2 flex-shrink-0', darkMode ? 'text-slate-300' : 'text-slate-700')}>
                          {formatCurrency(cat.amount, true)}
                        </span>
                      </div>
                      <div className={clsx('h-1.5 rounded-full overflow-hidden', darkMode ? 'bg-surface-700' : 'bg-slate-100')}>
                        <div
                          className="h-full rounded-full transition-all duration-500"
                          style={{ width: `${pct}%`, background: cat.color }}
                        />
                      </div>
                    </div>
                    <span className={clsx('text-[10px] w-8 text-right flex-shrink-0', darkMode ? 'text-slate-500' : 'text-slate-400')}>
                      {pct}%
                    </span>
                  </div>
                );
              })}
            </div>
          </>
        )}
      </div>
    </div>
  );
}

function CompStat({ label, value, change, type, darkMode }) {
  const isPositive = change >= 0;
  const Icon = isPositive ? TrendingUp : TrendingDown;
  const isGood = (type === 'income' && isPositive) || (type === 'expense' && !isPositive);

  return (
    <div className={clsx(
      'rounded-xl p-3',
      darkMode ? 'bg-surface-700/50' : 'bg-slate-50'
    )}>
      <p className={clsx('text-[10px] uppercase tracking-wider mb-1', darkMode ? 'text-slate-500' : 'text-slate-400')}>
        {label}
      </p>
      <p className={clsx('font-mono font-semibold text-base', darkMode ? 'text-white' : 'text-slate-900')}>
        {value}
      </p>
      <div className={clsx(
        'flex items-center gap-1 mt-1 text-[10px] font-medium',
        isGood ? 'text-accent-green' : 'text-accent-red'
      )}>
        <Icon size={10} />
        <span>{isPositive ? '+' : ''}{change}% vs last month</span>
      </div>
    </div>
  );
}

function LegendDot({ color, label }) {
  return (
    <div className="flex items-center gap-1.5">
      <div className="w-2 h-2 rounded-full" style={{ background: color }} />
      <span className="text-xs text-slate-400">{label}</span>
    </div>
  );
}
