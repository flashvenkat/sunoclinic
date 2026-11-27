import { useEffect, useCallback, useRef } from 'react';
import {
  Volume2,
  Square,
  ArrowLeft,
  ArrowRight,
  SkipForward,
  CheckCircle2,
} from 'lucide-react';
import { INTAKE_QUESTIONS, UI_TEXT } from '../data/questions';
import { useSpeechRecognition } from '../hooks/useSpeechRecognition';
import { useSpeechSynthesis } from '../hooks/useSpeechSynthesis';
import VoiceInputPanel from '../components/VoiceInputPanel';
import PrivacyNotice from '../components/PrivacyNotice';

export default function IntakeStepPage({
  language,
  stepIndex,
  answers,
  onUpdateAnswer,
  onPrev,
  onNext,
  onSkip,
}) {
  const t = UI_TEXT[language] || UI_TEXT['en-IN'];
  const totalSteps = INTAKE_QUESTIONS.length;
  const currentQuestion = INTAKE_QUESTIONS[stepIndex] || INTAKE_QUESTIONS[0];
  const currentValue = answers[currentQuestion.id] || '';
  const isFirstStep = stepIndex === 0;
  const isLastStep = stepIndex === totalSteps - 1;
  const progressPercent = Math.round(((stepIndex + 1) / totalSteps) * 100);

  const voicePanelRef = useRef(null);

  const handleFinalTranscript = useCallback(
    (newText) => {
      if (voicePanelRef.current?.insertAtCursor) {
        const nextValue = voicePanelRef.current.insertAtCursor(newText);
        onUpdateAnswer(currentQuestion.id, nextValue);
        return;
      }
      const existing = (answers[currentQuestion.id] || '').trim();
      const combined = existing ? `${existing} ${newText}` : newText;
      onUpdateAnswer(currentQuestion.id, combined);
    },
    [answers, currentQuestion.id, onUpdateAnswer]
  );

  const speech = useSpeechRecognition({
    language,
    onFinalResult: handleFinalTranscript,
  });

  const tts = useSpeechSynthesis();

  useEffect(() => {
    tts.stop();
    speech.stopListening();
    speech.resetTranscripts();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [stepIndex, language]);

  const handleToggleReadAloud = () => {
    if (tts.isSpeaking) {
      tts.stop();
    } else {
      tts.speak(currentQuestion.question[language], language);
    }
  };

  return (
    <main className="mx-auto max-w-3xl px-4 py-4 sm:px-6 sm:py-6">
      {/* Progress Bar */}
      <div className="mb-4">
        <div className="flex items-center justify-between text-sm font-semibold text-[var(--ink-secondary)]">
          <span>
            {isFirstStep ? t.intakeSectionTitle : t.followupSectionTitle}
          </span>
          <span className="clinical-code text-[var(--accent)]">
            {t.stepOf(stepIndex + 1, totalSteps)}
          </span>
        </div>
        <div
          className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-[var(--bg-muted)]"
          role="progressbar"
          aria-valuenow={stepIndex + 1}
          aria-valuemin={1}
          aria-valuemax={totalSteps}
        >
          <div
            className="h-full w-full origin-left rounded-full bg-[var(--accent)] transition-transform duration-300"
            style={{ transform: `scaleX(${progressPercent / 100})` }}
          />
        </div>
      </div>

      {/* Question Workspace */}
      <section className="dose-card p-5 sm:p-7">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="inline-flex items-center gap-2 rounded-lg bg-[var(--accent-soft)] px-3 py-1 text-xs font-semibold text-[var(--accent)]">
            <span className="clinical-code">0{stepIndex + 1}</span>
            <span>{currentQuestion.label[language]}</span>
          </span>

          {tts.isSupported ? (
            <button
              type="button"
              onClick={handleToggleReadAloud}
              className={`btn-tactile inline-flex items-center gap-2 rounded-lg px-3.5 py-2 text-xs font-semibold sm:text-sm ${
                tts.isSpeaking
                  ? 'bg-[var(--status-warn-soft)] text-[var(--status-warn)]'
                  : 'bg-[var(--bg-surface)] text-[var(--ink-primary)]'
              }`}
            >
              {tts.isSpeaking ? (
                <>
                  <Square className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                  <span>{t.stopReading}</span>
                </>
              ) : (
                <>
                  <Volume2 className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
                  <span>{t.readAloud}</span>
                </>
              )}
            </button>
          ) : (
            <span className="text-xs text-[var(--ink-muted)]">{t.ttsUnsupported}</span>
          )}
        </div>

        <h1 className="mt-3.5 text-xl font-bold leading-snug text-[var(--ink-primary)] sm:text-2xl">
          {currentQuestion.question[language]}
        </h1>

        <p className="mt-1.5 text-sm text-[var(--ink-secondary)]">
          {currentQuestion.hint[language]}
        </p>

        {tts.ttsNotice && (
          <p className="mt-2 text-xs text-[var(--status-warn)]">{tts.ttsNotice}</p>
        )}

        <div className="mt-4">
          <VoiceInputPanel
            ref={voicePanelRef}
            language={language}
            value={currentValue}
            onChange={(val) => onUpdateAnswer(currentQuestion.id, val)}
            placeholder={currentQuestion.placeholder[language]}
            speech={speech}
          />
        </div>

        {/* Navigation Controls */}
        <div className="mt-5 flex flex-col-reverse gap-2.5 border-t border-[var(--border-subtle)] pt-4 sm:flex-row sm:items-center sm:justify-between">
          <button
            type="button"
            onClick={() => {
              speech.stopListening();
              tts.stop();
              onPrev();
            }}
            className="btn-tactile inline-flex items-center justify-center gap-2 rounded-xl bg-[var(--bg-surface)] px-5 py-3 text-base font-semibold text-[var(--ink-primary)]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>{t.previous}</span>
          </button>

          <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
            {!currentQuestion.required && (
              <button
                type="button"
                onClick={() => {
                  speech.stopListening();
                  tts.stop();
                  onSkip(currentQuestion.id);
                }}
                className="inline-flex items-center justify-center gap-1.5 rounded-xl px-4 py-3 text-sm font-semibold text-[var(--ink-secondary)] transition-colors hover:bg-[var(--bg-subtle)]"
              >
                <SkipForward className="h-4 w-4" aria-hidden="true" />
                <span>{t.skipQuestion}</span>
              </button>
            )}

            <button
              type="button"
              onClick={() => {
                speech.stopListening();
                tts.stop();
                onNext();
              }}
              className="btn-tactile-primary inline-flex items-center justify-center gap-2 rounded-xl px-6 py-3 text-base font-bold"
            >
              {isLastStep ? (
                <>
                  <CheckCircle2 className="h-5 w-5" aria-hidden="true" />
                  <span>{t.reviewAnswers}</span>
                </>
              ) : (
                <>
                  <span>{t.next}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </>
              )}
            </button>
          </div>
        </div>
      </section>

      {isFirstStep && (
        <div className="mt-4">
          <PrivacyNotice language={language} compact />
        </div>
      )}
    </main>
  );
}
