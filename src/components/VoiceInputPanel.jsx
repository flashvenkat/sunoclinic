import { useRef, useImperativeHandle, forwardRef } from 'react';
import {
  Mic,
  MicOff,
  AlertCircle,
  CheckCircle2,
  Radio,
  Trash2,
  RotateCcw,
  X,
} from 'lucide-react';
import { UI_TEXT } from '../data/questions';
import { useAudioWaveform } from '../hooks/useAudioWaveform';

const PERMISSION_STYLES = {
  granted:
    'bg-[var(--status-ok-soft)] text-[var(--status-ok)] border-[var(--status-ok-border)]',
  prompt:
    'bg-[var(--status-warn-soft)] text-[var(--status-warn)] border-[var(--status-warn-border)]',
  denied:
    'bg-[var(--status-listen-soft)] text-[var(--status-listen)] border-[var(--status-listen-border)]',
  unsupported:
    'bg-[var(--bg-subtle)] text-[var(--ink-secondary)] border-[var(--border-subtle)]',
  unknown:
    'bg-[var(--bg-subtle)] text-[var(--ink-secondary)] border-[var(--border-subtle)]',
};

const PERMISSION_LABELS = {
  'en-IN': {
    granted: 'Allowed',
    prompt: 'Will ask',
    denied: 'Blocked',
    unsupported: 'Unavailable',
    unknown: 'Ready',
  },
  'te-IN': {
    granted: 'అనుమతి ఉంది',
    prompt: 'అడుగుతుంది',
    denied: 'నిలిపివేయబడింది',
    unsupported: 'అందుబాటులో లేదు',
    unknown: 'సిద్ధం',
  },
};

