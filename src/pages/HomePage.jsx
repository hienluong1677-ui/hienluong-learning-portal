import React, { useState, useEffect } from 'react';
import { 
  Sparkles, 
  Search, 
  BookOpen, 
  GraduationCap, 
  CheckCircle2, 
  Clock, 
  Award, 
  TrendingUp, 
  Layers, 
  Cpu, 
  Users, 
  Compass, 
  ArrowRight, 
  FileText, 
  Download, 
  ChevronRight,
  BarChart3,
  Flame,
  ShieldCheck,
  FolderOpen
} from 'lucide-react';
import { dbService } from '../services/db';

const ICON_MAP = {
  'TrendingUp': TrendingUp,
  'Compass': Compass,
  'Cpu': Cpu,
  'Users': Users,
  'Layers': Layers
};

export default function HomePage({ onNavigate }) {
  const [subjects, setSubjects] = useState([]);
  const [stats, setStats] = useState(null);
  const [materials, setMaterials] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState(null);
  const [recentAttempts, setRecentAttempts] = useState([]);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    const subs = await dbService.getSubjects();
    setSubjects(subs);

    const st = await dbService.getQuestionStats();
    setStats(st);

    const mats = await dbService.getMaterials();
    setMaterials(mats.slice(0, 4));

    const attempts = await dbService.getExamAttempts();
    setRecentAttempts(attempts.slice(0, 3));
  };

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!searchQuery.trim()) {
      setSearchResults(null);
      return;
    }
    const qResults = await dbService.getQuestions({ search: searchQuery });
    const mResults = await dbService.getMaterials({ search: searchQuery });
    const sResults = subjects.filter(s => 
      s.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
      s.description.toLowerCase().includes(searchQuery.toLowerCase())
    );

    setSearchResults({
      questions: qResults.slice(0, 5),
      materials: mResults.slice(0, 5),
      subjects: sResults
    });
  };

  return (
    <div className="space-y-16 pb-20">
      
      {/* 1. HERO BANNER - 3D DEPTH */}
      <section className="relative overflow-hidden bg-gradient-to-br from-slate-950 via-slate-900 to-blue-950 text-white rounded-3xl mx-4 sm:mx-6 lg:mx-8 mt-6 p-8 sm:p-12 lg:p-16 border border-slate-800 shadow-2xl">
        {/* Glow và 3D background shapes */}
        <div className="absolute top-0 right-0 -mt-10 -mr-10 w-96 h-96 bg-blue-600/20 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-1/4 -mb-10 w-80 h-80 bg-cyan-500/20 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 max-w-4xl space-y-6">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-blue-500/10 border border-blue-400/30 text-cyan-300 text-xs sm:text-sm font-semibold tracking-wide">
            <Sparkles className="w-4 h-4 text-cyan-400" />
            <span>HỆ THỐNG HỌC TẬP VÀ NGHIÊN CỨU HỌC THUẬT CHUẨN MỰC</span>
          </div>

          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.15]">
            CHÀO MỪNG ĐẾN VỚI KHÔNG GIAN HỌC TẬP CỦA{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-400 to-indigo-300">
              NGUYỄN THỊ HIỀN LƯƠNG
            </span>
          </h1>

          <p className="text-base sm:text-lg text-slate-300 max-w-2xl leading-relaxed">
            Nền tảng số hóa kiến thức quản trị kinh doanh hiện đại, tích hợp ngân hàng <strong>450 câu hỏi trắc nghiệm</strong> phân tầng Bloom chuẩn hóa, thư viện giáo trình 45 chương chuyên sâu và công cụ luyện thi thông minh.
          </p>

          {/* Quick CTA Actions */}
          <div className="flex flex-wrap gap-4 pt-2">
            <button
              onClick={() => onNavigate('quiz')}
              className="px-6 py-3.5 rounded-2xl bg-gradient-to-r from-blue-600 via-blue-500 to-cyan-500 hover:from-blue-700 hover:to-cyan-600 text-white font-bold text-sm sm:text-base shadow-xl shadow-blue-500/30 flex items-center space-x-2.5 transition-all transform hover:-translate-y-0.5"
            >
              <CheckCircle2 className="w-5 h-5 text-cyan-200" />
              <span>Bắt đầu Luyện thi 450 câu</span>
              <ArrowRight className="w-4 h-4 ml-1" />
            </button>

            <button
              onClick={() => onNavigate('materials')}
              className="px-6 py-3.5 rounded-2xl bg-slate-800/80 hover:bg-slate-700 text-white font-semibold text-sm sm:text-base border border-slate-700 flex items-center space-x-2 transition-all"
            >
              <FolderOpen className="w-5 h-5 text-cyan-400" />
              <span>Khám phá Kho tài liệu số</span>
            </button>
          </div>

          {/* Quick Stats Badges */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-8 border-t border-slate-800/80">
            <div className="bg-slate-900/60 p-3.5 rounded-2xl border border-slate-800">
              <span className="text-2xl sm:text-3xl font-extrabold text-cyan-400">450</span>
              <span className="block text-xs text-slate-400 mt-0.5">Câu hỏi chuẩn hóa</span>
            </div>
            <div className="bg-slate-900/60 p-3.5 rounded-2xl border border-slate-800">
              <span className="text-2xl sm:text-3xl font-extrabold text-blue-400">5 Môn</span>
              <span className="block text-xs text-slate-400 mt-0.5">Chuyên ngành độc lập</span>
            </div>
            <div className="bg-slate-900/60 p-3.5 rounded-2xl border border-slate-800">
              <span className="text-2xl sm:text-3xl font-extrabold text-emerald-400">90</span>
              <span className="block text-xs text-slate-400 mt-0.5">Câu học thuật/môn</span>
            </div>
            <div className="bg-slate-900/60 p-3.5 rounded-2xl border border-slate-800">
              <span className="text-2xl sm:text-3xl font-extrabold text-amber-400">100%</span>
              <span className="block text-xs text-slate-400 mt-0.5">Có đáp án và giải thích</span>
            </div>
          </div>

        </div>
      </section>

      {/* 2. UNIVERSAL SEARCH BAR */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6">
        <form onSubmit={handleSearch} className="relative shadow-xl rounded-2xl">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Tìm kiếm môn học, câu hỏi trắc nghiệm, bài giảng, từ khóa (vd: Cung cầu, EOQ, PESTEL, Lean, SMART)..."
            className="w-full pl-14 pr-32 py-4 rounded-2xl bg-white border border-slate-200 text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-4 focus:ring-blue-100 focus:border-blue-500 shadow-sm text-sm sm:text-base transition-all"
          />
          <Search className="w-6 h-6 text-slate-400 absolute left-4 top-4" />
          <button
            type="submit"
            className="absolute right-2 top-2 bottom-2 px-5 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-xl text-sm transition-colors shadow-sm"
          >
            Tìm kiếm
          </button>
        </form>

        {/* Search Results Display */}
        {searchResults && (
          <div className="mt-4 p-6 bg-white rounded-2xl border border-slate-200 shadow-xl space-y-4 animate-in fade-in duration-200">
            <div className="flex items-center justify-between pb-2 border-b border-slate-100">
              <span className="text-sm font-bold text-slate-700">
                Kết quả tìm kiếm cho "{searchQuery}"
              </span>
              <button 
                onClick={() => setSearchResults(null)}
                className="text-xs text-slate-400 hover:text-slate-600 font-semibold"
              >
                Đóng kết quả
              </button>
            </div>

            {/* Questions matches */}
            {searchResults.questions.length > 0 && (
              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-blue-600 mb-2">
                  Câu hỏi trắc nghiệm ({searchResults.questions.length})
                </h4>
                <div className="space-y-2">
                  {searchResults.questions.map(q => (
                    <div 
                      key={q.id}
                      onClick={() => onNavigate('quiz', q.subjectId)}
                      className="p-3 bg-slate-50 hover:bg-blue-50 rounded-xl cursor-pointer text-xs text-slate-700 transition-colors"
                    >
                      <span className="font-bold text-blue-700 mr-2">[{q.subjectName}]</span>
                      {q.question}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Materials matches */}
            {searchResults.materials.length > 0 && (
              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-emerald-600 mb-2">
                  Tài liệu và Giáo trình ({searchResults.materials.length})
                </h4>
                <div className="space-y-2">
                  {searchResults.materials.map(m => (
                    <div 
                      key={m.id}
                      onClick={() => onNavigate('materials')}
                      className="p-3 bg-slate-50 hover:bg-emerald-50 rounded-xl cursor-pointer text-xs text-slate-700 flex items-center justify-between transition-colors"
                    >
                      <span className="font-semibold">{m.title}</span>
                      <span className="text-[10px] font-bold px-2 py-0.5 bg-emerald-100 text-emerald-700 rounded-md">
                        {m.type}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {searchResults.questions.length === 0 && searchResults.materials.length === 0 && searchResults.subjects.length === 0 && (
              <p className="text-sm text-slate-500 text-center py-4">
                Không tìm thấy kết quả phù hợp với từ khóa này.
              </p>
            )}
          </div>
        )}
      </section>

      {/* 3. DANH SÁCH 5 MÔN HỌC - 3D CARDS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <div className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-blue-100 text-blue-700 text-xs font-bold uppercase tracking-wider mb-2">
              <BookOpen className="w-3.5 h-3.5" />
              <span>Chương trình đào tạo</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
              5 Môn học chuyên ngành trọng tâm
            </h2>
            <p className="text-slate-500 text-sm mt-1">
              Mỗi môn học được xây dựng độc lập gồm mục tiêu, 9 chương bài giảng, giáo trình và đúng 90 câu hỏi trắc nghiệm riêng biệt.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {subjects.map((sub, idx) => {
            const IconComponent = ICON_MAP[sub.icon] || BookOpen;
            return (
              <div 
                key={sub.id}
                className="group relative bg-white rounded-3xl p-6 border border-slate-200/90 shadow-3d hover:shadow-3d-hover card-3d flex flex-col justify-between"
              >
                {/* Subject Header */}
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-blue-600 to-cyan-500 p-0.5 shadow-md shadow-blue-500/20">
                      <div className="w-full h-full bg-white rounded-[14px] flex items-center justify-center text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition-colors duration-300">
                        <IconComponent className="w-6 h-6" />
                      </div>
                    </div>
                    <div className="text-right">
                      <span className="text-xs font-extrabold px-2.5 py-1 rounded-full bg-slate-100 text-slate-700">
                        {sub.code} • {sub.credits} Tín chỉ
                      </span>
                    </div>
                  </div>

                  <div>
                    <span className="text-xs font-bold text-cyan-600 block mb-1">
                      MÔN HỌC {idx + 1}
                    </span>
                    <h3 className="text-xl font-bold text-slate-900 group-hover:text-blue-600 transition-colors">
                      {sub.name}
                    </h3>
                    <p className="text-slate-600 text-xs sm:text-sm mt-2 line-clamp-3 leading-relaxed">
                      {sub.description}
                    </p>
                  </div>

                  {/* Highlights */}
                  <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500 font-medium">
                    <span className="flex items-center space-x-1">
                      <Layers className="w-3.5 h-3.5 text-blue-500" />
                      <span>{sub.chapters?.length || 9} Chương</span>
                    </span>
                    <span className="flex items-center space-x-1 text-emerald-600 font-bold">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      <span>90 Câu hỏi</span>
                    </span>
                  </div>
                </div>

                {/* Card Action Buttons */}
                <div className="mt-6 pt-4 border-t border-slate-100 grid grid-cols-2 gap-2">
                  <button
                    onClick={() => onNavigate('subject', sub.id)}
                    className="py-2.5 px-3 rounded-xl bg-slate-100 hover:bg-blue-50 text-slate-700 hover:text-blue-700 text-xs font-bold transition-all text-center"
                  >
                    Xem chi tiết
                  </button>
                  <button
                    onClick={() => onNavigate('quiz', sub.id)}
                    className="py-2.5 px-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold transition-all shadow-md shadow-blue-500/20 text-center"
                  >
                    Luyện thi ngay
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 4. KHO GIÁO TRÌNH và HỌC LIỆU SPOTLIGHT */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-r from-blue-900 via-indigo-950 to-slate-900 rounded-3xl p-8 sm:p-12 text-white shadow-2xl relative overflow-hidden">
          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            
            <div className="space-y-4">
              <span className="px-3 py-1 rounded-full bg-cyan-500/20 text-cyan-300 text-xs font-bold uppercase tracking-wider inline-block">
                Học liệu số phong phú
              </span>
              <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight">
                Kho Giáo Trình và Tài Liệu Số Chuyên Ngành
              </h2>
              <p className="text-slate-300 text-sm leading-relaxed">
                Hỗ trợ toàn diện các định dạng tài liệu học thuật: <strong>PDF, DOC, DOCX, PPT, PPTX, XLS, XLSX</strong>. Đọc trực tuyến, tải xuống nhanh chóng và kiểm tra định dạng an toàn trước khi upload.
              </p>
              <div className="pt-2">
                <button
                  onClick={() => onNavigate('materials')}
                  className="px-6 py-3 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-sm shadow-lg shadow-cyan-500/25 flex items-center space-x-2 transition-all"
                >
                  <FileText className="w-4 h-4" />
                  <span>Truy cập Thư viện tài liệu đầy đủ</span>
                </button>
              </div>
            </div>

            {/* Quick list of top materials */}
            <div className="space-y-3">
              {materials.map((mat) => (
                <div 
                  key={mat.id}
                  onClick={() => onNavigate('materials')}
                  className="p-3.5 bg-slate-800/80 hover:bg-slate-700/80 rounded-2xl border border-slate-700/70 cursor-pointer flex items-center justify-between transition-all"
                >
                  <div className="flex items-center space-x-3 truncate">
                    <span className="px-2.5 py-1 rounded-lg bg-blue-500/20 text-cyan-300 font-extrabold text-xs">
                      {mat.type}
                    </span>
                    <span className="text-sm font-semibold text-slate-200 truncate">
                      {mat.title}
                    </span>
                  </div>
                  <Download className="w-4 h-4 text-slate-400 shrink-0 ml-2" />
                </div>
              ))}
            </div>

          </div>
        </div>
      </section>

      {/* 5. THỐNG KÊ TIẾN ĐỘ và LỊCH SỬ HỌC TẬP */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Real-time Question Stats */}
        <div className="lg:col-span-2 bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-3d space-y-6">
          <div className="flex items-center justify-between pb-4 border-b border-slate-100">
            <div>
              <h3 className="text-lg font-bold text-slate-900 flex items-center space-x-2">
                <BarChart3 className="w-5 h-5 text-blue-600" />
                <span>Bảng Thống Kê Ngân Hàng 450 Câu Hỏi Chuẩn Hóa</span>
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">
                Được biên soạn phân chia chuẩn mực theo từng môn học và mức độ tư duy
              </p>
            </div>
            <span className="px-3 py-1 rounded-full bg-emerald-100 text-emerald-700 font-extrabold text-xs">
              Đạt chuẩn 100%
            </span>
          </div>

          <div className="space-y-4">
            {subjects.map((sub) => {
              const count = stats?.bySubject[sub.id]?.count || 90;
              const percent = Math.min(100, Math.round((count / 90) * 100));
              return (
                <div key={sub.id} className="space-y-1.5">
                  <div className="flex items-center justify-between text-xs sm:text-sm font-semibold">
                    <span className="text-slate-800">{sub.name}</span>
                    <span className="text-blue-600 font-extrabold">{count} / 90 câu</span>
                  </div>
                  <div className="w-full h-2.5 rounded-full bg-slate-100 overflow-hidden">
                    <div 
                      className="h-full bg-gradient-to-r from-blue-600 to-cyan-500 rounded-full transition-all duration-500" 
                      style={{ width: `${percent}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>

          <div className="pt-4 border-t border-slate-100 grid grid-cols-3 gap-2 text-center text-xs">
            <div className="p-3 bg-slate-50 rounded-xl">
              <span className="text-slate-500 block">Nhận biết</span>
              <span className="font-extrabold text-slate-800 text-base">{stats?.byLevel?.['Nhận biết'] || 109} câu</span>
            </div>
            <div className="p-3 bg-slate-50 rounded-xl">
              <span className="text-slate-500 block">Thông hiểu</span>
              <span className="font-extrabold text-blue-600 text-base">{stats?.byLevel?.['Thông hiểu'] || 189} câu</span>
            </div>
            <div className="p-3 bg-slate-50 rounded-xl">
              <span className="text-slate-500 block">Vận dụng và Nâng cao</span>
              <span className="font-extrabold text-emerald-600 text-base">{(stats?.byLevel?.['Vận dụng'] || 107) + (stats?.byLevel?.['Vận dụng cao'] || 45)} câu</span>
            </div>
          </div>
        </div>

        {/* Lịch sử ôn luyện gần đây */}
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-3d space-y-6">
          <div className="pb-4 border-b border-slate-100">
            <h3 className="text-lg font-bold text-slate-900 flex items-center space-x-2">
              <Flame className="w-5 h-5 text-amber-500" />
              <span>Lịch sử luyện thi gần đây</span>
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              Ghi nhận kết quả làm bài của bạn
            </p>
          </div>

          {recentAttempts.length > 0 ? (
            <div className="space-y-3">
              {recentAttempts.map((att) => (
                <div key={att.id} className="p-3.5 bg-slate-50 rounded-2xl border border-slate-100 space-y-2">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-bold text-slate-800">{att.subjectName || att.subjectId}</span>
                    <span className={`font-extrabold px-2 py-0.5 rounded-md ${
                      att.score10 >= 5 ? 'bg-emerald-100 text-emerald-700' : 'bg-red-100 text-red-700'
                    }`}>
                      {att.score10} / 10 điểm
                    </span>
                  </div>
                  <div className="text-[11px] text-slate-500 flex items-center justify-between">
                    <span>Đúng: {att.correctCount}/{att.totalQuestions} câu</span>
                    <span>{new Date(att.completedAt).toLocaleDateString('vi-VN')}</span>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-8 space-y-3">
              <GraduationCap className="w-12 h-12 text-slate-300 mx-auto" />
              <p className="text-xs text-slate-500">
                Bạn chưa thực hiện bài thi thử nào. Hãy chọn một môn học để bắt đầu ngay!
              </p>
              <button
                onClick={() => onNavigate('quiz')}
                className="px-4 py-2 bg-blue-50 text-blue-600 rounded-xl text-xs font-bold hover:bg-blue-100 transition-colors"
              >
                Vào làm bài ngay
              </button>
            </div>
          )}

        </div>

      </section>

    </div>
  );
}
