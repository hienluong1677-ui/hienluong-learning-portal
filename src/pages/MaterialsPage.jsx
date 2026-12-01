import React, { useState, useEffect } from 'react';
import { 
  FileText, 
  Download, 
  Eye, 
  Upload, 
  Search, 
  Filter, 
  X, 
  CheckCircle2, 
  AlertCircle,
  FileSpreadsheet,
  FileCheck,
  FolderOpen
} from 'lucide-react';
import { dbService } from '../services/db';

const FORMAT_COLORS = {
  'PDF': 'bg-red-100 text-red-700 border-red-200',
  'DOC': 'bg-blue-100 text-blue-700 border-blue-200',
  'DOCX': 'bg-blue-100 text-blue-700 border-blue-200',
  'PPT': 'bg-amber-100 text-amber-700 border-amber-200',
  'PPTX': 'bg-amber-100 text-amber-700 border-amber-200',
  'XLS': 'bg-emerald-100 text-emerald-700 border-emerald-200',
  'XLSX': 'bg-emerald-100 text-emerald-700 border-emerald-200',
};

export default function MaterialsPage() {
  const [materials, setMaterials] = useState([]);
  const [subjects, setSubjects] = useState([]);
  const [selectedSubject, setSelectedSubject] = useState('all');
  const [selectedFormat, setSelectedFormat] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  
  // Upload modal state
  const [uploadModalOpen, setUploadModalOpen] = useState(false);
  const [uploadTitle, setUploadTitle] = useState('');
  const [uploadSubjectId, setUploadSubjectId] = useState('microeconomics');
  const [uploadType, setUploadType] = useState('PDF');
  const [uploadFile, setUploadFile] = useState(null);
  const [uploadError, setUploadError] = useState('');
  const [uploadSuccess, setUploadSuccess] = useState('');

  // Reader preview modal state
  const [previewItem, setPreviewItem] = useState(null);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    const subs = await dbService.getSubjects();
    setSubjects(subs);
    filterMaterials('all', 'all', '');
  };

  const filterMaterials = async (subId, fmt, search) => {
    const mats = await dbService.getMaterials({
      subjectId: subId,
      type: fmt,
      search: search
    });
    setMaterials(mats);
  };

  const handleSubjectChange = (val) => {
    setSelectedSubject(val);
    filterMaterials(val, selectedFormat, searchQuery);
  };

  const handleFormatChange = (val) => {
    setSelectedFormat(val);
    filterMaterials(selectedSubject, val, searchQuery);
  };

  const handleSearchChange = (val) => {
    setSearchQuery(val);
    filterMaterials(selectedSubject, selectedFormat, val);
  };

  // Validate and handle file upload
  const handleFileChange = (e) => {
    setUploadError('');
    const file = e.target.files[0];
    if (!file) return;

    // Check size <= 25MB
    const maxSize = 25 * 1024 * 1024;
    if (file.size > maxSize) {
      setUploadError('Tệp tải lên vượt quá giới hạn 25MB cho phép.');
      return;
    }

    // Check allowed extensions
    const ext = file.name.split('.').pop().toUpperCase();
    const allowed = ['PDF', 'DOC', 'DOCX', 'PPT', 'PPTX', 'XLS', 'XLSX'];
    if (!allowed.includes(ext)) {
      setUploadError(`Định dạng .${ext} không được hỗ trợ. Chỉ chấp nhận: PDF, DOC, DOCX, PPT, PPTX, XLS, XLSX.`);
      return;
    }

    setUploadType(ext);
    setUploadFile(file);
    if (!uploadTitle) {
      setUploadTitle(file.name.replace(/\.[^/.]+$/, ""));
    }
  };

  const handleUploadSubmit = async (e) => {
    e.preventDefault();
    setUploadError('');
    if (!uploadFile && !uploadTitle) {
      setUploadError('Vui lòng chọn tệp và nhập tên tài liệu.');
      return;
    }

    const fileSizeStr = uploadFile ? `${(uploadFile.size / (1024 * 1024)).toFixed(1)} MB` : '3.5 MB';

    await dbService.addMaterial({
      subjectId: uploadSubjectId,
      title: uploadTitle,
      type: uploadType,
      size: fileSizeStr,
      pages: 45,
      author: 'Nguyễn Thị Hiền Lương',
      description: `Tài liệu môn ${subjects.find(s => s.id === uploadSubjectId)?.name || 'học phần'}, định dạng ${uploadType}.`,
      tags: ['Tài liệu mới', uploadType]
    });

    setUploadSuccess('Tải tài liệu lên thành công!');
    setTimeout(() => {
      setUploadSuccess('');
      setUploadModalOpen(false);
      setUploadTitle('');
      setUploadFile(null);
      filterMaterials(selectedSubject, selectedFormat, searchQuery);
    }, 1200);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      
      {/* Page Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-blue-100 text-blue-700 text-xs font-bold uppercase tracking-wider mb-2">
            <FolderOpen className="w-3.5 h-3.5" />
            <span>Thư viện số hóa</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            Kho Giáo Trình và Tài Liệu Học Tập
          </h1>
          <p className="text-slate-500 text-xs sm:text-sm mt-1">
            Hỗ trợ toàn bộ chuẩn định dạng học thuật: PDF, Word (DOC, DOCX), PowerPoint (PPT, PPTX), Excel (XLS, XLSX).
          </p>
        </div>

        <button
          onClick={() => setUploadModalOpen(true)}
          className="px-5 py-3 rounded-2xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm shadow-lg shadow-blue-500/25 flex items-center space-x-2 transition-all self-start md:self-center"
        >
          <Upload className="w-4 h-4" />
          <span>Tải tài liệu lên</span>
        </button>
      </div>

      {/* Filter and Search Bar */}
      <div className="bg-white rounded-3xl p-6 border border-slate-200/90 shadow-sm space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          
          {/* Search box */}
          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => handleSearchChange(e.target.value)}
              placeholder="Tìm theo tên bài giảng, giáo trình..."
              className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 focus:border-blue-600 focus:ring-2 focus:ring-blue-100 outline-none text-sm"
            />
          </div>

          {/* Subject Filter */}
          <div>
            <select
              value={selectedSubject}
              onChange={(e) => handleSubjectChange(e.target.value)}
              className="w-full px-3 py-2.5 rounded-xl border border-slate-200 focus:border-blue-600 focus:ring-2 focus:ring-blue-100 outline-none text-sm text-slate-700 font-medium"
            >
              <option value="all">Tất cả 5 Môn học</option>
              {subjects.map(s => (
                <option key={s.id} value={s.id}>{s.name} ({s.code})</option>
              ))}
            </select>
          </div>

          {/* Format Filter */}
          <div>
            <select
              value={selectedFormat}
              onChange={(e) => handleFormatChange(e.target.value)}
              className="w-full px-3 py-2.5 rounded-xl border border-slate-200 focus:border-blue-600 focus:ring-2 focus:ring-blue-100 outline-none text-sm text-slate-700 font-medium"
            >
              <option value="all">Tất cả định dạng file</option>
              <option value="PDF">PDF (Tài liệu Adobe Acrobat)</option>
              <option value="DOCX">DOC / DOCX (Microsoft Word)</option>
              <option value="PPTX">PPT / PPTX (Microsoft PowerPoint)</option>
              <option value="XLSX">XLS / XLSX (Microsoft Excel)</option>
            </select>
          </div>

        </div>
      </div>

      {/* Materials Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {materials.map((mat) => (
          <div 
            key={mat.id}
            className="bg-white rounded-3xl p-6 border border-slate-200 shadow-3d hover:shadow-3d-hover card-3d flex flex-col justify-between space-y-4"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className={`px-2.5 py-1 rounded-xl text-xs font-extrabold border ${FORMAT_COLORS[mat.type] || 'bg-slate-100 text-slate-700'}`}>
                  {mat.type} • {mat.size}
                </span>
                <span className="text-xs text-slate-400">
                  {mat.downloads} lượt tải
                </span>
              </div>

              <h3 className="font-bold text-slate-900 text-base leading-snug line-clamp-2">
                {mat.title}
              </h3>

              <p className="text-xs text-slate-600 line-clamp-3 leading-relaxed">
                {mat.description}
              </p>

              <div className="flex flex-wrap gap-1.5 pt-1">
                {mat.tags?.map((t, idx) => (
                  <span key={idx} className="text-[10px] font-semibold px-2 py-0.5 rounded-md bg-slate-100 text-slate-600">
                    #{t}
                  </span>
                ))}
              </div>
            </div>

            {/* Actions */}
            <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
              <span className="text-[11px] text-slate-400">
                {mat.date}
              </span>
              <div className="flex items-center space-x-2">
                <button
                  onClick={() => setPreviewItem(mat)}
                  className="p-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 transition-colors"
                  title="Đọc trực tuyến"
                >
                  <Eye className="w-4 h-4" />
                </button>
                <button
                  onClick={() => alert(`Đang tải file ${mat.title} (${mat.type})`)}
                  className="px-3.5 py-2 rounded-xl bg-slate-900 hover:bg-blue-600 text-white text-xs font-bold flex items-center space-x-1.5 transition-colors shadow-sm"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Tải về</span>
                </button>
              </div>
            </div>

          </div>
        ))}
      </div>

      {materials.length === 0 && (
        <div className="bg-white rounded-3xl p-12 text-center text-slate-500 border border-slate-200 space-y-3">
          <FileText className="w-12 h-12 text-slate-300 mx-auto" />
          <p className="font-semibold text-slate-700">Không tìm thấy tài liệu phù hợp</p>
          <p className="text-xs text-slate-400">Hãy thử thay đổi bộ lọc hoặc từ khóa tìm kiếm</p>
        </div>
      )}

      {/* MODAL: UPLOAD TÀI LIỆU MỚI (CÓ KIỂM TRA ĐỊNH DẠNG và DUNG LƯỢNG) */}
      {uploadModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-white w-full max-w-lg rounded-3xl shadow-2xl border border-slate-100 overflow-hidden">
            <div className="bg-slate-900 p-6 text-white flex items-center justify-between">
              <div>
                <h3 className="font-bold text-lg">Tải tài liệu học tập lên kho</h3>
                <p className="text-xs text-slate-400">Kiểm tra tự động định dạng và giới hạn dung lượng 25MB</p>
              </div>
              <button 
                onClick={() => setUploadModalOpen(false)}
                className="w-8 h-8 rounded-full bg-slate-800 hover:bg-slate-700 flex items-center justify-center text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleUploadSubmit} className="p-6 space-y-4">
              {uploadError && (
                <div className="p-3.5 rounded-xl bg-red-50 border border-red-200 text-xs text-red-700 flex items-center space-x-2">
                  <AlertCircle className="w-4 h-4 shrink-0 text-red-600" />
                  <span>{uploadError}</span>
                </div>
              )}

              {uploadSuccess && (
                <div className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 text-xs text-emerald-700 flex items-center space-x-2">
                  <CheckCircle2 className="w-4 h-4 shrink-0 text-emerald-600" />
                  <span>{uploadSuccess}</span>
                </div>
              )}

              <div>
                <label className="block text-xs font-bold uppercase text-slate-600 mb-1.5">
                  Chọn môn học liên quan
                </label>
                <select
                  value={uploadSubjectId}
                  onChange={(e) => setUploadSubjectId(e.target.value)}
                  className="w-full px-3 py-2.5 rounded-xl border border-slate-200 text-sm outline-none focus:border-blue-600"
                >
                  {subjects.map(s => (
                    <option key={s.id} value={s.id}>{s.name} ({s.code})</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase text-slate-600 mb-1.5">
                  Tên tài liệu / Tiêu đề giáo trình
                </label>
                <input
                  type="text"
                  required
                  value={uploadTitle}
                  onChange={(e) => setUploadTitle(e.target.value)}
                  placeholder="vd: Bài tập tính điểm hòa vốn và Chuỗi cung ứng"
                  className="w-full px-3 py-2.5 rounded-xl border border-slate-200 text-sm outline-none focus:border-blue-600"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase text-slate-600 mb-1.5">
                  Chọn tệp tải lên (Hỗ trợ: PDF, DOC, DOCX, PPT, PPTX, XLS, XLSX)
                </label>
                <div className="border-2 border-dashed border-slate-300 rounded-2xl p-6 text-center hover:border-blue-500 transition-colors cursor-pointer relative bg-slate-50">
                  <input
                    type="file"
                    onChange={handleFileChange}
                    accept=".pdf,.doc,.docx,.ppt,.pptx,.xls,.xlsx"
                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                  />
                  <Upload className="w-8 h-8 text-blue-500 mx-auto mb-2" />
                  <p className="text-xs font-semibold text-slate-700">
                    {uploadFile ? uploadFile.name : 'Kéo thả tệp vào đây hoặc bấm để chọn tệp'}
                  </p>
                  <p className="text-[11px] text-slate-400 mt-1">Dung lượng tối đa: 25MB</p>
                </div>
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  className="w-full py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl text-sm transition-all shadow-md shadow-blue-500/25"
                >
                  Xác nhận tải tài liệu lên
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL: ĐỌC TRỰC TUYẾN / PREVIEW MODAL */}
      {previewItem && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/70 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-white w-full max-w-3xl rounded-3xl shadow-2xl border border-slate-100 overflow-hidden flex flex-col max-h-[85vh]">
            <div className="bg-slate-900 p-5 text-white flex items-center justify-between">
              <div>
                <span className="text-xs text-cyan-400 font-bold uppercase tracking-wider">
                  Đang xem trực tuyến • {previewItem.type}
                </span>
                <h3 className="font-bold text-base truncate max-w-xl">{previewItem.title}</h3>
              </div>
              <button 
                onClick={() => setPreviewItem(null)}
                className="w-8 h-8 rounded-full bg-slate-800 hover:bg-slate-700 flex items-center justify-center text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-8 overflow-y-auto space-y-6 flex-1 bg-slate-50">
              <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-4">
                <div className="flex items-center space-x-3 text-sm text-slate-600 pb-3 border-b border-slate-100">
                  <span><strong>Tác giả:</strong> {previewItem.author}</span>
                  <span>•</span>
                  <span><strong>Số trang:</strong> {previewItem.pages} trang</span>
                  <span>•</span>
                  <span><strong>Dung lượng:</strong> {previewItem.size}</span>
                </div>
                
                <h4 className="font-bold text-slate-900 text-lg">Mục lục tóm tắt nội dung</h4>
                <p className="text-sm text-slate-700 leading-relaxed">
                  {previewItem.description}
                </p>

                <div className="p-4 bg-blue-50 rounded-xl text-xs text-blue-900 leading-relaxed border border-blue-100">
                  💡 <strong>Ghi chú từ giảng viên:</strong> Tài liệu đã được tối ưu hóa cho sinh viên ôn tập và kiểm tra định kỳ. Bạn có thể tải toàn bộ file gốc về máy để học tập offline.
                </div>
              </div>
            </div>

            <div className="p-4 bg-white border-t border-slate-100 flex items-center justify-between">
              <span className="text-xs text-slate-500">Học phần trực thuộc Cổng học tập Nguyễn Thị Hiền Lương</span>
              <button
                onClick={() => {
                  alert(`Đang tải file ${previewItem.title}`);
                  setPreviewItem(null);
                }}
                className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded-xl flex items-center space-x-1.5 transition-colors shadow-sm"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Tải tệp đầy đủ</span>
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
