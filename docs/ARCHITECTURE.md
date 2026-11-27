# SunoClinic — Technical Architecture

## 1. Overview
SunoClinic is a 100% client-side, zero-secret-key React + Vite application designed for low-friction clinical intake in Indian outpatient settings.

## 2. Directory Structure
```text
src/
├── App.jsx                      # Root router/state machine & sessionStorage sync
├── main.jsx                     # React 19 entry point
├── index.css                    # Tailwind v4 + Dose backdrop + print media rules
├── styles/
│   └── tokens.css               # Hallmark Dose design tokens
├── data/
│   ├── questions.js             # 8 intake questions & Humanizer-reviewed EN/TE UI copy
│   └── demoPatients.js          # Synthetic demonstration patient records
├── hooks/
│   ├── useSpeechRecognition.js  # Web Speech API (en-IN / te-IN), permissions, error codes
│   ├── useSpeechSynthesis.js    # SpeechSynthesis read-aloud with voice matching
│   └── useAudioWaveform.js      # Real Web Audio AnalyserNode level meter (no fake bars)
├── utils/
│   └── summaryBuilder.js        # Deterministic English summary & missing-field builder
├── components/
│   ├── Header.jsx               # Compact single-row navigation & language switch
│   ├── PrivacyNotice.jsx        # Browser speech privacy & external service notice
│   └── VoiceInputPanel.jsx      # Tactile mic control, live waveform, cursor-aware textarea
└── pages/
    ├── WelcomePage.jsx          # Asymmetric Dose welcome, language selection, privacy
    ├── IntakeStepPage.jsx       # Voice Intake (Step 1) & Follow-up Questions (Steps 2-8)
    ├── ConfirmationPage.jsx     # Patient review, inline/voice edit, explicit consent
    ├── DoctorDashboardPage.jsx  # Searchable, filterable clinician intake queue
    └── PatientReportPage.jsx    # Printable A4 clinical summary & PDF export
```

## 3. Voice & Desktop Dictation Architecture
1. **In-App Web Speech API (`useSpeechRecognition`)**: Uses `window.SpeechRecognition || window.webkitSpeechRecognition` (`en-IN` and `te-IN`) with `interimResults: true` and `continuous: true`. Final results insert at the `<textarea>` cursor position via `VoiceInputPanel`'s imperative `insertAtCursor` helper.
2. **Real Audio Waveform (`useAudioWaveform`)**: Uses `AudioContext` + `AnalyserNode` strictly while listening is active, immediately closing streams on stop. Never fabricates fake waveform bars.
3. **Wispr Flow Desktop Dictation Compatibility**: Wispr Flow operates at the OS level and types into any focused `<textarea>`. SunoClinic's controlled `<textarea>` preserves focus and manual edits cleanly. Users are advised to keep the in-app mic idle when using Wispr Flow to avoid Windows Exclusive Mode microphone conflicts.
4. **Deterministic Summary (`buildDeterministicReport`)**: Computes missing fields, preserves verbatim statements, and formats a rule-based English summary without paid APIs or clinical diagnoses.
