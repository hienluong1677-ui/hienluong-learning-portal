import React, { useState, useEffect } from 'react';
import { 
  BookOpen, 
  GraduationCap, 
  CheckCircle2, 
  ArrowRight, 
  TrendingUp, 
  Compass, 
  Cpu, 
  Users, 
  Layers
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

  useEffect(() => {
    loadSubjects();
  }, []);

  const loadSubjects = async () => {
    const subs = await dbService.getSubjects();
    setSubjects(subs);
  };

  return (
    <div className="space-y-12 pb-16">
      
      {/* 1. TOP HEADER BANNER - CLEAN, MINIMALIST & ELEGANT */}
      <section className="relative overflow-hidden bg-gradient-to-br from-slate-900 via-indigo-950 to-purple-950 text-white rounded-3xl mx-4 sm:mx-6 lg:mx-8 mt-6 p-8 sm:p-12 lg:p-16 border border-purple-900/40 shadow-2xl">
        {/* Glow decoration */}
        <div className="absolute top-0 right-0 -mt-10 -mr-10 w-96 h-96 bg-purple-600/20 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-1/4 -mb-10 w-80 h-80 bg-indigo-500/20 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 max-w-3xl space-y-4">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-purple-500/15 border border-purple-400/30 text-purple-200 text-xs font-bold tracking-wider uppercase">
            <GraduationCap className="w-4 h-4 text-purple-300" />
            <span>CỔNG HỌC TẬP TRỰC TUYẾN</span>
          </div>

          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-tight">
            HIỀN LƯƠNG LEARNING PORTAL
          </h1>

          <p className="text-base sm:text-xl text-purple-100 font-medium leading-relaxed max-w-2xl">
            Không gian học tập và ôn luyện kiến thức quản trị kinh doanh.
          </p>
        </div>
      </section>

      {/* 2. TWO CORE ACTIONS - HIGH PRIORITY & PROMINENT */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          
          {/* ACTION 1: ĐỌC GIÁO TRÌNH */}
          <div className="group relative bg-white rounded-3xl p-8 sm:p-10 border border-purple-100 shadow-xl hover:shadow-2xl transition-all duration-300 card-3d flex flex-col justify-between">
            <div className="space-y-4">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-purple-700 to-indigo-600 p-0.5 shadow-lg shadow-purple-600/30">
                <div className="w-full h-full bg-white rounded-[14px] flex items-center justify-center text-purple-700 group-hover:bg-purple-700 group-hover:text-white transition-colors duration-300">
                  <BookOpen className="w-8 h-8" />
                </div>
              </div>

              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-purple-700 block mb-1">
                  Nhu cầu 1
                </span>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 group-hover:text-purple-700 transition-colors">
                  ĐỌC GIÁO TRÌNH
                </h2>
                <p className="text-slate-600 text-sm sm:text-base mt-2 leading-relaxed">
                  Tra cứu và học tập nội dung giáo trình theo từng học phần, chương và chủ đề.
                </p>
              </div>
            </div>

            <div className="pt-8">
              <button
                onClick={() => onNavigate('subject', subjects[0]?.id || 'microeconomics')}
                className="w-full py-4 px-6 rounded-2xl bg-purple-700 hover:bg-purple-800 text-white font-bold text-sm sm:text-base shadow-lg shadow-purple-700/25 flex items-center justify-center space-x-2 transition-all transform hover:-translate-y-0.5"
              >
                <span>KHÁM PHÁ GIÁO TRÌNH</span>
                <ArrowRight className="w-5 h-5 ml-1" />
              </button>
            </div>
          </div>

          {/* ACTION 2: ÔN TẬP VÀ KIỂM TRA */}
          <div className="group relative bg-white rounded-3xl p-8 sm:p-10 border border-indigo-100 shadow-xl hover:shadow-2xl transition-all duration-300 card-3d flex flex-col justify-between">
            <div className="space-y-4">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-indigo-700 to-violet-600 p-0.5 shadow-lg shadow-indigo-600/30">
                <div className="w-full h-full bg-white rounded-[14px] flex items-center justify-center text-indigo-700 group-hover:bg-indigo-700 group-hover:text-white transition-colors duration-300">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
              </div>

              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-indigo-700 block mb-1">
                  Nhu cầu 2
                </span>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 group-hover:text-indigo-700 transition-colors">
                  ÔN TẬP VÀ KIỂM TRA
                </h2>
                <p className="text-slate-600 text-sm sm:text-base mt-2 leading-relaxed">
                  Luyện tập kiến thức và thực hiện bài kiểm tra trực tuyến.
                </p>
              </div>
            </div>

            <div className="pt-8">
              <button
                onClick={() => onNavigate('quiz')}
                className="w-full py-4 px-6 rounded-2xl bg-indigo-700 hover:bg-indigo-800 text-white font-bold text-sm sm:text-base shadow-lg shadow-indigo-700/25 flex items-center justify-center space-x-2 transition-all transform hover:-translate-y-0.5"
              >
                <span>BẮT ĐẦU ÔN TẬP</span>
                <ArrowRight className="w-5 h-5 ml-1" />
              </button>
            </div>
          </div>

        </div>
      </section>

      {/* 3. DANH SÁCH HỌC PHẦN (5 MÔN HỌC) - CLEAN CARDS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6 pt-4">
        <div>
          <div className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-purple-100 text-purple-900 text-xs font-bold uppercase tracking-wider mb-2">
            <BookOpen className="w-3.5 h-3.5 text-purple-700" />
            <span>Chương trình học tập</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            Danh mục các học phần
          </h2>
          <p className="text-slate-500 text-xs sm:text-sm mt-1">
            Lựa chọn học phần để đọc trực tuyến giáo trình chi tiết hoặc tiến hành ôn tập.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {subjects.map((sub, idx) => {
            const IconComponent = ICON_MAP[sub.icon] || BookOpen;
            return (
              <div 
                key={sub.id}
                className="group relative bg-white rounded-3xl p-6 border border-purple-50 shadow-md hover:shadow-xl card-3d flex flex-col justify-between"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="w-12 h-12 rounded-2xl bg-purple-100 flex items-center justify-center text-purple-700 group-hover:bg-purple-700 group-hover:text-white transition-colors duration-300">
                      <IconComponent className="w-6 h-6" />
                    </div>
                    <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-slate-100 text-slate-700">
                      {sub.code}
                    </span>
                  </div>

                  <div>
                    <span className="text-[11px] font-bold text-purple-700 block mb-0.5">
                      HỌC PHẦN {idx + 1}
                    </span>
                    <h3 className="text-lg font-bold text-slate-900 group-hover:text-purple-700 transition-colors">
                      {sub.name}
                    </h3>
                    <p className="text-slate-600 text-xs sm:text-sm mt-2 line-clamp-3 leading-relaxed">
                      {sub.description}
                    </p>
                  </div>
                </div>

                {/* Card Action Buttons */}
                <div className="mt-6 pt-4 border-t border-purple-50 grid grid-cols-2 gap-3">
                  <button
                    onClick={() => onNavigate('subject', sub.id)}
                    className="py-2.5 px-3 rounded-xl bg-purple-50 hover:bg-purple-100 text-purple-900 text-xs font-bold transition-all text-center"
                  >
                    Xem giáo trình
                  </button>
                  <button
                    onClick={() => onNavigate('quiz', sub.id)}
                    className="py-2.5 px-3 rounded-xl bg-purple-700 hover:bg-purple-800 text-white text-xs font-bold transition-all shadow-sm shadow-purple-600/20 text-center"
                  >
                    Ôn tập
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>

    </div>
  );
}
