export const LANGUAGES = {
  'en-IN': {
    code: 'en-IN',
    label: 'English (India)',
    shortLabel: 'EN',
    nativeLabel: 'English',
  },
  'te-IN': {
    code: 'te-IN',
    label: 'తెలుగు (భారతదేశం)',
    shortLabel: 'తెలుగు',
    nativeLabel: 'తెలుగు',
  },
};

export const INTAKE_QUESTIONS = [
  {
    id: 'mainComplaint',
    stepNumber: 1,
    required: true,
    label: {
      'en-IN': 'Main health concern',
      'te-IN': 'ప్రధాన ఆరోగ్య సమస్య',
    },
    question: {
      'en-IN': 'What health problem brings you to the clinic today?',
      'te-IN': 'ఈరోజు మీరు క్లినిక్‌కి రావడానికి ప్రధాన ఆరోగ్య సమస్య ఏమిటి?',
    },
    hint: {
      'en-IN': 'For example: fever and headache since yesterday, or stomach pain.',
      'te-IN': 'ఉదాహరణకు: నిన్నటి నుండి జ్వరం మరియు తలనొప్పి, లేదా కడుపు నొప్పి.',
    },
    placeholder: {
      'en-IN': 'Tap the microphone to speak, or type your answer here...',
      'te-IN': 'మాట్లాడటానికి మైక్రోఫోన్ నొక్కండి, లేదా ఇక్కడ టైప్ చేయండి...',
    },
  },
  {
    id: 'startedWhen',
    stepNumber: 2,
    required: false,
    label: {
      'en-IN': 'When it started',
      'te-IN': 'ఎప్పుడు మొదలైంది',
    },
    question: {
      'en-IN': 'When did you first notice this problem?',
      'te-IN': 'ఈ సమస్యను మీరు మొదటిసారి ఎప్పుడు గమనించారు?',
    },
    hint: {
      'en-IN': 'For example: yesterday morning, 3 days ago, or last week.',
      'te-IN': 'ఉదాహరణకు: నిన్న ఉదయం, 3 రోజుల క్రితం, లేదా గత వారం.',
    },
    placeholder: {
      'en-IN': 'Speak or type when it started...',
      'te-IN': 'ఎప్పుడు మొదలైందో చెప్పండి లేదా టైప్ చేయండి...',
    },
  },
  {
    id: 'duration',
    stepNumber: 3,
    required: false,
    label: {
      'en-IN': 'How long it lasts',
      'te-IN': 'ఎంతకాలంగా ఉంది',
    },
    question: {
      'en-IN': 'How long has it lasted, and is it constant or does it come and go?',
      'te-IN': 'ఇది ఎంతకాలంగా ఉంది? ఎప్పుడూ ఉంటుందా లేదా వచ్చి పోతుందా?',
    },
    hint: {
      'en-IN': 'For example: continuous for 2 days, or mostly at night.',
      'te-IN': 'ఉదాహరణకు: 2 రోజులుగా నిరంతరంగా ఉంది, లేదా రాత్రిపూట ఎక్కువగా.',
    },
    placeholder: {
      'en-IN': 'Speak or type how long it has lasted...',
      'te-IN': 'ఎంతకాలంగా ఉందో చెప్పండి లేదా టైప్ చేయండి...',
    },
  },
  {
    id: 'painDetails',
    stepNumber: 4,
    required: false,
    label: {
      'en-IN': 'Pain location and level',
      'te-IN': 'నొప్పి ప్రదేశం మరియు తీవ్రత',
    },
    question: {
      'en-IN': 'If you have pain, where is it and how strong does it feel (mild, moderate, or severe)?',
      'te-IN': 'మీకు నొప్పి ఉంటే, అది ఎక్కడ ఉంది మరియు ఎంత తీవ్రంగా ఉంది (తక్కువ, మధ్యస్థం, లేదా ఎక్కువ)?',
    },
    hint: {
      'en-IN': 'If you have no pain, say "No pain" or skip this question.',
      'te-IN': 'మీకు నొప్పి లేకపోతే "నొప్పి లేదు" అని చెప్పండి లేదా దాటవేయండి.',
    },
    placeholder: {
      'en-IN': 'For example: moderate pain in lower right stomach, or no pain.',
      'te-IN': 'ఉదాహరణకు: కడుపులో మధ్యస్థ నొప్పి, లేదా నొప్పి లేదు.',
    },
  },
  {
    id: 'otherSymptoms',
    stepNumber: 5,
    required: false,
    label: {
      'en-IN': 'Other symptoms',
      'te-IN': 'ఇతర లక్షణాలు',
    },
    question: {
      'en-IN': 'Have you noticed any other symptoms, such as fever, cough, nausea, or dizziness?',
      'te-IN': 'జ్వరం, దగ్గు, వికారం లేదా తలతిరగడం వంటి ఇతర లక్షణాలు ఏవైనా ఉన్నాయా?',
    },
    hint: {
      'en-IN': 'Mention anything else that feels unusual.',
      'te-IN': 'మీరు గమనించిన ఇతర మార్పులను చెప్పండి.',
    },
    placeholder: {
      'en-IN': 'Speak or type any other symptoms...',
      'te-IN': 'ఇతర లక్షణాలను చెప్పండి లేదా టైప్ చేయండి...',
    },
  },
  {
    id: 'medications',
    stepNumber: 6,
    required: false,
    label: {
      'en-IN': 'Current medicines',
      'te-IN': 'ప్రస్తుత మందులు',
    },
    question: {
      'en-IN': 'Are you taking any medicines, tablets, or home remedies right now?',
      'te-IN': 'మీరు ప్రస్తుతం ఏవైనా మందులు, మాత్రలు లేదా ఇంటి చిట్కాలు వాడుతున్నారా?',
    },
    hint: {
      'en-IN': 'For example: Paracetamol 500mg, daily BP tablet, or none.',
      'te-IN': 'ఉదాహరణకు: పారాసెటమాల్, బీపీ మాత్ర, లేదా ఏమీ లేదు.',
    },
    placeholder: {
      'en-IN': 'Speak or type your current medicines...',
      'te-IN': 'ప్రస్తుతం వాడుతున్న మందులను చెప్పండి లేదా టైప్ చేయండి...',
    },
  },
  {
    id: 'allergies',
    stepNumber: 7,
    required: false,
    label: {
      'en-IN': 'Known allergies',
      'te-IN': 'అలెర్జీలు',
    },
    question: {
      'en-IN': 'Do you have any allergies to medicines, injections, or foods?',
      'te-IN': 'మీకు మందులు, ఇంజెక్షన్లు లేదా ఆహారం వల్ల ఏవైనా అలెర్జీలు ఉన్నాయా?',
    },
    hint: {
      'en-IN': 'For example: Penicillin allergy, sulfa drugs, or no known allergies.',
      'te-IN': 'ఉదాహరణకు: పెన్సిలిన్ అలెర్జీ, లేదా అలెర్జీలు లేవు.',
    },
    placeholder: {
      'en-IN': 'Speak or type any allergies...',
      'te-IN': 'అలెర్జీలు ఉంటే చెప్పండి లేదా టైప్ చేయండి...',
    },
  },
  {
    id: 'medicalHistory',
    stepNumber: 8,
    required: false,
    label: {
      'en-IN': 'Past medical history',
      'te-IN': 'గత వైద్య చరిత్ర',
    },
    question: {
      'en-IN': 'Do you have any ongoing conditions like diabetes, high blood pressure, asthma, or past surgeries?',
      'te-IN': 'మీకు గతంలో మధుమేహం (షుగర్), అధిక రక్తపోటు (బీపీ), ఆస్తమా లేదా శస్త్రచికిత్సలు జరిగాయా?',
    },
    hint: {
      'en-IN': 'For example: Type 2 diabetes for 5 years, or none.',
      'te-IN': 'ఉదాహరణకు: 5 సంవత్సరాలుగా షుగర్ ఉంది, లేదా ఏమీ లేదు.',
    },
    placeholder: {
      'en-IN': 'Speak or type relevant medical history...',
      'te-IN': 'మీ వైద్య చరిత్రను చెప్పండి లేదా టైప్ చేయండి...',
    },
  },
];

