import { Mic, ArrowRight, ClipboardList, CheckCircle2 } from 'lucide-react';
import { LANGUAGES, UI_TEXT } from '../data/questions';
import PrivacyNotice from '../components/PrivacyNotice';

export default function WelcomePage({
  language,
  onLanguageChange,
  onStartIntake,
  onOpenDashboard,
}) {
  const t = UI_TEXT[language] || UI_TEXT['en-IN'];

  return (
    <main className="mx-auto max-w-5xl px-4 py-6 sm:px-6 sm:py-10">
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start lg:gap-8">
        {/* Left Primary Column: Patient Entry */}
        <section className="dose-card p-5 sm:p-8 lg:col-span-7">
          <h1 className="text-2xl font-bold leading-[1.08] text-[var(--ink-primary)] sm:text-4xl">
            {t.welcomeTitle}
          </h1>

          <p className="mt-3 text-base leading-relaxed text-[var(--ink-secondary)] sm:text-lg">
            {t.welcomeSubtitle}
          </p>

          {/* Language Selection */}
          <div className="mt-6">
            <p className="text-sm font-semibold text-[var(--ink-primary)]">
              Choose your language / మీ భాషను ఎంచుకోండి
            </p>
            <div className="mt-2.5 grid grid-cols-2 gap-3">
              {Object.values(LANGUAGES).map((lang) => {
                const selected = language === lang.code;
                return (
                  <button
                    key={lang.code}
                    type="button"
                    onClick={() => onLanguageChange(lang.code)}
                    aria-pressed={selected}
                    className={`btn-tactile flex items-center justify-between rounded-xl px-4 py-3.5 text-left ${
                      selected
                        ? 'bg-[var(--accent-soft)] text-[var(--ink-primary)] ring-2 ring-[var(--accent)]'
                        : 'bg-[var(--bg-surface)] text-[var(--ink-secondary)]'
                    }`}
                  >
                    <div>
                      <span className="block text-base font-bold sm:text-lg">
                        {lang.nativeLabel}
                      </span>
                      <span className="clinical-code block text-xs text-[var(--ink-muted)]">
                        {lang.code}
                      </span>
                    </div>
                    {selected && (
                      <CheckCircle2
                        className="h-5 w-5 shrink-0 text-[var(--accent)]"
                        aria-hidden="true"
                      />
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Primary & Secondary Actions */}
          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <button
              type="button"
              onClick={onStartIntake}
              className="btn-tactile-primary inline-flex flex-1 items-center justify-center gap-2.5 rounded-xl px-6 py-4 text-base font-bold sm:text-lg"
            >
              <Mic className="h-5 w-5" aria-hidden="true" />
              <span>{t.startIntake}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={onOpenDashboard}
              className="btn-tactile inline-flex items-center justify-center gap-2 rounded-xl bg-[var(--bg-surface)] px-5 py-4 text-base font-semibold text-[var(--ink-primary)]"
            >
              <ClipboardList
                className="h-5 w-5 text-[var(--ink-secondary)]"
                aria-hidden="true"
              />
              <span>{t.openDoctorDashboard}</span>
            </button>
          </div>
        </section>

        {/* Right Companion Column: Visit Ledger & Privacy */}
        <aside className="space-y-4 lg:col-span-5">
          <div className="dose-card p-5 sm:p-6">
            <h2 className="text-lg font-bold text-[var(--ink-primary)]">
              {t.howItWorksTitle}
            </h2>
            <ol className="mt-4 divide-y divide-[var(--border-subtle)]">
              {t.howItWorksSteps.map((step, i) => (
                <li
                  key={i}
                  className="flex items-start gap-3.5 py-3 first:pt-0 last:pb-0"
                >
                  <span className="clinical-code flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[var(--accent-soft)] text-xs font-medium text-[var(--accent)]">
                    0{i + 1}
                  </span>
                  <span className="pt-0.5 text-sm leading-relaxed text-[var(--ink-secondary)] sm:text-base">
                    {step}
                  </span>
                </li>
              ))}
            </ol>
          </div>

          <PrivacyNotice language={language} />
        </aside>
      </div>
    </main>
  );
}
