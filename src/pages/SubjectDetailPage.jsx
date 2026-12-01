import React, { useState, useEffect } from 'react';
import { 
  BookOpen, 
  Layers, 
  CheckCircle2, 
  Clock, 
  FileText, 
  ArrowLeft, 
  Play, 
  Download, 
  ChevronRight,
  ChevronDown,
  Award,
  Sparkles,
  BarChart2,
  AlertCircle,
  Bookmark,
  ExternalLink,
  Table,
  HelpCircle
} from 'lucide-react';
import { dbService } from '../services/db';

export default function SubjectDetailPage({ subjectId, onBack, onStartQuiz }) {
  const [subject, setSubject] = useState(null);
  const [curriculum, setCurriculum] = useState(null);
  const [materials, setMaterials] = useState([]);
  const [activeTab, setActiveTab] = useState('curriculum'); // 'curriculum' | 'chapters' | 'materials' | 'stats'
  const [expandedChapter, setExpandedChapter] = useState(1);
  const [questions, setQuestions] = useState([]);

  useEffect(() => {
    loadSubjectData();
  }, [subjectId]);

  const loadSubjectData = async () => {
    const sub = await dbService.getSubject(subjectId);
    setSubject(sub);

    const curr = dbService.getCurriculum(subjectId);
    setCurriculum(curr);

    const mats = await dbService.getMaterials({ subjectId });
    setMaterials(mats);

    const qs = await dbService.getQuestions({ subjectId });
    setQuestions(qs);
  };

  if (!subject) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center text-slate-500">
        Đang tải thông tin môn học...
      </div>
    );
  }

  const chaptersList = curriculum?.chapters || subject.chapters || [];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      
      {/* Top back navigation */}
      <button
        onClick={onBack}
        className="inline-flex items-center space-x-2 text-sm font-semibold text-slate-600 hover:text-blue-600 transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Quay lại trang chủ</span>
      </button>

      {/* Hero Subject Header */}
      <div className="bg-gradient-to-br from-slate-900 via-blue-950 to-slate-900 rounded-3xl p-8 sm:p-12 text-white border border-slate-800 shadow-xl relative overflow-hidden">
        <div className="relative z-10 space-y-4 max-w-3xl">
          <div className="flex flex-wrap items-center gap-2">
            <span className="px-3 py-1 rounded-full bg-blue-500/20 text-cyan-300 font-extrabold text-xs">
              MÃ MÔN: {subject.code}
            </span>
            <span className="px-3 py-1 rounded-full bg-slate-800 text-slate-300 font-semibold text-xs">
              {subject.credits} Tín chỉ
            </span>
            <span className="px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 font-bold text-xs">
              90 Câu hỏi trắc nghiệm chuẩn hóa
            </span>
            <span className="px-3 py-1 rounded-full bg-amber-500/20 text-amber-300 font-bold text-xs">
              Giáo trình 9 chương chuyên sâu
            </span>
          </div>

          <h1 className="text-3xl sm:text-4xl font-black tracking-tight text-white">
            {subject.name}
          </h1>

          <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
            {subject.description}
          </p>

          <div className="pt-4 flex flex-wrap gap-3">
            <button
              onClick={() => onStartQuiz(subject.id, 1, 'CHAPTER_PRACTICE')}
              className="px-5 py-3 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-sm shadow-lg shadow-blue-500/30 flex items-center space-x-2 transition-all min-h-[44px]"
            >
              <Play className="w-4 h-4 fill-current" />
              <span>Ôn tập theo chương (20 câu)</span>
            </button>

            <button
              onClick={() => onStartQuiz(subject.id, 'all', 'FULL_EXAM')}
              className="px-5 py-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-semibold text-sm border border-slate-700 flex items-center space-x-2 transition-all min-h-[44px]"
            >
              <Clock className="w-4 h-4 text-cyan-400" />
              <span>Thi thử toàn môn (40 câu)</span>
            </button>
          </div>
        </div>
      </div>

      {/* Tabs navigation */}
      <div className="flex border-b border-slate-200 space-x-4 sm:space-x-8 overflow-x-auto pb-px">
        <button
          onClick={() => setActiveTab('curriculum')}
          className={`pb-3 text-sm font-bold border-b-2 transition-all whitespace-nowrap min-h-[44px] ${
            activeTab === 'curriculum'
              ? 'border-blue-600 text-blue-600'
              : 'border-transparent text-slate-500 hover:text-slate-900'
          }`}
        >
          📖 Giáo trình học thuật chuyên sâu (9 Chương)
        </button>

        <button
          onClick={() => setActiveTab('chapters')}
          className={`pb-3 text-sm font-bold border-b-2 transition-all whitespace-nowrap min-h-[44px] ${
            activeTab === 'chapters'
              ? 'border-blue-600 text-blue-600'
              : 'border-transparent text-slate-500 hover:text-slate-900'
          }`}
        >
          📑 Đề cương và Mục tiêu 9 chương
        </button>

        <button
          onClick={() => setActiveTab('materials')}
          className={`pb-3 text-sm font-bold border-b-2 transition-all whitespace-nowrap min-h-[44px] ${
            activeTab === 'materials'
              ? 'border-blue-600 text-blue-600'
              : 'border-transparent text-slate-500 hover:text-slate-900'
          }`}
        >
          📁 Kho tài liệu học tập ({materials.length})
        </button>

        <button
          onClick={() => setActiveTab('stats')}
          className={`pb-3 text-sm font-bold border-b-2 transition-all whitespace-nowrap min-h-[44px] ${
            activeTab === 'stats'
              ? 'border-blue-600 text-blue-600'
              : 'border-transparent text-slate-500 hover:text-slate-900'
          }`}
        >
          📊 Ngân hàng 90 câu hỏi chuẩn hóa
        </button>
      </div>

      {/* TAB 1: ACADEMIC CURRICULUM (9 CHAPTERS DEEP DIVE) */}
      {activeTab === 'curriculum' && (
        <div className="space-y-6">
          
          {/* Official Research Status Disclaimer */}
          <div className="p-4 rounded-2xl bg-blue-50/80 border border-blue-200 text-xs text-blue-950 flex items-start space-x-3">
            <AlertCircle className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />
            <div className="leading-relaxed">
              <strong>Thông báo học liệu số:</strong> Toàn bộ 9 chương giáo trình dưới đây được biên soạn chi tiết theo chuẩn học thuật chuyên sâu, giữ nguyên cấu trúc đề cương 9 chương gốc của học phần. Phần nội dung mở rộng là tài liệu nghiên cứu học tập bổ sung, phục vụ người học nâng cao năng lực và đang chờ giảng viên phụ trách duyệt chính thức.
            </div>
          </div>

          {/* Chapter Selector Accordions */}
          <div className="space-y-4">
            {chaptersList.map((ch, idx) => {
              const chNumber = ch.chapterId || (idx + 1);
              const isExpanded = expandedChapter === chNumber;

              return (
                <div 
                  key={ch.chapterId || idx}
                  className="bg-white rounded-3xl border border-slate-200/90 shadow-sm overflow-hidden transition-all"
                >
                  {/* Accordion Header */}
                  <div 
                    onClick={() => setExpandedChapter(isExpanded ? null : chNumber)}
                    className="p-5 sm:p-6 cursor-pointer flex items-center justify-between gap-4 hover:bg-slate-50/80 transition-colors"
                  >
                    <div className="flex items-start sm:items-center space-x-3.5">
                      <span className={`w-8 h-8 rounded-xl font-black text-xs flex items-center justify-center shrink-0 transition-colors ${
                        isExpanded ? 'bg-blue-600 text-white' : 'bg-slate-100 text-slate-700'
                      }`}>
                        {chNumber}
                      </span>
                      <div>
                        <h3 className="font-extrabold text-slate-900 text-base sm:text-lg">
                          {ch.title}
                        </h3>
                        {ch.syllabusScope && (
                          <p className="text-xs text-slate-500 mt-0.5 line-clamp-1">
                            Phạm vi: {ch.syllabusScope}
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="flex items-center space-x-3 shrink-0">
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          onStartQuiz(subject.id, chNumber, 'CHAPTER_PRACTICE');
                        }}
                        className="hidden sm:inline-flex px-3.5 py-1.5 rounded-xl bg-blue-50 hover:bg-blue-100 text-blue-700 font-bold text-xs items-center space-x-1 transition-colors"
                      >
                        <Play className="w-3.5 h-3.5 fill-current" />
                        <span>Ôn tập chương ({ch.reviewQuestions?.length || 10} câu)</span>
                      </button>

                      <span className="p-2 rounded-xl text-slate-400 hover:text-slate-600">
                        <ChevronDown className={`w-5 h-5 transition-transform duration-200 ${isExpanded ? 'rotate-180' : ''}`} />
                      </span>
                    </div>
                  </div>

                  {/* Expanded Academic Content */}
                  {isExpanded && (
                    <div className="p-5 sm:p-8 border-t border-slate-100 bg-white space-y-8 animate-fade-in">
                      
                      {/* Learning Objectives */}
                      {ch.learningObjectives && ch.learningObjectives.length > 0 && (
                        <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-3">
                          <h4 className="font-bold text-xs uppercase tracking-wider text-slate-700 flex items-center space-x-1.5">
                            <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                            <span>Mục tiêu học tập trọng tâm</span>
                          </h4>
                          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs sm:text-sm text-slate-700">
                            {ch.learningObjectives.map((obj, i) => (
                              <li key={i} className="flex items-start space-x-2">
                                <span className="text-emerald-600 font-bold">•</span>
                                <span>{obj}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}

                      {/* Sections Content */}
                      {ch.sections && ch.sections.map((sec, secIdx) => (
                        <div key={secIdx} className="space-y-3">
                          <h4 className="text-base sm:text-lg font-black text-slate-900 border-l-4 border-blue-600 pl-3">
                            {sec.sectionTitle || sec.heading || sec.title || `Mục ${secIdx + 1}`}
                          </h4>
                          <p className="text-sm text-slate-700 leading-relaxed font-normal whitespace-pre-line">
                            {sec.content}
                          </p>
                          {sec.subsections && sec.subsections.map((sub, subIdx) => (
                            <div key={subIdx} className="pl-4 sm:pl-6 border-l-2 border-slate-100 space-y-1.5 mt-3">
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
                        <div className="p-5 sm:p-6 rounded-2xl bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-200/60 space-y-4">
                          <h4 className="font-extrabold text-xs uppercase tracking-wider text-blue-900 flex items-center space-x-1.5">
                            <Layers className="w-4 h-4 text-blue-700" />
                            <span>Sơ đồ quy trình và Mô hình ứng dụng</span>
                          </h4>
                          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3">
                            {ch.diagramSteps.map((step, sIdx) => (
                              <div key={sIdx} className="bg-white p-3.5 rounded-xl border border-blue-100 shadow-sm space-y-1.5">
                                <span className="w-6 h-6 rounded-lg bg-blue-600 text-white font-extrabold text-xs flex items-center justify-center">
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
                            <Table className="w-4 h-4 text-slate-600" />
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
                                  <tr key={rIdx} className="hover:bg-slate-50 transition-colors">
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
                              <div key={gIdx} className="p-3 rounded-xl bg-slate-50 border border-slate-200/80 text-xs">
                                <strong className="text-blue-900 block font-bold mb-0.5">{g.term}</strong>
                                <span className="text-slate-600">{g.definition}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}

                      {/* Inline Review Questions List */}
                      {ch.reviewQuestions && ch.reviewQuestions.length > 0 && (
                        <div className="p-5 rounded-2xl bg-blue-50/50 border border-blue-200/70 space-y-3">
                          <h4 className="font-bold text-xs uppercase tracking-wider text-blue-900 flex items-center space-x-1.5">
                            <HelpCircle className="w-4 h-4 text-blue-700" />
                            <span>Câu hỏi định hướng ôn tập chương ({ch.reviewQuestions.length} câu)</span>
                          </h4>
                          <ol className="list-decimal list-inside space-y-2 text-xs sm:text-sm text-slate-800 font-medium">
                            {ch.reviewQuestions.map((rq, rIdx) => (
                              <li key={rIdx} className="leading-relaxed">{rq}</li>
                            ))}
                          </ol>
                        </div>
                      )}

                      {/* Review Questions và CTA */}
                      <div className="pt-4 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                        <div className="text-xs text-slate-500">
                          {ch.references && (
                            <div>Tài liệu tham khảo: <span className="font-semibold">{ch.references}</span></div>
                          )}
                        </div>

                        <button
                          onClick={() => onStartQuiz(subject.id, chNumber, 'CHAPTER_PRACTICE')}
                          className="px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs shadow-md shadow-blue-500/20 flex items-center justify-center space-x-2 transition-all min-h-[44px]"
                        >
                          <Play className="w-4 h-4 fill-current" />
                          <span>Làm bài ôn tập Chương {chNumber}</span>
                        </button>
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
      {activeTab === 'chapters' && (
        <div className="space-y-4">
          <div className="grid grid-cols-1 gap-4">
            {subject.chapters?.map((ch, idx) => (
              <div 
                key={ch.id}
                className="bg-white rounded-2xl p-5 border border-slate-200/90 shadow-sm hover:shadow-md transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              >
                <div className="space-y-1">
                  <div className="flex items-center space-x-2">
                    <span className="w-7 h-7 rounded-lg bg-blue-100 text-blue-700 font-extrabold text-xs flex items-center justify-center">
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
                    }}
                    className="px-3.5 py-2 rounded-xl bg-slate-100 hover:bg-blue-50 text-slate-700 hover:text-blue-700 font-semibold text-xs transition-colors"
                  >
                    Đọc giáo trình
                  </button>
                  <button
                    onClick={() => onStartQuiz(subject.id, ch.id, 'CHAPTER_PRACTICE')}
                    className="px-3.5 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold text-xs transition-colors flex items-center space-x-1"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>Ôn chương này</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 3: MATERIALS */}
      {activeTab === 'materials' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {materials.map((mat) => (
            <div 
              key={mat.id}
              className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm hover:shadow-md transition-all flex flex-col justify-between space-y-4"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="px-2.5 py-1 rounded-lg bg-blue-100 text-blue-700 font-extrabold text-xs">
                    {mat.type} • {mat.size}
                  </span>
                  <span className="text-xs text-slate-400">
                    {mat.date}
                  </span>
                </div>
                <h4 className="font-bold text-slate-900 text-base">
                  {mat.title}
                </h4>
                <p className="text-xs text-slate-600 line-clamp-2">
                  {mat.description}
                </p>
              </div>

              <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
                <span className="text-xs text-slate-500">
                  Tác giả: {mat.author}
                </span>
                <button
                  onClick={() => alert(`Đang tải tài liệu: ${mat.title}`)}
                  className="px-3 py-1.5 rounded-lg bg-slate-900 hover:bg-blue-600 text-white text-xs font-semibold flex items-center space-x-1.5 transition-colors"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Tải về</span>
                </button>
              </div>
            </div>
          ))}
          {materials.length === 0 && (
            <div className="col-span-2 text-center py-12 text-slate-500 text-sm">
              Chưa có tài liệu bổ sung cho môn này.
            </div>
          )}
        </div>
      )}

      {/* TAB 4: STATS */}
      {activeTab === 'stats' && (
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-6">
          <div className="flex items-center justify-between pb-4 border-b border-slate-100">
            <div>
              <h3 className="text-lg font-bold text-slate-900">
                Ngân hàng 90 câu hỏi môn {subject.name}
              </h3>
              <p className="text-xs text-slate-500">
                Phân bổ độc lập theo từng chương học và thang đo Bloom
              </p>
            </div>
            <span className="px-3 py-1 rounded-full bg-blue-100 text-blue-700 font-bold text-xs">
              90 / 90 câu chuẩn hóa
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50 text-slate-600 uppercase font-bold">
                  <th className="py-3 px-4">Chương</th>
                  <th className="py-3 px-4">Tên chương</th>
                  <th className="py-3 px-4">Số lượng câu</th>
                  <th className="py-3 px-4">Trạng thái</th>
                  <th className="py-3 px-4">Thao tác</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {subject.chapters?.map((ch, idx) => (
                  <tr key={ch.id} className="hover:bg-slate-50 transition-colors">
                    <td className="py-3 px-4 font-bold text-slate-900">Chương {idx + 1}</td>
                    <td className="py-3 px-4 text-slate-700 font-medium">{ch.title}</td>
                    <td className="py-3 px-4 font-bold text-blue-600">10 câu</td>
                    <td className="py-3 px-4">
                      <span className="inline-flex items-center text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded text-[11px] font-bold">
                        Đã duyệt (Approved)
                      </span>
                    </td>
                    <td className="py-3 px-4">
                      <button
                        onClick={() => onStartQuiz(subject.id, ch.id, 'CHAPTER_PRACTICE')}
                        className="text-blue-600 hover:text-blue-800 font-bold"
                      >
                        Làm bài ngay →
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

    </div>
  );
}
