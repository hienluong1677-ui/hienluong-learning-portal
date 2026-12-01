import React, { useState, useEffect } from 'react';
import { 
  GraduationCap, 
  BookOpen, 
  FileText, 
  CheckCircle2, 
  ShieldCheck, 
  User, 
  LogOut, 
  Menu, 
  X, 
  ChevronDown, 
  Sparkles,
  Award
} from 'lucide-react';
import { authService } from '../services/auth';

export default function Navbar({ currentTab, setCurrentTab, onOpenLogin, subjects = [] }) {
  const [user, setUser] = useState(authService.getUser());
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [subjectsDropdownOpen, setSubjectsDropdownOpen] = useState(false);

  useEffect(() => {
    return authService.subscribe((u) => setUser(u));
  }, []);

  const handleNavClick = (tab, subId = null) => {
    setCurrentTab(tab, subId);
    setMobileMenuOpen(false);
    setSubjectsDropdownOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-slate-200/80 shadow-sm transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Logo và Portal Identity */}
          <div 
            onClick={() => handleNavClick('home')}
            className="flex items-center space-x-3 cursor-pointer group"
          >
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-blue-700 via-blue-600 to-cyan-500 p-0.5 shadow-md shadow-blue-500/20 group-hover:scale-105 transition-transform duration-300">
              <div className="w-full h-full bg-slate-900 rounded-[14px] flex items-center justify-center text-cyan-400">
                <GraduationCap className="w-6 h-6 transform -rotate-6" />
              </div>
            </div>
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-cyan-600 block">
                CỔNG HỌC TẬP TRỰC TUYẾN
              </span>
              <span className="text-lg sm:text-xl font-extrabold text-slate-900 tracking-tight group-hover:text-blue-600 transition-colors">
                NGUYỄN THỊ HIỀN LƯƠNG
              </span>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-1">
            <button
              onClick={() => handleNavClick('home')}
              className={`px-3 py-2 rounded-xl text-sm font-semibold transition-all ${
                currentTab === 'home' 
                  ? 'bg-blue-50 text-blue-700 font-bold' 
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
              }`}
            >
              Trang chủ
            </button>

            {/* Subjects Dropdown */}
            <div className="relative">
              <button
                onClick={() => setSubjectsDropdownOpen(!subjectsDropdownOpen)}
                onMouseEnter={() => setSubjectsDropdownOpen(true)}
                className={`px-3 py-2 rounded-xl text-sm font-semibold flex items-center space-x-1 transition-all ${
                  currentTab === 'subject'
                    ? 'bg-blue-50 text-blue-700 font-bold'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                }`}
              >
                <span>5 Môn học</span>
                <ChevronDown className="w-4 h-4 ml-0.5 opacity-70" />
              </button>

              {subjectsDropdownOpen && (
                <div 
                  onMouseLeave={() => setSubjectsDropdownOpen(false)}
                  className="absolute left-0 mt-1 w-72 bg-white rounded-2xl shadow-xl border border-slate-100 py-2 z-50 animate-in fade-in slide-in-from-top-2 duration-200"
                >
                  <div className="px-3 py-1.5 text-xs font-bold uppercase tracking-wider text-slate-400 border-b border-slate-100 mb-1">
                    Danh mục chuyên ngành
                  </div>
                  {subjects.map((sub, idx) => (
                    <button
                      key={sub.id}
                      onClick={() => handleNavClick('subject', sub.id)}
                      className="w-full text-left px-3 py-2.5 text-sm text-slate-700 hover:bg-blue-50 hover:text-blue-700 flex items-center space-x-2.5 transition-colors"
                    >
                      <span className="w-6 h-6 rounded-lg bg-blue-100 text-blue-600 font-bold text-xs flex items-center justify-center">
                        {idx + 1}
                      </span>
                      <span className="font-medium truncate">{sub.name}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>

            <button
              onClick={() => handleNavClick('materials')}
              className={`px-3 py-2 rounded-xl text-sm font-semibold transition-all ${
                currentTab === 'materials'
                  ? 'bg-blue-50 text-blue-700 font-bold'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
              }`}
            >
              Kho tài liệu số
            </button>

            <button
              onClick={() => handleNavClick('quiz')}
              className={`px-3 py-2 rounded-xl text-sm font-semibold flex items-center space-x-1.5 transition-all ${
                currentTab === 'quiz'
                  ? 'bg-blue-600 text-white shadow-md shadow-blue-500/25 font-bold'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
              }`}
            >
              <CheckCircle2 className="w-4 h-4 text-emerald-500" />
              <span>Luyện thi trắc nghiệm</span>
            </button>

            <button
              onClick={() => handleNavClick('admin')}
              className={`px-3 py-2 rounded-xl text-sm font-semibold flex items-center space-x-1 transition-all ${
                currentTab === 'admin'
                  ? 'bg-slate-900 text-white font-bold'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
              }`}
            >
              <ShieldCheck className="w-4 h-4 text-cyan-400" />
              <span>Quản trị (Admin)</span>
            </button>
          </nav>

          {/* User profile / Login button */}
          <div className="hidden lg:flex items-center space-x-3">
            {user ? (
              <div className="flex items-center space-x-2 bg-slate-100/80 p-1.5 pl-3 rounded-2xl border border-slate-200">
                <div className="text-right">
                  <span className="block text-xs font-bold text-slate-900 leading-tight">
                    {user.fullName}
                  </span>
                  <span className="text-[10px] font-semibold uppercase px-1.5 py-0.5 rounded-full bg-blue-100 text-blue-700 inline-block">
                    {user.role}
                  </span>
                </div>
                <button
                  onClick={() => authService.logout()}
                  title="Đăng xuất"
                  className="w-8 h-8 rounded-xl bg-white text-slate-500 hover:text-red-600 hover:bg-red-50 flex items-center justify-center transition-colors shadow-sm"
                >
                  <LogOut className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <button
                onClick={onOpenLogin}
                className="px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-sm font-semibold flex items-center space-x-2 shadow-sm transition-all"
              >
                <User className="w-4 h-4 text-cyan-400" />
                <span>Đăng nhập</span>
              </button>
            )}
          </div>

          {/* Mobile menu toggle */}
          <div className="flex lg:hidden items-center space-x-2">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-xl bg-slate-100 text-slate-700 hover:bg-slate-200 transition-colors"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white border-b border-slate-200 px-4 pt-2 pb-6 space-y-2 animate-in slide-in-from-top-4 duration-200">
          <button
            onClick={() => handleNavClick('home')}
            className="w-full text-left px-4 py-2.5 rounded-xl text-base font-semibold text-slate-700 hover:bg-slate-100"
          >
            Trang chủ
          </button>
          
          <div className="px-4 py-1 text-xs font-bold uppercase text-slate-400">5 Môn học chuyên ngành</div>
          {subjects.map((sub, idx) => (
            <button
              key={sub.id}
              onClick={() => handleNavClick('subject', sub.id)}
              className="w-full text-left pl-8 pr-4 py-2 text-sm text-slate-600 hover:bg-blue-50 hover:text-blue-700 rounded-lg"
            >
              {idx + 1}. {sub.name}
            </button>
          ))}

          <button
            onClick={() => handleNavClick('materials')}
            className="w-full text-left px-4 py-2.5 rounded-xl text-base font-semibold text-slate-700 hover:bg-slate-100"
          >
            Kho tài liệu số
          </button>

          <button
            onClick={() => handleNavClick('quiz')}
            className="w-full text-left px-4 py-2.5 rounded-xl text-base font-semibold text-blue-700 bg-blue-50"
          >
            Luyện thi trắc nghiệm (450 câu)
          </button>

          <button
            onClick={() => handleNavClick('admin')}
            className="w-full text-left px-4 py-2.5 rounded-xl text-base font-semibold text-slate-900 hover:bg-slate-100 flex items-center justify-between"
          >
            <span>Trang quản trị (Admin)</span>
            <ShieldCheck className="w-4 h-4 text-cyan-600" />
          </button>

          <div className="pt-3 border-t border-slate-100">
            {user ? (
              <div className="flex items-center justify-between px-2 py-2">
                <div>
                  <div className="font-bold text-slate-900">{user.fullName}</div>
                  <div className="text-xs text-slate-500">{user.email} ({user.role})</div>
                </div>
                <button
                  onClick={() => authService.logout()}
                  className="px-3 py-1.5 text-xs font-semibold bg-red-50 text-red-600 rounded-lg"
                >
                  Đăng xuất
                </button>
              </div>
            ) : (
              <button
                onClick={() => { setMobileMenuOpen(false); onOpenLogin(); }}
                className="w-full py-2.5 bg-blue-600 text-white font-semibold rounded-xl text-center shadow-md shadow-blue-500/20"
              >
                Đăng nhập hệ thống
              </button>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
