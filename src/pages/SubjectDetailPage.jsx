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
  Award,
  Sparkles,
  BarChart2
} from 'lucide-react';
import { dbService } from '../services/db';

export default function SubjectDetailPage({ subjectId, onBack, onStartQuiz }) {
  const [subject, setSubject] = useState(null);
  const [materials, setMaterials] = useState([]);
  const [activeTab, setActiveTab] = useState('chapters'); // 'chapters' | 'materials' | 'stats'
  const [questions, setQuestions] = useState([]);

  useEffect(() => {
    loadSubjectData();
  }, [subjectId]);

  const loadSubjectData = async () => {
    const sub = await dbService.getSubject(subjectId);
    setSubject(sub);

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
              300 Câu hỏi trắc nghiệm
            </span>
          </div>

          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
            {subject.name}
          </h1>

          <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
            {subject.description}
          </p>

          <div className="pt-4 flex flex-wrap gap-3">
            <button
              onClick={() => onStartQuiz(subject.id, 'all', 'PRACTICE')}
              className="px-5 py-3 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-sm shadow-lg shadow-blue-500/30 flex items-center space-x-2 transition-all"
            >
              <Play className="w-4 h-4 fill-current" />
              <span>Luyện tập ngay (300 câu)</span>
            </button>

            <button
              onClick={() => onStartQuiz(subject.id, 'all', 'EXAM')}
              className="px-5 py-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-semibold text-sm border border-slate-700 flex items-center space-x-2 transition-all"
            >
              <Clock className="w-4 h-4 text-cyan-400" />
              <span>Thi thử tính giờ</span>
            </button>
          </div>
        </div>
      </div>

      {/* Tabs navigation */}
      <div className="flex border-b border-slate-200 space-x-6">
        <button
          onClick={() => setActiveTab('chapters')}
          className={`pb-3 text-sm font-bold border-b-2 transition-all ${
            activeTab === 'chapters'
              ? 'border-blue-600 text-blue-600'
              : 'border-transparent text-slate-500 hover:text-slate-900'
          }`}
        >
          Đề cương & {subject.chapters?.length || 9} Chương bài giảng
        </button>

        <button
          onClick={() => setActiveTab('materials')}
          className={`pb-3 text-sm font-bold border-b-2 transition-all ${
            activeTab === 'materials'
              ? 'border-blue-600 text-blue-600'
              : 'border-transparent text-slate-500 hover:text-slate-900'
          }`}
        >
          Giáo trình & Tài liệu ({materials.length})
        </button>

        <button
          onClick={() => setActiveTab('stats')}
          className={`pb-3 text-sm font-bold border-b-2 transition-all ${
            activeTab === 'stats'
              ? 'border-blue-600 text-blue-600'
              : 'border-transparent text-slate-500 hover:text-slate-900'
          }`}
        >
          Thống kê ngân hàng câu hỏi
        </button>
      </div>

      {/* TAB 1: CHAPTERS LIST */}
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
                    onClick={() => onStartQuiz(subject.id, ch.id, 'PRACTICE')}
                    className="px-3.5 py-2 rounded-xl bg-slate-100 hover:bg-blue-50 text-slate-700 hover:text-blue-700 font-semibold text-xs transition-colors flex items-center space-x-1"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5 text-blue-600" />
                    <span>Ôn chương này</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 2: MATERIALS */}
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
                  onClick={() => alert(`Đang mở tải tài liệu: ${mat.title}`)}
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

      {/* TAB 3: STATS */}
      {activeTab === 'stats' && (
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-6">
          <div className="flex items-center justify-between pb-4 border-b border-slate-100">
            <div>
              <h3 className="text-lg font-bold text-slate-900">
                Ngân hàng 300 câu hỏi môn {subject.name}
              </h3>
              <p className="text-xs text-slate-500">
                Phân bổ độc lập theo từng chương học và thang đo Bloom
              </p>
            </div>
            <span className="px-3 py-1 rounded-full bg-blue-100 text-blue-700 font-bold text-xs">
              300 / 300 câu
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50 text-slate-600 uppercase font-bold">
                  <th className="py-3 px-4">Chương</th>
                  <th className="py-3 px-4">Tên chương</th>
                  <th className="py-3 px-4">Số lượng câu</th>
                  <th className="py-3 px-4">Thao tác</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {subject.chapters?.map((ch, idx) => (
                  <tr key={ch.id} className="hover:bg-slate-50 transition-colors">
                    <td className="py-3 px-4 font-bold text-slate-900">Chương {idx + 1}</td>
                    <td className="py-3 px-4 text-slate-700 font-medium">{ch.title}</td>
                    <td className="py-3 px-4 font-bold text-blue-600">33-34 câu</td>
                    <td className="py-3 px-4">
                      <button
                        onClick={() => onStartQuiz(subject.id, ch.id, 'PRACTICE')}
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
