import React, { useState, useEffect } from 'react';
import { 
  Play, 
  Clock, 
  CheckCircle2, 
  XCircle, 
  Flag, 
  AlertCircle, 
  ArrowRight, 
  ArrowLeft, 
  RotateCcw, 
  Award, 
  Sparkles,
  BarChart3,
  Layers,
  ChevronRight,
  BookOpen,
  Filter
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { dbService } from '../services/db';
import { authService } from '../services/auth';

export default function QuizPracticePage({ initialSubjectId = null, initialChapterId = 'all', initialMode = 'PRACTICE' }) {
  const [subjects, setSubjects] = useState([]);
  const [selectedSubjectId, setSelectedSubjectId] = useState(initialSubjectId || 'microeconomics');
  const [selectedChapterId, setSelectedChapterId] = useState(initialChapterId);
  const [mode, setMode] = useState(initialMode); // 'PRACTICE' | 'EXAM'
  const [questionCount, setQuestionCount] = useState(20);
  const [durationMinutes, setDurationMinutes] = useState(20);

  // Active Quiz State
  const [isStarted, setIsStarted] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [quizQuestions, setQuizQuestions] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [userAnswers, setUserAnswers] = useState({}); // { [qId]: 'A' | 'B' | 'C' | 'D' }
  const [flaggedQuestions, setFlaggedQuestions] = useState({}); // { [qId]: boolean }
  const [timeLeftSeconds, setTimeLeftSeconds] = useState(0);

  // Review State
  const [reviewFilter, setReviewFilter] = useState('all'); // 'all' | 'correct' | 'incorrect' | 'flagged'
  const [scoreResult, setScoreResult] = useState(null);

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
    const allQs = await dbService.getQuestions({
      subjectId: selectedSubjectId,
      chapterId: selectedChapterId
    });

    if (allQs.length === 0) {
      alert('Không tìm thấy câu hỏi phù hợp với tiêu chí đã chọn.');
      return;
    }

    // Shuffle and pick requested count
    const shuffled = [...allQs].sort(() => Math.random() - 0.5);
    const count = Math.min(questionCount, shuffled.length);
    const selected = shuffled.slice(0, count);

    setQuizQuestions(selected);
    setCurrentIndex(0);
    setUserAnswers({});
    setFlaggedQuestions({});
    setTimeLeftSeconds(durationMinutes * 60);
    setIsSubmitted(false);
    setIsStarted(true);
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

  // Submit and grade quiz
  const handleSubmitQuiz = async () => {
    let correct = 0;
    quizQuestions.forEach(q => {
      if (userAnswers[q.id] === q.correctAnswer) {
        correct++;
      }
    });

    const total = quizQuestions.length;
    const score10 = Number(((correct / total) * 10).toFixed(2));
    const score100 = Number(((correct / total) * 100).toFixed(1));

    const result = {
      subjectId: selectedSubjectId,
      subjectName: subjects.find(s => s.id === selectedSubjectId)?.name || selectedSubjectId,
      mode,
      totalQuestions: total,
      correctCount: correct,
      incorrectCount: total - correct,
      score10,
      score100,
      durationSpentSeconds: (durationMinutes * 60) - timeLeftSeconds
    };

    setScoreResult(result);
    setIsSubmitted(true);

    // Save attempt to database
    const user = authService.getUser();
    await dbService.saveExamAttempt({
      ...result,
      userId: user?.id || 'guest',
      userAnswersJson: JSON.stringify(userAnswers)
    });

    // High score celebration!
    if (score10 >= 8.0) {
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 }
      });
    }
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
            <span>Hệ thống thi & ôn luyện</span>
          </div>
          <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">
            Luyện Thi Trắc Nghiệm 1.500 Câu Hỏi
          </h1>
          <p className="text-slate-500 text-sm mt-1">
            Lựa chọn môn học, chương bài giảng, chế độ luyện tập (xem lời giải tức thì) hoặc chế độ thi thử (bấm giờ thực tế).
          </p>
        </div>

        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/90 shadow-3d space-y-6">
          
          {/* Step 1: Choose Subject */}
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-2">
              1. Chọn môn học (300 câu hỏi độc lập mỗi môn)
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {subjects.map(s => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => { setSelectedSubjectId(s.id); setSelectedChapterId('all'); }}
                  className={`p-3.5 rounded-2xl border text-left flex items-center justify-between transition-all ${
                    selectedSubjectId === s.id
                      ? 'border-blue-600 bg-blue-50/70 text-blue-900 font-bold shadow-sm'
                      : 'border-slate-200 hover:border-slate-300 text-slate-700'
                  }`}
                >
                  <span className="text-sm truncate">{s.name}</span>
                  <span className="text-xs px-2 py-0.5 rounded-md bg-white text-slate-500 border border-slate-200">
                    {s.code}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* Step 2: Choose Chapter */}
          {curSub && (
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-2">
                2. Chọn phạm vi kiến thức
              </label>
              <select
                value={selectedChapterId}
                onChange={(e) => setSelectedChapterId(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm font-medium outline-none focus:border-blue-600"
              >
                <option value="all">Toàn bộ 9 chương (Tổng hợp cả môn)</option>
                {curSub.chapters?.map((ch, idx) => (
                  <option key={ch.id} value={ch.id}>
                    Chương {idx + 1}: {ch.title}
                  </option>
                ))}
              </select>
            </div>
          )}

          {/* Step 3: Mode Selection */}
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-2">
              3. Chọn chế độ làm bài
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div 
                onClick={() => setMode('PRACTICE')}
                className={`p-5 rounded-2xl border cursor-pointer transition-all ${
                  mode === 'PRACTICE'
                    ? 'border-blue-600 bg-blue-50/50 text-blue-950 shadow-sm'
                    : 'border-slate-200 hover:border-slate-300'
                }`}
              >
                <div className="flex items-center space-x-2 font-bold text-sm mb-1">
                  <BookOpen className="w-4 h-4 text-blue-600" />
                  <span>Chế độ Luyện tập</span>
                </div>
                <p className="text-xs text-slate-500 leading-relaxed">
                  Hiển thị đáp án và lời giải học thuật chi tiết ngay khi chọn câu trả lời, không gây áp lực thời gian.
                </p>
              </div>

              <div 
                onClick={() => setMode('EXAM')}
                className={`p-5 rounded-2xl border cursor-pointer transition-all ${
                  mode === 'EXAM'
                    ? 'border-blue-600 bg-blue-50/50 text-blue-950 shadow-sm'
                    : 'border-slate-200 hover:border-slate-300'
                }`}
              >
                <div className="flex items-center space-x-2 font-bold text-sm mb-1">
                  <Clock className="w-4 h-4 text-emerald-600" />
                  <span>Chế độ Kiểm tra / Thi thử</span>
                </div>
                <p className="text-xs text-slate-500 leading-relaxed">
                  Đồng hồ đếm ngược, ẩn đáp án đến khi nộp bài, tự động chấm điểm hệ 10 và hệ 100 theo chuẩn quy chế.
                </p>
              </div>
            </div>
          </div>

          {/* Step 4: Question Count & Time */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
            <div>
              <label className="block text-xs font-bold uppercase text-slate-600 mb-1.5">
                Số lượng câu hỏi
              </label>
              <select
                value={questionCount}
                onChange={(e) => setQuestionCount(Number(e.target.value))}
                className="w-full px-3 py-2.5 rounded-xl border border-slate-200 text-sm font-semibold outline-none focus:border-blue-600"
              >
                <option value={10}>10 câu (Nhanh gọn)</option>
                <option value={20}>20 câu (Tiêu chuẩn)</option>
                <option value={30}>30 câu (Toàn diện)</option>
                <option value={50}>50 câu (Đề thi mẫu chuẩn)</option>
                <option value={100}>100 câu (Thử thách cao cấp)</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase text-slate-600 mb-1.5">
                Thời gian làm bài
              </label>
              <select
                value={durationMinutes}
                onChange={(e) => setDurationMinutes(Number(e.target.value))}
                className="w-full px-3 py-2.5 rounded-xl border border-slate-200 text-sm font-semibold outline-none focus:border-blue-600"
              >
                <option value={15}>15 phút</option>
                <option value={20}>20 phút</option>
                <option value={30}>30 phút</option>
                <option value={45}>45 phút</option>
                <option value={60}>60 phút</option>
                <option value={90}>90 phút</option>
              </select>
            </div>
          </div>

          {/* Start CTA */}
          <div className="pt-4 border-t border-slate-100">
            <button
              onClick={handleStartQuiz}
              className="w-full py-4 rounded-2xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-extrabold text-base shadow-xl shadow-blue-500/25 flex items-center justify-center space-x-2 transition-all transform hover:-translate-y-0.5"
            >
              <Play className="w-5 h-5 fill-current" />
              <span>BẮT ĐẦU LÀM BÀI NGAY</span>
            </button>
          </div>

        </div>
      </div>
    );
  }

  // 2. ACTIVE QUIZ RUNNER VIEW
  const currentQuestion = quizQuestions[currentIndex];
  const isAnswered = !!userAnswers[currentQuestion?.id];
  const isFlagged = !!flaggedQuestions[currentQuestion?.id];
  const answeredCount = Object.keys(userAnswers).length;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
      
      {/* Quiz Top Bar */}
      <div className="bg-white rounded-2xl p-4 sm:p-5 border border-slate-200 shadow-sm flex flex-wrap items-center justify-between gap-4">
        <div>
          <span className="text-xs font-bold uppercase text-blue-600 tracking-wider">
            {subjects.find(s => s.id === selectedSubjectId)?.name}
          </span>
          <h2 className="text-lg font-extrabold text-slate-900">
            {mode === 'EXAM' ? 'BÀI THI THỬ TRẮC NGHIỆM' : 'ÔN LUYỆN KIẾN THỨC'}
          </h2>
        </div>

        {/* Timer & Submit */}
        <div className="flex items-center space-x-3">
          <div className={`px-4 py-2 rounded-xl border flex items-center space-x-2 font-mono font-bold text-sm ${
            timeLeftSeconds < 300 
              ? 'bg-red-50 text-red-700 border-red-200 animate-pulse' 
              : 'bg-slate-100 text-slate-800 border-slate-200'
          }`}>
            <Clock className="w-4 h-4 text-blue-600" />
            <span>{formatTime(timeLeftSeconds)}</span>
          </div>

          {!isSubmitted && (
            <button
              onClick={handleSubmitQuiz}
              className="px-5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs sm:text-sm shadow-md shadow-emerald-600/20 transition-all"
            >
              Nộp bài
            </button>
          )}

          {isSubmitted && (
            <button
              onClick={() => setIsStarted(false)}
              className="px-4 py-2 rounded-xl bg-slate-900 text-white font-bold text-xs transition-colors"
            >
              Làm đề mới
            </button>
          )}
        </div>
      </div>

      {/* RESULT SCORE BANNER (When submitted) */}
      {isSubmitted && scoreResult && (
        <div className="bg-gradient-to-r from-blue-900 to-indigo-950 text-white rounded-3xl p-6 sm:p-8 border border-slate-800 shadow-xl space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <span className="text-xs font-bold uppercase text-cyan-400 tracking-wider">
                KẾT QUẢ ĐÃ ĐƯỢC CHẤM TỰ ĐỘNG
              </span>
              <h3 className="text-2xl font-extrabold mt-1">
                {scoreResult.score10 >= 8.0 ? '🎉 Xuất sắc! Kết quả rất ấn tượng!' : scoreResult.score10 >= 5.0 ? 'Đạt chuẩn yêu cầu môn học' : 'Cần tiếp tục ôn luyện thêm'}
              </h3>
            </div>
            
            <div className="flex items-center space-x-6">
              <div className="text-center">
                <span className="text-xs text-slate-300 block">Thang điểm 10</span>
                <span className="text-4xl font-extrabold text-cyan-300">{scoreResult.score10}</span>
              </div>
              <div className="text-center border-l border-slate-700 pl-6">
                <span className="text-xs text-slate-300 block">Thang điểm 100</span>
                <span className="text-4xl font-extrabold text-emerald-400">{scoreResult.score100}</span>
              </div>
            </div>
          </div>

          <div className="pt-4 border-t border-slate-800 grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs text-slate-300">
            <div>Số câu đúng: <strong className="text-emerald-400">{scoreResult.correctCount}</strong></div>
            <div>Số câu sai: <strong className="text-red-400">{scoreResult.incorrectCount}</strong></div>
            <div>Tổng số câu: <strong>{scoreResult.totalQuestions}</strong></div>
            <div>Thời gian: <strong>{formatTime(scoreResult.durationSpentSeconds)}</strong></div>
          </div>
        </div>
      )}

      {/* Main Runner Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        
        {/* Left: Question Content (3 cols) */}
        <div className="lg:col-span-3 space-y-6">
          {currentQuestion && (
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/90 shadow-3d space-y-6">
              
              {/* Question metadata */}
              <div className="flex items-center justify-between pb-4 border-b border-slate-100">
                <div className="flex items-center space-x-2">
                  <span className="px-3 py-1 rounded-full bg-blue-100 text-blue-800 font-extrabold text-xs">
                    Câu {currentIndex + 1} / {quizQuestions.length}
                  </span>
                  <span className="px-2.5 py-0.5 rounded-md bg-slate-100 text-slate-600 text-xs font-semibold">
                    {currentQuestion.level}
                  </span>
                </div>

                {!isSubmitted && (
                  <button
                    onClick={() => toggleFlag(currentQuestion.id)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-bold flex items-center space-x-1.5 transition-colors ${
                      isFlagged
                        ? 'bg-amber-100 text-amber-800'
                        : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                    }`}
                  >
                    <Flag className={`w-3.5 h-3.5 ${isFlagged ? 'fill-current text-amber-600' : ''}`} />
                    <span>{isFlagged ? 'Đã đánh dấu xem lại' : 'Đánh dấu câu này'}</span>
                  </button>
                )}
              </div>

              {/* Question Text */}
              <div className="text-base sm:text-lg font-bold text-slate-900 leading-relaxed">
                {currentQuestion.question}
              </div>

              {/* 4 Options: A, B, C, D (Min 44x44px target) */}
              <div className="space-y-3">
                {currentQuestion.options.map((opt, optIdx) => {
                  const letter = ['A', 'B', 'C', 'D'][optIdx];
                  const isSelected = userAnswers[currentQuestion.id] === letter;
                  const isCorrect = currentQuestion.correctAnswer === letter;
                  
                  // Styling based on state & submission
                  let itemStyle = 'border-slate-200 hover:border-blue-400 hover:bg-blue-50/40 text-slate-800';
                  
                  if (!isSubmitted) {
                    if (isSelected) {
                      itemStyle = 'border-blue-600 bg-blue-50/80 text-blue-900 font-bold shadow-sm';
                    }
                  } else {
                    // Review mode styles
                    if (isCorrect) {
                      itemStyle = 'border-emerald-500 bg-emerald-50 text-emerald-900 font-bold';
                    } else if (isSelected && !isCorrect) {
                      itemStyle = 'border-red-500 bg-red-50 text-red-900 font-bold';
                    }
                  }

                  return (
                    <div
                      key={optIdx}
                      onClick={() => handleSelectAnswer(currentQuestion.id, letter)}
                      className={`min-h-[48px] p-4 rounded-2xl border-2 cursor-pointer flex items-center space-x-3 transition-all ${itemStyle}`}
                    >
                      <span className={`w-8 h-8 rounded-xl font-extrabold text-xs flex items-center justify-center shrink-0 ${
                        isSelected 
                          ? 'bg-blue-600 text-white' 
                          : 'bg-slate-100 text-slate-700'
                      }`}>
                        {letter}
                      </span>
                      <span className="text-sm leading-relaxed">{opt}</span>
                    </div>
                  );
                })}
              </div>

              {/* Instant Explanation in PRACTICE mode OR after submission */}
              {(isSubmitted || (mode === 'PRACTICE' && isAnswered)) && (
                <div className="p-5 rounded-2xl bg-blue-50/80 border border-blue-200 text-xs sm:text-sm text-blue-950 space-y-2 animate-in fade-in duration-200">
                  <div className="font-extrabold flex items-center space-x-1.5 text-blue-800">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                    <span>Đáp án đúng: {currentQuestion.correctAnswer}</span>
                  </div>
                  <p className="leading-relaxed text-slate-700">
                    {currentQuestion.explanation}
                  </p>
                  <div className="text-[11px] text-slate-500 pt-1">
                    Nguồn tham khảo: {currentQuestion.reference}
                  </div>
                </div>
              )}

              {/* Question Navigation Controls */}
              <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                <button
                  disabled={currentIndex === 0}
                  onClick={() => setCurrentIndex(prev => prev - 1)}
                  className="px-4 py-2.5 rounded-xl border border-slate-200 text-slate-700 font-bold text-xs hover:bg-slate-50 disabled:opacity-30 disabled:cursor-not-allowed flex items-center space-x-1"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  <span>Câu trước</span>
                </button>

                <button
                  disabled={currentIndex === quizQuestions.length - 1}
                  onClick={() => setCurrentIndex(prev => prev + 1)}
                  className="px-4 py-2.5 rounded-xl bg-blue-600 text-white font-bold text-xs hover:bg-blue-700 disabled:opacity-30 disabled:cursor-not-allowed flex items-center space-x-1 shadow-sm"
                >
                  <span>Câu tiếp theo</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>

            </div>
          )}
        </div>

        {/* Right: Question Navigation Palette (1 col) */}
        <div className="space-y-4">
          <div className="bg-white rounded-3xl p-5 border border-slate-200 shadow-sm space-y-4">
            <div className="flex items-center justify-between text-xs font-bold text-slate-700">
              <span>Bảng danh mục câu hỏi</span>
              <span className="text-blue-600">{answeredCount}/{quizQuestions.length} đã làm</span>
            </div>

            {/* Quick Palette grid */}
            <div className="grid grid-cols-5 gap-2 max-h-72 overflow-y-auto p-1">
              {quizQuestions.map((q, idx) => {
                const ans = userAnswers[q.id];
                const flg = flaggedQuestions[q.id];
                const isCur = idx === currentIndex;

                let btnClass = 'bg-slate-100 text-slate-600 border-transparent';
                if (ans) btnClass = 'bg-blue-600 text-white font-bold border-blue-600';
                if (flg) btnClass = 'bg-amber-400 text-slate-950 font-bold border-amber-500';
                if (isCur) btnClass += ' ring-2 ring-offset-2 ring-blue-600';

                return (
                  <button
                    key={q.id}
                    onClick={() => setCurrentIndex(idx)}
                    className={`h-9 rounded-xl text-xs flex items-center justify-center transition-all ${btnClass}`}
                  >
                    {idx + 1}
                  </button>
                );
              })}
            </div>

            {/* Legend */}
            <div className="pt-3 border-t border-slate-100 space-y-1.5 text-[11px] text-slate-500">
              <div className="flex items-center space-x-2">
                <span className="w-3 h-3 rounded bg-blue-600 inline-block" />
                <span>Đã chọn đáp án</span>
              </div>
              <div className="flex items-center space-x-2">
                <span className="w-3 h-3 rounded bg-amber-400 inline-block" />
                <span>Đánh dấu xem lại</span>
              </div>
              <div className="flex items-center space-x-2">
                <span className="w-3 h-3 rounded bg-slate-100 border border-slate-300 inline-block" />
                <span>Chưa làm</span>
              </div>
            </div>

            {/* Submit CTA */}
            {!isSubmitted && (
              <button
                onClick={handleSubmitQuiz}
                className="w-full py-3 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white font-bold text-xs shadow-md shadow-emerald-500/20 transition-all"
              >
                NỘP BÀI VÀ CHẤM ĐIỂM
              </button>
            )}
          </div>
        </div>

      </div>

    </div>
  );
}
