import React from 'react';
import { GraduationCap, Mail, Globe, BookOpen, ShieldCheck, Heart } from 'lucide-react';

export default function Footer({ onNavigate }) {
  return (
    <footer className="bg-slate-900 text-slate-300 pt-16 pb-12 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          
          {/* Brand Col */}
          <div className="space-y-4">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-blue-600 to-cyan-400 p-0.5">
                <div className="w-full h-full bg-slate-900 rounded-[10px] flex items-center justify-center text-cyan-400">
                  <GraduationCap className="w-5 h-5" />
                </div>
              </div>
              <span className="font-extrabold text-white text-lg tracking-tight">
                NGUYỄN THỊ HIỀN LƯƠNG
              </span>
            </div>
            <p className="text-sm text-slate-400 leading-relaxed">
              Hệ thống không gian học tập trực tuyến cá nhân hóa, cung cấp học liệu số, ngân hàng 450 câu hỏi trắc nghiệm học thuật chuẩn mực và công cụ luyện thi chuyên sâu.
            </p>
            <div className="flex items-center space-x-2 text-xs text-cyan-400 font-medium">
              <ShieldCheck className="w-4 h-4" />
              <span>Bảo vệ quyền tác giả và Học liệu chính quy</span>
            </div>
          </div>

          {/* 5 Subjects Col */}
          <div>
            <h4 className="text-white font-bold text-sm uppercase tracking-wider mb-4 border-l-2 border-blue-500 pl-2">
              5 Môn học chuyên ngành
            </h4>
            <ul className="space-y-2 text-sm text-slate-400">
              <li>
                <button onClick={() => onNavigate('subject', 'microeconomics')} className="hover:text-cyan-400 transition-colors text-left">
                  1. Kinh tế vi mô (ECO201)
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('subject', 'strategic-management')} className="hover:text-cyan-400 transition-colors text-left">
                  2. Quản trị chiến lược (MGT301)
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('subject', 'operations-management')} className="hover:text-cyan-400 transition-colors text-left">
                  3. Quản trị sản xuất (OPS302)
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('subject', 'management-principles')} className="hover:text-cyan-400 transition-colors text-left">
                  4. Quản trị học (MGT101)
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('subject', 'production-and-service')} className="hover:text-cyan-400 transition-colors text-left">
                  5. Quản trị sản xuất và dịch vụ (OPS401)
                </button>
              </li>
            </ul>
          </div>

          {/* Quick links */}
          <div>
            <h4 className="text-white font-bold text-sm uppercase tracking-wider mb-4 border-l-2 border-cyan-500 pl-2">
              Tiện ích học tập
            </h4>
            <ul className="space-y-2 text-sm text-slate-400">
              <li>
                <button onClick={() => onNavigate('quiz')} className="hover:text-cyan-400 transition-colors">
                  Ngân hàng 450 câu trắc nghiệm chuẩn hóa
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('materials')} className="hover:text-cyan-400 transition-colors">
                  Thư viện giáo trình và Slide bài giảng
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('quiz')} className="hover:text-cyan-400 transition-colors">
                  Thi thử theo thời gian thực (Exam mode)
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('admin')} className="hover:text-cyan-400 transition-colors">
                  Bảng điều khiển Quản trị viên (Admin)
                </button>
              </li>
            </ul>
          </div>

          {/* Contact Col */}
          <div>
            <h4 className="text-white font-bold text-sm uppercase tracking-wider mb-4 border-l-2 border-emerald-500 pl-2">
              Thông tin liên hệ
            </h4>
            <div className="space-y-3 text-sm text-slate-400">
              <div className="flex items-start space-x-2">
                <Mail className="w-4 h-4 text-cyan-400 mt-0.5 shrink-0" />
                <span>hienluong1677@gmail.com</span>
              </div>
              <div className="flex items-start space-x-2">
                <Globe className="w-4 h-4 text-blue-400 mt-0.5 shrink-0" />
                <span>Cloudflare Pages và GitHub Deployment</span>
              </div>
              <div className="mt-4 p-3 rounded-xl bg-slate-800/80 border border-slate-700/60 text-xs">
                <span className="font-semibold text-slate-200 block mb-1">Mục tiêu hệ thống:</span>
                Nâng cao năng lực tự học, củng cố kiến thức quản trị kinh doanh thực tiễn.
              </div>
            </div>
          </div>

        </div>

        {/* Bottom bar */}
        <div className="pt-8 border-t border-slate-800/80 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500">
          <div>
            © {new Date().getFullYear()} Cổng học tập trực tuyến cá nhân NGUYỄN THỊ HIỀN LƯƠNG. Mọi quyền được bảo lưu.
          </div>
          <div className="mt-4 sm:mt-0 flex items-center space-x-4">
            <span className="text-slate-400">Thiết kế bởi Full-stack AI</span>
            <span>•</span>
            <span className="text-emerald-400">Chuẩn mực 450 câu trắc nghiệm</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
