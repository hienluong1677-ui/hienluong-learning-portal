import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import LoginModal from './components/LoginModal';
import HomePage from './pages/HomePage';
import SubjectDetailPage from './pages/SubjectDetailPage';
import MaterialsPage from './pages/MaterialsPage';
import QuizPracticePage from './pages/QuizPracticePage';
import AdminPage from './pages/AdminPage';
import { dbService } from './services/db';

export default function App() {
  const [currentTab, setCurrentTab] = useState('home'); // 'home' | 'subject' | 'materials' | 'quiz' | 'admin'
  const [activeSubjectId, setActiveSubjectId] = useState('microeconomics');
  const [quizParams, setQuizParams] = useState({ subjectId: 'microeconomics', chapterId: 1, mode: 'CHAPTER_PRACTICE' });
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);
  const [subjects, setSubjects] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    initApp();
  }, []);

  const initApp = async () => {
    try {
      const initPromise = dbService.init();
      const timeoutPromise = new Promise(res => setTimeout(res, 800));
      await Promise.race([initPromise, timeoutPromise]);
      const subs = await dbService.getSubjects();
      setSubjects(subs);
    } catch (err) {
      console.warn('App init error, using fallback:', err);
    } finally {
      setIsLoading(false);
    }
  };

  const handleNavigate = (tab, subId = null) => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    if (tab === 'subject' && subId) {
      setActiveSubjectId(subId);
    }
    if (tab === 'quiz' && subId) {
      setQuizParams({ subjectId: subId, chapterId: 1, mode: 'CHAPTER_PRACTICE' });
    }
    setCurrentTab(tab);
  };

  const handleStartQuiz = (subjectId, chapterId, mode) => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setQuizParams({ subjectId, chapterId, mode });
    setCurrentTab('quiz');
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-slate-900 flex flex-col items-center justify-center text-white space-y-4">
        <div className="w-12 h-12 border-4 border-purple-500 border-t-purple-300 rounded-full animate-spin" />
        <p className="text-sm font-semibold tracking-wide text-purple-200">
          Đang khởi tạo Không gian học tập Hiền Lương...
        </p>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 selection:bg-purple-600 selection:text-white">
      {/* Navigation Header */}
      <Navbar 
        currentTab={currentTab} 
        setCurrentTab={handleNavigate}
        onOpenLogin={() => setIsLoginModalOpen(true)}
        subjects={subjects}
      />

      {/* Main Content Body */}
      <main className="flex-1">
        {currentTab === 'home' && (
          <HomePage onNavigate={handleNavigate} />
        )}

        {currentTab === 'subject' && (
          <SubjectDetailPage 
            subjectId={activeSubjectId}
            onBack={() => handleNavigate('home')}
            onStartQuiz={handleStartQuiz}
          />
        )}

        {currentTab === 'materials' && (
          <MaterialsPage />
        )}

        {currentTab === 'quiz' && (
          <QuizPracticePage 
            key={`${quizParams.subjectId}_${quizParams.chapterId}_${quizParams.mode}`}
            initialSubjectId={quizParams.subjectId}
            initialChapterId={quizParams.chapterId}
            initialMode={quizParams.mode}
            onBackToHome={() => handleNavigate('home')}
          />
        )}

        {currentTab === 'admin' && (
          <AdminPage onOpenLogin={() => setIsLoginModalOpen(true)} />
        )}
      </main>

      {/* Footer */}
      <Footer onNavigate={handleNavigate} />

      {/* Authentication Modal */}
      <LoginModal 
        isOpen={isLoginModalOpen}
        onClose={() => setIsLoginModalOpen(false)}
        onSuccess={() => {
          // If in admin tab, stay in admin; otherwise keep current
        }}
      />
    </div>
  );
}
