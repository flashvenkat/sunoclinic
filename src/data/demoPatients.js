export const DEMO_PATIENTS = [
  {
    id: 'SC-2026-1042',
    createdAt: '2026-11-27T08:10:00+05:30',
    language: 'te-IN',
    patientConfirmed: true,
    doctorReviewStatus: 'Pending Review',
    isSyntheticDemo: true,
    answers: {
      mainComplaint: 'రెండు రోజులుగా జ్వరం మరియు తీవ్రమైన తలనొప్పి ఉంది.',
      startedWhen: 'మొన్న రాత్రి మొదలైంది',
      duration: 'రెండు రోజులుగా నిరంతరంగా ఉంది',
      painDetails: 'నుదురు భాగంలో మధ్యస్థం నుండి ఎక్కువ తలనొప్పి',
      otherSymptoms: 'చలిగా ఉంది, అలసటగా అనిపిస్తోంది',
      medications: 'నిన్న రాత్రి పారాసెటమాల్ 500mg వేసుకున్నాను',
      allergies: '',
      medicalHistory: 'గతంలో షుగర్ లేదా బీపీ లేదు',
    },
    originalStatement:
      'రెండు రోజులుగా జ్వరం మరియు తీవ్రమైన తలనొప్పి ఉంది. మొన్న రాత్రి మొదలైంది. చలిగా ఉంది, అలసటగా అనిపిస్తోంది. నిన్న రాత్రి పారాసెటమాల్ 500mg వేసుకున్నాను.',
    englishSummary:
      'Patient reported in Telugu: Fever and headache (reported as two days). Started night before last, continuous for two days. Moderate-to-severe forehead headache. Associated chills and fatigue. Took Paracetamol 500mg last night. No past diabetes or blood pressure reported. Allergies not provided.',
    missingInformation: ['Known Allergies'],
  },
  {
    id: 'SC-2026-1043',
    createdAt: '2026-11-27T07:45:00+05:30',
    language: 'en-IN',
    patientConfirmed: true,
    doctorReviewStatus: 'Pending Review',
    isSyntheticDemo: true,
    answers: {
      mainComplaint: 'Dry cough and mild sore throat since 4 days.',
      startedWhen: 'Monday morning',
      duration: '4 days, worse at night',
      painDetails: 'Mild throat irritation when swallowing',
      otherSymptoms: 'Mild body ache, no fever measured',
      medications: 'Warm salt water gargles and cough lozenges',
      allergies: 'No known drug allergies',
      medicalHistory: 'Mild seasonal asthma in childhood, none currently',
    },
    originalStatement:
      'Dry cough and mild sore throat since 4 days. Worse at night. Mild throat irritation when swallowing.',
    englishSummary:
      'Main complaint: Dry cough and mild sore throat since 4 days (started Monday morning, worse at night). Mild throat irritation when swallowing. Other symptoms: Mild body ache, no fever measured. Medications: Warm salt water gargles and cough lozenges. Allergies: No known drug allergies. Medical history: Mild seasonal asthma in childhood.',
    missingInformation: [],
  },
  {
    id: 'SC-2026-1044',
    createdAt: '2026-11-27T07:15:00+05:30',
    language: 'te-IN',
    patientConfirmed: true,
    doctorReviewStatus: 'Pending Review',
    isSyntheticDemo: true,
    answers: {
      mainComplaint: 'కడుపు నొప్పి and acidity feeling after eating lunch.',
      startedWhen: '3 days ago',
      duration: 'Comes and goes after meals',
      painDetails: 'Upper stomach burning pain, moderate',
      otherSymptoms: 'వికారం (nausea), bloating',
      medications: 'None',
      allergies: 'Sulfa tablets allergy',
      medicalHistory: '',
    },
    originalStatement:
      'కడుపు నొప్పి and acidity feeling after eating lunch. Comes and goes after meals. Upper stomach burning pain, moderate. వికారం (nausea), bloating.',
    englishSummary:
      'Mixed Telugu-English intake: Stomach pain and acidity feeling after eating lunch, starting 3 days ago, intermittent after meals. Moderate upper stomach burning pain. Other symptoms: Nausea and bloating. Medications: None. Allergies: Sulfa tablets allergy. Relevant medical history not provided.',
    missingInformation: ['Relevant Medical History'],
  },
];
