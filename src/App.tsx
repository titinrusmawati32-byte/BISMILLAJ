import React, { useState, useEffect } from 'react';
import { Student, ExamSubject, AnswerState, ExamStatus } from './types';
import { EXAM_SUBJECTS } from './data';
import LoginScreen from './components/LoginScreen';
import PortalExam from './components/PortalExam';
import CBTWorkspace from './components/CBTWorkspace';
import AnalyticsPortal from './components/AnalyticsPortal';

export default function App() {
  // Initialization state from LocalStorage for ultimate robust persistence
  const [screen, setScreen] = useState<ExamStatus>(() => {
    const cachedScreen = localStorage.getItem('edutest_screen');
    return (cachedScreen as ExamStatus) || 'LOGIN';
  });

  const [activeStudent, setActiveStudent] = useState<Student | null>(() => {
    const cachedStudent = localStorage.getItem('edutest_student');
    return cachedStudent ? JSON.parse(cachedStudent) : null;
  });

  const [activeSubject, setActiveSubject] = useState<ExamSubject | null>(() => {
    const cachedSubjectId = localStorage.getItem('edutest_subject_id');
    if (cachedSubjectId) {
      return EXAM_SUBJECTS.find((s) => s.id === cachedSubjectId) || null;
    }
    return null;
  });

  const [finishedSubject, setFinishedSubject] = useState<ExamSubject | null>(() => {
    const cachedSubId = localStorage.getItem('edutest_finished_subject_id');
    if (cachedSubId) {
      return EXAM_SUBJECTS.find((s) => s.id === cachedSubId) || null;
    }
    return null;
  });

  const [finishedAnswers, setFinishedAnswers] = useState<Record<number, AnswerState>>(() => {
    const cachedFinishedAnswers = localStorage.getItem('edutest_finished_answers');
    return cachedFinishedAnswers ? JSON.parse(cachedFinishedAnswers) : {};
  });

  const [finishedTimeRemaining, setFinishedTimeRemaining] = useState<number>(() => {
    const cachedRem = localStorage.getItem('edutest_finished_time_remaining');
    return cachedRem ? parseInt(cachedRem, 10) : 0;
  });

  // Synchronize dynamic status changes to LocalStorage
  useEffect(() => {
    localStorage.setItem('edutest_screen', screen);
  }, [screen]);

  useEffect(() => {
    if (activeStudent) {
      localStorage.setItem('edutest_student', JSON.stringify(activeStudent));
    } else {
      localStorage.removeItem('edutest_student');
    }
  }, [activeStudent]);

  useEffect(() => {
    if (activeSubject) {
      localStorage.setItem('edutest_subject_id', activeSubject.id);
    } else {
      localStorage.removeItem('edutest_subject_id');
    }
  }, [activeSubject]);

  useEffect(() => {
    if (finishedSubject) {
      localStorage.setItem('edutest_finished_subject_id', finishedSubject.id);
    } else {
      localStorage.removeItem('edutest_finished_subject_id');
    }
  }, [finishedSubject]);

  useEffect(() => {
    if (Object.keys(finishedAnswers).length > 0) {
      localStorage.setItem('edutest_finished_answers', JSON.stringify(finishedAnswers));
    } else {
      localStorage.removeItem('edutest_finished_answers');
    }
  }, [finishedAnswers]);

  useEffect(() => {
    localStorage.setItem('edutest_finished_time_remaining', String(finishedTimeRemaining));
  }, [finishedTimeRemaining]);

  // Handle successful student login
  const handleLoginSuccess = (student: Student) => {
    setActiveStudent(student);
    setScreen('PORTAL');
  };

  // Handle logging out from student registry
  const handleLogout = () => {
    setActiveStudent(null);
    setActiveSubject(null);
    setFinishedSubject(null);
    setFinishedAnswers({});
    setScreen('LOGIN');
    
    // Clear all storage metrics
    localStorage.removeItem('edutest_screen');
    localStorage.removeItem('edutest_student');
    localStorage.removeItem('edutest_subject_id');
    localStorage.removeItem('edutest_finished_subject_id');
    localStorage.removeItem('edutest_finished_answers');
    localStorage.removeItem('edutest_finished_time_remaining');
  };

  // Handle active subject selection to initiate workspace assessment
  const handleStartExam = (subject: ExamSubject) => {
    setActiveSubject(subject);
    setScreen('TESTING');
  };

  // Handle finished test submission
  const handleFinishExam = (finalAnswers: Record<number, AnswerState>, timeRemainingSeconds: number) => {
    setFinishedAnswers(finalAnswers);
    setFinishedSubject(activeSubject);
    setFinishedTimeRemaining(timeRemainingSeconds);
    
    // De-escalate testing parameters
    setActiveSubject(null);
    setScreen('SUBMITTED');
  };

  // Restore state to portal to sit another exam
  const handleRestartPortal = () => {
    setFinishedSubject(null);
    setFinishedAnswers({});
    setFinishedTimeRemaining(0);
    setScreen('PORTAL');
    
    // Purge finished buffers
    localStorage.removeItem('edutest_finished_subject_id');
    localStorage.removeItem('edutest_finished_answers');
    localStorage.removeItem('edutest_finished_time_remaining');
  };

  // State Router Renderer
  const renderScreen = () => {
    switch (screen) {
      case 'PORTAL':
        if (!activeStudent) {
          setScreen('LOGIN');
          return <LoginScreen onLoginSuccess={handleLoginSuccess} />;
        }
        return (
          <PortalExam
            student={activeStudent}
            onLogout={handleLogout}
            onStartExam={handleStartExam}
          />
        );

      case 'TESTING':
        if (!activeStudent || !activeSubject) {
          setScreen('PORTAL');
          return null; // fallback route
        }
        return (
          <CBTWorkspace
            student={activeStudent}
            subject={activeSubject}
            onFinishExam={handleFinishExam}
          />
        );

      case 'SUBMITTED':
        if (!activeStudent || !finishedSubject) {
          setScreen('PORTAL');
          return null; // fallback route
        }
        return (
          <AnalyticsPortal
            student={activeStudent}
            subject={finishedSubject}
            answers={finishedAnswers}
            timeRemainingSeconds={finishedTimeRemaining}
            onRestart={handleRestartPortal}
          />
        );

      case 'LOGIN':
      default:
        return <LoginScreen onLoginSuccess={handleLoginSuccess} />;
    }
  };

  return (
    <div className="bg-[#f7f9fb] min-h-screen text-slate-900 overflow-x-hidden">
      {renderScreen()}
    </div>
  );
}
