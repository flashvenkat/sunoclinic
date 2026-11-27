import {
  ArrowLeft,
  Printer,
  Download,
  CheckCircle2,
  Clock,
  AlertTriangle,
  AlertCircle,
  Stethoscope,
} from 'lucide-react';
import { INTAKE_QUESTIONS, LANGUAGES } from '../data/questions';

export default function PatientReportPage({
  patient,
  onBackToDashboard,
  onToggleReviewStatus,
}) {
  if (!patient) {
    return (
      <main className="mx-auto max-w-4xl px-4 py-12 text-center">
        <p className="text-[var(--ink-secondary)]">No patient report selected.</p>
        <button
          type="button"
          onClick={onBackToDashboard}
          className="btn-tactile-primary mt-4 rounded-xl px-5 py-2.5 text-sm font-semibold"
        >
          Back to Doctor Dashboard
        </button>
      </main>
    );
  }

  const formattedDate = new Date(patient.createdAt).toLocaleString('en-IN', {
    dateStyle: 'medium',
    timeStyle: 'short',
  });

  const handlePrint = () => {
    window.print();
  };

  return (
    <main className="mx-auto max-w-4xl px-4 py-5 sm:px-6 sm:py-8">
      {/* Action Toolbar (Hidden in Print/PDF) */}
      <div className="no-print mb-5 flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={onBackToDashboard}
          className="btn-tactile inline-flex items-center gap-2 rounded-xl bg-[var(--bg-surface)] px-4 py-2 text-sm font-semibold text-[var(--ink-primary)]"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Back to Queue</span>
        </button>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => onToggleReviewStatus(patient.id)}
            className="btn-tactile inline-flex items-center gap-1.5 rounded-xl bg-[var(--bg-surface)] px-3.5 py-2 text-sm font-semibold text-[var(--ink-primary)]"
          >
            <CheckCircle2 className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
            <span>
              {patient.doctorReviewStatus === 'Reviewed'
                ? 'Mark Pending'
                : 'Mark Reviewed'}
            </span>
          </button>

          <button
            type="button"
            onClick={handlePrint}
            className="btn-tactile inline-flex items-center gap-1.5 rounded-xl bg-[var(--bg-surface)] px-3.5 py-2 text-sm font-semibold text-[var(--ink-primary)]"
          >
            <Printer className="h-4 w-4" aria-hidden="true" />
            <span>Print</span>
          </button>

          <button
            type="button"
            onClick={handlePrint}
            title="Opens browser print dialog where you can choose Save as PDF"
            className="btn-tactile-primary inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-sm font-bold"
          >
            <Download className="h-4 w-4" aria-hidden="true" />
            <span>Download PDF</span>
          </button>
        </div>
      </div>

      {/* Printable Clinical Report Sheet */}
      <article className="dose-card p-5 sm:p-8">
        {/* Report Header */}
        <header className="flex flex-col justify-between gap-4 border-b border-[var(--border-subtle)] pb-5 sm:flex-row sm:items-start">
          <div className="flex items-start gap-3">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[var(--accent)] text-[var(--ink-inverse)]">
              <Stethoscope className="h-5 w-5" aria-hidden="true" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-[var(--ink-primary)] sm:text-2xl">
                SunoClinic Patient Intake Report
              </h1>
              <p className="mt-0.5 text-sm text-[var(--ink-secondary)]">
                Pre-consultation structured summary for clinician review
              </p>
            </div>
          </div>

          <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-subtle)] px-4 py-2.5 text-sm">
            <p className="clinical-code font-medium text-[var(--ink-primary)]">
              Ref: {patient.id}
            </p>
            <p className="clinical-code mt-0.5 text-xs text-[var(--ink-secondary)]">
              Date: {formattedDate}
            </p>
            <p className="mt-0.5 text-xs text-[var(--ink-secondary)]">
              Language: {LANGUAGES[patient.language]?.label || patient.language}
            </p>
          </div>
        </header>

        {/* Status Badges */}
        <div className="mt-4 flex flex-wrap items-center gap-2.5">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--status-ok-soft)] px-3 py-1 text-xs font-semibold text-[var(--status-ok)]">
            <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
            Patient confirmation: {patient.patientConfirmed ? 'Confirmed' : 'Pending'}
          </span>

          <span
            className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold ${
              patient.doctorReviewStatus === 'Reviewed'
                ? 'bg-[var(--status-info-soft)] text-[var(--status-info)]'
                : 'bg-[var(--status-warn-soft)] text-[var(--status-warn)]'
            }`}
          >
            <Clock className="h-3.5 w-3.5" aria-hidden="true" />
            Doctor review: {patient.doctorReviewStatus}
          </span>

          {patient.isSyntheticDemo && (
            <span className="rounded-full bg-[var(--bg-subtle)] px-3 py-1 text-xs font-semibold text-[var(--ink-secondary)]">
              Synthetic Demo Record
            </span>
          )}
        </div>

        {/* Non-Diagnostic Disclaimer */}
        <div className="print-break-inside-avoid mt-5 flex items-start gap-2.5 rounded-xl border border-[var(--status-warn-border)] bg-[var(--status-warn-soft)] p-3.5 text-sm text-[var(--status-warn)]">
          <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
          <p className="leading-relaxed">
            <strong>Clinical scope notice:</strong> This document is a patient-confirmed intake summary only. It does not include any medical diagnosis, triage score, or treatment recommendation.
          </p>
        </div>

        {/* Original Statement & English Summary */}
        <section className="print-break-inside-avoid mt-5 grid grid-cols-1 gap-4 md:grid-cols-2">
          <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-subtle)]/60 p-4">
            <h2 className="text-xs font-semibold text-[var(--ink-secondary)]">
              Original patient statement
            </h2>
            <p className="mt-1.5 text-sm leading-relaxed text-[var(--ink-primary)]">
              {patient.originalStatement}
            </p>
          </div>

          <div className="rounded-xl border border-[var(--accent-border)] bg-[var(--accent-soft)]/60 p-4">
            <h2 className="text-xs font-semibold text-[var(--accent)]">
              English summary (rule-formatted)
            </h2>
            <p className="mt-1.5 text-sm leading-relaxed text-[var(--ink-primary)]">
              {patient.englishSummary}
            </p>
          </div>
        </section>

        {/* Structured Intake Fields Table */}
        <section className="mt-6">
          <h2 className="text-base font-bold text-[var(--ink-primary)]">
            Structured patient responses
          </h2>
          <div className="mt-2.5 overflow-hidden rounded-xl border border-[var(--border-subtle)]">
            <table className="w-full border-collapse text-left text-sm">
              <tbody className="divide-y divide-[var(--border-subtle)]">
                {INTAKE_QUESTIONS.map((q) => {
                  const val = (patient.answers[q.id] || '').trim();
                  return (
                    <tr key={q.id} className="print-break-inside-avoid">
                      <th
                        scope="row"
                        className="w-1/3 bg-[var(--bg-subtle)] px-4 py-3 font-semibold text-[var(--ink-secondary)] align-top"
                      >
                        {q.label['en-IN']}
                      </th>
                      <td className="px-4 py-3 text-[var(--ink-primary)]">
                        {val || (
                          <span className="italic text-[var(--ink-muted)]">
                            Not provided by patient
                          </span>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </section>

        {/* Missing Information */}
        <section className="print-break-inside-avoid mt-5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-subtle)]/60 p-4">
          <h2 className="text-xs font-semibold text-[var(--ink-secondary)]">
            Missing information checklist
          </h2>
          {patient.missingInformation && patient.missingInformation.length > 0 ? (
            <ul className="mt-2 flex flex-wrap gap-2">
              {patient.missingInformation.map((item) => (
                <li
                  key={item}
                  className="inline-flex items-center gap-1 rounded-full bg-[var(--status-listen-soft)] px-3 py-1 text-xs font-semibold text-[var(--status-listen)]"
                >
                  <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
          ) : (
            <p className="mt-1.5 text-sm font-medium text-[var(--status-ok)]">
              All 8 intake questions were answered by the patient.
            </p>
          )}
        </section>

        <footer className="mt-6 border-t border-[var(--border-subtle)] pt-4 text-xs text-[var(--ink-muted)]">
          Generated by SunoClinic Prototype. No audio is recorded or stored. For clinician review only.
        </footer>
      </article>
    </main>
  );
}
