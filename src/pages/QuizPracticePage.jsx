import React, { useState, useEffect, useRef } from 'react';
import { 
  Play, 
  Clock, 
  CheckCircle2, 
  XCircle, 
  Flag, 
  AlertCircle, 
  RotateCcw, 
  Award, 
  Sparkles,
  BarChart3,
  BookOpen,
  Filter,
  Check,
  ChevronDown,
  HelpCircle,
  ArrowUp
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { dbService } from '../services/db';
import { authService } from '../services/auth';

export default function QuizPracticePage({ 
  initialSubjectId = null, 
  initialChapterId = 'all', 
  initialMode = 'CHAPTER_PRACTICE' 
}) {
  const [subjects, setSubjects] = useState([]);
  const [selectedSubjectId, setSelectedSubjectId] = useState(initialSubjectId || 'microeconomics');
  const [selectedChapterId, setSelectedChapterId] = useState(initialChapterId);
  // Modes: 'CHAPTER_PRACTICE' (Ôn tập theo chương - 20 câu 45p) | 'FULL_EXAM' (Thi thử toàn học phần - 40 câu 60p)
  const [mode, setMode] = useState(initialMode);
  const [questionCount, setQuestionCount] = useState(20);
  const [durationMinutes, setDurationMinutes] = useState(45);

  // Active Quiz State
  const [isStarted, setIsStarted] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [quizQuestions, setQuizQuestions] = useState([]);
  const [userAnswers, setUserAnswers] = useState({}); // { [qId]: 'A' | 'B' | 'C' | 'D' }
  const [flaggedQuestions, setFlaggedQuestions] = useState({}); // { [qId]: boolean }
  const [timeLeftSeconds, setTimeLeftSeconds] = useState(0);
  const [showConfirmModal, setShowConfirmModal] = useState(false);
  const [mobilePaletteOpen, setMobilePaletteOpen] = useState(false);

  // Review State
  const [reviewFilter, setReviewFilter] = useState('all'); // 'all' | 'correct' | 'incorrect' | 'flagged'
  const [scoreResult, setScoreResult] = useState(null);

  const questionRefs = useRef({});

  useEffect(() => {
    loadSubjects();
  }, []);

  const loadSubjects = async () => {
    const subs = await dbService.getSubjects();
    setSubjects(subs);
    if (!initialSubjectId && subs.length > 0) {
      setSelectedSubjectId(subs[0].id);
    }
  };

  // Adjust defaults when mode changes
  const handleModeChange = (newMode) => {
    setMode(newMode);
    if (newMode === 'CHAPTER_PRACTICE') {
      setQuestionCount(20);
      setDurationMinutes(45);
      if (selectedChapterId === 'all') {
        setSelectedChapterId(1);
      }
    } else {
      // FULL_EXAM
      setQuestionCount(40);
      setDurationMinutes(60);
      setSelectedChapterId('all');
    }
  };

  // Timer countdown
  useEffect(() => {
    if (!isStarted || isSubmitted) return;

    const timer = setInterval(() => {
      setTimeLeftSeconds((prev) => {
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

  // Start Quiz
  const handleStartQuiz = async () => {
    let selected = [];

    if (mode === 'CHAPTER_PRACTICE') {
      // Chapter Practice Mode: Only pull from chosen chapter
      const chFilter = selectedChapterId === 'all' ? 1 : Number(selectedChapterId);
      const chQuestions = await dbService.getQuestions({
        subjectId: selectedSubjectId,
        chapterId: chFilter,
        onlyApproved: true
      });

      if (chQuestions.length === 0) {
        alert('Không tìm thấy câu hỏi hợp lệ cho chương đã chọn.');
        return;
      }

      // Shuffle chapter questions
      const shuffled = [...chQuestions].sort(() => Math.random() - 0.5);
      const pickCount = Math.min(questionCount, shuffled.length);
      selected = shuffled.slice(0, pickCount);

      if (selected.length < questionCount) {
        console.info(`Chương ${chFilter} hiện có ${selected.length} câu hỏi chuẩn hóa học thuật.`);
      }
    } else {
      // Full Subject Exam Mode: Balanced distribution across 9 chapters
      const allSubjectQuestions = await dbService.getQuestions({
        subjectId: selectedSubjectId,
        onlyApproved: true
      });

      if (allSubjectQuestions.length === 0) {
        alert('Không tìm thấy câu hỏi hợp lệ cho môn học này.');
        return;
      }

      // Group by chapter
      const byChapter = {};
      for (let ch = 1; ch <= 9; ch++) {
        byChapter[ch] = allSubjectQuestions.filter(q => Number(q.chapterId) === ch);
      }

      // Desired: 40 questions -> ~4 to 5 per chapter
      const targetCount = questionCount;
      const picked = [];
      const perChapter = Math.floor(targetCount / 9); // e.g. 4
      const remainder = targetCount % 9; // e.g. 4

      for (let ch = 1; ch <= 9; ch++) {
        const pool = [...(byChapter[ch] || [])].sort(() => Math.random() - 0.5);
        const need = perChapter + (ch <= remainder ? 1 : 0);
        picked.push(...pool.slice(0, need));
      }

      // If somehow short, fill from remaining
      if (picked.length < targetCount) {
        const usedIds = new Set(picked.map(q => q.id));
        const leftover = allSubjectQuestions.filter(q => !usedIds.has(q.id)).sort(() => Math.random() - 0.5);
        picked.push(...leftover.slice(0, targetCount - picked.length));
      }

      // Shuffle final set
      selected = picked.sort(() => Math.random() - 0.5);
    }

    setQuizQuestions(selected);
    setUserAnswers({});
    setFlaggedQuestions({});
    setTimeLeftSeconds(durationMinutes * 60);
    setIsSubmitted(false);
    setIsStarted(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectAnswer = (qId, optionLetter) => {
    if (isSubmitted) return;
    setUserAnswers(prev => ({
      ...prev,
      [qId]: optionLetter
    }));
  };

  const toggleFlag = (qId) => {
    setFlaggedQuestions(prev => ({
      ...prev,
      [qId]: !prev[qId]
    }));
  };

  const scrollToQuestion = (idx) => {
    const el = questionRefs.current[idx];
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
    setMobilePaletteOpen(false);
  };

  // Submit and grade quiz
  const handleSubmitQuiz = async () => {
    setShowConfirmModal(false);
    let correct = 0;
    quizQuestions.forEach(q => {
      if (userAnswers[q.id] === q.correctAnswer) {
        correct++;
      }
    });

    const total = quizQuestions.length;
    // Standard 100-point scale:
    // For 20 questions = 5.0 pts/question
    // For 40 questions = 2.5 pts/question
    const pointsPerQuestion = 100 / total;
    const score100 = Number((correct * pointsPerQuestion).toFixed(1));
    const score10 = Number(((score100 / 10)).toFixed(2));

    const result = {
      subjectId: selectedSubjectId,
      subjectName: subjects.find(s => s.id === selectedSubjectId)?.name || selectedSubjectId,
      mode,
      totalQuestions: total,
      correctCount: correct,
      incorrectCount: total - correct,
      unansweredCount: total - Object.keys(userAnswers).length,
      pointsPerQuestion: Number(pointsPerQuestion.toFixed(2)),
      score10,
      score100,
      durationSpentSeconds: (durationMinutes * 60) - timeLeftSeconds
    };

    setScoreResult(result);
    setIsSubmitted(true);

    // Save attempt to database (strictly user-scoped)
    const user = authService.getUser();
    await dbService.saveExamAttempt({
      ...result,
      userId: user?.id || 'guest',
      userAnswersJson: JSON.stringify(userAnswers)
    });

    // High score celebration!
    if (score100 >= 80) {
      confetti({
        particleCount: 120,
        spread: 80,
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

  // 1. CONFIGURATION VIEW
  if (!isStarted) {
    const curSub = subjects.find(s => s.id === selectedSubjectId);
    return (
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
        <div>
          <div className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-blue-100 text-blue-700 text-xs font-bold uppercase tracking-wider mb-2">
            <CheckCircle2 className="w-3.5 h-3.5" />
            <span>Hệ thống thi và ôn luyện chuẩn hóa</span>
          </div>
          <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">
            Luyện Thi Trắc Nghiệm và Đánh Giá Năng Lực
          </h1>
          <p className="text-slate-600 text-sm mt-1">
            Ngân hàng 450 câu hỏi học thuật phân loại theo 4 mức độ tư duy Bloom. Trang làm bài hiển thị toàn bộ câu hỏi trên một trang liền mạch kèm bảng điều hướng thông minh.
          </p>
        </div>

        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/90 shadow-3d space-y-6">
          
          {/* Step 1: Choose Subject */}
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">
              1. Chọn môn học (90 câu hỏi độc lập mỗi môn)
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {subjects.map(s => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => { setSelectedSubjectId(s.id); }}
                  className={`p-3.5 rounded-2xl border text-left flex items-center justify-between transition-all min-h-[50px] ${
                    selectedSubjectId === s.id
                      ? 'border-blue-600 bg-blue-50/70 text-blue-900 font-bold shadow-sm ring-2 ring-blue-500/20'
                      : 'border-slate-200 hover:border-slate-300 text-slate-700'
                  }`}
                >
                  <span className="text-sm truncate">{s.name}</span>
                  <span className="text-xs px-2 py-0.5 rounded-md bg-white text-slate-600 border border-slate-200">
                    {s.code}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* Step 2: Mode Selection */}
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">
              2. Chọn chế độ làm bài
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div 
                onClick={() => handleModeChange('CHAPTER_PRACTICE')}
                className={`p-5 rounded-2xl border cursor-pointer transition-all ${
                  mode === 'CHAPTER_PRACTICE'
                    ? 'border-blue-600 bg-blue-50/60 text-blue-950 shadow-sm ring-2 ring-blue-500/20'
                    : 'border-slate-200 hover:border-slate-300'
                }`}
              >
                <div className="flex items-center space-x-2 font-bold text-sm mb-1.5">
                  <BookOpen className="w-4 h-4 text-blue-600" />
                  <span>Ôn tập theo từng chương</span>
                </div>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Mặc định 20 câu hỏi (hoặc số lượng thực tế của chương), thời gian 45 phút. Tỷ trọng 5 điểm/câu, thang điểm 100.
                </p>
                <div className="mt-3 inline-flex items-center text-xs font-bold text-blue-700 bg-white px-2.5 py-1 rounded-lg border border-blue-200">
                  Mục tiêu: Đào sâu chuyên đề
                </div>
              </div>

              <div 
                onClick={() => handleModeChange('FULL_EXAM')}
                className={`p-5 rounded-2xl border cursor-pointer transition-all ${
                  mode === 'FULL_EXAM'
                    ? 'border-emerald-600 bg-emerald-50/60 text-emerald-950 shadow-sm ring-2 ring-emerald-500/20'
                    : 'border-slate-200 hover:border-slate-300'
                }`}
              >
                <div className="flex items-center space-x-2 font-bold text-sm mb-1.5">
                  <Clock className="w-4 h-4 text-emerald-600" />
                  <span>Thi thử toàn học phần</span>
                </div>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Mặc định 40 câu hỏi cân đối 9 chương, thời gian 60 phút. Tỷ trọng 2,5 điểm/câu, thang điểm 100 chuẩn quy chế.
                </p>
                <div className="mt-3 inline-flex items-center text-xs font-bold text-emerald-700 bg-white px-2.5 py-1 rounded-lg border border-emerald-200">
                  Mục tiêu: Đánh giá tổng hợp
                </div>
              </div>
            </div>
          </div>

          {/* Step 3: Choose Chapter (Only if Chapter Practice mode) */}
          {mode === 'CHAPTER_PRACTICE' && curSub && (
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">
                3. Chọn chương cần ôn luyện (1 trong 9 chương)
              </label>
              <select
                value={selectedChapterId === 'all' ? 1 : selectedChapterId}
                onChange={(e) => setSelectedChapterId(Number(e.target.value))}
                className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm font-semibold text-slate-800 outline-none focus:border-blue-600 bg-slate-50 min-h-[48px]"
              >
                {curSub.chapters?.map((ch, idx) => (
                  <option key={ch.id} value={ch.id}>
                    Chương {idx + 1}: {ch.title}
                  </option>
                ))}
              </select>
            </div>
          )}

          {/* Step 4: Question Count và Time */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
            <div>
              <label className="block text-xs font-bold uppercase text-slate-700 mb-1.5">
                Số lượng câu hỏi trong đề
              </label>
              <select
                value={questionCount}
                onChange={(e) => setQuestionCount(Number(e.target.value))}
                className="w-full px-3 py-2.5 rounded-xl border border-slate-200 text-sm font-semibold outline-none focus:border-blue-600 min-h-[44px]"
              >
                {mode === 'CHAPTER_PRACTICE' ? (
                  <>
                    <option value={10}>10 câu (Toàn bộ ngân hàng chương)</option>
                    <option value={20}>20 câu (Mặc định chuẩn - 5 điểm/câu)</option>
                  </>
                ) : (
                  <>
                    <option value={40}>40 câu (Mặc định chuẩn thi - 2,5 điểm/câu)</option>
                    <option value={20}>20 câu (Rút gọn)</option>
                    <option value={50}>50 câu (Mở rộng)</option>
                  </>
                )}
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase text-slate-700 mb-1.5">
                Thời gian làm bài
              </label>
              <select
                value={durationMinutes}
                onChange={(e) => setDurationMinutes(Number(e.target.value))}
                className="w-full px-3 py-2.5 rounded-xl border border-slate-200 text-sm font-semibold outline-none focus:border-blue-600 min-h-[44px]"
              >
                <option value={30}>30 phút</option>
                <option value={45}>45 phút (Chuẩn ôn tập)</option>
                <option value={60}>60 phút (Chuẩn thi kết thúc học phần)</option>
                <option value={90}>90 phút (Thử thách nâng cao)</option>
              </select>
            </div>
          </div>

          {/* Notice info */}
          <div className="p-4 rounded-2xl bg-amber-50/80 border border-amber-200 text-xs text-amber-900 flex items-start space-x-2.5">
            <AlertCircle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
            <div className="leading-relaxed">
              <strong>Quy chế thi trực tuyến:</strong> Đề thi hiển thị toàn bộ câu hỏi trên một trang liên tục. Đáp án và giải thích học thuật chuyên sâu chỉ được hiển thị sau khi bạn bấm <strong>Nộp bài</strong> hoặc khi hết giờ làm bài tự động.
            </div>
          </div>

          {/* Start CTA */}
          <div className="pt-2">
            <button
              onClick={handleStartQuiz}
              className="w-full py-4 rounded-2xl bg-gradient-to-r from-blue-700 via-blue-600 to-indigo-700 hover:from-blue-800 hover:to-indigo-800 text-white font-extrabold text-base shadow-xl shadow-blue-500/25 flex items-center justify-center space-x-2 transition-all transform hover:-translate-y-0.5 min-h-[52px]"
            >
              <Play className="w-5 h-5 fill-current" />
              <span>BẮT ĐẦU LÀM BÀI TRÊN MỘT TRANG</span>
            </button>
          </div>

        </div>
      </div>
    );
  }

  // 2. ACTIVE EXAM RUNNER VIEW (ALL QUESTIONS ON ONE SINGLE PAGE)
  const totalQ = quizQuestions.length;
  const answeredCount = Object.keys(userAnswers).length;
  const unansweredCount = totalQ - answeredCount;
  const flaggedCount = Object.values(flaggedQuestions).filter(Boolean).length;
  const currentSub = subjects.find(s => s.id === selectedSubjectId);

  // Filter questions in review mode if requested
  const filteredQuestions = quizQuestions.map((q, idx) => ({ ...q, originalIndex: idx })).filter(q => {
    if (!isSubmitted || reviewFilter === 'all') return true;
    const isCorrect = userAnswers[q.id] === q.correctAnswer;
    if (reviewFilter === 'correct') return isCorrect;
    if (reviewFilter === 'incorrect') return !isCorrect;
    if (reviewFilter === 'flagged') return !!flaggedQuestions[q.id];
    return true;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
      
      {/* Sticky Top Header Bar */}
      <div className="sticky top-20 z-30 bg-white/95 backdrop-blur-md rounded-2xl p-4 sm:p-5 border border-slate-200/90 shadow-md flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="flex items-center space-x-2">
            <span className="text-xs font-bold uppercase text-blue-700 tracking-wider">
              {currentSub?.name}
            </span>
            <span className="text-slate-300">•</span>
            <span className="text-xs font-bold text-slate-500">
              {mode === 'FULL_EXAM' ? 'Thi thử toàn học phần' : 'Ôn tập theo chương'}
            </span>
          </div>
          <h2 className="text-lg font-black text-slate-900 mt-0.5">
            {isSubmitted ? 'BẢNG KẾT QUẢ VÀ LỜI GIẢI CHI TIẾT' : 'ĐỀ THI TRẮC NGHIỆM TRỰC TUYẾN'}
          </h2>
        </div>

        {/* Timer, Progress, and Action */}
        <div className="flex items-center space-x-3">
          {!isSubmitted && (
            <div className={`px-4 py-2 rounded-xl border flex items-center space-x-2 font-mono font-bold text-sm ${
              timeLeftSeconds < 300 
                ? 'bg-red-50 text-red-700 border-red-300 animate-pulse' 
                : 'bg-slate-100 text-slate-900 border-slate-200'
            }`}>
              <Clock className="w-4 h-4 text-blue-700" />
              <span>{formatTime(timeLeftSeconds)}</span>
            </div>
          )}

          {/* Mobile open palette button */}
          <button
            onClick={() => setMobilePaletteOpen(true)}
            className="lg:hidden px-3.5 py-2 rounded-xl bg-slate-100 text-slate-800 text-xs font-bold border border-slate-200"
          >
            Bảng câu ({answeredCount}/{totalQ})
          </button>

          {!isSubmitted ? (
            <button
              onClick={() => setShowConfirmModal(true)}
              className="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs sm:text-sm shadow-md shadow-emerald-600/25 transition-all min-h-[44px]"
            >
              Nộp bài thi
            </button>
          ) : (
            <button
              onClick={() => setIsStarted(false)}
              className="px-4 py-2 rounded-xl bg-slate-900 hover:bg-black text-white font-bold text-xs sm:text-sm transition-colors flex items-center space-x-1.5"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Làm đề mới</span>
            </button>
          )}
        </div>
      </div>

      {/* RESULT SCORE BANNER (When submitted) */}
      {isSubmitted && scoreResult && (
        <div className="bg-gradient-to-r from-blue-950 via-slate-900 to-indigo-950 text-white rounded-3xl p-6 sm:p-8 border border-slate-800 shadow-2xl space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div>
              <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-cyan-500/20 text-cyan-300 text-xs font-bold uppercase tracking-wider mb-2">
                <Sparkles className="w-3.5 h-3.5" />
                <span>KẾT QUẢ ĐÃ CHẤM TỰ ĐỘNG THEO QUY CHẾ</span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-black text-white">
                {scoreResult.score100 >= 80 ? '🎉 Xuất sắc! Bạn nắm rất vững kiến thức!' : scoreResult.score100 >= 50 ? 'Đạt chuẩn yêu cầu học phần' : 'Cần tiếp tục ôn luyện thêm'}
              </h3>
              <p className="text-xs text-slate-300 mt-1">
                Mỗi câu đúng được tính <strong>{scoreResult.pointsPerQuestion} điểm</strong> trên thang điểm 100.
              </p>
            </div>
            
            <div className="flex items-center space-x-6 shrink-0 bg-white/5 p-4 rounded-2xl border border-white/10">
              <div className="text-center">
                <span className="text-xs text-slate-300 block font-medium">Thang điểm 10</span>
                <span className="text-3xl sm:text-4xl font-black text-cyan-300">{scoreResult.score10}</span>
              </div>
              <div className="text-center border-l border-white/10 pl-6">
                <span className="text-xs text-slate-300 block font-medium">Thang điểm 100</span>
                <span className="text-3xl sm:text-4xl font-black text-emerald-400">{scoreResult.score100}</span>
              </div>
            </div>
          </div>

          <div className="pt-4 border-t border-white/10 grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs text-slate-200">
            <div>Số câu đúng: <strong className="text-emerald-400">{scoreResult.correctCount}</strong></div>
            <div>Số câu sai: <strong className="text-rose-400">{scoreResult.incorrectCount}</strong></div>
            <div>Chưa trả lời: <strong>{scoreResult.unansweredCount}</strong></div>
            <div>Thời gian làm bài: <strong>{formatTime(scoreResult.durationSpentSeconds)}</strong></div>
          </div>

          {/* Post-submit Review Filter */}
          <div className="pt-3 border-t border-white/10 flex flex-wrap items-center gap-2">
            <span className="text-xs text-slate-300 font-semibold mr-1">Bộ lọc xem lại:</span>
            {[
              { id: 'all', label: `Tất cả (${totalQ})` },
              { id: 'correct', label: `Câu làm đúng (${scoreResult.correctCount})` },
              { id: 'incorrect', label: `Câu làm sai (${scoreResult.incorrectCount})` },
              { id: 'flagged', label: `Câu đã đánh dấu (${flaggedCount})` },
            ].map(f => (
              <button
                key={f.id}
                onClick={() => setReviewFilter(f.id)}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                  reviewFilter === f.id
                    ? 'bg-blue-600 text-white shadow-sm'
                    : 'bg-white/10 text-slate-300 hover:bg-white/20'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Main Container: Single Page Layout (Question List on Left, Navigator on Right) */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 items-start">
        
        {/* Left: Scrollable List of ALL Questions on ONE page (3 cols) */}
        <div className="lg:col-span-3 space-y-6">
          {filteredQuestions.map((q, displayIdx) => {
            const actualIdx = q.originalIndex;
            const userAnswer = userAnswers[q.id];
            const isFlagged = !!flaggedQuestions[q.id];
            const isCorrect = isSubmitted && userAnswer === q.correctAnswer;
            const isWrong = isSubmitted && userAnswer && userAnswer !== q.correctAnswer;
            const isSkipped = isSubmitted && !userAnswer;

            return (
              <div 
                key={q.id}
                ref={el => questionRefs.current[actualIdx] = el}
                id={`q-${actualIdx + 1}`}
                className={`bg-white rounded-3xl p-6 sm:p-8 border transition-all ${
                  isSubmitted
                    ? isCorrect
                      ? 'border-emerald-300 shadow-sm'
                      : isWrong
                        ? 'border-rose-300 shadow-sm'
                        : 'border-slate-200'
                    : userAnswer
                      ? 'border-blue-200 shadow-sm'
                      : 'border-slate-200/90 shadow-3d'
                } space-y-6`}
              >
                {/* Question Header */}
                <div className="flex items-center justify-between pb-4 border-b border-slate-100">
                  <div className="flex items-center space-x-2.5">
                    <span className="px-3.5 py-1 rounded-full bg-slate-900 text-white font-extrabold text-xs">
                      Câu {actualIdx + 1} / {totalQ}
                    </span>
                    <span className="px-2.5 py-0.5 rounded-md bg-blue-50 text-blue-700 text-xs font-bold border border-blue-100">
                      Chương {q.chapterId}
                    </span>
                    <span className="px-2.5 py-0.5 rounded-md bg-slate-100 text-slate-700 text-xs font-semibold">
                      {q.level}
                    </span>
                  </div>

                  <div className="flex items-center space-x-2">
                    {!isSubmitted ? (
                      <button
                        onClick={() => toggleFlag(q.id)}
                        className={`px-3 py-1.5 rounded-xl text-xs font-bold flex items-center space-x-1.5 transition-colors min-h-[40px] ${
                          isFlagged
                            ? 'bg-amber-100 text-amber-900 border border-amber-300'
                            : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                        }`}
                        title="Đánh dấu câu hỏi cần xem lại"
                      >
                        <Flag className={`w-3.5 h-3.5 ${isFlagged ? 'fill-current text-amber-600' : ''}`} />
                        <span className="hidden sm:inline">{isFlagged ? 'Đã đánh dấu' : 'Đánh dấu'}</span>
                      </button>
                    ) : (
                      <div className="flex items-center space-x-1.5 text-xs font-bold">
                        {isCorrect && (
                          <span className="inline-flex items-center text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-lg border border-emerald-200">
                            <CheckCircle2 className="w-3.5 h-3.5 mr-1" /> Chính xác (+{scoreResult?.pointsPerQuestion}đ)
                          </span>
                        )}
                        {isWrong && (
                          <span className="inline-flex items-center text-rose-700 bg-rose-50 px-2.5 py-1 rounded-lg border border-rose-200">
                            <XCircle className="w-3.5 h-3.5 mr-1" /> Chưa đúng (0đ)
                          </span>
                        )}
                        {isSkipped && (
                          <span className="inline-flex items-center text-slate-600 bg-slate-100 px-2.5 py-1 rounded-lg">
                            Chưa làm (0đ)
                          </span>
                        )}
                      </div>
                    )}
                  </div>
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
                    const isCorrectAnswer = isSubmitted && q.correctAnswer === letter;
                    const isSelectedWrong = isSubmitted && isSelected && !isCorrectAnswer;

                    let btnClasses = 'border-slate-200 hover:border-slate-300 bg-white text-slate-800';
                    if (!isSubmitted) {
                      if (isSelected) {
                        btnClasses = 'border-blue-600 bg-blue-50/80 text-blue-950 font-bold ring-2 ring-blue-500/20 shadow-sm';
                      }
                    } else {
                      if (isCorrectAnswer) {
                        btnClasses = 'border-emerald-500 bg-emerald-50 text-emerald-950 font-bold ring-2 ring-emerald-500/30';
                      } else if (isSelectedWrong) {
                        btnClasses = 'border-rose-400 bg-rose-50 text-rose-950 font-bold ring-2 ring-rose-400/30';
                      } else {
                        btnClasses = 'border-slate-100 bg-slate-50 text-slate-400';
                      }
                    }

                    return (
                      <button
                        key={letter}
                        type="button"
                        disabled={isSubmitted}
                        onClick={() => handleSelectAnswer(q.id, letter)}
                        className={`w-full p-4 rounded-2xl border text-left flex items-start space-x-3.5 transition-all min-h-[50px] ${btnClasses}`}
                      >
                        <span className={`w-7 h-7 rounded-xl flex items-center justify-center font-black text-xs shrink-0 mt-0.5 transition-all ${
                          !isSubmitted
                            ? isSelected
                              ? 'bg-blue-600 text-white shadow-sm'
                              : 'bg-slate-100 text-slate-700'
                            : isCorrectAnswer
                              ? 'bg-emerald-600 text-white'
                              : isSelectedWrong
                                ? 'bg-rose-600 text-white'
                                : 'bg-slate-200 text-slate-500'
                        }`}>
                          {letter}
                        </span>
                        <span className="text-sm sm:text-base leading-snug grow">
                          {optText}
                        </span>
                        {isSubmitted && isCorrectAnswer && (
                          <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                        )}
                        {isSubmitted && isSelectedWrong && (
                          <XCircle className="w-5 h-5 text-rose-600 shrink-0 mt-0.5" />
                        )}
                      </button>
                    );
                  })}
                </div>

                {/* Explanation Box (Visible ONLY after submission) */}
                {isSubmitted && (
                  <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-2 mt-4 text-xs sm:text-sm">
                    <div className="flex items-center space-x-2 font-bold text-slate-900">
                      <HelpCircle className="w-4 h-4 text-blue-600" />
                      <span>Giải thích học thuật chuyên sâu:</span>
                      <span className="text-emerald-700 ml-1">
                        Đáp án đúng là <strong>{q.correctAnswer}</strong>
                      </span>
                    </div>
                    <p className="text-slate-700 leading-relaxed font-normal">
                      {q.explanation}
                    </p>
                    {q.reference && (
                      <div className="pt-2 text-xs text-slate-500 border-t border-slate-200/80">
                        Nguồn tài liệu đối chiếu: <span className="font-semibold">{q.reference}</span>
                      </div>
                    )}
                  </div>
                )}

              </div>
            );
          })}
        </div>

        {/* Right: Sticky Jump Navigator Palette (Desktop) */}
        <div className="hidden lg:block lg:col-span-1 sticky top-[170px] z-20 space-y-4 self-start">
          <div className="bg-white rounded-3xl p-5 border border-slate-200/90 shadow-3d space-y-5">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <h4 className="font-black text-slate-900 text-sm">
                Bảng điều hướng câu hỏi
              </h4>
              <span className="text-xs font-bold text-blue-700 bg-blue-50 px-2 py-0.5 rounded-md">
                {answeredCount}/{totalQ}
              </span>
            </div>

            {/* Quick Status Legend */}
            <div className="grid grid-cols-2 gap-2 text-[11px] text-slate-600">
              <div className="flex items-center space-x-1.5">
                <span className="w-3.5 h-3.5 rounded-md bg-blue-600 shrink-0"></span>
                <span>Đã trả lời</span>
              </div>
              <div className="flex items-center space-x-1.5">
                <span className="w-3.5 h-3.5 rounded-md bg-slate-100 border border-slate-300 shrink-0"></span>
                <span>Chưa làm</span>
              </div>
              <div className="flex items-center space-x-1.5">
                <span className="w-3.5 h-3.5 rounded-md bg-amber-400 shrink-0"></span>
                <span>Đã đánh dấu</span>
              </div>
              {isSubmitted && (
                <div className="flex items-center space-x-1.5">
                  <span className="w-3.5 h-3.5 rounded-md bg-emerald-500 shrink-0"></span>
                  <span>Đúng</span>
                </div>
              )}
            </div>

            {/* Questions Grid */}
            <div className="grid grid-cols-5 gap-2 max-h-[360px] overflow-y-auto p-1">
              {quizQuestions.map((q, idx) => {
                const isAns = !!userAnswers[q.id];
                const isFlg = !!flaggedQuestions[q.id];
                const isCorrect = isSubmitted && userAnswers[q.id] === q.correctAnswer;
                const isWrong = isSubmitted && isAns && !isCorrect;

                let colorClasses = 'bg-slate-100 text-slate-700 hover:bg-slate-200';
                if (!isSubmitted) {
                  if (isFlg) colorClasses = 'bg-amber-400 text-amber-950 font-bold ring-2 ring-amber-300';
                  else if (isAns) colorClasses = 'bg-blue-600 text-white font-bold shadow-sm';
                } else {
                  if (isCorrect) colorClasses = 'bg-emerald-600 text-white font-bold';
                  else if (isWrong) colorClasses = 'bg-rose-500 text-white font-bold';
                  else colorClasses = 'bg-slate-200 text-slate-600';
                }

                return (
                  <button
                    key={q.id}
                    onClick={() => scrollToQuestion(idx)}
                    className={`h-9 rounded-xl flex items-center justify-center text-xs font-bold transition-all transform hover:scale-105 ${colorClasses}`}
                    title={`Câu ${idx + 1}`}
                  >
                    {idx + 1}
                  </button>
                );
              })}
            </div>

            {/* Bottom Actions inside palette */}
            <div className="pt-3 border-t border-slate-100 space-y-2">
              {!isSubmitted ? (
                <button
                  onClick={() => setShowConfirmModal(true)}
                  className="w-full py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-xs shadow-md shadow-emerald-600/20 transition-all flex items-center justify-center space-x-1.5"
                >
                  <Check className="w-4 h-4" />
                  <span>NỘP BÀI THI</span>
                </button>
              ) : (
                <button
                  onClick={() => setIsStarted(false)}
                  className="w-full py-3 rounded-xl bg-slate-900 hover:bg-black text-white font-bold text-xs transition-colors"
                >
                  Luyện tập đề khác
                </button>
              )}

              <button
                onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                className="w-full py-2 rounded-xl text-slate-500 hover:text-slate-800 text-xs font-semibold flex items-center justify-center space-x-1"
              >
                <ArrowUp className="w-3.5 h-3.5" />
                <span>Lên đầu trang</span>
              </button>
            </div>

          </div>
        </div>

      </div>

      {/* Confirmation Modal Before Submission */}
      {showConfirmModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-fade-in">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 sm:p-8 border border-slate-200 shadow-2xl space-y-5">
            <div className="flex items-center space-x-3 text-slate-900">
              <div className="w-10 h-10 rounded-2xl bg-amber-100 text-amber-700 flex items-center justify-center font-black">
                <AlertCircle className="w-6 h-6" />
              </div>
              <div>
                <h4 className="font-extrabold text-lg">Xác nhận nộp bài thi</h4>
                <p className="text-xs text-slate-500">Kiểm tra kỹ lưỡng trước khi kết thúc lượt làm bài</p>
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 text-xs space-y-2 text-slate-700">
              <div className="flex justify-between">
                <span>Tổng số câu hỏi:</span>
                <strong>{totalQ} câu</strong>
              </div>
              <div className="flex justify-between">
                <span>Số câu đã trả lời:</span>
                <strong className="text-blue-600">{answeredCount} câu</strong>
              </div>
              <div className="flex justify-between">
                <span>Số câu chưa trả lời:</span>
                <strong className={unansweredCount > 0 ? 'text-rose-600' : 'text-slate-600'}>
                  {unansweredCount} câu
                </strong>
              </div>
              <div className="flex justify-between">
                <span>Thời gian còn lại:</span>
                <strong>{formatTime(timeLeftSeconds)}</strong>
              </div>
            </div>

            {unansweredCount > 0 && (
              <p className="text-xs text-rose-600 font-semibold leading-relaxed">
                ⚠️ Bạn vẫn còn {unansweredCount} câu chưa chọn đáp án. Các câu chưa trả lời sẽ nhận 0 điểm. Bạn có chắc chắn muốn nộp bài ngay bây giờ?
              </p>
            )}

            <div className="flex items-center space-x-3 pt-2">
              <button
                type="button"
                onClick={() => setShowConfirmModal(false)}
                className="w-1/2 py-3 rounded-xl border border-slate-200 text-slate-700 font-bold text-xs hover:bg-slate-100 transition-colors"
              >
                Tiếp tục làm bài
              </button>
              <button
                type="button"
                onClick={handleSubmitQuiz}
                className="w-1/2 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-xs shadow-md shadow-emerald-600/20 transition-all"
              >
                Xác nhận nộp bài
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Mobile Drawer Navigator */}
      {mobilePaletteOpen && (
        <div className="lg:hidden fixed inset-0 z-50 flex flex-col justify-end bg-slate-900/60 backdrop-blur-sm animate-fade-in">
          <div className="bg-white rounded-t-3xl p-5 border-t border-slate-200 shadow-2xl max-h-[80vh] overflow-y-auto space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <h4 className="font-black text-slate-900 text-sm">
                Bảng điều hướng nhanh ({answeredCount}/{totalQ})
              </h4>
              <button
                onClick={() => setMobilePaletteOpen(false)}
                className="text-xs font-bold text-slate-500 px-3 py-1 bg-slate-100 rounded-lg"
              >
                Đóng
              </button>
            </div>

            <div className="grid grid-cols-5 sm:grid-cols-8 gap-2">
              {quizQuestions.map((q, idx) => {
                const isAns = !!userAnswers[q.id];
                const isFlg = !!flaggedQuestions[q.id];
                let colorClasses = 'bg-slate-100 text-slate-700';
                if (!isSubmitted) {
                  if (isFlg) colorClasses = 'bg-amber-400 text-amber-950 font-bold';
                  else if (isAns) colorClasses = 'bg-blue-600 text-white font-bold';
                }

                return (
                  <button
                    key={q.id}
                    onClick={() => scrollToQuestion(idx)}
                    className={`h-11 rounded-xl flex items-center justify-center text-xs font-bold ${colorClasses}`}
                  >
                    {idx + 1}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
