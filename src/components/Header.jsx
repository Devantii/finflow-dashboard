import { Moon, Sun, ChevronDown, Zap } from 'lucide-react';
import useStore from '../store/useStore';
import { useState } from 'react';
import clsx from 'clsx';

const ROLES = ['Viewer', 'Admin'];

export default function Header() {
  const { darkMode, setDarkMode, role, setRole } = useStore();
  const [roleOpen, setRoleOpen] = useState(false);

  return (
    <header className={clsx(
      'sticky top-0 z-40 w-full border-b backdrop-blur-xl',
      darkMode
        ? 'bg-surface-950/80 border-surface-700/40'
        : 'bg-white/80 border-slate-200'
    )}>
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-brand-500 to-accent-purple flex items-center justify-center shadow-glow">
            <Zap size={16} className="text-white" fill="white" />
          </div>
          <div>
            <span className={clsx(
              'font-bold text-lg tracking-tight',
              darkMode ? 'text-white' : 'text-slate-900'
            )}>
              Fin<span className="text-gradient">Flow</span>
            </span>
            <p className={clsx(
              'text-[10px] leading-none -mt-0.5',
              darkMode ? 'text-slate-500' : 'text-slate-400'
            )}>
              Financial Dashboard
            </p>
          </div>
        </div>

        {/* Right Controls */}
        <div className="flex items-center gap-3">
          {/* Role Switcher */}
          <div className="relative">
            <button
              onClick={() => setRoleOpen(!roleOpen)}
              className={clsx(
                'flex items-center gap-2 rounded-xl px-3 py-2 text-sm font-medium border transition-all duration-150',
                darkMode
                  ? 'bg-surface-700 border-surface-500/50 text-slate-200 hover:bg-surface-600'
                  : 'bg-slate-100 border-slate-200 text-slate-700 hover:bg-slate-200'
              )}
            >
              <span className={clsx(
                'w-2 h-2 rounded-full',
                role === 'Admin' ? 'bg-accent-green' : 'bg-accent-yellow'
              )} />
              <span>{role}</span>
              <ChevronDown size={14} className={clsx(
                'transition-transform duration-200',
                roleOpen && 'rotate-180'
              )} />
            </button>

            {roleOpen && (
              <div className={clsx(
                'absolute right-0 top-full mt-2 w-40 rounded-xl border shadow-xl overflow-hidden animate-slide-down z-50',
                darkMode
                  ? 'bg-surface-800 border-surface-600/60'
                  : 'bg-white border-slate-200'
              )}>
                {ROLES.map((r) => (
                  <button
                    key={r}
                    onClick={() => { setRole(r); setRoleOpen(false); }}
                    className={clsx(
                      'w-full flex items-center gap-3 px-4 py-3 text-sm text-left transition-colors',
                      role === r
                        ? darkMode
                          ? 'bg-brand-500/20 text-brand-400'
                          : 'bg-brand-50 text-brand-600'
                        : darkMode
                          ? 'text-slate-300 hover:bg-surface-700'
                          : 'text-slate-700 hover:bg-slate-50'
                    )}
                  >
                    <span className={clsx(
                      'w-2 h-2 rounded-full flex-shrink-0',
                      r === 'Admin' ? 'bg-accent-green' : 'bg-accent-yellow'
                    )} />
                    {r}
                    {r === 'Admin' && (
                      <span className={clsx(
                        'ml-auto text-[10px] rounded-md px-1.5 py-0.5 font-medium',
                        darkMode ? 'bg-accent-green/10 text-accent-green' : 'bg-green-50 text-green-600'
                      )}>
                        Full Access
                      </span>
                    )}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Dark Mode Toggle */}
          <button
            onClick={() => setDarkMode(!darkMode)}
            className={clsx(
              'w-9 h-9 rounded-xl flex items-center justify-center border transition-all duration-150',
              darkMode
                ? 'bg-surface-700 border-surface-500/50 text-accent-yellow hover:bg-surface-600'
                : 'bg-slate-100 border-slate-200 text-slate-600 hover:bg-slate-200'
            )}
            title="Toggle dark mode"
          >
            {darkMode ? <Sun size={16} /> : <Moon size={16} />}
          </button>
        </div>
      </div>

      {/* Close role dropdown on outside click */}
      {roleOpen && (
        <div className="fixed inset-0 z-30" onClick={() => setRoleOpen(false)} />
      )}
    </header>
  );
}
