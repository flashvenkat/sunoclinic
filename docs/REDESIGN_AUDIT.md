# SunoClinic — Redesign Audit (Hallmark + Taste Skill + Humanizer)

## 1. Baseline Visual Inspection (Desktop `1366x768` & Mobile `390x844`)
Screenshots were captured via the Antigravity `browser` subagent on `http://localhost:5173/`:
- **Welcome (`1366x768`)**: Centered single-card layout; Privacy Notice extends slightly below the `768px` fold.
- **Welcome (`390x844`)**: Header wraps into 3 rows (`166.4px`), pushing the primary `Start Patient Voice Intake` button mid-cut at the bottom of the mobile fold.
- **Patient Voice Intake (`1366x768`)**: Large mic card + status bar + question heading push the `Previous` and `Next Question` buttons completely below the `768px` fold.
- **Doctor Dashboard (`390x844`)**: Each patient `<article>` is ~`1086–1106px` tall (`3747px` total height for 3 demo records) with card-inside-card nesting.

## 2. Hallmark `sloplint.mjs` Static Findings (24 FAIL, 1 REFLEX, 9 WARN)
Running `node sloplint.mjs src/ --scope app` flagged:
- **Gate 20 (`FAIL`)**: Missing Hallmark CSS stamp on line 1 of `src/index.css`.
- **Gate 48 (`FAIL`)**: 7 hardcoded color/font literals outside `:root` tokens in `src/index.css`.
- **Gate 7a (`FAIL`)**: Pure `#ffffff` in `@media print` body (`src/index.css:46`).
- **Gate 27 (`FAIL`)**: Motion present (`.mic-listening-ring`) without `prefers-reduced-motion: reduce`.
- **Gate 10a (`FAIL`)**: `transition-all` in `IntakeStepPage.jsx:88`.
- **Gate 54 (`FAIL`)**: Eyebrow labels before `<h1>` in `IntakeStepPage.jsx:131` and `DoctorDashboardPage.jsx:22`.
- **Gate 67 (`FAIL`)**: 12px–14px `uppercase tracking-wider` labels across 6 files (`WelcomePage`, `IntakeStepPage`, `VoiceInputPanel`, `ConfirmationPage`, `DoctorDashboardPage`, `PatientReportPage`).
- **Gate 19 (`FAIL`)**: Em-dash `—` in `PatientReportPage.jsx:100`.
- **Gate 26b (`REFLEX`)**: Missing explicit `:disabled` styling patterns.
- **Gate 74 (`WARN`)**: Raw Tailwind palette classes across 9 files instead of semantic CSS custom property tokens.

## 3. Taste Skill & UX Design Critique
1. **Generic SaaS Card-in-Card Look**: Almost every screen wraps everything in `rounded-3xl` white boxes containing `rounded-2xl` grey boxes containing `rounded-xl` pills. It feels like a generic AI template rather than a calm, trustworthy Indian clinical tool.
2. **Cold Slate Palette**: Pure cool `slate-50` + `teal-600` lacks warmth. A warm paper ground (`#FAF9F6` / `#F5F3EE`) paired with deep charcoal ink (`#182026`) and a grounded clinical teal (`#0F766E`) + soft terracotta/ochre warning accents feels distinctly human and welcoming for Indian clinics.
3. **Voice Intake Ergonomics**: On desktop (`1366x768`), the patient must scroll to reach `Next Question` because the mic card takes too much vertical space. A balanced two-zone or compact vertical rhythm keeps the question, mic control, editable transcript, and navigation **all visible without scrolling** on desktop and cleanly reachable on mobile.
4. **Doctor Dashboard Density**: Needs a scannable clinical queue (search + language/review filter + compact summary rows/cards) instead of 3 giant identical cards.
5. **Humanizer Copy Audit**:
   - Replace technical labels like `Recognition Notice (no-speech)` with plain, reassuring guidance: *"We could not hear anything. Tap the microphone and speak clearly, or type below."*
   - Replace `"English Summary (Deterministic)"` with `"English Summary (Auto-formatted from patient answers)"` and a subtle note that it is rule-based, not AI-diagnosed.
   - Remove em-dashes (`—`) and stiff phrasing across English and Telugu copy.

## 4. Proposed Visual Direction & Implementation Plan
1. **Unified Design System (`docs/DESIGN_SYSTEM.md` + `src/styles/tokens.css`)**:
   - Warm clinical paper (`--bg-canvas: #FAF9F6`), crisp card surface (`--bg-surface: #FFFFFF`), subtle warm tint (`--bg-subtle: #F3F1EC`), deep ink (`--ink-primary: #16202A`), secondary ink (`--ink-secondary: #4A5568`), clinical teal accent (`--accent: #0F766E`, `--accent-hover: #0D5E58`), accessible status tokens (listening rose, confirmed emerald, attention amber).
   - Typography: `Plus Jakarta Sans` + `Noto Sans Telugu` with `16px+` readable body, sentence-case labels (zero tracked-caps), `overflow-x: clip` on `html, body`, and `prefers-reduced-motion: reduce`.
2. **Compact, Non-Bloated Header**:
   - Single-row or ultra-compact 2-part mobile header (`~64px` max) so 90%+ of the mobile screen belongs to the patient or doctor.
3. **Redesigned 6 Screens**:
   - **Welcome**: Clear split/focused clinical welcome, all key actions above the fold on both `390x844` and `1366x768`.
   - **Voice Intake & Follow-up**: Tight, calm workspace where Question + Read Aloud + Mic + Live Transcript + Editable Box + Prev/Next fit comfortably in view.
   - **Confirmation**: Clean clinical checklist with inline editing and clear consent.
   - **Doctor Dashboard**: Searchable, filterable patient queue with scannable status and one-click report preview.
   - **Patient Report**: Crisp A4-ready medical intake sheet with zero em-dashes, clean typography, and print/PDF support.
4. **Verification**: Re-run `sloplint.mjs`, `npm run build`, and full browser QA across `360px`, `390px`, `768px`, `1024px`, and `1366px`.
