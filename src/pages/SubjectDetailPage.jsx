import React, { useState, useEffect } from 'react';
import { 
  BookOpen, 
  Layers, 
  CheckCircle2, 
  ArrowLeft, 
  Play, 
  ChevronDown, 
  Bookmark, 
  Table, 
  HelpCircle,
  AlertCircle
} from 'lucide-react';
import { dbService } from '../services/db';

export default function SubjectDetailPage({ subjectId, onBack, onStartQuiz }) {
  const [subject, setSubject] = useState(null);
  const [curriculum, setCurriculum] = useState(null);
  const [activeTab, setActiveTab] = useState('curriculum'); // 'curriculum' | 'outline'
  const [expandedChapter, setExpandedChapter] = useState(1);

  useEffect(() => {
    loadSubjectData();
  }, [subjectId]);

  const loadSubjectData = async () => {
    const sub = await dbService.getSubject(subjectId);
    setSubject(sub);

    const curr = dbService.getCurriculum(subjectId);
    setCurriculum(curr);
  };

  if (!subject) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center text-slate-500">
        Đang tải nội dung giáo trình...
      </div>
    );
  }

  const chaptersList = curriculum?.chapters || subject.chapters || [];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      
      {/* Top back navigation */}
      <button
        onClick={onBack}
        className="inline-flex items-center space-x-2 text-xs sm:text-sm font-semibold text-slate-600 hover:text-purple-700 transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Quay lại trang chủ</span>
      </button>

      {/* Hero Subject Header */}
      <div className="bg-gradient-to-br from-slate-900 via-indigo-950 to-purple-950 rounded-3xl p-6 sm:p-10 text-white border border-purple-900/40 shadow-xl relative overflow-hidden">
        <div className="relative z-10 space-y-4 max-w-3xl">
          <div className="flex flex-wrap items-center gap-2">
            <span className="px-3 py-1 rounded-full bg-purple-500/20 text-purple-200 font-bold text-xs">
              MÃ MÔN: {subject.code}
            </span>
            <span className="px-3 py-1 rounded-full bg-slate-800 text-slate-300 font-semibold text-xs">
              {subject.credits} Tín chỉ
            </span>
            <span className="px-3 py-1 rounded-full bg-indigo-500/20 text-indigo-200 font-bold text-xs">
              Giáo trình 9 chương học thuật
            </span>
            <span className="px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 font-bold text-xs">
              Đọc trực tuyến
            </span>
          </div>

          <h1 className="text-2xl sm:text-4xl font-black tracking-tight text-white">
            {subject.name}
          </h1>

          <p className="text-purple-100 text-xs sm:text-sm leading-relaxed max-w-2xl">
            {subject.description}
          </p>

          <div className="pt-2 flex flex-wrap gap-3">
            <button
              onClick={() => onStartQuiz(subject.id, 1, 'CHAPTER_PRACTICE')}
              className="px-5 py-3 rounded-xl bg-purple-600 hover:bg-purple-700 text-white font-bold text-xs sm:text-sm shadow-lg shadow-purple-600/30 flex items-center space-x-2 transition-all min-h-[44px]"
            >
              <Play className="w-4 h-4 fill-current" />
              <span>Bắt đầu ôn tập môn học</span>
            </button>
          </div>
        </div>
      </div>

      {/* Tabs navigation */}
      <div className="flex border-b border-purple-100 space-x-4 sm:space-x-8 overflow-x-auto pb-px">
        <button
          onClick={() => setActiveTab('curriculum')}
          className={`pb-3 text-xs sm:text-sm font-bold border-b-2 transition-all whitespace-nowrap min-h-[44px] ${
            activeTab === 'curriculum'
              ? 'border-purple-700 text-purple-700'
              : 'border-transparent text-slate-500 hover:text-slate-900'
          }`}
        >
          📖 Đọc giáo trình chi tiết (9 Chương)
        </button>

        <button
          onClick={() => setActiveTab('outline')}
          className={`pb-3 text-xs sm:text-sm font-bold border-b-2 transition-all whitespace-nowrap min-h-[44px] ${
            activeTab === 'outline'
              ? 'border-purple-700 text-purple-700'
              : 'border-transparent text-slate-500 hover:text-slate-900'
          }`}
        >
          📑 Mục lục đề cương 9 chương
        </button>
      </div>

      {/* TAB 1: ACADEMIC CURRICULUM READER */}
      {activeTab === 'curriculum' && (
        <div className="space-y-6">
          
          {/* Quick Chapter Navigation Jump Bar */}
          <div className="bg-purple-50/70 p-3 sm:p-4 rounded-2xl border border-purple-100 space-y-2">
            <div className="text-[11px] font-bold uppercase tracking-wider text-purple-900">
              Mục lục chuyển nhanh đến chương:
            </div>
            <div className="flex flex-wrap gap-1.5 sm:gap-2">
              {chaptersList.map((ch, idx) => {
                const chNum = ch.chapterId || (idx + 1);
                const isSelected = expandedChapter === chNum;
                return (
                  <button
                    key={chNum}
                    onClick={() => {
                      setExpandedChapter(chNum);
                      const el = document.getElementById(`chapter-${chNum}`);
                      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
                    }}
                    className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                      isSelected
                        ? 'bg-purple-700 text-white shadow-sm'
                        : 'bg-white text-slate-700 hover:bg-purple-100 hover:text-purple-900 border border-purple-100'
                    }`}
                  >
                    Chương {chNum}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Academic chapters accordions */}
          <div className="space-y-4">
            {chaptersList.map((ch, idx) => {
              const chNumber = ch.chapterId || (idx + 1);
              const isExpanded = expandedChapter === chNumber;
              const displayTitle = ch.title.startsWith(`Chương ${chNumber}:`) 
                ? ch.title 
                : ch.title.startsWith(`Chương `) 
                  ? ch.title 
                  : `Chương ${chNumber}: ${ch.title}`;

              return (
                <div 
                  key={ch.chapterId || idx}
                  id={`chapter-${chNumber}`}
                  className="bg-white rounded-3xl border border-purple-100 shadow-sm overflow-hidden transition-all"
                >
                  {/* Accordion Header */}
                  <div 
                    onClick={() => setExpandedChapter(isExpanded ? null : chNumber)}
                    className="p-5 sm:p-6 cursor-pointer flex items-center justify-between gap-4 hover:bg-purple-50/40 transition-colors"
                  >
                    <div className="flex items-start sm:items-center space-x-3.5">
                      <span className={`w-8 h-8 rounded-xl font-black text-xs flex items-center justify-center shrink-0 transition-colors ${
                        isExpanded ? 'bg-purple-700 text-white' : 'bg-purple-100 text-purple-800'
                      }`}>
                        {chNumber}
                      </span>
                      <div>
                        <h3 className="font-extrabold text-slate-900 text-base sm:text-lg">
                          {displayTitle}
                        </h3>
                        {ch.syllabusScope && (
                          <p className="text-xs text-slate-500 mt-0.5 line-clamp-1">
                            Phạm vi: {ch.syllabusScope}
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="flex items-center space-x-2 shrink-0">
                      <span className="p-2 rounded-xl text-slate-400 hover:text-slate-600">
                        <ChevronDown className={`w-5 h-5 transition-transform duration-200 ${isExpanded ? 'rotate-180' : ''}`} />
                      </span>
                    </div>
                  </div>

                  {/* Expanded Academic Content */}
                  {isExpanded && (
                    <div className="p-5 sm:p-8 border-t border-purple-50 bg-white space-y-8">
                      
                      {/* Learning Objectives */}
                      {ch.learningObjectives && ch.learningObjectives.length > 0 && (
                        <div className="p-5 rounded-2xl bg-purple-50/60 border border-purple-100 space-y-3">
                          <h4 className="font-bold text-xs uppercase tracking-wider text-purple-900 flex items-center space-x-1.5">
                            <CheckCircle2 className="w-4 h-4 text-purple-700" />
                            <span>Mục tiêu học tập trọng tâm</span>
                          </h4>
                          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs sm:text-sm text-slate-700">
                            {ch.learningObjectives.map((obj, i) => (
                              <li key={i} className="flex items-start space-x-2">
                                <span className="text-purple-600 font-bold">•</span>
                                <span>{obj}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}

                      {/* Sections Content */}
                      {ch.sections && ch.sections.map((sec, secIdx) => (
                        <div key={secIdx} className="space-y-3">
                          <h4 className="text-base sm:text-lg font-black text-slate-900 border-l-4 border-purple-600 pl-3">
                            {sec.sectionTitle || sec.heading || sec.title || `Mục ${secIdx + 1}`}
                          </h4>
                          <p className="text-sm text-slate-700 leading-relaxed font-normal whitespace-pre-line">
                            {sec.content}
                          </p>
                          {sec.subsections && sec.subsections.map((sub, subIdx) => (
                            <div key={subIdx} className="pl-4 sm:pl-6 border-l-2 border-purple-100 space-y-1.5 mt-3">
                              <h5 className="text-sm font-bold text-slate-800">
                                {sub.subtitle || sub.title}
                              </h5>
                              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-normal">
                                {sub.text || sub.content}
                              </p>
                            </div>
                          ))}
                        </div>
                      ))}

                      {/* Process Steps Diagram */}
                      {ch.diagramSteps && ch.diagramSteps.length > 0 && (
                        <div className="p-5 sm:p-6 rounded-2xl bg-gradient-to-r from-purple-50 to-indigo-50 border border-purple-100 space-y-4">
                          <h4 className="font-extrabold text-xs uppercase tracking-wider text-purple-900 flex items-center space-x-1.5">
                            <Layers className="w-4 h-4 text-purple-700" />
                            <span>Sơ đồ quy trình và Mô hình ứng dụng</span>
                          </h4>
                          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3">
                            {ch.diagramSteps.map((step, sIdx) => (
                              <div key={sIdx} className="bg-white p-3.5 rounded-xl border border-purple-100 shadow-xs space-y-1.5">
                                <span className="w-6 h-6 rounded-lg bg-purple-700 text-white font-extrabold text-xs flex items-center justify-center">
                                  {sIdx + 1}
                                </span>
                                <h5 className="font-bold text-xs text-slate-900">{step.step}</h5>
                                <p className="text-[11px] text-slate-600 leading-normal">{step.detail || step.description}</p>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}

                      {/* Comparison Table */}
                      {ch.comparisonTable && ch.comparisonTable.headers && (
                        <div className="space-y-3">
                          <h4 className="font-bold text-xs uppercase tracking-wider text-slate-700 flex items-center space-x-1.5">
                            <Table className="w-4 h-4 text-purple-600" />
                            <span>Bảng so sánh và Đối chiếu chuyên sâu</span>
                          </h4>
                          <div className="overflow-x-auto rounded-2xl border border-slate-200">
                            <table className="w-full text-left text-xs">
                              <thead>
                                <tr className="bg-slate-100 text-slate-800 font-bold border-b border-slate-200">
                                  {ch.comparisonTable.headers.map((h, hIdx) => (
                                    <th key={hIdx} className="py-3 px-4">{h}</th>
                                  ))}
                                </tr>
                              </thead>
                              <tbody className="divide-y divide-slate-100 bg-white">
                                {ch.comparisonTable.rows.map((row, rIdx) => (
                                  <tr key={rIdx} className="hover:bg-purple-50/30 transition-colors">
                                    {row.map((cell, cIdx) => (
                                      <td key={cIdx} className="py-3 px-4 text-slate-700 font-medium">
                                        {cell}
                                      </td>
                                    ))}
                                  </tr>
                                ))}
                              </tbody>
                            </table>
                          </div>
                        </div>
                      )}

                      {/* Practical Case Example */}
                      {ch.caseExample && (
                        <div className="p-5 rounded-2xl bg-amber-50/70 border border-amber-200 text-slate-800 space-y-2">
                          <div className="flex items-center space-x-2 text-amber-900 font-bold text-xs uppercase tracking-wider">
                            <Bookmark className="w-4 h-4 text-amber-700" />
                            <span>Tình huống thực tiễn ({typeof ch.caseExample === 'object' && ch.caseExample.title ? ch.caseExample.title : 'Nghiên cứu ứng dụng điển hình'})</span>
                          </div>
                          <p className="text-xs sm:text-sm text-slate-700 leading-relaxed font-normal">
                            {typeof ch.caseExample === 'string' ? ch.caseExample : (ch.caseExample.scenario || ch.caseExample.text)}
                          </p>
                          {(typeof ch.caseExample === 'object' && ch.caseExample.takeaway) && (
                            <div className="pt-2 text-xs font-semibold text-amber-950 border-t border-amber-200/60">
                              <strong>Bài học quản trị:</strong> {ch.caseExample.takeaway}
                            </div>
                          )}
                        </div>
                      )}

                      {/* Common Misconceptions */}
                      {ch.commonMisconceptions && ch.commonMisconceptions.length > 0 && (
                        <div className="p-5 rounded-2xl bg-rose-50/60 border border-rose-200/80 space-y-3">
                          <h4 className="font-bold text-xs uppercase tracking-wider text-rose-900 flex items-center space-x-1.5">
                            <AlertCircle className="w-4 h-4 text-rose-700" />
                            <span>Các sai lầm và Ngộ nhận thường gặp</span>
                          </h4>
                          <div className="space-y-2">
                            {ch.commonMisconceptions.map((mis, mIdx) => (
                              <div key={mIdx} className="text-xs sm:text-sm text-slate-700">
                                <span className="font-bold text-rose-800">❌ Ngộ nhận: </span>
                                <span>{mis.misconception} </span>
                                <br className="sm:hidden" />
                                <span className="font-bold text-emerald-700">✓ Bản chất: </span>
                                <span>{mis.clarification}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}

                      {/* Glossary of Terms */}
                      {ch.glossary && ch.glossary.length > 0 && (
                        <div className="space-y-3">
                          <h4 className="font-bold text-xs uppercase tracking-wider text-slate-700">
                            Thuật ngữ trọng tâm của chương
                          </h4>
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                            {ch.glossary.map((g, gIdx) => (
                              <div key={gIdx} className="p-3 rounded-xl bg-purple-50/50 border border-purple-100 text-xs">
                                <strong className="text-purple-950 block font-bold mb-0.5">{g.term}</strong>
                                <span className="text-slate-600">{g.definition}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}

                      {/* Inline Review Questions List */}
                      {ch.reviewQuestions && ch.reviewQuestions.length > 0 && (
                        <div className="p-5 rounded-2xl bg-indigo-50/50 border border-indigo-100 space-y-3">
                          <h4 className="font-bold text-xs uppercase tracking-wider text-indigo-900 flex items-center space-x-1.5">
                            <HelpCircle className="w-4 h-4 text-indigo-700" />
                            <span>Câu hỏi tự luận định hướng ôn tập</span>
                          </h4>
                          <ol className="list-decimal list-inside space-y-2 text-xs sm:text-sm text-slate-800 font-medium">
                            {ch.reviewQuestions.map((rq, rIdx) => (
                              <li key={rIdx} className="leading-relaxed">{rq}</li>
                            ))}
                          </ol>
                        </div>
                      )}

                      {/* References footer */}
                      <div className="pt-4 border-t border-slate-100 text-xs text-slate-500">
                        {ch.references && (
                          <div>Tài liệu tham khảo chính thức: <span className="font-semibold">{ch.references}</span></div>
                        )}
                      </div>

                    </div>
                  )}

                </div>
              );
            })}
          </div>

        </div>
      )}

      {/* TAB 2: CHAPTERS OUTLINE */}
      {activeTab === 'outline' && (
        <div className="space-y-4">
          <div className="grid grid-cols-1 gap-4">
            {subject.chapters?.map((ch, idx) => (
              <div 
                key={ch.id}
                className="bg-white rounded-2xl p-5 border border-purple-100 shadow-xs hover:shadow-md transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              >
                <div className="space-y-1">
                  <div className="flex items-center space-x-2">
                    <span className="w-7 h-7 rounded-lg bg-purple-100 text-purple-800 font-extrabold text-xs flex items-center justify-center">
                      {idx + 1}
                    </span>
                    <h3 className="font-bold text-slate-900 text-base">
                      {ch.title}
                    </h3>
                  </div>
                  <p className="text-xs text-slate-500 pl-9">
                    Trọng tâm: {ch.topic}
                  </p>
                </div>

                <div className="flex items-center space-x-2 self-end sm:self-center shrink-0">
                  <button
                    onClick={() => {
                      setActiveTab('curriculum');
                      setExpandedChapter(idx + 1);
                      const el = document.getElementById(`chapter-${idx + 1}`);
                      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
                    }}
                    className="px-4 py-2 rounded-xl bg-purple-50 hover:bg-purple-100 text-purple-900 font-bold text-xs transition-colors"
                  >
                    Đọc chương này
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

    </div>
  );
}
