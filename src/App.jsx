import { useState, useEffect } from 'react';
import Header from './components/Header';
import WelcomePage from './pages/WelcomePage';
import IntakeStepPage from './pages/IntakeStepPage';
import ConfirmationPage from './pages/ConfirmationPage';
import DoctorDashboardPage from './pages/DoctorDashboardPage';
import PatientReportPage from './pages/PatientReportPage';
import { INTAKE_QUESTIONS } from './data/questions';
import { DEMO_PATIENTS } from './data/demoPatients';
import { buildDeterministicReport } from './utils/summaryBuilder';

const STORAGE_KEY = 'sunoclinic_demo_state_v1';

const EMPTY_ANSWERS = {
  mainComplaint: '',
  startedWhen: '',
  duration: '',
  painDetails: '',
  otherSymptoms: '',
  medications: '',
  allergies: '',
  medicalHistory: '',
};

function loadInitialState() {
  try {
    const raw = sessionStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

export default function App() {
  const saved = loadInitialState();

  const [language, setLanguage] = useState(saved?.language || 'en-IN');
  const [currentPage, setCurrentPage] = useState(saved?.currentPage || 'welcome');
  const [stepIndex, setStepIndex] = useState(saved?.stepIndex || 0);
  const [answers, setAnswers] = useState(saved?.answers || EMPTY_ANSWERS);
  const [patients, setPatients] = useState(saved?.patients || DEMO_PATIENTS);
  const [selectedPatientId, setSelectedPatientId] = useState(
    saved?.selectedPatientId || DEMO_PATIENTS[0].id
  );

  useEffect(() => {
    try {
      sessionStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          language,
          currentPage,
          stepIndex,
          answers,
          patients,
          selectedPatientId,
        })
      );
    } catch {
      // Ignore storage quota or privacy mode errors
    }
  }, [language, currentPage, stepIndex, answers, patients, selectedPatientId]);

  const handleStartIntake = () => {
    setAnswers(EMPTY_ANSWERS);
    setStepIndex(0);
    setCurrentPage('intake');
  };

  const handleUpdateAnswer = (fieldId, value) => {
    setAnswers((prev) => ({
      ...prev,
      [fieldId]: value,
    }));
  };

  const handlePrevStep = () => {
    if (stepIndex <= 0) {
      setCurrentPage('welcome');
    } else if (stepIndex === 1) {
      setStepIndex(0);
      setCurrentPage('intake');
    } else {
      setStepIndex((prev) => prev - 1);
      setCurrentPage('followup');
    }
  };

  const handleNextStep = () => {
    if (stepIndex >= INTAKE_QUESTIONS.length - 1) {
      setCurrentPage('confirmation');
    } else {
      setStepIndex((prev) => prev + 1);
      setCurrentPage('followup');
    }
  };

  const handleSkipStep = (fieldId) => {
    handleUpdateAnswer(fieldId, '');
    handleNextStep();
  };

  const handleEditStepFromConfirm = (idx) => {
    setStepIndex(idx);
    setCurrentPage(idx === 0 ? 'intake' : 'followup');
  };

  const handleConfirmSubmit = () => {
    const newReport = buildDeterministicReport(answers, language);
    setPatients((prev) => [newReport, ...prev]);
    setSelectedPatientId(newReport.id);
    setCurrentPage('report');
  };

  const handleSelectPatient = (id) => {
    setSelectedPatientId(id);
    setCurrentPage('report');
  };

  const handleToggleReviewStatus = (id) => {
    setPatients((prev) =>
      prev.map((p) =>
        p.id === id
          ? {
              ...p,
              doctorReviewStatus:
                p.doctorReviewStatus === 'Reviewed'
                  ? 'Pending Review'
                  : 'Reviewed',
            }
          : p
      )
    );
  };

  const selectedPatient =
    patients.find((p) => p.id === selectedPatientId) || patients[0];

  const viewKey =
    currentPage === 'intake' || currentPage === 'followup'
      ? `${currentPage}-${stepIndex}`
      : currentPage;

  return (
    <div className="dose-backdrop text-[var(--ink-primary)]">
      <div className="dose-daylight" aria-hidden="true" />
      <div className="dose-grain" aria-hidden="true" />

      <Header
        language={language}
        onLanguageChange={setLanguage}
        currentPage={currentPage}
        onNavigate={setCurrentPage}
      />

      <div key={viewKey} className="animate-view-enter">
        {currentPage === 'welcome' && (
          <WelcomePage
            language={language}
            onLanguageChange={setLanguage}
            onStartIntake={handleStartIntake}
            onOpenDashboard={() => setCurrentPage('dashboard')}
          />
        )}

        {(currentPage === 'intake' || currentPage === 'followup') && (
          <IntakeStepPage
            language={language}
            stepIndex={stepIndex}
            answers={answers}
            onUpdateAnswer={handleUpdateAnswer}
            onPrev={handlePrevStep}
            onNext={handleNextStep}
            onSkip={handleSkipStep}
          />
        )}

        {currentPage === 'confirmation' && (
          <ConfirmationPage
            language={language}
            answers={answers}
            onUpdateAnswer={handleUpdateAnswer}
            onEditStep={handleEditStepFromConfirm}
            onBack={() => {
              setStepIndex(INTAKE_QUESTIONS.length - 1);
              setCurrentPage('followup');
            }}
            onConfirmSubmit={handleConfirmSubmit}
          />
        )}

        {currentPage === 'dashboard' && (
          <DoctorDashboardPage
            patients={patients}
            onSelectPatient={handleSelectPatient}
            onStartNewIntake={handleStartIntake}
          />
        )}

        {currentPage === 'report' && (
          <PatientReportPage
            patient={selectedPatient}
            onBackToDashboard={() => setCurrentPage('dashboard')}
            onToggleReviewStatus={handleToggleReviewStatus}
          />
        )}
      </div>
    </div>
  );
}