const VoiceInputPanel = forwardRef(function VoiceInputPanel(
  { language, value, onChange, placeholder, speech },
  ref
) {
  const textareaRef = useRef(null);

  useImperativeHandle(ref, () => ({
    insertAtCursor(textToInsert) {
      const el = textareaRef.current;
      const current = value || '';
      if (!el || typeof el.selectionStart !== 'number') {
        const trimmed = current.trim();
        return trimmed ? `${trimmed} ${textToInsert}` : textToInsert;
      }
      const start = el.selectionStart;
      const end = el.selectionEnd;
      const before = current.slice(0, start);
      const after = current.slice(end);
      const needsLeadingSpace = before.length > 0 && !/\s$/.test(before);
      const needsTrailingSpace = after.length > 0 && !/^\s/.test(after);
      const inserted = `${needsLeadingSpace ? ' ' : ''}${textToInsert}${needsTrailingSpace ? ' ' : ''}`;
      const nextValue = `${before}${inserted}${after}`;

      window.requestAnimationFrame(() => {
        if (textareaRef.current) {
          const caret = before.length + inserted.length;
          textareaRef.current.focus();
          textareaRef.current.setSelectionRange(caret, caret);
        }
      });

      return nextValue;
    },
  }));
  const t = UI_TEXT[language] || UI_TEXT['en-IN'];
  const permLabels = PERMISSION_LABELS[language] || PERMISSION_LABELS['en-IN'];

  const {
    isSupported,
    permissionStatus,
    listeningStatus,
    isListening,
    interimTranscript,
    lastFinalTranscript,
    error,
    startListening,
    stopListening,
    clearError,
  } = speech;

  const { levels, hasLiveAudio } = useAudioWaveform(
    listeningStatus === 'listening'
  );

  const handleMicToggle = () => {
    if (!isSupported) return;
    if (isListening) {
      stopListening();
    } else {
      startListening();
    }
  };

  const stateHeadline = !isSupported
    ? t.micUnsupported
    : listeningStatus === 'starting'
    ? t.startingMic
    : listeningStatus === 'listening'
    ? t.listeningPrompt
    : listeningStatus === 'processing'
    ? language === 'te-IN'
      ? 'మీ మాటలను నమోదు చేస్తోంది...'
      : 'Finalizing speech...'
    : lastFinalTranscript && value
    ? t.recognizedHint
    : t.readyPrompt;

  return (
    <div className="space-y-3.5">
      {/* Status Strip */}
      <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-subtle)] px-3.5 py-2 text-xs sm:text-sm">
        <div className="flex items-center gap-2">
          <span className="font-medium text-[var(--ink-secondary)]">
            {t.permStatusLabel}:
          </span>
          <span
            className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-xs font-semibold ${
              PERMISSION_STYLES[permissionStatus] || PERMISSION_STYLES.unknown
            }`}
          >
            {permissionStatus === 'granted' && (
              <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
            )}
            {permLabels[permissionStatus] || permLabels.unknown}
          </span>
        </div>

        <div className="flex items-center gap-2">
          <span className="font-medium text-[var(--ink-secondary)]">
            {t.listenStatusLabel}:
          </span>
          <span
            aria-live="polite"
            className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-semibold ${
              isListening
                ? 'bg-[var(--status-listen-soft)] text-[var(--status-listen)]'
                : 'border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--ink-secondary)]'
            }`}
          >
            <Radio
              className={`h-3.5 w-3.5 ${isListening ? 'animate-pulse' : ''}`}
              aria-hidden="true"
            />
            {listeningStatus === 'listening'
              ? language === 'te-IN'
                ? 'వింటోంది'
                : 'Listening'
              : listeningStatus === 'starting'
              ? language === 'te-IN'
                ? 'ప్రారంభమవుతోంది'
                : 'Starting'
              : listeningStatus === 'processing'
              ? language === 'te-IN'
                ? 'నమోదు చేస్తోంది'
                : 'Finalizing'
              : language === 'te-IN'
              ? 'సిద్ధం'
              : 'Ready'}
          </span>
        </div>
      </div>

      {/* Unsupported Browser Alert */}
      {!isSupported && (
        <div
          className="rounded-xl border border-[var(--status-warn-border)] bg-[var(--status-warn-soft)] p-3.5 text-sm text-[var(--status-warn)]"
          role="alert"
        >
          <div className="flex items-start gap-2.5">
            <MicOff className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
            <div>
              <p className="font-semibold">{t.micUnsupported}</p>
              <p className="mt-0.5 opacity-90">{t.micUnsupportedHelp}</p>
            </div>
          </div>
        </div>
      )}

      {/* Tactile Microphone Control + Real Web Audio Waveform */}
      <div className="flex flex-col items-center gap-4 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-subtle)]/65 p-4 sm:flex-row sm:justify-between sm:gap-5 sm:p-5">
        <div className="flex flex-col items-center gap-3.5 sm:flex-row sm:gap-4">
          <button
            type="button"
            onClick={handleMicToggle}
            disabled={!isSupported}
            aria-pressed={isListening}
            aria-label={isListening ? t.tapToStop : t.tapToSpeak}
            className={`flex h-20 w-20 shrink-0 items-center justify-center rounded-full text-[var(--ink-inverse)] sm:h-22 sm:w-22 ${
              !isSupported
                ? 'bg-[var(--bg-muted)] text-[var(--ink-muted)]'
                : isListening
                ? 'mic-listening-ring bg-[var(--status-listen)] hover:bg-[var(--status-listen-deep)]'
                : 'btn-tactile-primary'
            }`}
          >
            {isSupported ? (
              <Mic className="h-9 w-9 sm:h-10 sm:w-10" aria-hidden="true" />
            ) : (
              <MicOff className="h-9 w-9 sm:h-10 sm:w-10" aria-hidden="true" />
            )}
          </button>

          <div className="text-center sm:text-left">
            <p
              className={`text-base font-bold ${
                isListening
                  ? 'text-[var(--status-listen)]'
                  : 'text-[var(--ink-primary)]'
              }`}
            >
              {!isSupported
                ? t.micUnsupported
                : isListening
                ? t.tapToStop
                : t.tapToSpeak}
            </p>
            <p className="mt-1 text-sm leading-snug text-[var(--ink-secondary)]">
              {stateHeadline}
            </p>
            <p className="clinical-code mt-1 text-xs text-[var(--ink-muted)]">
              {language === 'te-IN' ? 'te-IN · తెలుగు' : 'en-IN · English India'}
            </p>
          </div>
        </div>

        {/* Live Audio Waveform (Rendered ONLY when real AnalyserNode audio is active) */}
        {isListening && hasLiveAudio && (
          <div
            className="flex h-10 items-center gap-1 rounded-xl border border-[var(--status-listen-border)] bg-[var(--bg-surface)] px-3"
            aria-label="Live microphone audio level"
          >
            {levels.map((lvl, idx) => (
              <span
                key={idx}
                className="h-6 w-1 origin-center rounded-full bg-[var(--status-listen)]"
                style={{ transform: `scaleY(${lvl})` }}
              />
            ))}
          </div>
        )}
      </div>

      {/* Recognition Error with Retry */}
      {error && (
        <div
          className="flex items-start justify-between gap-3 rounded-xl border border-[var(--status-listen-border)] bg-[var(--status-listen-soft)] p-3.5 text-sm text-[var(--status-listen)]"
          role="alert"
        >
          <div className="flex items-start gap-2.5">
            <AlertCircle className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
            <div>
              <p className="font-medium leading-relaxed">{error.message}</p>
              {isSupported && error.code !== 'not-allowed' && (
                <button
                  type="button"
                  onClick={() => {
                    clearError();
                    startListening();
                  }}
                  className="btn-tactile mt-2 inline-flex items-center gap-1.5 rounded-lg bg-[var(--bg-surface)] px-3 py-1.5 text-xs font-semibold text-[var(--ink-primary)]"
                >
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{t.retryVoice}</span>
                </button>
              )}
            </div>
          </div>
          <button
            type="button"
            onClick={clearError}
            className="rounded-lg p-1 hover:bg-black/5"
            aria-label="Dismiss message"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      )}

      {/* Live Interim Speech Preview */}
      {(isListening || interimTranscript) && (
        <div
          className="rounded-xl border border-[var(--accent-border)] bg-[var(--accent-soft)] px-4 py-2.5"
          aria-live="polite"
        >
          <p className="text-xs font-semibold text-[var(--accent)]">
            {t.interimLabel}
          </p>
          <p className="mt-0.5 min-h-6 text-base italic text-[var(--ink-primary)]">
            {interimTranscript || '...'}
          </p>
        </div>
      )}

      {/* Editable Answer Box */}
      <div>
        <div className="mb-1.5 flex items-center justify-between">
          <label
            htmlFor="patient-answer-textarea"
            className="text-sm font-semibold text-[var(--ink-primary)]"
          >
            {t.answerLabel}
          </label>
          {value && (
            <button
              type="button"
              onClick={() => onChange('')}
              className="inline-flex items-center gap-1 rounded-lg px-2 py-1 text-xs font-medium text-[var(--ink-secondary)] hover:bg-[var(--bg-subtle)] hover:text-[var(--status-listen)]"
            >
              <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{language === 'te-IN' ? 'తొలగించు' : 'Clear'}</span>
            </button>
          )}
        </div>
        <textarea
          ref={textareaRef}
          id="patient-answer-textarea"
          rows={3}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          className="w-full rounded-xl border border-[var(--border-strong)] bg-[var(--bg-surface)] p-3.5 text-base leading-relaxed text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)] focus:border-[var(--accent)]"
        />
        <p className="mt-1.5 text-xs text-[var(--ink-muted)]">
          {language === 'te-IN'
            ? 'Wispr Flow లేదా డెస్క్‌టాప్ డిక్టేషన్ ఉపయోగిస్తుంటే, పై మైక్రోఫోన్ బటన్‌ను ఆపి ఈ బాక్స్‌లో క్లిక్ చేసి నేరుగా మాట్లాడండి.'
            : 'Using Wispr Flow or desktop dictation? Keep the mic button above idle, click in this box, and dictate directly.'}
        </p>
      </div>
    </div>
  );
});

export default VoiceInputPanel;
