# SunoClinic — Art Direction & Concept Evaluation (Phase 2)

## 1. Three Evaluated Directions

| Criterion | Direction A: Hallmark "Dose" (Clinical Daylight) | Direction B: Swiss Editorial Minimalism | Direction C: Dark Voice Studio ("Rim") |
|---|---|---|---|
| **Brand Identity** | Warm morning paper, fibre grain, window light, pharmacy green, moulded tactile controls | Crisp ivory, sharp 4px rules, serif display | Dark charcoal, amber signal, mono labels |
| **Healthcare Trust** | High: calm, unhurried, human, built for patients and clinics | Moderate-High: feels like a publication | Low for clinics: dark mode hurts bright-room legibility |
| **Typography** | `Schibsted Grotesk` + `Instrument Sans` + `Noto Sans Telugu` + `DM Mono` | `Newsreader` + `Inter` + `Noto Sans Telugu` | `Switzer` + `Geist Mono` |
| **Layout Originality** | Tactile moulded controls, asymmetric split welcome, pharmacy-label clinical metadata | Rigid 12-column editorial grid | Console-like split panes |
| **Motion Possibilities** | Gentle 90s drifting daylight panes, tactile 3px button press, real `AnalyserNode` voice bars | Minimal fade transitions | High-tech shader/pulse |
| **Accessibility** | High contrast green-black ink on warm paper, large 52px+ targets | Good contrast, smaller targets | Poor for A4 print & elderly outdoor use |
| **Dashboard Usability** | Crisp clinical queue with `DM Mono` patient IDs and clear review states | Good table density | High eye strain in clinic lighting |

## 2. Selected Direction: Direction A — Hallmark "Dose" Adapted for SunoClinic
- **Why chosen:** Hallmark's **Dose** theme was specifically crafted for patient care, elderly usability, and calm clinical trust. Pairing Dose's warm morning paper (`oklch(97.6% 0.011 88)`), green-black ink (`oklch(21% 0.025 170)`), pharmacy green (`oklch(50% 0.13 160)`), moulded tactile controls, and `DM Mono` clinical labels with full `Noto Sans Telugu` glyph coverage gives SunoClinic an unmistakable, startup-grade identity.
- **Background & Atmosphere:** Subtle SVG fractal-noise fibre grain over warm morning paper with slow, soft window-light panes (`prefers-reduced-motion: reduce` keeps light still).
- **Real Audio Waveform:** Uses Web Audio API `AnalyserNode` (`transform: scaleY`) only when real microphone audio activity is measurable—never a fake animated waveform.
