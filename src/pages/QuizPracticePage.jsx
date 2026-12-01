import React, { useState, useEffect, useRef } from 'react';
import { 
  Play, 
  Clock, 
  CheckCircle2, 
  Flag, 
  AlertCircle, 
  RotateCcw, 
  Award, 
  BookOpen, 
  Lock, 
  Mail, 
  User, 
  ArrowLeft,
  ChevronDown,
  Sparkles
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { dbService } from '../services/db';
import { authService } from '../services/auth';

export default function QuizPracticePage({ 
  initialSubjectId = 'microeconomics', 
  initialChapterId = 1, 
  initialMode = 'CHAPTER_PRACTICE',
  onBackToHome
}) {
  const [currentUser, setCurrentUser] = useState(authService.getUser());
  const [subjects, setSubjects] = useState([]);

  // Setup form states
  const [selectedSubjectId, setSelectedSubjectId] = useState(initialSubjectId);
  const [selectedChapterId, setSelectedChapterId] = useState(initialChapterId);
  const [mode, setMode] = useState(initialMode); // 'CHAPTER_PRACTICE' | 'FULL_EXAM'

  // Login form state (if not logged in)
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [loginError, setLoginError] = useState('');
  const [loginLoading, setLoginLoading] = useState(false);

  // Active Exam state
  const [isStarted, setIsStarted] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [quizQuestions, setQuizQuestions] = useState([]); // Sanitized questions (WITHOUT correctAnswer or explanation)
  const [userAnswers, setUserAnswers] = useState({}); // { [qId]: 'A' | 'B' | 'C' | 'D' }
  const [flaggedQuestions, setFlaggedQuestions] = useState({}); // { [qId]: boolean }
  const [timeLeftSeconds, setTimeLeftSeconds] = useState(0);
  const [totalDurationSeconds, setTotalDurationSeconds] = useState(0);
  const [showConfirmModal, setShowConfirmModal] = useState(false);
  const [mobilePaletteOpen, setMobilePaletteOpen] = useState(false);

  // Score Result state (ONLY score & summary, NEVER answers)
  const [scoreResult, setScoreResult] = useState(null);

  const questionRefs = useRef({});

  useEffect(() => {
    const unsub = authService.subscribe(u => setCurrentUser(u));
    loadSubjects();
    return () => unsub();
  }, []);

  const loadSubjects = async () => {
    const subs = await dbService.getSubjects();
    setSubjects(subs);
  };

  // Login handler
  const handleLogin = async (e) => {
    e.preventDefault();
    setLoginError('');
    setLoginLoading(true);
    try {
      const res = await authService.login(loginEmail, loginPassword);
      if (res.success) {
        setCurrentUser(res.user);
      } else {
        setLoginError(res.message || 'Email hoặc mật khẩu không chính xác.');
      }
    } catch (err) {
      setLoginError('Lỗi kết nối xác thực. Vui lòng thử lại.');
    } finally {
      setLoginLoading(false);
    }
  };

  const quickFillStudent = () => {
    setLoginEmail('student@hienluong.edu.vn');
    setLoginPassword('123456');
    setLoginError('');
  };

  const quickFillAdmin = () => {
    setLoginEmail('hienluong1677@gmail.com');
    setLoginPassword('Dinhtran1234@');
    setLoginError('');
  };

  // Timer countdown
  useEffect(() => {
    if (!isStarted || isSubmitted) return;

    const timer = setInterval(() => {
      setTimeLeftSeconds(prev => {
        if (prev <= 1) {
          clearInterval(timer);
          handleSubmitQuiz();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [isStarted, isSubmitted]);

  // Start Exam
  const handleStartQuiz = async () => {
    if (!currentUser) return;

    const count = mode === 'CHAPTER_PRACTICE' ? 20 : 40;
    const durationMins = mode === 'CHAPTER_PRACTICE' ? 45 : 60;

    // Secure generation: questions in paper DO NOT contain correctAnswer or explanation
    const paper = await dbService.generateSecureQuizPaper({
      subjectId: selectedSubjectId,
      chapterId: selectedChapterId,
      mode,
      count
    });

    if (!paper || paper.length === 0) {
      alert('Không tìm thấy câu hỏi cho lựa chọn này.');
      return;
    }

    setQuizQuestions(paper);
    setUserAnswers({});
    setFlaggedQuestions({});
    setTimeLeftSeconds(durationMins * 60);
    setTotalDurationSeconds(durationMins * 60);
    setIsSubmitted(false);
    setScoreResult(null);
    setIsStarted(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Select Answer
  const handleSelectAnswer = (qId, optionLetter) => {
    if (isSubmitted) return;
    setUserAnswers(prev => ({
      ...prev,
      [qId]: optionLetter
    }));
  };

  // Toggle Flag
  const toggleFlag = (qId) => {
    setFlaggedQuestions(prev => ({
      ...prev,
      [qId]: !prev[qId]
    }));
  };

  // Jump to Question
  const scrollToQuestion = (idx) => {
    const el = questionRefs.current[idx];
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
    setMobilePaletteOpen(false);
  };

  // Submit and Secure Grade (Returns ONLY score and completion status)
  const handleSubmitQuiz = async () => {
    setShowConfirmModal(false);
    const durationSpent = totalDurationSeconds - timeLeftSeconds;

    const questionIds = quizQuestions.map(q => q.id);
    const result = await dbService.gradeSecureQuizSubmission({
      userAnswers,
      questionIds,
      subjectId: selectedSubjectId,
      mode,
      durationSpentSeconds: durationSpent,
      userId: currentUser?.id || 'learner'
    });

    setScoreResult(result);
    setIsSubmitted(true);

    if (result.score100 >= 80) {
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 }
      });
    }

    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const formatTime = (secs) => {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  // ----------------------------------------------------
  // STEP 1. ĐĂNG NHẬP (NẾU CHƯA ĐĂNG NHẬP)
  // ----------------------------------------------------
  if (!currentUser) {
    return (
      <div className="max-w-md mx-auto px-4 py-16 sm:py-24 animate-in fade-in duration-300">
        <div className="bg-white rounded-3xl p-8 border border-purple-100 shadow-xl space-y-6">
          <div className="text-center space-y-2">
            <div className="w-14 h-14 rounded-2xl bg-purple-100 text-purple-700 flex items-center justify-center mx-auto mb-2">
              <Lock className="w-7 h-7" />
            </div>
            <h2 className="text-2xl font-black text-slate-900">
              Đăng nhập để ôn tập
            </h2>
            <p className="text-xs sm:text-sm text-slate-500">
              Vui lòng đăng nhập tài khoản học viên để bắt đầu làm bài và lưu kết quả học tập.
            </p>
          </div>

          {loginError && (
            <div className="p-3.5 rounded-xl bg-red-50 border border-red-200 text-xs text-red-700 flex items-center space-x-2">
              <AlertCircle className="w-4 h-4 shrink-0 text-red-600" />
              <span>{loginError}</span>
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                Địa chỉ Email
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
                <input
                  type="email"
                  required
                  value={loginEmail}
                  onChange={(e) => setLoginEmail(e.target.value)}
                  placeholder="vd: student@hienluong.edu.vn"
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:border-purple-600 focus:ring-2 focus:ring-purple-100 outline-none transition-all"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                Mật khẩu
              </label>
              <div className="relative">
                <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
                <input
                  type="password"
                  required
                  value={loginPassword}
                  onChange={(e) => setLoginPassword(e.target.value)}
                  placeholder="Nhập mật khẩu"
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:border-purple-600 focus:ring-2 focus:ring-purple-100 outline-none transition-all"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loginLoading}
              className="w-full py-3 bg-purple-700 hover:bg-purple-800 text-white font-bold rounded-xl text-sm shadow-md shadow-purple-600/25 transition-all"
            >
              {loginLoading ? 'Đang xác thực...' : 'Đăng nhập ngay'}
            </button>
          </form>

          {/* Quick fills */}
          <div className="pt-4 border-t border-purple-50 text-center space-y-2">
            <span className="text-[11px] text-slate-400 font-semibold uppercase block">
              Tài khoản mẫu thử nghiệm
            </span>
            <div className="flex justify-center gap-2">
              <button
                type="button"
                onClick={quickFillStudent}
                className="px-3 py-1.5 rounded-lg bg-purple-50 hover:bg-purple-100 text-purple-900 text-xs font-semibold transition-colors"
              >
                Học viên (student)
              </button>
              <button
                type="button"
                onClick={quickFillAdmin}
                className="px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold transition-colors"
              >
                Quản trị viên (admin)
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // ----------------------------------------------------
  // STEP 6. KẾT QUẢ SAU KHI NỘP BÀI (CHỈ ĐIỂM SỐ, KHÔNG HIỆN ĐÁP ÁN)
  // ----------------------------------------------------
  if (isSubmitted && scoreResult) {
    const curSub = subjects.find(s => s.id === selectedSubjectId);
    return (
      <div className="max-w-2xl mx-auto px-4 py-16 animate-in fade-in duration-300">
        <div className="bg-white rounded-3xl p-8 sm:p-12 border border-purple-100 shadow-2xl text-center space-y-8">
          
          <div className="w-20 h-20 rounded-3xl bg-purple-100 text-purple-700 flex items-center justify-center mx-auto shadow-inner">
            <Award className="w-10 h-10" />
          </div>

          <div className="space-y-2">
            <span className="px-3.5 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold uppercase tracking-wider inline-block">
              {scoreResult.status}
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900">
              Kết quả làm bài
            </h2>
            <p className="text-xs sm:text-sm text-slate-500">
              Học phần: <strong>{curSub?.name || selectedSubjectId}</strong>
            </p>
          </div>

          {/* Scores Display */}
          <div className="grid grid-cols-2 gap-4 max-w-md mx-auto">
            <div className="p-6 rounded-2xl bg-purple-50 border border-purple-100">
              <span className="text-xs font-bold text-purple-800 uppercase block mb-1">
                Thang điểm 100
              </span>
              <span className="text-4xl sm:text-5xl font-black text-purple-700">
                {scoreResult.score100}
              </span>
              <span className="text-xs text-purple-600 block mt-1">/ 100 điểm</span>
            </div>

            <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200">
              <span className="text-xs font-bold text-slate-600 uppercase block mb-1">
                Thang điểm 10
              </span>
              <span className="text-4xl sm:text-5xl font-black text-slate-800">
                {scoreResult.score10}
              </span>
              <span className="text-xs text-slate-500 block mt-1">/ 10 điểm</span>
            </div>
          </div>

          {/* Summary Information */}
          <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100 text-xs text-slate-600 space-y-1.5 max-w-md mx-auto">
            <div className="flex justify-between">
              <span>Số câu trả lời đúng:</span>
              <strong className="text-slate-900">{scoreResult.correctCount} / {scoreResult.totalQuestions} câu</strong>
            </div>
            <div className="flex justify-between">
              <span>Thời gian làm bài:</span>
              <strong className="text-slate-900">{formatTime(scoreResult.durationSpentSeconds)}</strong>
            </div>
            <div className="flex justify-between">
              <span>Thời điểm hoàn thành:</span>
              <strong className="text-slate-900">{new Date(scoreResult.completedAt).toLocaleTimeString('vi-VN')} {new Date(scoreResult.completedAt).toLocaleDateString('vi-VN')}</strong>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="pt-4 flex flex-col sm:flex-row justify-center gap-3">
            <button
              onClick={() => {
                setIsStarted(false);
                setIsSubmitted(false);
                setScoreResult(null);
              }}
              className="px-6 py-3.5 rounded-xl bg-purple-700 hover:bg-purple-800 text-white font-bold text-sm shadow-md shadow-purple-600/25 transition-all flex items-center justify-center space-x-2"
            >
              <RotateCcw className="w-4 h-4" />
              <span>LÀM ĐỀ MỚI</span>
            </button>

            <button
              onClick={() => {
                if (onBackToHome) {
                  onBackToHome();
                } else {
                  setIsStarted(false);
                  setIsSubmitted(false);
                }
              }}
              className="px-6 py-3.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-sm transition-colors"
            >
              QUAY LẠI TRANG HỌC TẬP
            </button>
          </div>

        </div>
      </div>
    );
  }

  // ----------------------------------------------------
  // STEP 2, 3, 4. CHỌN HỌC PHẦN, CHỌN HÌNH THỨC, THIẾT LẬP BÀI LÀM
  // ----------------------------------------------------
  if (!isStarted) {
    const curSub = subjects.find(s => s.id === selectedSubjectId);
    return (
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8 animate-in fade-in duration-200">
        <div>
          <div className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-purple-100 text-purple-900 text-xs font-bold uppercase tracking-wider mb-2">
            <CheckCircle2 className="w-3.5 h-3.5 text-purple-700" />
            <span>Quy trình ôn tập và kiểm tra</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            Ôn Tập và Kiểm Tra Trực Tuyến
          </h1>
          <p className="text-slate-600 text-xs sm:text-sm mt-1">
            Chọn học phần, hình thức ôn tập và bắt đầu làm bài theo thời gian quy định.
          </p>
        </div>

        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-purple-100 shadow-xl space-y-8">
          
          {/* BƯỚC 2: CHỌN HỌC PHẦN */}
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-800 mb-3">
              Bước 2: Chọn học phần cần ôn tập
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {subjects.map(s => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => setSelectedSubjectId(s.id)}
                  className={`p-4 rounded-2xl border text-left flex items-center justify-between transition-all min-h-[52px] ${
                    selectedSubjectId === s.id
                      ? 'border-purple-600 bg-purple-50/80 text-purple-950 font-bold ring-2 ring-purple-600/20 shadow-xs'
                      : 'border-slate-200 hover:border-purple-200 text-slate-700 bg-white'
                  }`}
                >
                  <span className="text-xs sm:text-sm truncate">{s.name}</span>
                  <span className="text-[11px] font-bold px-2 py-0.5 rounded-md bg-purple-100 text-purple-800 shrink-0 ml-2">
                    {s.code}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* BƯỚC 3: CHỌN HÌNH THỨC */}
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-800 mb-3">
              Bước 3: Chọn hình thức làm bài
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div 
                onClick={() => setMode('CHAPTER_PRACTICE')}
                className={`p-5 rounded-2xl border cursor-pointer transition-all ${
                  mode === 'CHAPTER_PRACTICE'
                    ? 'border-purple-600 bg-purple-50/80 text-purple-950 ring-2 ring-purple-600/20 shadow-xs'
                    : 'border-slate-200 hover:border-purple-200 bg-white'
                }`}
              >
                <div className="flex items-center space-x-2 font-bold text-sm mb-1.5">
                  <BookOpen className="w-4 h-4 text-purple-700" />
                  <span>Ôn tập theo chương</span>
                </div>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Luyện tập trọng tâm kiến thức theo từng chương được chọn. Thời gian: 45 phút.
                </p>
              </div>

              <div 
                onClick={() => setMode('FULL_EXAM')}
                className={`p-5 rounded-2xl border cursor-pointer transition-all ${
                  mode === 'FULL_EXAM'
                    ? 'border-purple-600 bg-purple-50/80 text-purple-950 ring-2 ring-purple-600/20 shadow-xs'
                    : 'border-slate-200 hover:border-purple-200 bg-white'
                }`}
              >
                <div className="flex items-center space-x-2 font-bold text-sm mb-1.5">
                  <Clock className="w-4 h-4 text-purple-700" />
                  <span>Ôn tập toàn học phần (Thi thử)</span>
                </div>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Đánh giá toàn diện kiến thức cả 9 chương của môn học. Thời gian: 60 phút.
                </p>
              </div>
            </div>
          </div>

          {/* BƯỚC 4: THIẾT LẬP BÀI LÀM */}
          <div className="space-y-4 pt-2 border-t border-purple-50">
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-800">
              Bước 4: Thiết lập và xác nhận bài làm
            </label>

            {/* If chapter practice: choose chapter */}
            {mode === 'CHAPTER_PRACTICE' && curSub && (
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1.5">
                  Chọn chương học cần ôn tập:
                </label>
                <select
                  value={selectedChapterId}
                  onChange={(e) => setSelectedChapterId(Number(e.target.value))}
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 text-xs sm:text-sm font-semibold text-slate-800 outline-none focus:border-purple-600 bg-slate-50 min-h-[48px]"
                >
                  {curSub.chapters?.map((ch, idx) => (
                    <option key={ch.id} value={ch.id}>
                      Chương {idx + 1}: {ch.title}
                    </option>
                  ))}
                </select>
              </div>
            )}

            {/* Summary card */}
            <div className="p-4 rounded-2xl bg-purple-50/70 border border-purple-100 text-xs space-y-2">
              <div className="flex justify-between">
                <span className="text-slate-600">Học phần:</span>
                <strong className="text-purple-950">{curSub?.name}</strong>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-600">Hình thức:</span>
                <strong className="text-purple-950">
                  {mode === 'CHAPTER_PRACTICE' ? `Ôn tập Chương ${selectedChapterId}` : 'Thi thử toàn học phần'}
                </strong>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-600">Thời gian làm bài:</span>
                <strong className="text-purple-950">
                  {mode === 'CHAPTER_PRACTICE' ? '45 phút' : '60 phút'}
                </strong>
              </div>
            </div>

            {/* Start Button */}
            <div className="pt-2">
              <button
                type="button"
                onClick={handleStartQuiz}
                className="w-full py-4 px-6 rounded-2xl bg-purple-700 hover:bg-purple-800 text-white font-bold text-sm sm:text-base shadow-lg shadow-purple-600/30 flex items-center justify-center space-x-2 transition-all transform hover:-translate-y-0.5"
              >
                <Play className="w-5 h-5 fill-current" />
                <span>BẮT ĐẦU LÀM BÀI</span>
              </button>
            </div>
          </div>

        </div>
      </div>
    );
  }

  // ----------------------------------------------------
  // STEP 5. LÀM BÀI (SINGLE PAGE SCROLL, ĐẾM GIỜ, SECURE)
  // ----------------------------------------------------
  const totalQ = quizQuestions.length;
  const answeredCount = Object.keys(userAnswers).length;
  const unansweredCount = totalQ - answeredCount;
  const flaggedCount = Object.values(flaggedQuestions).filter(Boolean).length;
  const curSub = subjects.find(s => s.id === selectedSubjectId);

  return (
    <div 
      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6 exam-secure"
      onContextMenu={(e) => e.preventDefault()}
    >
      
      {/* Sticky Top Countdown and Action Bar */}
      <div className="sticky top-20 z-30 bg-white/95 backdrop-blur-md rounded-2xl p-4 border border-purple-100 shadow-md flex items-center justify-between gap-4">
        <div>
          <div className="flex items-center space-x-2">
            <span className="font-extrabold text-slate-900 text-sm sm:text-base">
              {curSub?.name || 'Học phần'}
            </span>
            <span className="text-xs px-2 py-0.5 bg-purple-100 text-purple-800 rounded-md font-bold">
              {mode === 'CHAPTER_PRACTICE' ? `Chương ${selectedChapterId}` : 'Thi thử'}
            </span>
          </div>
          <div className="text-xs text-slate-500 mt-0.5">
            Đã làm: <strong className="text-purple-700">{answeredCount}/{totalQ}</strong> câu • Chưa làm: {unansweredCount}
          </div>
        </div>

        {/* Timer countdown */}
        <div className="flex items-center space-x-4">
          <div className={`flex items-center space-x-2 px-3.5 py-1.5 rounded-xl font-mono text-base font-black ${
            timeLeftSeconds < 300 
              ? 'bg-red-50 text-red-600 border border-red-200 animate-pulse' 
              : 'bg-purple-50 text-purple-900 border border-purple-200'
          }`}>
            <Clock className="w-4 h-4" />
            <span>{formatTime(timeLeftSeconds)}</span>
          </div>

          <button
            onClick={() => setShowConfirmModal(true)}
            className="px-5 py-2.5 rounded-xl bg-purple-700 hover:bg-purple-800 text-white font-bold text-xs sm:text-sm shadow-md shadow-purple-600/25 transition-all"
          >
            Nộp bài
          </button>
        </div>
      </div>

      {/* Main Container: Single Page Layout (Question List on Left, Navigator on Right) */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 items-start">
        
        {/* Left: Scrollable List of ALL Questions on ONE page */}
        <div className="lg:col-span-3 space-y-6">
          {quizQuestions.map((q, displayIdx) => {
            const userAnswer = userAnswers[q.id];
            const isFlagged = !!flaggedQuestions[q.id];

            return (
              <div 
                key={q.id}
                ref={el => questionRefs.current[displayIdx] = el}
                id={`q-${displayIdx + 1}`}
                className={`bg-white rounded-3xl p-6 sm:p-8 border transition-all ${
                  userAnswer
                    ? 'border-purple-300 shadow-sm'
                    : 'border-slate-200 shadow-xs'
                } space-y-5`}
              >
                {/* Question Header */}
                <div className="flex items-center justify-between pb-3 border-b border-purple-50">
                  <div className="flex items-center space-x-2.5">
                    <span className="px-3.5 py-1 rounded-full bg-purple-900 text-white font-extrabold text-xs">
                      Câu {displayIdx + 1} / {totalQ}
                    </span>
                    <span className="px-2.5 py-0.5 rounded-md bg-purple-50 text-purple-800 text-xs font-bold">
                      Chương {q.chapterId}
                    </span>
                  </div>

                  <button
                    onClick={() => toggleFlag(q.id)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-bold flex items-center space-x-1.5 transition-colors ${
                      isFlagged
                        ? 'bg-amber-100 text-amber-900 border border-amber-300'
                        : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                    }`}
                  >
                    <Flag className={`w-3.5 h-3.5 ${isFlagged ? 'fill-current text-amber-600' : ''}`} />
                    <span>{isFlagged ? 'Đã đánh dấu' : 'Đánh dấu'}</span>
                  </button>
                </div>

                {/* Question Text */}
                <div className="text-base sm:text-lg font-bold text-slate-900 leading-relaxed">
                  {q.question}
                </div>

                {/* 4 Options (A, B, C, D) */}
                <div className="grid grid-cols-1 gap-3">
                  {['A', 'B', 'C', 'D'].map((letter, optIdx) => {
                    const optText = q.options[optIdx];
                    const isSelected = userAnswer === letter;

                    return (
                      <button
                        key={letter}
                        type="button"
                        onClick={() => handleSelectAnswer(q.id, letter)}
                        className={`w-full p-4 rounded-2xl border text-left flex items-start space-x-3.5 transition-all min-h-[50px] ${
                          isSelected
                            ? 'border-purple-600 bg-purple-50/80 text-purple-950 font-bold ring-2 ring-purple-600/20 shadow-xs'
                            : 'border-slate-200 hover:border-purple-200 bg-white text-slate-800'
                        }`}
                      >
                        <span className={`w-7 h-7 rounded-xl flex items-center justify-center font-black text-xs shrink-0 mt-0.5 transition-all ${
                          isSelected
                            ? 'bg-purple-700 text-white shadow-xs'
                            : 'bg-slate-100 text-slate-700'
                        }`}>
                          {letter}
                        </span>
                        <span className="text-sm sm:text-base leading-snug grow">
                          {optText}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>

        {/* Right: Sticky Jump Navigator Palette (Desktop) */}
        <div className="hidden lg:block lg:col-span-1 sticky top-[170px] z-20 space-y-4 self-start">
          <div className="bg-white rounded-3xl p-5 border border-purple-100 shadow-xl space-y-5">
            <div className="flex items-center justify-between pb-3 border-b border-purple-50">
              <h4 className="font-extrabold text-xs uppercase tracking-wider text-purple-900">
                Bảng điều hướng câu hỏi
              </h4>
              <span className="text-xs font-bold text-purple-700">
                {answeredCount}/{totalQ}
              </span>
            </div>

            {/* Questions Grid */}
            <div className="grid grid-cols-5 gap-2 max-h-[380px] overflow-y-auto pr-1">
              {quizQuestions.map((q, idx) => {
                const isAnswered = !!userAnswers[q.id];
                const isFlagged = !!flaggedQuestions[q.id];

                return (
                  <button
                    key={q.id}
                    onClick={() => scrollToQuestion(idx)}
                    className={`h-9 rounded-xl font-bold text-xs flex items-center justify-center transition-all ${
                      isFlagged
                        ? 'bg-amber-100 text-amber-900 border-2 border-amber-400'
                        : isAnswered
                          ? 'bg-purple-700 text-white shadow-xs'
                          : 'bg-slate-100 text-slate-600 hover:bg-slate-200 border border-slate-200'
                    }`}
                  >
                    {idx + 1}
                  </button>
                );
              })}
            </div>

            {/* Palette legend */}
            <div className="pt-3 border-t border-purple-50 space-y-1.5 text-[11px] text-slate-600">
              <div className="flex items-center space-x-2">
                <span className="w-3.5 h-3.5 rounded-md bg-purple-700 shrink-0" />
                <span>Đã làm ({answeredCount})</span>
              </div>
              <div className="flex items-center space-x-2">
                <span className="w-3.5 h-3.5 rounded-md bg-slate-200 shrink-0" />
                <span>Chưa làm ({unansweredCount})</span>
              </div>
              <div className="flex items-center space-x-2">
                <span className="w-3.5 h-3.5 rounded-md bg-amber-100 border border-amber-400 shrink-0" />
                <span>Đã đánh dấu ({flaggedCount})</span>
              </div>
            </div>

            <button
              onClick={() => setShowConfirmModal(true)}
              className="w-full py-3 rounded-xl bg-purple-700 hover:bg-purple-800 text-white font-bold text-xs shadow-md shadow-purple-600/25 transition-all text-center"
            >
              Nộp bài thi
            </button>
          </div>
        </div>

      </div>

      {/* Confirmation Modal before Submit */}
      {showConfirmModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-in fade-in duration-200">
          <div className="bg-white rounded-3xl p-6 sm:p-8 max-w-md w-full shadow-2xl border border-purple-100 space-y-5">
            <h3 className="text-lg font-bold text-slate-900">
              Xác nhận nộp bài thi
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              Bạn đã hoàn thành <strong>{answeredCount}</strong> trên tổng số <strong>{totalQ}</strong> câu hỏi. 
              {unansweredCount > 0 && (
                <span className="text-amber-700 block mt-1">
                  Vẫn còn <strong>{unansweredCount}</strong> câu chưa trả lời.
                </span>
              )}
              Bạn có chắc chắn muốn nộp bài bây giờ không?
            </p>

            <div className="pt-2 flex justify-end space-x-3">
              <button
                onClick={() => setShowConfirmModal(false)}
                className="px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold transition-colors"
              >
                Tiếp tục làm bài
              </button>
              <button
                onClick={handleSubmitQuiz}
                className="px-5 py-2.5 rounded-xl bg-purple-700 hover:bg-purple-800 text-white text-xs font-bold shadow-md shadow-purple-600/25 transition-all"
              >
                Đồng ý nộp bài
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
