import React, { useState, useEffect } from 'react';
import { 
  GraduationCap, 
  BookOpen, 
  CheckCircle2, 
  ShieldCheck, 
  User, 
  LogOut, 
  Menu, 
  X, 
  ChevronDown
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
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-purple-100 shadow-sm transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Logo và Portal Identity */}
          <div 
            onClick={() => handleNavClick('home')}
            className="flex items-center space-x-3 cursor-pointer group"
          >
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-purple-700 via-indigo-600 to-violet-500 p-0.5 shadow-md shadow-purple-500/20 group-hover:scale-105 transition-transform duration-300">
              <div className="w-full h-full bg-slate-900 rounded-[14px] flex items-center justify-center text-purple-300">
                <GraduationCap className="w-6 h-6 transform -rotate-6" />
              </div>
            </div>
            <div>
              <span className="text-[11px] font-bold uppercase tracking-wider text-purple-700 block">
                CỔNG HỌC TẬP TRỰC TUYẾN
              </span>
              <span className="text-lg sm:text-xl font-extrabold text-slate-900 tracking-tight group-hover:text-purple-700 transition-colors">
                HIỀN LƯƠNG LEARNING PORTAL
              </span>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-2">
            <button
              onClick={() => handleNavClick('home')}
              className={`px-4 py-2 rounded-xl text-sm font-semibold transition-all ${
                currentTab === 'home' 
                  ? 'bg-purple-100 text-purple-900 font-bold' 
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
              }`}
            >
              Trang chủ
            </button>

            {/* Curriculum / Subject Dropdown */}
            <div className="relative">
              <button
                onClick={() => setSubjectsDropdownOpen(!subjectsDropdownOpen)}
                onMouseEnter={() => setSubjectsDropdownOpen(true)}
                className={`px-4 py-2 rounded-xl text-sm font-semibold flex items-center space-x-1.5 transition-all ${
                  currentTab === 'subject'
                    ? 'bg-purple-100 text-purple-900 font-bold'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                }`}
              >
                <BookOpen className="w-4 h-4 text-purple-600" />
                <span>Giáo trình</span>
                <ChevronDown className="w-3.5 h-3.5 opacity-70" />
              </button>

              {subjectsDropdownOpen && (
                <div 
                  onMouseLeave={() => setSubjectsDropdownOpen(false)}
                  className="absolute left-0 mt-1 w-72 bg-white rounded-2xl shadow-xl border border-purple-100 py-2 z-50 animate-in fade-in slide-in-from-top-2 duration-150"
                >
                  <div className="px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-wider text-purple-800 border-b border-purple-50 mb-1">
                    Chọn học phần đọc trực tuyến
                  </div>
                  {subjects.map((sub, idx) => (
                    <button
                      key={sub.id}
                      onClick={() => handleNavClick('subject', sub.id)}
                      className="w-full text-left px-3.5 py-2.5 text-xs font-semibold text-slate-700 hover:bg-purple-50 hover:text-purple-900 flex items-center space-x-2.5 transition-colors"
                    >
                      <span className="w-5 h-5 rounded-md bg-purple-100 text-purple-700 font-bold text-[10px] flex items-center justify-center shrink-0">
                        {idx + 1}
                      </span>
                      <span className="truncate">{sub.name}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>

            <button
              onClick={() => handleNavClick('quiz')}
              className={`px-4 py-2 rounded-xl text-sm font-semibold flex items-center space-x-1.5 transition-all ${
                currentTab === 'quiz'
                  ? 'bg-purple-700 text-white shadow-md shadow-purple-600/25 font-bold'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
              }`}
            >
              <CheckCircle2 className="w-4 h-4 text-purple-300" />
              <span>Ôn tập</span>
            </button>

            {user?.role === 'ADMIN' && (
              <button
                onClick={() => handleNavClick('admin')}
                className={`px-3.5 py-2 rounded-xl text-sm font-semibold flex items-center space-x-1.5 transition-all ${
                  currentTab === 'admin'
                    ? 'bg-slate-900 text-white font-bold'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                }`}
              >
                <ShieldCheck className="w-4 h-4 text-purple-400" />
                <span>Quản trị</span>
              </button>
            )}
          </nav>

          {/* User profile / Login button */}
          <div className="hidden md:flex items-center space-x-3">
            {user ? (
              <div className="flex items-center space-x-2 bg-purple-50 p-1.5 pl-3 rounded-2xl border border-purple-200">
                <div className="text-right">
                  <span className="block text-xs font-bold text-slate-900 leading-tight">
                    {user.fullName}
                  </span>
                  <span className="text-[10px] font-bold uppercase px-1.5 py-0.2 rounded-full bg-purple-200 text-purple-800 inline-block">
                    {user.role === 'ADMIN' ? 'Quản trị viên' : 'Học viên'}
                  </span>
                </div>
                <button
                  onClick={() => authService.logout()}
                  title="Đăng xuất"
                  className="w-8 h-8 rounded-xl bg-white text-slate-500 hover:text-red-600 hover:bg-red-50 flex items-center justify-center transition-colors shadow-xs"
                >
                  <LogOut className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <button
                onClick={onOpenLogin}
                className="px-4 py-2.5 rounded-xl bg-purple-700 hover:bg-purple-800 text-white text-sm font-semibold flex items-center space-x-2 shadow-sm transition-all"
              >
                <User className="w-4 h-4 text-purple-200" />
                <span>Đăng nhập</span>
              </button>
            )}
          </div>

          {/* Mobile menu toggle */}
          <div className="flex md:hidden items-center space-x-2">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-xl bg-purple-50 text-purple-900 hover:bg-purple-100 transition-colors"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-b border-purple-100 px-4 pt-3 pb-6 space-y-2 animate-in slide-in-from-top-4 duration-200">
          <button
            onClick={() => handleNavClick('home')}
            className={`w-full text-left px-4 py-2.5 rounded-xl text-sm font-semibold ${
              currentTab === 'home' ? 'bg-purple-100 text-purple-900 font-bold' : 'text-slate-700 hover:bg-slate-100'
            }`}
          >
            Trang chủ
          </button>
          
          <div className="px-4 py-1 text-[11px] font-bold uppercase text-purple-800">Giáo trình 5 học phần</div>
          {subjects.map((sub, idx) => (
            <button
              key={sub.id}
              onClick={() => handleNavClick('subject', sub.id)}
              className="w-full text-left pl-8 pr-4 py-2 text-xs font-semibold text-slate-600 hover:bg-purple-50 hover:text-purple-900 rounded-lg"
            >
              {idx + 1}. {sub.name}
            </button>
          ))}

          <button
            onClick={() => handleNavClick('quiz')}
            className={`w-full text-left px-4 py-2.5 rounded-xl text-sm font-semibold ${
              currentTab === 'quiz' ? 'bg-purple-700 text-white font-bold' : 'text-purple-700 bg-purple-50'
            }`}
          >
            Ôn tập và kiểm tra
          </button>

          {user?.role === 'ADMIN' && (
            <button
              onClick={() => handleNavClick('admin')}
              className="w-full text-left px-4 py-2.5 rounded-xl text-sm font-semibold text-slate-900 hover:bg-slate-100 flex items-center justify-between"
            >
              <span>Trang quản trị (Admin)</span>
              <ShieldCheck className="w-4 h-4 text-purple-600" />
            </button>
          )}

          <div className="pt-3 border-t border-slate-100">
            {user ? (
              <div className="flex items-center justify-between px-2 py-2">
                <div>
                  <div className="font-bold text-slate-900 text-sm">{user.fullName}</div>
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
                className="w-full py-2.5 bg-purple-700 text-white font-semibold rounded-xl text-center shadow-md shadow-purple-600/20 text-sm"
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
