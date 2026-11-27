import { useState, useMemo } from 'react';
import {
  FileText,
  Clock,
  CheckCircle2,
  AlertCircle,
  Globe,
  PlusCircle,
  Search,
} from 'lucide-react';
import { INTAKE_QUESTIONS, LANGUAGES } from '../data/questions';

export default function DoctorDashboardPage({
  patients,
  onSelectPatient,
  onStartNewIntake,
}) {
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [languageFilter, setLanguageFilter] = useState('all');

  const filteredPatients = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return patients.filter((p) => {
      if (statusFilter !== 'all' && p.doctorReviewStatus !== statusFilter) {
        return false;
      }
      if (languageFilter !== 'all' && p.language !== languageFilter) {
        return false;
      }
      if (!q) return true;
      return (
        p.id.toLowerCase().includes(q) ||
        (p.answers.mainComplaint || '').toLowerCase().includes(q) ||
        (p.englishSummary || '').toLowerCase().includes(q) ||
        (p.originalStatement || '').toLowerCase().includes(q)
      );
    });
  }, [patients, searchQuery, statusFilter, languageFilter]);

  const totalQuestions = INTAKE_QUESTIONS.length;

  return (
    <main className="mx-auto max-w-5xl px-4 py-6 sm:px-6 sm:py-8">
      {/* Header Row */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-[var(--ink-primary)] sm:text-3xl">
            Doctor Intake Queue
          </h1>
          <p className="mt-1 text-sm text-[var(--ink-secondary)] sm:text-base">
            Patient-confirmed intake summaries for clinician review (synthetic demonstration records).
          </p>
        </div>

        <button
          type="button"
          onClick={onStartNewIntake}
          className="btn-tactile-primary inline-flex items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-bold"
        >
          <PlusCircle className="h-4 w-4" aria-hidden="true" />
          <span>New Patient Intake</span>
        </button>
      </div>

      {/* Search & Filter Toolbar */}
      <div className="dose-card mt-5 flex flex-col gap-3 p-3.5 sm:flex-row sm:items-center">
        <div className="relative flex-1">
          <Search
            className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--ink-muted)]"
            aria-hidden="true"
          />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by reference ID, complaint, or symptom..."
            aria-label="Search patient records"
            className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] py-2 pl-9 pr-3 text-sm text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)] focus:border-[var(--accent)]"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            aria-label="Filter by review status"
            className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3 py-2 text-sm font-medium text-[var(--ink-primary)]"
          >
            <option value="all">All statuses</option>
            <option value="Pending Review">Pending review</option>
            <option value="Reviewed">Reviewed</option>
          </select>

          <select
            value={languageFilter}
            onChange={(e) => setLanguageFilter(e.target.value)}
            aria-label="Filter by language"
            className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3 py-2 text-sm font-medium text-[var(--ink-primary)]"
          >
            <option value="all">All languages</option>
            <option value="en-IN">English (en-IN)</option>
            <option value="te-IN">Telugu (te-IN)</option>
          </select>
        </div>
      </div>

      {/* Patient Intake List */}
      <div className="mt-5 space-y-4">
        {filteredPatients.length === 0 ? (
          <div className="dose-card p-8 text-center">
            <p className="text-base font-semibold text-[var(--ink-primary)]">
              No matching patient intakes found
            </p>
            <p className="mt-1 text-sm text-[var(--ink-secondary)]">
              Try clearing your search or filters, or start a new patient intake.
            </p>
          </div>
        ) : (
          filteredPatients.map((patient) => {
            const langLabel =
              LANGUAGES[patient.language]?.label || patient.language;
            const missingCount = patient.missingInformation?.length || 0;
            const answeredCount = totalQuestions - missingCount;
            const dateLabel = new Date(patient.createdAt).toLocaleString(
              'en-IN',
              { dateStyle: 'medium', timeStyle: 'short' }
            );

            return (
              <article
                key={patient.id}
                className="dose-card p-4 transition-colors hover:border-[var(--accent-border)] sm:p-5"
              >
                {/* Top Row: ID, Meta, Status, Action */}
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border-subtle)] pb-3.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="clinical-code rounded-lg bg-[var(--ink-primary)] px-2.5 py-1 text-xs font-medium text-[var(--ink-inverse)] sm:text-sm">
                      {patient.id}
                    </span>
                    <span className="clinical-code text-xs text-[var(--ink-muted)]">
                      {dateLabel}
                    </span>
                    <span className="inline-flex items-center gap-1 rounded-full bg-[var(--bg-subtle)] px-2.5 py-0.5 text-xs font-semibold text-[var(--ink-secondary)]">
                      <Globe className="h-3 w-3" aria-hidden="true" />
                      {langLabel}
                    </span>
                    {patient.patientConfirmed && (
                      <span className="inline-flex items-center gap-1 rounded-full bg-[var(--status-ok-soft)] px-2.5 py-0.5 text-xs font-semibold text-[var(--status-ok)]">
                        <CheckCircle2 className="h-3 w-3" aria-hidden="true" />
                        Confirmed
                      </span>
                    )}
                    <span
                      className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                        patient.doctorReviewStatus === 'Reviewed'
                          ? 'bg-[var(--status-info-soft)] text-[var(--status-info)]'
                          : 'bg-[var(--status-warn-soft)] text-[var(--status-warn)]'
                      }`}
                    >
                      <Clock className="h-3 w-3" aria-hidden="true" />
                      {patient.doctorReviewStatus}
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={() => onSelectPatient(patient.id)}
                    className="btn-tactile inline-flex items-center gap-1.5 rounded-xl bg-[var(--accent-soft)] px-3.5 py-2 text-sm font-bold text-[var(--accent)]"
                  >
                    <FileText className="h-4 w-4" aria-hidden="true" />
                    <span>Open Report</span>
                  </button>
                </div>

                {/* Compact Clinical Summary Grid */}
                <div className="mt-3.5 grid grid-cols-1 gap-3 md:grid-cols-2">
                  <div>
                    <p className="text-xs font-semibold text-[var(--ink-muted)]">
                      Main complaint
                    </p>
                    <p className="mt-0.5 text-sm font-semibold text-[var(--ink-primary)] sm:text-base">
                      {patient.answers.mainComplaint || 'Not provided'}
                    </p>
                    <p className="mt-2 text-xs font-semibold text-[var(--ink-muted)]">
                      Original patient statement
                    </p>
                    <p className="mt-0.5 text-sm leading-relaxed text-[var(--ink-secondary)]">
                      {patient.originalStatement}
                    </p>
                  </div>

                  <div className="rounded-xl bg-[var(--bg-subtle)]/75 p-3.5">
                    <p className="text-xs font-semibold text-[var(--accent)]">
                      English summary (rule-formatted)
                    </p>
                    <p className="mt-1 text-sm leading-relaxed text-[var(--ink-primary)]">
                      {patient.englishSummary}
                    </p>
                  </div>
                </div>

                {/* Compact Key Clinical Metadata Strip */}
                <div className="mt-3.5 flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border-subtle)] pt-3 text-xs">
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[var(--ink-secondary)]">
                    <span>
                      <strong>Duration:</strong>{' '}
                      {patient.answers.duration || 'Not provided'}
                    </span>
                    <span>
                      <strong>Medications:</strong>{' '}
                      {patient.answers.medications || 'Not provided'}
                    </span>
                    <span>
                      <strong>Allergies:</strong>{' '}
                      {patient.answers.allergies || 'Not provided'}
                    </span>
                  </div>

                  <div className="flex items-center gap-1.5">
                    <span className="clinical-code font-medium text-[var(--ink-secondary)]">
                      {answeredCount}/{totalQuestions} answered
                    </span>
                    {missingCount > 0 && (
                      <span className="inline-flex items-center gap-1 rounded-full bg-[var(--status-listen-soft)] px-2.5 py-0.5 font-semibold text-[var(--status-listen)]">
                        <AlertCircle className="h-3 w-3" aria-hidden="true" />
                        {missingCount} missing
                      </span>
                    )}
                  </div>
                </div>
              </article>
            );
          })
        )}
      </div>
    </main>
  );
}