export const UI_TEXT = {
  'en-IN': {
    appName: 'SunoClinic',
    tagline: 'Voice-First Patient Intake',
    welcomeTitle: 'Tell your doctor how you feel, in your own voice.',
    welcomeSubtitle:
      'Speak in English or Telugu to answer eight short questions. Your responses are organized into a clear summary for your doctor to review.',
    howItWorksTitle: 'How this works',
    howItWorksSteps: [
      'Speak or type your answers one question at a time.',
      'Review and fix any words before submitting.',
      'Your doctor receives a clean summary for your visit.',
    ],
    startIntake: 'Start Patient Intake',
    openDoctorDashboard: 'Doctor Dashboard',
    privacyTitle: 'Privacy and browser speech notice',
    privacyBody:
      'SunoClinic uses your browser Web Speech API. Your browser vendor may send speech audio to an external recognition service to convert voice to text. SunoClinic itself does not record or permanently store audio.',
    stepOf: (curr, total) => `Question ${curr} of ${total}`,
    intakeSectionTitle: 'Patient Voice Intake',
    followupSectionTitle: 'Follow-up Questions',
    readAloud: 'Listen to question',
    stopReading: 'Stop audio',
    ttsUnsupported: 'Voice playback is not available in this browser.',
    tapToSpeak: 'Tap to speak',
    tapToStop: 'Tap to stop listening',
    startingMic: 'Starting microphone...',
    listeningPrompt: 'Listening now. Speak clearly at a normal pace.',
    readyPrompt: 'Ready when you are. Tap the microphone or type below.',
    recognizedHint: 'Speech captured. You can edit the text below anytime.',
    micUnsupported: 'Voice input is not supported in this browser',
    micUnsupportedHelp:
      'Please use Google Chrome or Microsoft Edge for voice input, or type your answer in the box below.',
    permStatusLabel: 'Microphone',
    listenStatusLabel: 'Status',
    interimLabel: 'Hearing now',
    answerLabel: 'Your answer (you can edit this)',
    retryVoice: 'Try voice again',
    previous: 'Back',
    next: 'Next question',
    reviewAnswers: 'Review answers',
    skipQuestion: 'Skip',
    confirmTitle: 'Check your answers before sending',
    confirmSubtitle:
      'Please read through your answers. You can edit any line or go back to speak again.',
    editAnswer: 'Edit text',
    voiceEdit: 'Speak again',
    missingValue: 'Not answered',
    confirmCheckbox:
      'I have checked my answers and want to share them with my doctor.',
    submitToDoctor: 'Confirm and create report',
    disclaimerBanner:
      'Note: SunoClinic organizes what you tell us. It does not diagnose conditions or suggest medicines. Only your doctor will review and advise you.',
  },
  'te-IN': {
    appName: 'SunoClinic',
    tagline: 'వాయిస్ ఆధారిత రోగి నమోదు',
    welcomeTitle: 'మీ ఆరోగ్య సమస్యను మీ స్వంత మాటల్లో డాక్టర్‌కు చెప్పండి.',
    welcomeSubtitle:
      'తెలుగు లేదా ఇంగ్లీష్‌లో మాట్లాడి ఎనిమిది చిన్న ప్రశ్నలకు సమాధానం ఇవ్వండి. డాక్టర్ పరిశీలన కోసం మీ వివరాలు స్పష్టంగా సిద్ధం చేయబడతాయి.',
    howItWorksTitle: 'ఇది ఎలా పనిచేస్తుంది',
    howItWorksSteps: [
      'ఒక్కో ప్రశ్నకు మాట్లాడి లేదా టైప్ చేసి సమాధానం ఇవ్వండి.',
      'పంపే ముందు మీ మాటలను సరిచూసి మార్చుకోండి.',
      'మీ డాక్టర్‌కు స్పష్టమైన రిపోర్ట్ అందుతుంది.',
    ],
    startIntake: 'నమోదు ప్రారంభించండి',
    openDoctorDashboard: 'డాక్టర్ డ్యాష్‌బోర్డ్',
    privacyTitle: 'గోప్యత మరియు బ్రౌజర్ వాయిస్ గమనిక',
    privacyBody:
      'SunoClinic మీ బ్రౌజర్ Web Speech API ని ఉపయోగిస్తుంది. వాయిస్‌ను టెక్స్ట్‌గా మార్చడానికి మీ బ్రౌజర్ సంస్థ బాహ్య సేవకు ఆడియోను పంపవచ్చు. SunoClinic ఎటువంటి ఆడియోను రికార్డ్ చేయదు లేదా శాశ్వతంగా నిల్వ చేయదు.',
    stepOf: (curr, total) => `ప్రశ్న ${curr} / ${total}`,
    intakeSectionTitle: 'రోగి వాయిస్ నమోదు',
    followupSectionTitle: 'తదుపరి ప్రశ్నలు',
    readAloud: 'ప్రశ్న వినండి',
    stopReading: 'ఆపండి',
    ttsUnsupported: 'ఈ బ్రౌజర్‌లో వాయిస్ ప్లేబ్యాక్ అందుబాటులో లేదు.',
    tapToSpeak: 'మాట్లాడటానికి నొక్కండి',
    tapToStop: 'వినడం ఆపడానికి నొక్కండి',
    startingMic: 'మైక్రోఫోన్ సిద్ధమవుతోంది...',
    listeningPrompt: 'ఇప్పుడు వింటోంది. సాధారణ వేగంతో స్పష్టంగా మాట్లాడండి.',
    readyPrompt: 'మీరు సిద్ధంగా ఉన్నప్పుడు మైక్రోఫోన్ నొక్కండి లేదా క్రింద టైప్ చేయండి.',
    recognizedHint: 'మీ మాటలు నమోదయ్యాయి. అవసరమైతే క్రింద మార్చుకోవచ్చు.',
    micUnsupported: 'ఈ బ్రౌజర్‌లో వాయిస్ ఇన్‌పుట్ అందుబాటులో లేదు',
    micUnsupportedHelp:
      'వాయిస్ కోసం Google Chrome లేదా Microsoft Edge ఉపయోగించండి, లేదా క్రింది బాక్స్‌లో టైప్ చేయండి.',
    permStatusLabel: 'మైక్రోఫోన్',
    listenStatusLabel: 'స్థితి',
    interimLabel: 'ప్రస్తుతం వింటున్నది',
    answerLabel: 'మీ సమాధానం (మార్చుకోవచ్చు)',
    retryVoice: 'మళ్లీ మాట్లాడండి',
    previous: 'వెనుకకు',
    next: 'తరువాతి ప్రశ్న',
    reviewAnswers: 'సమాధానాలు చూడండి',
    skipQuestion: 'దాటవేయండి',
    confirmTitle: 'పంపే ముందు మీ వివరాలను సరిచూసుకోండి',
    confirmSubtitle:
      'దయచేసి క్రింది సమాధానాలను చదవండి. మీరు ఏ సమాధానాన్నైనా మార్చవచ్చు లేదా మళ్లీ మాట్లాడవచ్చు.',
    editAnswer: 'టెక్స్ట్ మార్చు',
    voiceEdit: 'మళ్లీ మాట్లాడు',
    missingValue: 'సమాధానం ఇవ్వలేదు',
    confirmCheckbox:
      'నేను నా సమాధానాలను సరిచూశాను మరియు వాటిని నా డాక్టర్‌తో పంచుకోవడానికి అంగీకరిస్తున్నాను.',
    submitToDoctor: 'నిర్ధారించి రిపోర్ట్ తయారు చేయండి',
    disclaimerBanner:
      'గమనిక: SunoClinic మీరు చెప్పిన వివరాలను మాత్రమే క్రమబద్ధీకరిస్తుంది. ఇది వ్యాధి నిర్ధారణ చేయదు లేదా మందులు సూచించదు. మీ డాక్టర్ మాత్రమే మిమ్మల్ని పరిశీలిస్తారు.',
  },
};
