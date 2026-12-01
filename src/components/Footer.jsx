import React from 'react';
import { GraduationCap, Mail, BookOpen, ShieldCheck } from 'lucide-react';

export default function Footer({ onNavigate }) {
  return (
    <footer className="bg-slate-900 text-slate-300 pt-14 pb-10 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-10">
          
          {/* Brand Col */}
          <div className="space-y-3">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-purple-600 via-indigo-600 to-violet-500 p-0.5">
                <div className="w-full h-full bg-slate-900 rounded-[10px] flex items-center justify-center text-purple-300">
                  <GraduationCap className="w-5 h-5" />
                </div>
              </div>
              <span className="font-extrabold text-white text-base tracking-tight">
                HIỀN LƯƠNG LEARNING PORTAL
              </span>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed">
              Không gian học tập và ôn luyện kiến thức quản trị kinh doanh.
            </p>
            <div className="flex items-center space-x-2 text-xs text-purple-300 font-medium pt-1">
              <ShieldCheck className="w-4 h-4 text-purple-400" />
              <span>Học liệu học thuật chuẩn quy chuẩn đào tạo</span>
            </div>
          </div>

          {/* 5 Subjects Col */}
          <div>
            <h4 className="text-white font-bold text-xs uppercase tracking-wider mb-3 border-l-2 border-purple-500 pl-2">
              Chương trình đào tạo
            </h4>
            <ul className="space-y-2 text-xs text-slate-400">
              <li>
                <button onClick={() => onNavigate('subject', 'microeconomics')} className="hover:text-purple-300 transition-colors text-left">
                  1. Kinh tế vi mô
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('subject', 'strategic-management')} className="hover:text-purple-300 transition-colors text-left">
                  2. Quản trị chiến lược
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('subject', 'operations-management')} className="hover:text-purple-300 transition-colors text-left">
                  3. Quản trị sản xuất
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('subject', 'management-principles')} className="hover:text-purple-300 transition-colors text-left">
                  4. Quản trị học
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('subject', 'production-and-service')} className="hover:text-purple-300 transition-colors text-left">
                  5. Quản trị sản xuất và dịch vụ
                </button>
              </li>
            </ul>
          </div>

          {/* Core Functions */}
          <div>
            <h4 className="text-white font-bold text-xs uppercase tracking-wider mb-3 border-l-2 border-indigo-500 pl-2">
              Tính năng chính
            </h4>
            <ul className="space-y-2 text-xs text-slate-400">
              <li>
                <button onClick={() => onNavigate('subject', 'microeconomics')} className="hover:text-purple-300 transition-colors flex items-center space-x-1.5">
                  <BookOpen className="w-3.5 h-3.5 text-purple-400" />
                  <span>Đọc giáo trình trực tuyến</span>
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('quiz')} className="hover:text-purple-300 transition-colors flex items-center space-x-1.5">
                  <GraduationCap className="w-3.5 h-3.5 text-indigo-400" />
                  <span>Ôn tập và kiểm tra trực tuyến</span>
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('admin')} className="hover:text-purple-300 transition-colors">
                  Bảng quản trị hệ thống
                </button>
              </li>
            </ul>
          </div>

          {/* Contact Col */}
          <div>
            <h4 className="text-white font-bold text-xs uppercase tracking-wider mb-3 border-l-2 border-violet-500 pl-2">
              Thông tin liên hệ
            </h4>
            <div className="space-y-2 text-xs text-slate-400">
              <div className="flex items-center space-x-2">
                <Mail className="w-4 h-4 text-purple-400 shrink-0" />
                <span>hienluong1677@gmail.com</span>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom bar */}
        <div className="pt-6 border-t border-slate-800 text-xs text-slate-500 text-center sm:text-left flex flex-col sm:flex-row items-center justify-between">
          <div>
            © {new Date().getFullYear()} HIỀN LƯƠNG LEARNING PORTAL. Mọi quyền được bảo lưu.
          </div>
          <div className="mt-2 sm:mt-0 text-slate-400">
            Cổng học tập trực tuyến cá nhân NGUYỄN THỊ HIỀN LƯƠNG
          </div>
        </div>
      </div>
    </footer>
  );
}
