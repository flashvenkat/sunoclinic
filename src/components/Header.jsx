import { Stethoscope, UserCheck, ClipboardList } from 'lucide-react';
import { LANGUAGES } from '../data/questions';

export default function Header({
  language,
  onLanguageChange,
  currentPage,
  onNavigate,
}) {
  const isDoctorArea = currentPage === 'dashboard' || currentPage === 'report';

  return (
    <header className="no-print sticky top-0 z-30 border-b border-[var(--border-subtle)] bg-[var(--bg-surface)]/95 backdrop-blur-xs">
      <div className="mx-auto flex h-14 max-w-5xl items-center justify-between gap-1 px-2 sm:h-16 sm:gap-3 sm:px-6">
        {/* Brand */}
        <button
          type="button"
          onClick={() => onNavigate('welcome')}
          className="flex shrink-0 items-center gap-1.5 rounded-lg py-1 pr-0.5 text-left transition-opacity hover:opacity-80 sm:gap-2"
        >
          <span className="hidden h-7 w-7 items-center justify-center rounded-lg bg-[var(--accent)] text-[var(--ink-inverse)] shadow-xs min-[360px]:flex sm:h-9 sm:w-9">
            <Stethoscope className="h-3.5 w-3.5 sm:h-5 sm:w-5" aria-hidden="true" />
          </span>
          <span className="whitespace-nowrap text-sm font-bold tracking-tight text-[var(--ink-primary)] sm:text-lg">
            SunoClinic
          </span>
        </button>

        {/* Compact Single-Row Controls (fits down to 320px) */}
        <div className="flex shrink-0 items-center gap-1 sm:gap-2.5">
          {/* Language Switch */}
          <div
            className="flex items-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-subtle)] p-0.5"
            role="group"
            aria-label="Language selector"
          >
            {Object.values(LANGUAGES).map((lang) => {
              const active = language === lang.code;
              return (
                <button
                  key={lang.code}
                  type="button"
                  onClick={() => onLanguageChange(lang.code)}
                  aria-pressed={active}
                  className={`whitespace-nowrap rounded-md px-1.5 py-1 text-xs font-semibold transition-colors sm:px-3 sm:py-1.5 sm:text-sm ${
                    active
                      ? 'bg-[var(--bg-surface)] text-[var(--accent)] shadow-xs'
                      : 'text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
                  }`}
                >
                  {lang.shortLabel}
                </button>
              );
            })}
          </div>

          {/* Role Switch */}
          <nav className="flex items-center gap-0.5 sm:gap-1" aria-label="Primary navigation">
            <button
              type="button"
              onClick={() => onNavigate(isDoctorArea ? 'welcome' : currentPage)}
              className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg px-1.5 py-1.5 text-xs font-semibold transition-colors sm:px-3 sm:text-sm ${
                !isDoctorArea
                  ? 'bg-[var(--accent-soft)] text-[var(--accent)]'
                  : 'text-[var(--ink-secondary)] hover:bg-[var(--bg-subtle)] hover:text-[var(--ink-primary)]'
              }`}
            >
              <UserCheck className="hidden h-4 w-4 sm:inline" aria-hidden="true" />
              <span>Patient</span>
            </button>

            <button
              type="button"
              onClick={() => onNavigate('dashboard')}
              className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg px-1.5 py-1.5 text-xs font-semibold transition-colors sm:px-3 sm:text-sm ${
                isDoctorArea
                  ? 'bg-[var(--ink-primary)] text-[var(--ink-inverse)]'
                  : 'text-[var(--ink-secondary)] hover:bg-[var(--bg-subtle)] hover:text-[var(--ink-primary)]'
              }`}
            >
              <ClipboardList className="hidden h-4 w-4 sm:inline" aria-hidden="true" />
              <span>Doctor</span>
            </button>
          </nav>
        </div>
      </div>
    </header>
  );
}
