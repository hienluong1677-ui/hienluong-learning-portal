import fs from 'fs';
import path from 'path';

const materials = [
  // Kinh tế vi mô
  {
    id: 'mat_micro_01',
    subjectId: 'microeconomics',
    title: 'Giáo trình Kinh tế vi mô căn bản - Toàn tập',
    type: 'PDF',
    size: '14.8 MB',
    pages: 380,
    author: 'TS. Nguyễn Thị Hiền Lương',
    date: '2026-09-10',
    chapterId: 1,
    downloads: 1420,
    description: 'Tài liệu chuẩn mực trình bày toàn bộ 9 chương lý thuyết kinh tế học vi mô, bài tập mẫu và bài giải tham khảo.',
    downloadUrl: '#',
    tags: ['Giáo trình chính', 'Lý thuyết', 'Bài tập']
  },
  {
    id: 'mat_micro_02',
    subjectId: 'microeconomics',
    title: 'Bài giảng Slide: Cơ chế thị trường Cung - Cầu và Co giãn',
    type: 'PPTX',
    size: '8.2 MB',
    pages: 65,
    author: 'TS. Nguyễn Thị Hiền Lương',
    date: '2026-09-20',
    chapterId: 2,
    downloads: 980,
    description: 'Hệ thống slide trực quan minh họa đồ thị dịch chuyển cung cầu, thặng dư tiêu dùng và chính sách giá trần/giá sàn.',
    downloadUrl: '#',
    tags: ['Bài giảng', 'Slide', 'Chương 2']
  },
  {
    id: 'mat_micro_03',
    subjectId: 'microeconomics',
    title: 'Sổ tay Công thức và Dạng bài tập Kinh tế vi mô',
    type: 'DOCX',
    size: '3.4 MB',
    pages: 45,
    author: 'Bộ môn Kinh tế học',
    date: '2026-10-05',
    chapterId: 5,
    downloads: 2150,
    description: 'Tổng hợp đầy đủ công thức tính độ co giãn, tối ưu hóa lợi ích, chi phí sản xuất ngắn và dài hạn.',
    downloadUrl: '#',
    tags: ['Tài liệu ôn thi', 'Công thức']
  },
  {
    id: 'mat_micro_04',
    subjectId: 'microeconomics',
    title: 'Bảng tính mô phỏng Cân bằng thị trường và Hàm sản xuất Cobb-Douglas',
    type: 'XLSX',
    size: '1.2 MB',
    pages: 12,
    author: 'Tổ công nghệ học liệu',
    date: '2026-10-15',
    chapterId: 5,
    downloads: 650,
    description: 'Mô hình Excel động giúp sinh viên thay đổi tham số giá và lượng để quan sát điểm cân bằng thị trường.',
    downloadUrl: '#',
    tags: ['Thực hành', 'Excel', 'Mô phỏng']
  },

  // Quản trị chiến lược
  {
    id: 'mat_strat_01',
    subjectId: 'strategic-management',
    title: 'Giáo trình Quản trị chiến lược trong kỷ nguyên số',
    type: 'PDF',
    size: '18.5 MB',
    pages: 420,
    author: 'TS. Nguyễn Thị Hiền Lương',
    date: '2026-08-25',
    chapterId: 1,
    downloads: 1680,
    description: 'Phân tích chiến lược doanh nghiệp từ hoạch định, ma trận SWOT, BCG, Porter 5 Forces đến thực thi và đánh giá qua BSC.',
    downloadUrl: '#',
    tags: ['Giáo trình chính', 'Chiến lược']
  },
  {
    id: 'mat_strat_02',
    subjectId: 'strategic-management',
    title: 'Bộ case study phân tích chiến lược các tập đoàn đa quốc gia',
    type: 'DOCX',
    size: '5.6 MB',
    pages: 78,
    author: 'TS. Nguyễn Thị Hiền Lương',
    date: '2026-09-18',
    chapterId: 6,
    downloads: 1120,
    description: 'Tập hợp 10 tình huống thực tế về chiến lược đa dạng hóa, M&A và chuyển đổi số thành công tại Việt Nam và quốc tế.',
    downloadUrl: '#',
    tags: ['Case Study', 'Thực tiễn']
  },
  {
    id: 'mat_strat_03',
    subjectId: 'strategic-management',
    title: 'Slide bài giảng: Khung ma trận chiến lược BCG, IE và QSPM',
    type: 'PPTX',
    size: '9.4 MB',
    pages: 82,
    author: 'TS. Nguyễn Thị Hiền Lương',
    date: '2026-10-02',
    chapterId: 5,
    downloads: 890,
    description: 'Hướng dẫn cách lượng hóa và gán trọng số để thiết lập ma trận QSPM lựa chọn chiến lược tối ưu.',
    downloadUrl: '#',
    tags: ['Slide', 'Ma trận chiến lược']
  },

  // Quản trị sản xuất
  {
    id: 'mat_ops_01',
    subjectId: 'operations-management',
    title: 'Giáo trình Quản trị sản xuất và tác nghiệp công nghiệp',
    type: 'PDF',
    size: '16.2 MB',
    pages: 395,
    author: 'TS. Nguyễn Thị Hiền Lương',
    date: '2026-09-01',
    chapterId: 1,
    downloads: 1530,
    description: 'Hướng dẫn toàn diện về dự báo, thiết kế hệ thống sản xuất, cân bằng dây chuyền, MRP và kiểm soát chất lượng.',
    downloadUrl: '#',
    tags: ['Giáo trình', 'Sản xuất']
  },
  {
    id: 'mat_ops_02',
    subjectId: 'operations-management',
    title: 'File mẫu tính toán mô hình tồn kho EOQ, POQ và Điểm đặt hàng lại ROP',
    type: 'XLSX',
    size: '2.1 MB',
    pages: 15,
    author: 'TS. Nguyễn Thị Hiền Lương',
    date: '2026-09-28',
    chapterId: 7,
    downloads: 1740,
    description: 'Mẫu bảng tính tự động hóa tính toán sản lượng đặt hàng tối ưu và vẽ đồ thị chi phí tồn trữ - chi phí đặt hàng.',
    downloadUrl: '#',
    tags: ['Excel', 'EOQ', 'Tồn kho']
  },
  {
    id: 'mat_ops_03',
    subjectId: 'operations-management',
    title: 'Slide chuyên đề: Triết lý Lean Manufacturing và Quản trị Six Sigma',
    type: 'PPTX',
    size: '11.8 MB',
    pages: 94,
    author: 'TS. Nguyễn Thị Hiền Lương',
    date: '2026-10-12',
    chapterId: 9,
    downloads: 1290,
    description: 'Nhận diện 7 lãng phí Muda, chu trình cải tiến DMAIC và ứng dụng biểu đồ kiểm soát SPC.',
    downloadUrl: '#',
    tags: ['Lean', 'Six Sigma', 'Chất lượng']
  },

  // Quản trị học
  {
    id: 'mat_mgmt_01',
    subjectId: 'management-principles',
    title: 'Giáo trình Quản trị học đại cương và Nghệ thuật lãnh đạo',
    type: 'PDF',
    size: '15.4 MB',
    pages: 350,
    author: 'TS. Nguyễn Thị Hiền Lương',
    date: '2026-08-30',
    chapterId: 1,
    downloads: 2450,
    description: 'Khái quát 4 chức năng: Hoạch định, Tổ chức, Lãnh đạo, Kiểm tra và đạo đức trong quản trị hiện đại.',
    downloadUrl: '#',
    tags: ['Giáo trình', 'Quản trị học']
  },
  {
    id: 'mat_mgmt_02',
    subjectId: 'management-principles',
    title: 'Bộ trắc nghiệm và câu hỏi thảo luận tình huống Quản trị học',
    type: 'DOCX',
    size: '4.2 MB',
    pages: 60,
    author: 'TS. Nguyễn Thị Hiền Lương',
    date: '2026-09-22',
    chapterId: 7,
    downloads: 1890,
    description: 'Hơn 50 tình huống lãnh đạo, giải quyết mâu thuẫn nhân sự và bài tập phân tích phong cách lãnh đạo.',
    downloadUrl: '#',
    tags: ['Bài tập', 'Tình huống']
  },

  // Quản trị sản xuất và dịch vụ
  {
    id: 'mat_serv_01',
    subjectId: 'production-and-service',
    title: 'Giáo trình Quản trị Dịch vụ & Sản xuất tích hợp',
    type: 'PDF',
    size: '17.1 MB',
    pages: 390,
    author: 'TS. Nguyễn Thị Hiền Lương',
    date: '2026-09-05',
    chapterId: 1,
    downloads: 1380,
    description: 'Thiết kế quy trình Service Blueprinting, thang đo SERVQUAL, quản lý hàng chờ và chuỗi cung ứng dịch vụ.',
    downloadUrl: '#',
    tags: ['Giáo trình', 'Dịch vụ']
  },
  {
    id: 'mat_serv_02',
    subjectId: 'production-and-service',
    title: 'Mô hình tính toán thời gian chờ và năng lực phục vụ hàng đợi (M/M/s)',
    type: 'XLSX',
    size: '1.8 MB',
    pages: 14,
    author: 'TS. Nguyễn Thị Hiền Lương',
    date: '2026-10-10',
    chapterId: 5,
    downloads: 870,
    description: 'Công cụ tính xác suất khách chờ, độ dài hàng đợi trung bình Lq và tối ưu số quầy giao dịch.',
    downloadUrl: '#',
    tags: ['Hàng chờ', 'Queueing', 'Excel']
  },
  {
    id: 'mat_serv_03',
    subjectId: 'production-and-service',
    title: 'Slide bài giảng: Sơ đồ dịch vụ (Service Blueprint) & Triển khai 5S',
    type: 'PPTX',
    size: '10.5 MB',
    pages: 76,
    author: 'TS. Nguyễn Thị Hiền Lương',
    date: '2026-10-18',
    chapterId: 2,
    downloads: 1040,
    description: 'Kỹ thuật vẽ bản đồ hành trình trải nghiệm khách hàng, line of visibility và quy trình 5S thực tế.',
    downloadUrl: '#',
    tags: ['Blueprint', '5S', 'Slide']
  }
];

fs.writeFileSync(
  path.resolve('src/data/materials.json'),
  JSON.stringify(materials, null, 2),
  'utf-8'
);
console.log(`Saved ${materials.length} digital course materials.`);
