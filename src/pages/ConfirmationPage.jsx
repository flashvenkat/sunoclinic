import { useState } from 'react';
import {
  CheckCircle2,
  Edit3,
  ArrowLeft,
  AlertTriangle,
  FileCheck2,
  Save,
  Mic,
} from 'lucide-react';
import { INTAKE_QUESTIONS, UI_TEXT } from '../data/questions';

export default function ConfirmationPage({
  language,
  answers,
  onUpdateAnswer,
  onEditStep,
  onBack,
  onConfirmSubmit,
}) {
  const t = UI_TEXT[language] || UI_TEXT['en-IN'];
  const [confirmed, setConfirmed] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [draftText, setDraftText] = useState('');

  const startInlineEdit = (q) => {
    setEditingId(q.id);
    setDraftText(answers[q.id] || '');
  };

  const saveInlineEdit = (id) => {
    onUpdateAnswer(id, draftText);
    setEditingId(null);
  };

  return (
    <main className="mx-auto max-w-3xl px-4 py-5 sm:px-6 sm:py-8">
      <div className="dose-card p-5 sm:p-8">
        <div className="flex items-start gap-3">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[var(--accent-soft)] text-[var(--accent)]">
            <FileCheck2 className="h-5 w-5" aria-hidden="true" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-[var(--ink-primary)] sm:text-3xl">
              {t.confirmTitle}
            </h1>
            <p className="mt-1 text-sm text-[var(--ink-secondary)] sm:text-base">
              {t.confirmSubtitle}
            </p>
          </div>
        </div>

        {/* Non-diagnostic Note */}
        <div
          className="mt-5 flex items-start gap-2.5 rounded-xl border border-[var(--status-warn-border)] bg-[var(--status-warn-soft)] p-3.5 text-sm text-[var(--status-warn)]"
          role="note"
        >
          <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
          <p className="font-medium leading-relaxed">{t.disclaimerBanner}</p>
        </div>

        {/* Answers List */}
        <div className="mt-5 divide-y divide-[var(--border-subtle)] rounded-xl border border-[var(--border-subtle)]">
          {INTAKE_QUESTIONS.map((q, idx) => {
            const val = (answers[q.id] || '').trim();
            const isEditing = editingId === q.id;

            return (
              <div key={q.id} className="p-4 sm:px-5">
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--accent)]">
                      <span className="clinical-code">0{idx + 1}</span>
                      <span>{q.label[language]}</span>
                    </span>
                    <p className="mt-0.5 text-sm text-[var(--ink-secondary)]">
                      {q.question[language]}
                    </p>
                  </div>

                  {!isEditing && (
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => startInlineEdit(q)}
                        className="btn-tactile inline-flex items-center gap-1 rounded-lg bg-[var(--bg-surface)] px-2.5 py-1.5 text-xs font-semibold text-[var(--ink-primary)]"
                      >
                        <Edit3 className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{t.editAnswer}</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => onEditStep(idx)}
                        className="inline-flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-xs font-semibold text-[var(--accent)] hover:bg-[var(--accent-soft)]"
                      >
                        <Mic className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{t.voiceEdit}</span>
                      </button>
                    </div>
                  )}
                </div>

                {isEditing ? (
                  <div className="mt-3 space-y-2">
                    <textarea
                      rows={3}
                      value={draftText}
                      onChange={(e) => setDraftText(e.target.value)}
                      className="w-full rounded-xl border border-[var(--accent)] bg-[var(--bg-surface)] p-3 text-base text-[var(--ink-primary)]"
                    />
                    <div className="flex gap-2">
                      <button
                        type="button"
                        onClick={() => saveInlineEdit(q.id)}
                        className="btn-tactile-primary inline-flex items-center gap-1.5 rounded-lg px-4 py-2 text-sm font-semibold"
                      >
                        <Save className="h-4 w-4" aria-hidden="true" />
                        <span>Save</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => setEditingId(null)}
                        className="btn-tactile rounded-lg bg-[var(--bg-surface)] px-4 py-2 text-sm font-semibold text-[var(--ink-secondary)]"
                      >
                        Cancel
                      </button>
                    </div>
                  </div>
                ) : (
                  <p
                    className={`mt-2 text-base ${
                      val
                        ? 'font-medium text-[var(--ink-primary)]'
                        : 'italic text-[var(--ink-muted)]'
                    }`}
                  >
                    {val || t.missingValue}
                  </p>
                )}
              </div>
            );
          })}
        </div>

        {/* Confirmation Checkbox */}
        <label className="mt-5 flex cursor-pointer items-start gap-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-subtle)]/55 p-4 transition-colors hover:bg-[var(--bg-subtle)]">
          <input
            type="checkbox"
            checked={confirmed}
            onChange={(e) => setConfirmed(e.target.checked)}
            className="mt-0.5 h-5 w-5 rounded border-[var(--border-strong)] accent-[var(--accent)]"
          />
          <span className="text-sm font-semibold leading-relaxed text-[var(--ink-primary)] sm:text-base">
            {t.confirmCheckbox}
          </span>
        </label>

        {/* Actions */}
        <div className="mt-5 flex flex-col-reverse gap-3 sm:flex-row sm:justify-between">
          <button
            type="button"
            onClick={onBack}
            className="btn-tactile inline-flex items-center justify-center gap-2 rounded-xl bg-[var(--bg-surface)] px-5 py-3 text-base font-semibold text-[var(--ink-primary)]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>{t.previous}</span>
          </button>

          <button
            type="button"
            disabled={!confirmed}
            onClick={onConfirmSubmit}
            className="btn-tactile-primary inline-flex items-center justify-center gap-2 rounded-xl px-6 py-3.5 text-base font-bold"
          >
            <CheckCircle2 className="h-5 w-5" aria-hidden="true" />
            <span>{t.submitToDoctor}</span>
          </button>
        </div>
      </div>
    </main>
  );
}
