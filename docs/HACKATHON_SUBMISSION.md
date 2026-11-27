# SunoClinic — Hackathon Submission & Launch Plan

## 1. Official Round 2 Alignment
- **Challenge:** *"Build a working voice-first prototype for India. One core flow that works end to end. Not a full product."*
- **Brief:** *"The main task in your product is done by speaking. Think of something people in India do today by typing, tapping or filling forms, and make it work by voice."*
- **Selected Theme:** Healthcare access.
- **SunoClinic Core Flow:** Patient opens SunoClinic → chooses English or Telugu → speaks answers to 8 intake questions (with optional read-aloud and Wispr Flow desktop dictation) → reviews/edits and confirms → Doctor receives a structured, printable A4 intake report with missing information highlighted.

## 2. Realistic Single-Clinic Launch Plan (Pilot)
SunoClinic is currently a client-side prototype using synthetic demonstration data. A responsible real-world rollout follows five phased steps:

1. **Synthetic Lab Testing First:** Validate `en-IN` and `te-IN` speech recognition, noise tolerance, and Wispr Flow dictation using synthetic symptom scripts across Chrome and Edge on Windows and Android.
2. **Single-Clinic Controlled Pilot:** Partner with **one** local outpatient clinic (e.g., a general physician clinic in Hyderabad/Vijayawada) using a dedicated intake tablet/laptop at the reception desk.
3. **Telugu & English Usability Testing:** Observe how elderly patients and first-time smartphone users interact with the read-aloud button, microphone button, and confirmation screen, refining wording based on real friction points.
4. **Patient & Doctor Feedback Loop:** Collect qualitative feedback from clinic doctors on report readability, missing-information highlights, and time saved during consultations.
5. **Privacy & Consent Review Before Real Data:** Before capturing any real patient information, replace browser-cloud speech dependencies (where required) with an audited or clinic-approved ASR backend, add explicit clinic consent workflows, and complete applicable Indian digital health privacy (DPDP Act) compliance reviews.

## 3. Privacy & Known Limitations
- **Synthetic Data Only:** All preloaded records (`SC-2026-1042` to `1044`) are synthetic demonstrations.
- **External Speech Services:** Browser Web Speech API and Wispr Flow desktop dictation may transmit audio to their respective vendor cloud services. SunoClinic itself records or stores zero audio and does **not** claim HIPAA compliance.
- **Non-Diagnostic:** SunoClinic does not diagnose conditions, assign triage scores, or recommend treatments.
