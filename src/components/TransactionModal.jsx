import { useState, useEffect } from 'react';
import { X, Check } from 'lucide-react';
import clsx from 'clsx';
import { format } from 'date-fns';
import useStore from '../store/useStore';
import { CATEGORIES } from '../data/mockData';

const FIELD = (label, key, type = 'text', placeholder = '') => ({ label, key, type, placeholder });

export default function TransactionModal() {
  const { isModalOpen, editingTransaction, darkMode, closeModal, addTransaction, updateTransaction } = useStore();

  const isEditing = !!editingTransaction;

  const defaultForm = {
    title: '',
    amount: '',
    category: 'Food & Dining',
    date: format(new Date(), 'yyyy-MM-dd'),
    type: 'expense',
  };

  const [form, setForm] = useState(defaultForm);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (editingTransaction) {
      setForm({
        title: editingTransaction.title,
        amount: String(editingTransaction.amount),
        category: editingTransaction.category,
        date: editingTransaction.date,
        type: editingTransaction.type,
      });
    } else {
      setForm(defaultForm);
    }
    setErrors({});
  }, [editingTransaction, isModalOpen]);

  if (!isModalOpen) return null;

  const validate = () => {
    const e = {};
    if (!form.title.trim()) e.title = 'Title is required';
    if (!form.amount || isNaN(Number(form.amount)) || Number(form.amount) <= 0)
      e.amount = 'Enter a valid positive amount';
    if (!form.date) e.date = 'Date is required';
    return e;
  };

  const handleSubmit = () => {
    const e = validate();
    if (Object.keys(e).length > 0) { setErrors(e); return; }

    const data = {
      ...form,
      amount: Number(form.amount),
    };

    if (isEditing) {
      updateTransaction(editingTransaction.id, data);
    } else {
      addTransaction(data);
    }
  };

  const set = (key, val) => {
    setForm((f) => ({ ...f, [key]: val }));
    setErrors((e) => ({ ...e, [key]: undefined }));
  };

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm animate-fade-in"
        onClick={closeModal}
      />

      {/* Modal */}
      <div className={clsx(
        'fixed z-50 inset-x-4 top-1/2 -translate-y-1/2 max-w-md mx-auto rounded-2xl border shadow-2xl animate-scale-in',
        darkMode
          ? 'bg-surface-800 border-surface-600/60'
          : 'bg-white border-slate-200'
      )}>
        {/* Header */}
        <div className={clsx(
          'flex items-center justify-between px-6 py-4 border-b',
          darkMode ? 'border-surface-700/60' : 'border-slate-100'
        )}>
          <div>
            <h2 className={clsx(
              'font-semibold text-base',
              darkMode ? 'text-white' : 'text-slate-900'
            )}>
              {isEditing ? 'Edit Transaction' : 'New Transaction'}
            </h2>
            <p className={clsx(
              'text-xs mt-0.5',
              darkMode ? 'text-slate-500' : 'text-slate-400'
            )}>
              {isEditing ? 'Update the transaction details' : 'Add a new income or expense'}
            </p>
          </div>
          <button
            onClick={closeModal}
            className={clsx(
              'w-8 h-8 rounded-xl flex items-center justify-center transition-colors',
              darkMode
                ? 'text-slate-400 hover:text-slate-200 hover:bg-surface-700'
                : 'text-slate-400 hover:text-slate-700 hover:bg-slate-100'
            )}
          >
            <X size={16} />
          </button>
        </div>

        {/* Body */}
        <div className="p-6 flex flex-col gap-4">
          {/* Type Toggle */}
          <div>
            <label className={clsx('block text-xs font-medium mb-1.5 uppercase tracking-wider', darkMode ? 'text-slate-400' : 'text-slate-500')}>
              Type
            </label>
            <div className={clsx(
              'flex rounded-xl p-1 gap-1',
              darkMode ? 'bg-surface-900' : 'bg-slate-100'
            )}>
              {['expense', 'income'].map((t) => (
                <button
                  key={t}
                  onClick={() => set('type', t)}
                  className={clsx(
                    'flex-1 py-2 rounded-lg text-sm font-medium capitalize transition-all duration-150',
                    form.type === t
                      ? t === 'income'
                        ? 'bg-accent-green/15 text-accent-green shadow-sm'
                        : 'bg-accent-red/15 text-accent-red shadow-sm'
                      : darkMode
                        ? 'text-slate-500 hover:text-slate-300'
                        : 'text-slate-400 hover:text-slate-600'
                  )}
                >
                  {t === 'income' ? '↓ Income' : '↑ Expense'}
                </button>
              ))}
            </div>
          </div>

          {/* Title */}
          <FormField label="Title" error={errors.title} darkMode={darkMode}>
            <input
              type="text"
              placeholder="e.g. Salary, Grocery Run..."
              value={form.title}
              onChange={(e) => set('title', e.target.value)}
              className={clsx('input-field', !darkMode && 'light', errors.title && 'border-accent-red')}
            />
          </FormField>

          {/* Amount */}
          <FormField label="Amount (₹)" error={errors.amount} darkMode={darkMode}>
            <input
              type="number"
              placeholder="0"
              value={form.amount}
              onChange={(e) => set('amount', e.target.value)}
              min="0"
              className={clsx('input-field font-mono', !darkMode && 'light', errors.amount && 'border-accent-red')}
            />
          </FormField>

          {/* Category & Date */}
          <div className="grid grid-cols-2 gap-3">
            <FormField label="Category" darkMode={darkMode}>
              <select
                value={form.category}
                onChange={(e) => set('category', e.target.value)}
                className={clsx('input-field', !darkMode && 'light')}
              >
                {CATEGORIES.map((c) => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </FormField>

            <FormField label="Date" error={errors.date} darkMode={darkMode}>
              <input
                type="date"
                value={form.date}
                onChange={(e) => set('date', e.target.value)}
                className={clsx('input-field', !darkMode && 'light', errors.date && 'border-accent-red')}
              />
            </FormField>
          </div>
        </div>

        {/* Footer */}
        <div className={clsx(
          'flex items-center gap-3 px-6 py-4 border-t',
          darkMode ? 'border-surface-700/60' : 'border-slate-100'
        )}>
          <button onClick={closeModal} className="btn-secondary flex-1">
            Cancel
          </button>
          <button
            onClick={handleSubmit}
            className={clsx(
              'flex-1 flex items-center justify-center gap-2 font-medium rounded-xl px-4 py-2.5 text-sm transition-all duration-150 active:scale-95',
              form.type === 'income'
                ? 'bg-accent-green/15 text-accent-green hover:bg-accent-green/25 border border-accent-green/30'
                : 'btn-primary'
            )}
          >
            <Check size={15} />
            {isEditing ? 'Save Changes' : 'Add Transaction'}
          </button>
        </div>
      </div>
    </>
  );
}

function FormField({ label, error, darkMode, children }) {
  return (
    <div>
      <label className={clsx(
        'block text-xs font-medium mb-1.5 uppercase tracking-wider',
        darkMode ? 'text-slate-400' : 'text-slate-500'
      )}>
        {label}
      </label>
      {children}
      {error && (
        <p className="text-accent-red text-xs mt-1">{error}</p>
      )}
    </div>
  );
}
