# SunoClinic Design System (Hallmark "Dose" Adaptation)

## 1. Visual Identity & Atmosphere
SunoClinic uses **Hallmark Dose** adapted for Indian healthcare: warm morning paper (`oklch(97.6% 0.011 88)`), subtle fractal-noise paper grain, soft drifting daylight panes, green-black ink (`oklch(21% 0.025 170)`), pharmacy green (`oklch(48% 0.125 160)`), tactile moulded controls, and `DM Mono` clinical reference labels.

## 2. Typography Scale & Pairings
| Role | Font Family | Weight & Scale | Purpose |
|---|---|---|---|
| Display / Headings | `Schibsted Grotesk`, `Noto Sans Telugu` | `600–700`, `-0.025em` tracking | Calm, authoritative clinical headings |
| Body / Forms | `Instrument Sans`, `Noto Sans Telugu` | `400–600`, `16px+` | High-legibility patient questions & answers |
| Clinical Labels | `DM Mono` | `400–500`, `tabular-nums` | Reference IDs (`SC-2026-XXXX`), timestamps, step counters |

## 3. Color Tokens (`src/styles/tokens.css`)
- `--bg-canvas`: `oklch(97.6% 0.011 88)` (warm morning paper)
- `--bg-surface`: `oklch(99.3% 0.005 88)` (crisp report/card surface)
- `--bg-subtle`: `oklch(95.6% 0.014 148)` (soft sage-tinted surface)
- `--ink-primary`: `oklch(21% 0.025 170)` (green-black ink)
- `--accent`: `oklch(48% 0.125 160)` (pharmacy green)
- `--status-listen`: `oklch(49% 0.18 14)` (active microphone rose)

## 4. Motion & Tactile Controls
- **Tactile Buttons (`.btn-tactile`, `.btn-tactile-primary`)**: 1px top glint, 2–3px lower rim, `translateY(-1px)` hover, `translateY(2px–3px)` press.
- **View Transitions (`.animate-view-enter`)**: Smooth 380ms `cubic-bezier(0.22, 1, 0.36, 1)` transform + opacity entrance.
- **Real Audio Waveform (`useAudioWaveform`)**: Uses Web Audio API `AnalyserNode` (`transform: scaleY`) only when real microphone audio is active. Never fabricates fake bars.
- **Reduced Motion**: `@media (prefers-reduced-motion: reduce)` disables daylight drift, view entrance, button transitions, and mic pulse ring.
