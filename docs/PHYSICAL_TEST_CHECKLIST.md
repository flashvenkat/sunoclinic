# SunoClinic — Windows Laptop Physical Device Testing Checklist

Perform these checks manually on your Windows laptop in **Google Chrome** or **Microsoft Edge** before submitting:

- [ ] **1. Chrome Microphone Permission:** Open `http://localhost:5173/`, click **Start Patient Intake**, tap the microphone button, and click **Allow** when Chrome asks for microphone access. Confirm the status badge updates to `Allowed`.
- [ ] **2. English Speech Recognition (`en-IN`):** With `EN` selected, tap the microphone, say *"Fever and headache for two days"*, and confirm live interim text appears in **Hearing now** and final text inserts into the answer box.
- [ ] **3. Telugu Speech Recognition (`te-IN`):** Switch to `తెలుగు`, tap the microphone, speak a Telugu phrase (e.g., *"రెండు రోజులుగా జ్వరం ఉంది"*), and verify whether your browser/OS supports `te-IN` recognition (or falls back cleanly to manual typing if unsupported).
- [ ] **4. Question Read-Aloud (`SpeechSynthesis`):** Click **Listen to question** in both English and Telugu and confirm audio plays clearly (noting if your Windows device has a Telugu TTS voice installed).
- [ ] **5. Wispr Flow Hotkey & Conflict Prevention:** Ensure SunoClinic's in-app microphone is **idle (`Ready`)** (do **not** run both at once). Click inside the answer box, press your **Wispr Flow Pro** hotkey, and dictate *"Started yesterday morning"*.
- [ ] **6. Cursor Insertion & Editing:** Place the cursor in the middle of existing text in the answer box, dictate or use the in-app mic, and confirm text inserts at the cursor without deleting surrounding words. Manually edit one word afterward.
- [ ] **7. Permission Denial Recovery:** Temporarily block microphone permission in Chrome's address-bar site settings, tap the mic button, and verify the clear error message appears and manual typing still works.
- [ ] **8. Complete Patient-to-Doctor Workflow & Print/PDF:** Complete or skip all 8 questions, edit an answer on Confirmation, check the consent box, generate the Patient Report, click **Download PDF** (choose *Save as PDF* in print preview), and verify the A4 layout.
