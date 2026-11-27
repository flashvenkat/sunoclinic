# SunoClinic

**SunoClinic** is a voice-first patient intake assistant for Indian clinics, built for the **Scaler × Wispr Flow "India Runs on Voice"** hackathon. Patients can speak in **English (`en-IN`)** or **Telugu (`te-IN`)**—using either SunoClinic's built-in browser microphone or **Wispr Flow desktop dictation**—to answer eight simple health questions, review and fix their words, and share a clear, printable summary with their doctor.

> **Important:** SunoClinic is a hackathon prototype using synthetic demonstration data. It does not use paid APIs, secret keys, or external databases, does not claim HIPAA compliance, and does not diagnose conditions or recommend medicines.

## Two Voice Workflows Supported

1. **Built-in Browser Voice (Web Speech API):** Tap the large microphone button in SunoClinic (`SpeechRecognition` / `webkitSpeechRecognition` for `en-IN` and `te-IN`, plus `SpeechSynthesis` question read-aloud).
2. **Wispr Flow Desktop Dictation (Complementary):** If you have **Wispr Flow Pro** installed on Windows/macOS, keep SunoClinic's in-app microphone idle (`Ready`), click inside the answer box, and dictate directly using your Wispr Flow hotkey. *(Note: Wispr Flow is an external desktop application, not embedded into the web codebase, and should not be triggered simultaneously with the in-app microphone to avoid Windows/macOS audio-device conflicts.)*

## Getting Started

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Start the development server:**
   ```bash
   npm run dev
   ```
   Open `http://localhost:5173/` in **Google Chrome** or **Microsoft Edge** for Web Speech API support.

3. **Build for production:**
   ```bash
   npm run build
   ```

## Privacy & Limitations

- **Browser Speech & Third-Party Dictation Privacy:** When using the Web Speech API, your browser vendor may send audio to an external speech recognition service. When using Wispr Flow desktop dictation, audio is processed according to Wispr Flow's own desktop app privacy policy. SunoClinic itself does not record, store, or transmit audio, and is **not** HIPAA-certified.
- **Documentation:** See [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md), [docs/DESIGN_SYSTEM.md](docs/DESIGN_SYSTEM.md), [docs/DEMO_SCRIPT.md](docs/DEMO_SCRIPT.md), [docs/HACKATHON_SUBMISSION.md](docs/HACKATHON_SUBMISSION.md), and [docs/QA_REPORT.md](docs/QA_REPORT.md).
