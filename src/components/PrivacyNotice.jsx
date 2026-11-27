import { ShieldCheck } from 'lucide-react';
import { UI_TEXT } from '../data/questions';

export default function PrivacyNotice({ language, compact = false }) {
  const t = UI_TEXT[language] || UI_TEXT['en-IN'];

  return (
    <div
      className={`rounded-xl border border-[var(--status-info-border)] bg-[var(--status-info-soft)] text-[var(--status-info)] ${
        compact ? 'px-3.5 py-2.5 text-xs sm:text-sm' : 'p-4 text-sm'
      }`}
      role="note"
      aria-label={t.privacyTitle}
    >
      <div className="flex items-start gap-2.5">
        <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 sm:h-5 sm:w-5" aria-hidden="true" />
        <div>
          <p className="font-semibold">{t.privacyTitle}</p>
          <p className="mt-0.5 leading-relaxed opacity-90">{t.privacyBody}</p>
        </div>
      </div>
    </div>
  );
}
