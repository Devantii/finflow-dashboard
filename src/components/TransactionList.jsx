import { useState } from 'react';
import {
  Search, SlidersHorizontal, Plus, Pencil, Trash2,
  ArrowUpRight, ArrowDownLeft, Download, FileJson,
  ChevronDown, X
} from 'lucide-react';
import clsx from 'clsx';
import { format } from 'date-fns';
import useStore from '../store/useStore';
import { CATEGORIES, CATEGORY_ICONS } from '../data/mockData';
import { filterAndSort, formatCurrency, exportCSV, exportJSON } from '../utils/helpers';

const SORT_OPTIONS = [
  { value: 'date-desc', label: 'Newest First' },
  { value: 'date-asc', label: 'Oldest First' },
  { value: 'amount-desc', label: 'Amount: High → Low' },
  { value: 'amount-asc', label: 'Amount: Low → High' },
  { value: 'category', label: 'Category A–Z' },
];

export default function TransactionList() {
  const {
    transactions, role, darkMode,
    search, setSearch,
    sortBy, setSortBy,
    filterCategory, setFilterCategory,
    openModal, deleteTransaction,
  } = useStore();

  const [exportOpen, setExportOpen] = useState(false);
  const [deleteConfirm, setDeleteConfirm] = useState(null);

  const filtered = filterAndSort(transactions, { search, category: filterCategory, sortBy });

  const handleDelete = (id) => {
    if (deleteConfirm === id) {
      deleteTransaction(id);
      setDeleteConfirm(null);
    } else {
      setDeleteConfirm(id);
      setTimeout(() => setDeleteConfirm(null), 3000);
    }
  };

  return (
    <div className={clsx('card flex flex-col gap-0 overflow-hidden animate-fade-in')}>
      {/* Toolbar */}
      <div className={clsx(
        'p-4 border-b flex flex-col gap-3',
        darkMode ? 'border-surface-600/40' : 'border-slate-100'
      )}>
        {/* Top Row */}
        <div className="flex items-center gap-3 flex-wrap">
          {/* Search */}
          <div className="relative flex-1 min-w-[200px]">
            <Search size={15} className={clsx(
              'absolute left-3 top-1/2 -translate-y-1/2',
              darkMode ? 'text-slate-500' : 'text-slate-400'
            )} />
            <input
              type="text"
              placeholder="Search transactions..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className={clsx('input-field pl-9', !darkMode && 'light')}
            />
            {search && (
              <button
                onClick={() => setSearch('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-200 transition-colors"
              >
                <X size={14} />
              </button>
            )}
          </div>

          {/* Sort */}
          <div className="relative">
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className={clsx('input-field pr-8 appearance-none cursor-pointer w-auto', !darkMode && 'light')}
            >
              {SORT_OPTIONS.map((o) => (
                <option key={o.value} value={o.value}>{o.label}</option>
              ))}
            </select>
            <SlidersHorizontal size={13} className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400" />
          </div>

          {/* Actions */}
          <div className="flex items-center gap-2 ml-auto">
            {/* Export */}
            <div className="relative">
              <button
                onClick={() => setExportOpen(!exportOpen)}
                className="btn-secondary flex items-center gap-2"
              >
                <Download size={14} />
                <span className="hidden sm:inline">Export</span>
                <ChevronDown size={12} />
              </button>
              {exportOpen && (
                <>
                  <div className="fixed inset-0 z-30" onClick={() => setExportOpen(false)} />
                  <div className={clsx(
                    'absolute right-0 top-full mt-2 w-44 rounded-xl border shadow-xl overflow-hidden animate-slide-down z-40',
                    darkMode ? 'bg-surface-800 border-surface-600/60' : 'bg-white border-slate-200'
                  )}>
                    <button
                      onClick={() => { exportCSV(filtered); setExportOpen(false); }}
                      className={clsx(
                        'w-full flex items-center gap-3 px-4 py-3 text-sm text-left transition-colors',
                        darkMode ? 'text-slate-300 hover:bg-surface-700' : 'text-slate-700 hover:bg-slate-50'
                      )}
                    >
                      <Download size={14} className="text-accent-green" />
                      Export as CSV
                    </button>
                    <button
                      onClick={() => { exportJSON(filtered); setExportOpen(false); }}
                      className={clsx(
                        'w-full flex items-center gap-3 px-4 py-3 text-sm text-left transition-colors',
                        darkMode ? 'text-slate-300 hover:bg-surface-700' : 'text-slate-700 hover:bg-slate-50'
                      )}
                    >
                      <FileJson size={14} className="text-accent-blue" />
                      Export as JSON
                    </button>
                  </div>
                </>
              )}
            </div>

            {/* Add (Admin only) */}
            {role === 'Admin' && (
              <button
                onClick={() => openModal()}
                className="btn-primary flex items-center gap-2"
              >
                <Plus size={15} />
                <span className="hidden sm:inline">Add Transaction</span>
                <span className="sm:hidden">Add</span>
              </button>
            )}
          </div>
        </div>

        {/* Category Filters */}
        <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-hide">
          {['All', ...CATEGORIES].map((cat) => (
            <button
              key={cat}
              onClick={() => setFilterCategory(cat)}
              className={clsx(
                'flex-shrink-0 rounded-lg px-3 py-1.5 text-xs font-medium transition-all duration-150',
                filterCategory === cat
                  ? 'bg-brand-500 text-white shadow-glow'
                  : darkMode
                    ? 'bg-surface-700 text-slate-400 hover:bg-surface-600 hover:text-slate-200'
                    : 'bg-slate-100 text-slate-500 hover:bg-slate-200 hover:text-slate-700'
              )}
            >
              {cat === 'All' ? '✦ All' : `${CATEGORY_ICONS[cat]} ${cat}`}
            </button>
          ))}
        </div>
      </div>

      {/* Results count */}
      <div className={clsx(
        'px-4 py-2 text-xs border-b',
        darkMode ? 'text-slate-500 border-surface-700/40' : 'text-slate-400 border-slate-100'
      )}>
        Showing <span className={darkMode ? 'text-slate-300' : 'text-slate-600'}>{filtered.length}</span> of {transactions.length} transactions
      </div>

      {/* Transaction Rows */}
      <div className="overflow-y-auto max-h-[560px]">
        {filtered.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-16 gap-3">
            <div className="text-4xl">🔍</div>
            <p className={clsx(
              'font-medium',
              darkMode ? 'text-slate-400' : 'text-slate-500'
            )}>
              {search || filterCategory !== 'All' ? 'No transactions match your filters' : 'No transactions yet'}
            </p>
            {(search || filterCategory !== 'All') && (
              <button
                onClick={() => { setSearch(''); setFilterCategory('All'); }}
                className="btn-secondary text-xs px-3 py-1.5"
              >
                Clear filters
              </button>
            )}
          </div>
        ) : (
          <div>
            {filtered.map((tx, i) => (
              <TransactionRow
                key={tx.id}
                tx={tx}
                role={role}
                darkMode={darkMode}
                onEdit={() => openModal(tx)}
                onDelete={() => handleDelete(tx.id)}
                deleteConfirm={deleteConfirm === tx.id}
                index={i}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

function TransactionRow({ tx, role, darkMode, onEdit, onDelete, deleteConfirm, index }) {
  const isIncome = tx.type === 'income';

  return (
    <div
      className={clsx(
        'flex items-center gap-4 px-4 py-3.5 border-b transition-all duration-150 group',
        darkMode
          ? 'border-surface-700/40 hover:bg-surface-700/30'
          : 'border-slate-50 hover:bg-slate-50',
        index < 10 && 'animate-fade-in opacity-0'
      )}
      style={index < 10 ? { animationDelay: `${index * 30}ms`, animationFillMode: 'forwards' } : {}}
    >
      {/* Icon */}
      <div className={clsx(
        'w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 text-base',
        isIncome
          ? darkMode ? 'bg-accent-green/10' : 'bg-green-50'
          : darkMode ? 'bg-accent-red/10' : 'bg-red-50'
      )}>
        {CATEGORY_ICONS[tx.category] || '📦'}
      </div>

      {/* Info */}
      <div className="flex-1 min-w-0">
        <p className={clsx(
          'text-sm font-medium truncate',
          darkMode ? 'text-slate-200' : 'text-slate-800'
        )}>
          {tx.title}
        </p>
        <div className="flex items-center gap-2 mt-0.5">
          <span className={clsx(
            'text-xs',
            darkMode ? 'text-slate-500' : 'text-slate-400'
          )}>
            {format(new Date(tx.date), 'dd MMM yyyy')}
          </span>
          <span className={clsx(
            'w-1 h-1 rounded-full',
            darkMode ? 'bg-slate-600' : 'bg-slate-300'
          )} />
          <span className={clsx(
            'badge text-[10px]',
            darkMode ? 'bg-surface-600 text-slate-400' : 'bg-slate-100 text-slate-500'
          )}>
            {tx.category}
          </span>
        </div>
      </div>

      {/* Amount */}
      <div className="flex items-center gap-3">
        <div className="text-right">
          <p className={clsx(
            'font-mono font-semibold text-sm flex items-center gap-1',
            isIncome ? 'text-accent-green' : 'text-accent-red'
          )}>
            {isIncome
              ? <ArrowDownLeft size={13} />
              : <ArrowUpRight size={13} />
            }
            {formatCurrency(tx.amount)}
          </p>
          <p className={clsx(
            'text-[10px] uppercase tracking-wide mt-0.5',
            isIncome
              ? 'text-accent-green/60'
              : 'text-accent-red/60'
          )}>
            {tx.type}
          </p>
        </div>

        {/* Actions (Admin only) */}
        {role === 'Admin' && (
          <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity duration-150">
            <button
              onClick={onEdit}
              className={clsx(
                'w-7 h-7 rounded-lg flex items-center justify-center transition-colors',
                darkMode
                  ? 'text-slate-500 hover:text-brand-400 hover:bg-brand-500/10'
                  : 'text-slate-400 hover:text-brand-600 hover:bg-brand-50'
              )}
              title="Edit"
            >
              <Pencil size={13} />
            </button>
            <button
              onClick={onDelete}
              className={clsx(
                'w-7 h-7 rounded-lg flex items-center justify-center transition-all',
                deleteConfirm
                  ? 'bg-red-500 text-white scale-105'
                  : darkMode
                    ? 'text-slate-500 hover:text-accent-red hover:bg-accent-red/10'
                    : 'text-slate-400 hover:text-red-500 hover:bg-red-50'
              )}
              title={deleteConfirm ? 'Click again to confirm' : 'Delete'}
            >
              <Trash2 size={13} />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
