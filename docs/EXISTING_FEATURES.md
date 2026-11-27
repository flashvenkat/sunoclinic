# SunoClinic — Existing Features Inventory

This document records every working feature in the current SunoClinic codebase prior to the Phase 3–8 redesign. All items listed here **must be preserved** without regression.

## 1. Core Application Architecture
- **Stack**: React 19 (`react`, `react-dom`), Vite 6, Tailwind CSS v4 (`@tailwindcss/vite`), `lucide-react` icons, plain JavaScript (`.jsx`/`.js`).
- **State & Persistence**: `src/App.jsx` manages `language`, `currentPage`, `stepIndex`, `answers`, `patients`, and `selectedPatientId`, persisting non-audio text state in `sessionStorage` (`sunoclinic_demo_state_v1`).
- **Zero Paid APIs / Zero Secret Keys**: Runs 100% client-side with synthetic demo data (`src/data/demoPatients.js`).

## 2. Six-Page Workflow
1. **Welcome (`WelcomePage.jsx`)**:
   - Bilingual language selector (`en-IN` and `te-IN`).
   - Primary CTA to start patient intake (`Start Patient Voice Intake`).
   - Secondary CTA to open the Doctor Dashboard.
   - Privacy & Browser Speech Notice (`PrivacyNotice.jsx`).
2. **Patient Voice Intake (`IntakeStepPage.jsx`, stepIndex 0)**:
   - Question 1: Main Complaint (required flag).
   - Progress bar (`Question 1 of 8`).
   - Read Question Aloud (`useSpeechSynthesis`).
   - Voice input panel (`VoiceInputPanel.jsx`) + Privacy Notice.
3. **Follow-up Questions (`IntakeStepPage.jsx`, stepIndex 1–7)**:
   - Questions 2–8 asked one at a time: When It Started, Duration, Pain Location & Severity, Other Symptoms, Current Medications, Known Allergies, Relevant Medical History.
   - Previous, Skip / Not Applicable (on optional questions), and Next / Review & Confirm buttons.
4. **Confirmation (`ConfirmationPage.jsx`)**:
   - Displays all 8 questions and patient responses (highlighting unanswered fields as `Not provided` / `ఇవ్వబడలేదు`).
   - Inline text edit and "Voice Edit" jump-back per question.
   - Non-diagnostic disclaimer banner.
   - Explicit confirmation checkbox required before submitting.
5. **Doctor Dashboard (`DoctorDashboardPage.jsx`)**:
   - Displays synthetic demo patient records + newly confirmed patient intakes.
   - Shows Patient Reference Number (`SC-2026-XXXX`), Language, Patient Confirmation status, Doctor Review status (`Pending Review` / `Reviewed`), Original Statement, Deterministic English Summary, 5 key structured fields, and Missing Information badges.
6. **Patient Report (`PatientReportPage.jsx`)**:
   - Printable clinical intake sheet with reference number, timestamp, language, confirmation/review status, non-diagnostic disclaimer, original statement, deterministic English summary, 8-row structured table, and missing information checklist.
   - Actions: Back to Dashboard, Toggle Review Status, Print Report (`window.print()`), Download as PDF (`window.print()`).

## 3. Voice & Speech Features
- **`useSpeechRecognition` (`src/hooks/useSpeechRecognition.js`)**:
  - Feature detection for `window.SpeechRecognition || window.webkitSpeechRecognition`.
  - Supports `en-IN` and `te-IN` with `continuous = true` and `interimResults = true`.
  - Queries `navigator.permissions.query({ name: 'microphone' })` when supported.
  - Exposes permission status, listening status, interim transcript, final transcript callback, and human-readable error codes (`not-allowed`, `service-not-allowed`, `no-speech`, `audio-capture`, `network`, `language-not-supported`, `aborted`).
  - Never invents transcriptions on failure; never records or stores audio.
- **`useSpeechSynthesis` (`src/hooks/useSpeechSynthesis.js`)**:
  - Feature detection for `window.speechSynthesis` and `SpeechSynthesisUtterance`.
  - Selects matching `en-IN` / `te-IN` voice when available and surfaces a notice if a Telugu voice is missing on the device.

## 4. Deterministic Summary Logic
- **`buildDeterministicReport` (`src/utils/summaryBuilder.js`)**:
  - Computes `missingInformation` from empty fields.
  - Preserves verbatim original statement.
  - Builds a deterministic English summary with a small Telugu phrase lookup and explicit `[Original Telugu text — clinician/translator review needed]` markers when Telugu script is present, without inventing clinical facts.
