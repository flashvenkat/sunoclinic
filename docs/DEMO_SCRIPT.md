# SunoClinic — 2-Minute-45-Second YouTube Demo Storyboard

**Challenge:** Scaler × Wispr Flow "India Runs on Voice" (Round 2 — Healthcare Access)  
**Setup:** Open `http://localhost:5173/` in Google Chrome or Microsoft Edge. (Optional: have **Wispr Flow Pro** running on desktop for complementary dictation.)

---

### `0:00 – 0:25` | Problem in India
- **Screen:** Welcome Page (`1440x900`).
- **Narration:** *"In Indian outpatient clinics, registration and pre-consultation intake still rely on English-first paper forms or typing. Elderly patients and regional-language speakers—like Telugu speakers—often struggle to write out when symptoms started, what medicines they take, or what allergies they have. Doctors end up spending precious consultation minutes piecing together basic history."*

### `0:25 – 0:45` | Introduce SunoClinic
- **Screen:** Welcome Page (`EN` ↔ `తెలుగు` toggle + Privacy Notice).
- **Narration:** *"SunoClinic replaces form-typing with one clear, voice-first flow. Patients pick English or Telugu, speak their answers one question at a time, confirm what they said, and hand their doctor a structured A4 report—with zero paid APIs or secret keys."*
- **Action:** Toggle `EN` to `తెలుగు` and back, then click **Start Patient Intake**.

### `0:45 – 1:45` | Complete a Real Voice Intake Demonstration
- **Screen:** Patient Voice Intake (Questions 1–8).
- **Action:**
  1. Click **Listen to question** (`SpeechSynthesis`) on Q1.
  2. Tap the large microphone button (`Web Speech API`), speak *"Fever and headache since yesterday evening"*, and show live **Hearing now** interim text + real `AnalyserNode` audio bars + cursor-aware insertion.
  3. On Q2, demonstrate **Wispr Flow Pro** desktop dictation: keep the in-app mic idle, click inside the answer box, press the Wispr Flow hotkey, and dictate *"Started two days ago"*.
  4. Step through Q3–Q8 using **Next question** and **Skip** on optional fields, then click **Edit text** on Confirmation and check the consent box.

### `1:45 – 2:15` | Show Telugu Support
- **Screen:** Switch to `తెలుగు` (`te-IN`) on Intake / Doctor Dashboard.
- **Action:**
  1. Show Telugu question read-aloud and `te-IN` microphone mode (or Telugu phrasing in `SC-2026-1042`).
  2. Explain why Telugu support matters: patients in Andhra Pradesh and Telangana can describe symptoms naturally in their mother tongue while the doctor still receives a structured English summary alongside the original Telugu statement.

### `2:15 – 2:35` | Show Doctor Report
- **Screen:** Patient Report (`SC-2026-XXXX`) & Doctor Intake Queue.
- **Action:** Click **Confirm and create report** to view the structured 8-row clinical table, verbatim statement, rule-formatted English summary, and **Missing information checklist**. Click **Download PDF** to show the A4 print layout, then click **Back to Queue** to show search and status/language filters.

### `2:35 – 2:45` | Explain the Impact
- **Screen:** Doctor Intake Queue.
- **Narration:** *"One focused voice-first flow that removes typing barriers for Indian patients, preserves patient consent, and gives doctors structured context before the consultation even begins."*
