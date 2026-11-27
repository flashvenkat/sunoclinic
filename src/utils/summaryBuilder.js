import { INTAKE_QUESTIONS } from '../data/questions.js';

const TELUGU_PHRASE_MAP = [
  ['జ్వరం', 'fever'],
  ['తలనొప్పి', 'headache'],
  ['కడుపు నొప్పి', 'stomach pain'],
  ['దగ్గు', 'cough'],
  ['జలుబు', 'cold'],
  ['వికారం', 'nausea'],
  ['వాంతులు', 'vomiting'],
  ['తలతిరగడం', 'dizziness'],
  ['నీరసం', 'weakness'],
  ['అలసట', 'fatigue'],
  ['చలి', 'chills'],
  ['నొప్పి లేదు', 'no pain'],
  ['నొప్పి', 'pain'],
  ['రెండు రోజులు', 'two days'],
  ['మూడు రోజులు', 'three days'],
  ['నిన్న', 'yesterday'],
  ['మొన్న', 'day before yesterday'],
  ['ఈరోజు', 'today'],
  ['ఉదయం', 'morning'],
  ['రాత్రి', 'night'],
  ['మందులు', 'medicines'],
  ['పారాసెటమాల్', 'paracetamol'],
  ['షుగర్', 'diabetes'],
  ['మధుమేహం', 'diabetes'],
  ['బీపీ', 'blood pressure'],
  ['రక్తపోటు', 'blood pressure'],
  ['అలెర్జీలు లేవు', 'no known allergies'],
  ['ఏమీ లేదు', 'none'],
  ['లేదు', 'none / no'],
];

function containsTelugu(text) {
  return /[\u0C00-\u0C7F]/.test(text);
}

function deterministicTranslateSegment(text) {
  const trimmed = (text || '').trim();
  if (!trimmed) return '';
  if (!containsTelugu(trimmed)) {
    return trimmed;
  }

  let matchedHints = [];
  for (const [te, en] of TELUGU_PHRASE_MAP) {
    if (trimmed.includes(te) && !matchedHints.includes(en)) {
      matchedHints.push(en);
    }
  }

  if (matchedHints.length > 0) {
    return `${trimmed} [Detected terms: ${matchedHints.join(', ')}; clinician review recommended for full Telugu context]`;
  }
  return `${trimmed} [Original Telugu text — clinician/translator review needed]`;
}

export function getMissingInformation(answers) {
  const missing = [];
  for (const q of INTAKE_QUESTIONS) {
    const val = (answers[q.id] || '').trim();
    if (!val) {
      missing.push(q.label['en-IN']);
    }
  }
  return missing;
}

export function buildDeterministicReport(answers, language) {
  const missingInformation = getMissingInformation(answers);

  const originalParts = INTAKE_QUESTIONS.map((q) => {
    const val = (answers[q.id] || '').trim();
    return val ? `${q.label[language]}: ${val}` : null;
  }).filter(Boolean);

  const originalStatement =
    originalParts.length > 0
      ? originalParts.join(' | ')
      : 'No statement recorded.';

  const summaryParts = INTAKE_QUESTIONS.map((q) => {
    const val = (answers[q.id] || '').trim();
    if (!val) return null;
    const translated = deterministicTranslateSegment(val);
    return `${q.label['en-IN']}: ${translated}`;
  }).filter(Boolean);

  if (missingInformation.length > 0) {
    summaryParts.push(`Missing Information: ${missingInformation.join(', ')}`);
  }

  const englishSummary =
    summaryParts.length > 0
      ? summaryParts.join('. ') + '.'
      : 'No patient responses were provided.';

  const randomSuffix = Math.floor(1000 + Math.random() * 9000);
  const id = `SC-2026-${randomSuffix}`;

  return {
    id,
    createdAt: new Date().toISOString(),
    language,
    patientConfirmed: true,
    doctorReviewStatus: 'Pending Review',
    isSyntheticDemo: false,
    answers: { ...answers },
    originalStatement,
    englishSummary,
    missingInformation,
  };
}
