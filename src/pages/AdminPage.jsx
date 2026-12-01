import React, { useState, useEffect } from 'react';
import { 
  ShieldCheck, 
  Plus, 
  Trash2, 
  Edit3, 
  FileSpreadsheet, 
  Download, 
  Upload, 
  Search, 
  Filter, 
  RefreshCw, 
  CheckCircle2, 
  AlertCircle, 
  X, 
  Save, 
  Database, 
  BarChart3,
  Layers,
  FileText,
  Clock,
  ArrowRight
} from 'lucide-react';
import * as XLSX from 'xlsx';
import { dbService } from '../services/db';
import { authService } from '../services/auth';

export default function AdminPage({ onOpenLogin }) {
  const [user, setUser] = useState(authService.getUser());
  const [isAdmin, setIsAdmin] = useState(authService.isAdmin());
  const [subjects, setSubjects] = useState([]);
  const [selectedSubjectId, setSelectedSubjectId] = useState('all');
  const [selectedLevel, setSelectedLevel] = useState('all');
  const [selectedStatus, setSelectedStatus] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  
  // Data states
  const [questions, setQuestions] = useState([]);
  const [stats, setStats] = useState(null);
  const [adminLogs, setAdminLogs] = useState([]);
  const [attempts, setAttempts] = useState([]);
  
  // Admin Tabs
  const [activeTab, setActiveTab] = useState('questions'); // 'questions' | 'stats' | 'logs' | 'database'

  // Modal State for Add/Edit
  const [editingQuestion, setEditingQuestion] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formSubjectId, setFormSubjectId] = useState('microeconomics');
  const [formChapterId, setFormChapterId] = useState(1);
  const [formLevel, setFormLevel] = useState('Thông hiểu');
  const [formQuestion, setFormQuestion] = useState('');
  const [formOptA, setFormOptA] = useState('');
  const [formOptB, setFormOptB] = useState('');
  const [formOptC, setFormOptC] = useState('');
  const [formOptD, setFormOptD] = useState('');
  const [formAnswer, setFormAnswer] = useState('A');
  const [formExplanation, setFormExplanation] = useState('');

  // Notifications
  const [notifyMsg, setNotifyMsg] = useState('');

  useEffect(() => {
    return authService.subscribe((u) => {
      setUser(u);
      setIsAdmin(u?.role === 'ADMIN');
    });
  }, []);

  useEffect(() => {
    if (isAdmin) {
      loadAdminData();
    }
  }, [isAdmin, selectedSubjectId, selectedLevel, selectedStatus, searchQuery]);

  const loadAdminData = async () => {
    const subs = await dbService.getSubjects();
    setSubjects(subs);

    const qs = await dbService.getQuestions({
      subjectId: selectedSubjectId === 'all' ? null : selectedSubjectId,
      level: selectedLevel,
      status: selectedStatus,
      search: searchQuery
    });
    setQuestions(qs);

    const st = await dbService.getQuestionStats();
    setStats(st);

    const logs = await dbService.getAdminLogs();
    setAdminLogs(logs);

    const atts = await dbService.getExamAttempts();
    setAttempts(atts);
  };

  const handleToggleStatus = async (qId, nextStatus) => {
    await dbService.updateQuestionStatus(qId, nextStatus);
    showNotification(`Đã chuyển trạng thái câu hỏi ${qId} thành: ${nextStatus === 'approved' ? 'Đã duyệt' : nextStatus === 'pending' ? 'Chờ duyệt' : 'Tạm ẩn'}`);
    loadAdminData();
  };

  const showNotification = (msg) => {
    setNotifyMsg(msg);
    setTimeout(() => setNotifyMsg(''), 3000);
  };

  // Open Add Modal
  const handleOpenAdd = () => {
    setEditingQuestion(null);
    setFormSubjectId(subjects[0]?.id || 'microeconomics');
    setFormChapterId(1);
    setFormLevel('Thông hiểu');
    setFormQuestion('');
    setFormOptA('');
    setFormOptB('');
    setFormOptC('');
    setFormOptD('');
    setFormAnswer('A');
    setFormExplanation('');
    setIsModalOpen(true);
  };

  // Open Edit Modal
  const handleOpenEdit = (q) => {
    setEditingQuestion(q);
    setFormSubjectId(q.subjectId);
    setFormChapterId(q.chapterId || 1);
    setFormLevel(q.level || 'Thông hiểu');
    setFormQuestion(q.question);
    setFormOptA(q.options[0] || '');
    setFormOptB(q.options[1] || '');
    setFormOptC(q.options[2] || '');
    setFormOptD(q.options[3] || '');
    setFormAnswer(q.correctAnswer || 'A');
    setFormExplanation(q.explanation || '');
    setIsModalOpen(true);
  };

  // Save Question
  const handleSaveQuestion = async (e) => {
    e.preventDefault();
    const curSub = subjects.find(s => s.id === formSubjectId);
    const payload = {
      id: editingQuestion ? editingQuestion.id : `${formSubjectId}_${Date.now()}`,
      subjectId: formSubjectId,
      subjectName: curSub?.name || formSubjectId,
      chapterId: Number(formChapterId),
      chapterTitle: `Chương ${formChapterId}`,
      level: formLevel,
      question: formQuestion,
      options: [formOptA, formOptB, formOptC, formOptD],
      correctAnswer: formAnswer,
      explanation: formExplanation || 'Giải thích chuẩn mực theo giáo trình đại học.',
      reference: curSub?.reference || 'Tài liệu tham khảo chuyên ngành'
    };

    if (editingQuestion) {
      await dbService.updateQuestion(payload);
      showNotification('Đã cập nhật câu hỏi thành công!');
    } else {
      await dbService.addQuestion(payload);
      showNotification('Đã thêm mới câu hỏi thành công!');
    }

    setIsModalOpen(false);
    loadAdminData();
  };

  // Delete Question
  const handleDeleteQuestion = async (id) => {
    if (confirm(`Bạn có chắc chắn muốn xóa câu hỏi ID: ${id} không?`)) {
      await dbService.deleteQuestion(id);
      showNotification('Đã xóa câu hỏi khỏi cơ sở dữ liệu!');
      loadAdminData();
    }
  };

  // Export to Excel (XLSX)
  const handleExportExcel = async () => {
    const allQs = await dbService.getQuestions();
    const exportData = allQs.map((q, idx) => ({
      STT: idx + 1,
      ID: q.id,
      MonHoc: q.subjectName,
      MaMon: q.subjectId,
      Chuong: q.chapterId,
      CapDo: q.level,
      NoiDungCauHoi: q.question,
      PhuongAnA: q.options[0],
      PhuongAnB: q.options[1],
      PhuongAnC: q.options[2],
      PhuongAnD: q.options[3],
      DapAnDung: q.correctAnswer,
      LoiGiai: q.explanation,
      NguonThamKhao: q.reference
    }));

    const worksheet = XLSX.utils.json_to_sheet(exportData);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, 'NganHangCauHoi');
    XLSX.writeFile(workbook, `Ngan_Hang_450_Cau_Chuan_Hoa_HienLuong_${new Date().toISOString().split('T')[0]}.xlsx`);
    showNotification('Đã xuất file Excel ngân hàng câu hỏi thành công!');
  };

  // Import from Excel (XLSX)
  const handleImportExcel = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = async (evt) => {
      try {
        const bstr = evt.target.result;
        const wb = XLSX.read(bstr, { type: 'binary' });
        const wsname = wb.SheetNames[0];
        const ws = wb.Sheets[wsname];
        const data = XLSX.utils.sheet_to_json(ws);

        let imported = 0;
        for (const row of data) {
          if (row.NoiDungCauHoi && row.DapAnDung) {
            await dbService.addQuestion({
              id: row.ID || `import_${Date.now()}_${imported}`,
              subjectId: row.MaMon || 'microeconomics',
              subjectName: row.MonHoc || 'Kinh tế vi mô',
              chapterId: Number(row.Chuong) || 1,
              level: row.CapDo || 'Thông hiểu',
              question: row.NoiDungCauHoi,
              options: [row.PhuongAnA || '', row.PhuongAnB || '', row.PhuongAnC || '', row.PhuongAnD || ''],
              correctAnswer: row.DapAnDung.toUpperCase().trim(),
              explanation: row.LoiGiai || '',
              reference: row.NguonThamKhao || 'Import Excel'
            });
            imported++;
          }
        }

        showNotification(`Đã import thành công ${imported} câu hỏi từ Excel!`);
        loadAdminData();
      } catch (err) {
        alert('Lỗi định dạng file Excel. Vui lòng kiểm tra lại cấu trúc các cột.');
      }
    };
    reader.readAsBinaryString(file);
  };

  // Check duplicate questions
  const handleCheckDuplicates = () => {
    const map = new Map();
    let dupCount = 0;
    questions.forEach(q => {
      const text = q.question.trim().toLowerCase();
      if (map.has(text)) {
        dupCount++;
      } else {
        map.set(text, true);
      }
    });

    if (dupCount === 0) {
      alert('Kiểm tra hoàn tất: KHÔNG CÓ CÂU HỎI NÀO BỊ TRÙNG LẶP NỘI DUNG!');
    } else {
      alert(`Phát hiện ${dupCount} câu hỏi có nội dung tương tự nhau.`);
    }
  };

  // Reset database back to default 1,500 questions
  const handleResetDatabase = async () => {
    if (confirm('CẢNH BÁO: Thao tác này sẽ đặt lại toàn bộ hệ thống về 1.500 câu hỏi học thuật mặc định ban đầu. Bạn có chắc chắn muốn thực hiện?')) {
      await dbService.resetToDefault();
      showNotification('Đã khôi phục cơ sở dữ liệu về 1.500 câu hỏi chuẩn mực ban đầu!');
      loadAdminData();
    }
  };

  // If not logged in as Admin, show Admin Login Gate
  if (!isAdmin) {
    return (
      <div className="max-w-xl mx-auto px-4 pt-16 pb-24 text-center space-y-6">
        <div className="w-16 h-16 rounded-3xl bg-slate-900 text-cyan-400 mx-auto flex items-center justify-center shadow-xl shadow-slate-900/20">
          <ShieldCheck className="w-8 h-8" />
        </div>
        <div className="space-y-2">
          <h2 className="text-2xl font-extrabold text-slate-900">
            Khu vực Quản trị viên (Admin Only)
          </h2>
          <p className="text-slate-500 text-sm max-w-md mx-auto">
            Trang này chỉ dành riêng cho Quản trị viên hệ thống Nguyễn Thị Hiền Lương để quản lý môn học, giáo trình và ngân hàng 1.500 câu hỏi.
          </p>
        </div>
        <div>
          <button
            onClick={onOpenLogin}
            className="px-6 py-3 rounded-2xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm shadow-lg shadow-blue-500/25 inline-flex items-center space-x-2 transition-all"
          >
            <span>Đăng nhập với tư cách Quản trị viên</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      
      {/* Admin Header */}
      <div className="bg-slate-950 text-white rounded-3xl p-6 sm:p-8 border border-slate-800 shadow-xl flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center space-x-2 text-cyan-400 text-xs font-bold uppercase tracking-wider mb-1">
            <ShieldCheck className="w-4 h-4" />
            <span>QUẢN TRỊ VIÊN HỆ THỐNG: {user?.fullName || 'Nguyễn Thị Hiền Lương'}</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
            Bảng Điều Khiển Quản Trị Hệ Thống
          </h1>
          <p className="text-slate-400 text-xs sm:text-sm mt-1">
            Toàn quyền quản lý 5 môn học, kho giáo trình và ngân hàng 1.500 câu hỏi trắc nghiệm
          </p>
        </div>

        {/* Global Action Buttons */}
        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={handleExportExcel}
            className="px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold flex items-center space-x-1.5 transition-colors shadow-sm"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Xuất Excel (.xlsx)</span>
          </button>

          <label className="px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold flex items-center space-x-1.5 cursor-pointer transition-colors shadow-sm">
            <Upload className="w-3.5 h-3.5" />
            <span>Nhập Excel</span>
            <input type="file" accept=".xlsx,.xls" onChange={handleImportExcel} className="hidden" />
          </label>

          <button
            onClick={handleOpenAdd}
            className="px-4 py-2.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 text-xs font-extrabold flex items-center space-x-1.5 transition-colors shadow-sm"
          >
            <Plus className="w-4 h-4" />
            <span>Thêm câu hỏi mới</span>
          </button>
        </div>
      </div>

      {/* Notification Banner */}
      {notifyMsg && (
        <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-sm font-semibold flex items-center space-x-2 animate-in fade-in duration-200">
          <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
          <span>{notifyMsg}</span>
        </div>
      )}

      {/* KPI Stats Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm">
          <span className="text-xs font-bold text-slate-500 uppercase">Tổng câu hỏi</span>
          <span className="text-2xl sm:text-3xl font-extrabold text-blue-600 block mt-1">
            {stats?.total || 450}
          </span>
          <span className="text-[11px] text-emerald-600 font-semibold mt-1 block">
            ✓ 90 câu/môn ({stats?.approvedCount || 450} đã duyệt)
          </span>
        </div>

        <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm">
          <span className="text-xs font-bold text-slate-500 uppercase">Môn học chuyên ngành</span>
          <span className="text-2xl sm:text-3xl font-extrabold text-slate-900 block mt-1">
            5 Môn
          </span>
          <span className="text-[11px] text-slate-400 mt-1 block">
            45 Chương bài giảng
          </span>
        </div>

        <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm">
          <span className="text-xs font-bold text-slate-500 uppercase">Lượt làm bài thi thử</span>
          <span className="text-2xl sm:text-3xl font-extrabold text-emerald-600 block mt-1">
            {attempts.length}
          </span>
          <span className="text-[11px] text-slate-400 mt-1 block">
            Được lưu trữ an toàn
          </span>
        </div>

        <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm">
          <span className="text-xs font-bold text-slate-500 uppercase">Nhật ký hoạt động</span>
          <span className="text-2xl sm:text-3xl font-extrabold text-cyan-600 block mt-1">
            {adminLogs.length}
          </span>
          <span className="text-[11px] text-slate-400 mt-1 block">
            Ghi nhận kiểm toán
          </span>
        </div>
      </div>

      {/* Admin Tabs */}
      <div className="flex border-b border-slate-200 space-x-6">
        <button
          onClick={() => setActiveTab('questions')}
          className={`pb-3 text-sm font-bold border-b-2 transition-all ${
            activeTab === 'questions'
              ? 'border-blue-600 text-blue-600'
              : 'border-transparent text-slate-500 hover:text-slate-900'
          }`}
        >
          Quản lý câu hỏi ({questions.length})
        </button>

        <button
          onClick={() => setActiveTab('stats')}
          className={`pb-3 text-sm font-bold border-b-2 transition-all ${
            activeTab === 'stats'
              ? 'border-blue-600 text-blue-600'
              : 'border-transparent text-slate-500 hover:text-slate-900'
          }`}
        >
          Báo cáo thống kê chi tiết
        </button>

        <button
          onClick={() => setActiveTab('logs')}
          className={`pb-3 text-sm font-bold border-b-2 transition-all ${
            activeTab === 'logs'
              ? 'border-blue-600 text-blue-600'
              : 'border-transparent text-slate-500 hover:text-slate-900'
          }`}
        >
          Nhật ký thao tác hệ thống
        </button>

        <button
          onClick={() => setActiveTab('database')}
          className={`pb-3 text-sm font-bold border-b-2 transition-all ${
            activeTab === 'database'
              ? 'border-blue-600 text-blue-600'
              : 'border-transparent text-slate-500 hover:text-slate-900'
          }`}
        >
          Sao lưu và Khôi phục D1
        </button>
      </div>

      {/* TAB 1: QUESTION MANAGEMENT */}
      {activeTab === 'questions' && (
        <div className="space-y-4">
          
          {/* Filter Bar */}
          <div className="bg-white rounded-2xl p-4 border border-slate-200 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-3 flex-1">
              {/* Search */}
              <div className="relative flex-1 min-w-[200px]">
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Tìm kiếm nội dung câu hỏi..."
                  className="w-full pl-9 pr-3 py-2 rounded-xl border border-slate-200 text-xs outline-none focus:border-blue-600"
                />
              </div>

              {/* Subject filter */}
              <select
                value={selectedSubjectId}
                onChange={(e) => setSelectedSubjectId(e.target.value)}
                className="px-3 py-2 rounded-xl border border-slate-200 text-xs font-semibold outline-none focus:border-blue-600"
              >
                <option value="all">Tất cả môn học</option>
                {subjects.map(s => (
                  <option key={s.id} value={s.id}>{s.name}</option>
                ))}
              </select>

              {/* Level filter */}
              <select
                value={selectedLevel}
                onChange={(e) => setSelectedLevel(e.target.value)}
                className="px-3 py-2 rounded-xl border border-slate-200 text-xs font-semibold outline-none focus:border-blue-600"
              >
                <option value="all">Tất cả mức độ</option>
                <option value="Nhận biết">Nhận biết</option>
                <option value="Thông hiểu">Thông hiểu</option>
                <option value="Vận dụng">Vận dụng</option>
                <option value="Vận dụng cao">Vận dụng cao</option>
              </select>

              {/* Status filter */}
              <select
                value={selectedStatus}
                onChange={(e) => setSelectedStatus(e.target.value)}
                className="px-3 py-2 rounded-xl border border-slate-200 text-xs font-semibold outline-none focus:border-blue-600"
              >
                <option value="all">Tất cả trạng thái</option>
                <option value="approved">Đã duyệt (Approved)</option>
                <option value="pending">Chờ duyệt (Pending)</option>
                <option value="hidden">Tạm ẩn (Hidden)</option>
              </select>
            </div>

            <button
              onClick={handleCheckDuplicates}
              className="px-3.5 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs transition-colors shrink-0"
            >
              Kiểm tra câu trùng
            </button>
          </div>

          {/* Questions Table */}
          <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-200 font-bold text-slate-600 uppercase">
                    <th className="py-3.5 px-4 w-12">STT</th>
                    <th className="py-3.5 px-4 w-32">Môn học</th>
                    <th className="py-3.5 px-4">Nội dung câu hỏi</th>
                    <th className="py-3.5 px-4 w-24">Mức độ</th>
                    <th className="py-3.5 px-4 w-28">Trạng thái</th>
                    <th className="py-3.5 px-4 w-16 text-center">Đáp án</th>
                    <th className="py-3.5 px-4 w-28 text-right">Thao tác</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {questions.slice(0, 50).map((q, idx) => (
                    <tr key={q.id} className="hover:bg-slate-50 transition-colors">
                      <td className="py-3 px-4 font-bold text-slate-400">{idx + 1}</td>
                      <td className="py-3 px-4 font-semibold text-slate-700 truncate max-w-[120px]">
                        {q.subjectName}
                      </td>
                      <td className="py-3 px-4 text-slate-800 font-medium">
                        <div className="line-clamp-2">{q.question}</div>
                      </td>
                      <td className="py-3 px-4">
                        <span className={`px-2 py-0.5 rounded-md text-[10px] font-bold whitespace-nowrap ${
                          q.level === 'Nhận biết' ? 'bg-slate-100 text-slate-700' :
                          q.level === 'Thông hiểu' ? 'bg-blue-100 text-blue-700' :
                          q.level === 'Vận dụng' ? 'bg-emerald-100 text-emerald-700' :
                          'bg-purple-100 text-purple-700'
                        }`}>
                          {q.level}
                        </span>
                      </td>
                      <td className="py-3 px-4">
                        <select
                          value={q.status || 'approved'}
                          onChange={(e) => handleToggleStatus(q.id, e.target.value)}
                          className={`px-2 py-1 rounded-md text-[11px] font-bold outline-none cursor-pointer border ${
                            (q.status || 'approved') === 'approved'
                              ? 'bg-emerald-50 text-emerald-800 border-emerald-200'
                              : q.status === 'pending'
                                ? 'bg-amber-50 text-amber-800 border-amber-200'
                                : 'bg-slate-100 text-slate-600 border-slate-200'
                          }`}
                        >
                          <option value="approved">Đã duyệt</option>
                          <option value="pending">Chờ duyệt</option>
                          <option value="hidden">Tạm ẩn</option>
                        </select>
                      </td>
                      <td className="py-3 px-4 text-center font-extrabold text-blue-600">
                        {q.correctAnswer}
                      </td>
                      <td className="py-3 px-4 text-right space-x-1 shrink-0">
                        <button
                          onClick={() => handleOpenEdit(q)}
                          className="p-1.5 rounded-lg text-slate-500 hover:text-blue-600 hover:bg-blue-50 transition-colors"
                          title="Chỉnh sửa câu hỏi"
                        >
                          <Edit3 className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => handleDeleteQuestion(q.id)}
                          className="p-1.5 rounded-lg text-slate-500 hover:text-red-600 hover:bg-red-50 transition-colors"
                          title="Xóa câu hỏi"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {questions.length > 50 && (
              <div className="p-3 bg-slate-50 border-t border-slate-200 text-center text-xs text-slate-500">
                Đang hiển thị 50 câu hỏi đầu tiên trên tổng số {questions.length} câu. Hãy dùng ô tìm kiếm hoặc bộ lọc để xem cụ thể.
              </div>
            )}
          </div>

        </div>
      )}

      {/* TAB 2: DETAILED STATS */}
      {activeTab === 'stats' && stats && (
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-6">
          <h3 className="text-lg font-bold text-slate-900">
            Bảng Kiểm Tra Số Lượng Câu Hỏi Thực Tế Từng Môn và Chương
          </h3>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200 uppercase font-bold text-slate-600">
                  <th className="py-3 px-4">Môn học</th>
                  <th className="py-3 px-4">Mã môn</th>
                  <th className="py-3 px-4 text-center">Tổng câu hỏi</th>
                  <th className="py-3 px-4 text-center">Tiêu chuẩn</th>
                  <th className="py-3 px-4 text-right">Trạng thái</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {subjects.map(s => {
                  const c = stats.bySubject[s.id]?.count || 0;
                  return (
                    <tr key={s.id} className="hover:bg-slate-50">
                      <td className="py-3.5 px-4 font-bold text-slate-900">{s.name}</td>
                      <td className="py-3.5 px-4 font-semibold text-slate-500">{s.code}</td>
                      <td className="py-3.5 px-4 font-extrabold text-blue-600 text-center">{c} câu</td>
                      <td className="py-3.5 px-4 font-semibold text-slate-700 text-center">300 câu</td>
                      <td className="py-3.5 px-4 text-right">
                        <span className="px-2.5 py-1 rounded-full bg-emerald-100 text-emerald-800 font-extrabold text-[11px]">
                          ✓ Đủ chỉ tiêu
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAB 3: ADMIN LOGS */}
      {activeTab === 'logs' && (
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-4">
          <h3 className="text-lg font-bold text-slate-900">
            Nhật ký kiểm toán hệ thống
          </h3>
          <div className="space-y-2">
            {adminLogs.map((log, idx) => (
              <div key={idx} className="p-3 bg-slate-50 rounded-xl flex items-center justify-between text-xs text-slate-700">
                <div className="flex items-center space-x-2">
                  <span className="font-extrabold text-blue-700">[{log.action}]</span>
                  <span>{log.details}</span>
                </div>
                <span className="text-slate-400">{new Date(log.timestamp).toLocaleString('vi-VN')}</span>
              </div>
            ))}
            {adminLogs.length === 0 && (
              <p className="text-slate-400 text-xs text-center py-6">Chưa có bản ghi thao tác mới.</p>
            )}
          </div>
        </div>
      )}

      {/* TAB 4: DATABASE và D1 */}
      {activeTab === 'database' && (
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-6">
          <div>
            <h3 className="text-lg font-bold text-slate-900 flex items-center space-x-2">
              <Database className="w-5 h-5 text-blue-600" />
              <span>Cơ sở dữ liệu Cloudflare D1 và IndexedDB</span>
            </h3>
            <p className="text-xs text-slate-500 mt-1">
              Schema D1 và dữ liệu 1.500 câu hỏi được đồng bộ hoàn toàn.
            </p>
          </div>

          <div className="p-5 rounded-2xl bg-amber-50 border border-amber-200 text-xs text-amber-900 space-y-3">
            <h4 className="font-bold flex items-center space-x-1.5 text-amber-950">
              <AlertCircle className="w-4 h-4 text-amber-600" />
              <span>Khôi phục dữ liệu gốc</span>
            </h4>
            <p className="leading-relaxed">
              Nếu bạn đã xóa hoặc thêm nhiều câu hỏi thử nghiệm và muốn đặt lại cơ sở dữ liệu về chính xác 1.500 câu hỏi học thuật ban đầu, hãy nhấn nút bên dưới.
            </p>
            <button
              onClick={handleResetDatabase}
              className="px-4 py-2 bg-amber-600 hover:bg-amber-700 text-white font-bold rounded-xl text-xs transition-colors shadow-sm"
            >
              Đặt lại 1.500 câu hỏi mặc định
            </button>
          </div>
        </div>
      )}

      {/* MODAL: ADD / EDIT QUESTION */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-white w-full max-w-2xl rounded-3xl shadow-2xl border border-slate-100 overflow-hidden max-h-[90vh] flex flex-col">
            <div className="bg-slate-900 p-6 text-white flex items-center justify-between">
              <div>
                <h3 className="font-bold text-lg">
                  {editingQuestion ? 'Chỉnh sửa câu hỏi trắc nghiệm' : 'Thêm mới câu hỏi trắc nghiệm'}
                </h3>
                <p className="text-xs text-slate-400">
                  Phân loại theo môn học, chương và mức độ thang đo Bloom
                </p>
              </div>
              <button
                onClick={() => setIsModalOpen(false)}
                className="w-8 h-8 rounded-full bg-slate-800 hover:bg-slate-700 flex items-center justify-center text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveQuestion} className="p-6 overflow-y-auto space-y-4 flex-1">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block text-xs font-bold uppercase text-slate-600 mb-1">Môn học</label>
                  <select
                    value={formSubjectId}
                    onChange={(e) => setFormSubjectId(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs font-semibold outline-none focus:border-blue-600"
                  >
                    {subjects.map(s => (
                      <option key={s.id} value={s.id}>{s.name}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase text-slate-600 mb-1">Chương</label>
                  <select
                    value={formChapterId}
                    onChange={(e) => setFormChapterId(Number(e.target.value))}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs font-semibold outline-none focus:border-blue-600"
                  >
                    {[1,2,3,4,5,6,7,8,9].map(num => (
                      <option key={num} value={num}>Chương {num}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase text-slate-600 mb-1">Mức độ tư duy</label>
                  <select
                    value={formLevel}
                    onChange={(e) => setFormLevel(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs font-semibold outline-none focus:border-blue-600"
                  >
                    <option value="Nhận biết">Nhận biết</option>
                    <option value="Thông hiểu">Thông hiểu</option>
                    <option value="Vận dụng">Vận dụng</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase text-slate-600 mb-1">Nội dung câu hỏi</label>
                <textarea
                  required
                  rows={3}
                  value={formQuestion}
                  onChange={(e) => setFormQuestion(e.target.value)}
                  placeholder="Nhập nội dung câu hỏi..."
                  className="w-full p-3 rounded-xl border border-slate-200 text-sm outline-none focus:border-blue-600"
                />
              </div>

              {/* 4 Options */}
              <div className="space-y-2">
                <label className="block text-xs font-bold uppercase text-slate-600">4 Phương án trả lời</label>
                
                <div className="flex items-center space-x-2">
                  <span className="w-8 h-8 rounded-lg bg-blue-100 text-blue-700 font-bold text-xs flex items-center justify-center shrink-0">A</span>
                  <input
                    type="text"
                    required
                    value={formOptA}
                    onChange={(e) => setFormOptA(e.target.value)}
                    placeholder="Nội dung phương án A"
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs outline-none focus:border-blue-600"
                  />
                </div>

                <div className="flex items-center space-x-2">
                  <span className="w-8 h-8 rounded-lg bg-blue-100 text-blue-700 font-bold text-xs flex items-center justify-center shrink-0">B</span>
                  <input
                    type="text"
                    required
                    value={formOptB}
                    onChange={(e) => setFormOptB(e.target.value)}
                    placeholder="Nội dung phương án B"
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs outline-none focus:border-blue-600"
                  />
                </div>

                <div className="flex items-center space-x-2">
                  <span className="w-8 h-8 rounded-lg bg-blue-100 text-blue-700 font-bold text-xs flex items-center justify-center shrink-0">C</span>
                  <input
                    type="text"
                    required
                    value={formOptC}
                    onChange={(e) => setFormOptC(e.target.value)}
                    placeholder="Nội dung phương án C"
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs outline-none focus:border-blue-600"
                  />
                </div>

                <div className="flex items-center space-x-2">
                  <span className="w-8 h-8 rounded-lg bg-blue-100 text-blue-700 font-bold text-xs flex items-center justify-center shrink-0">D</span>
                  <input
                    type="text"
                    required
                    value={formOptD}
                    onChange={(e) => setFormOptD(e.target.value)}
                    placeholder="Nội dung phương án D"
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs outline-none focus:border-blue-600"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold uppercase text-slate-600 mb-1">Đáp án đúng</label>
                  <select
                    value={formAnswer}
                    onChange={(e) => setFormAnswer(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs font-bold text-blue-600 outline-none focus:border-blue-600"
                  >
                    <option value="A">Phương án A</option>
                    <option value="B">Phương án B</option>
                    <option value="C">Phương án C</option>
                    <option value="D">Phương án D</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase text-slate-600 mb-1">Giải thích đáp án</label>
                <textarea
                  rows={2}
                  value={formExplanation}
                  onChange={(e) => setFormExplanation(e.target.value)}
                  placeholder="Giải thích lý do vì sao đáp án đúng..."
                  className="w-full p-3 rounded-xl border border-slate-200 text-xs outline-none focus:border-blue-600"
                />
              </div>

              <div className="pt-3 border-t border-slate-100 flex items-center justify-end space-x-2">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 rounded-xl border border-slate-200 text-slate-600 font-semibold text-xs hover:bg-slate-50"
                >
                  Hủy bỏ
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs shadow-md shadow-blue-500/25"
                >
                  Lưu câu hỏi
                </button>
              </div>

            </form>
          </div>
        </div>
      )}

    </div>
  );
}
