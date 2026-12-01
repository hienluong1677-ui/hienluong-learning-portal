import fs from 'fs';
import { buildQuestions, saveSubjectQuestions } from './question_helper.js';

const subjects = JSON.parse(fs.readFileSync('src/data/subjects.json', 'utf8'));
const meta = { ...subjects.find(s => s.id === 'operations-management'), prefix: 'ops' };

// 90 unique questions (10 per chapter x 9 chapters)
const raw = [
  // CHƯƠNG 1: TỔNG QUAN VỀ QUẢN TRỊ SẢN XUẤT (10 câu)
  { ch: 1, lvl: 'Nhận biết', q: 'Quản trị sản xuất và vận hành (Operations Management) được định nghĩa chuẩn xác là gì?', opts: [
    'Tập hợp các hoạt động nhằm chuyển hóa các yếu tố đầu vào thành sản phẩm hoặc dịch vụ đầu ra có giá trị',
    'Hoạt động bán hàng và thu tiền của khách hàng sau khi giao nhận hàng hóa',
    'Quy trình ký hợp đồng lao động và chi trả tiền thưởng hàng tháng cho nhân viên',
    'Hoạt động mở tài khoản ngân hàng và tìm kiếm vốn vay trung hạn'
  ], exp: 'Quản trị sản xuất là quá trình biến đổi (transformation process) từ inputs (vật tư, lao động, thiết bị, thông tin) thành outputs (hàng hóa, dịch vụ) đáp ứng nhu cầu thị trường.' },
  { ch: 1, lvl: 'Nhận biết', q: 'Theo Jay Heizer và Barry Render, 10 quyết định chiến lược trọng yếu trong quản trị vận hành KHÔNG bao gồm quyết định nào sau đây?', opts: [
    'Quyết định phát hành thêm cổ phiếu phổ thông trên sàn giao dịch chứng khoán',
    'Thiết kế sản phẩm và dịch vụ (Design of goods and services)',
    'Quản trị chất lượng và Thiết kế quy trình công nghệ',
    'Định vị địa điểm và Bố trí mặt bằng sản xuất'
  ], exp: 'Phát hành cổ phiếu thuộc chức năng tài chính doanh nghiệp, không nằm trong 10 quyết định chiến lược của quản trị vận hành (OM).' },
  { ch: 1, lvl: 'Thông hiểu', q: 'Đặc trưng phân biệt cơ bản nhất giữa sản xuất sản phẩm vật chất và cung ứng dịch vụ là gì?', opts: [
    'Sản phẩm vật chất có tính hữu hình và lưu kho được; dịch vụ vô hình và đồng thời sản xuất - tiêu dùng',
    'Sản phẩm vật chất không cần nguyên liệu đầu vào; dịch vụ cần máy móc rất lớn',
    'Sản phẩm vật chất không thể kiểm soát chất lượng; dịch vụ luôn kiểm định được trước',
    'Sản phẩm vật chất luôn có giá bán cao gấp mười lần dịch vụ'
  ], exp: 'Dịch vụ mang tính vô hình (intangibility) và đồng thời sản xuất tiêu dùng (perishability/inseparability), không thể lưu trữ trong kho như sản phẩm vật chất.' },
  { ch: 1, lvl: 'Thông hiểu', q: 'Năng suất (Productivity) trong doanh nghiệp sản xuất được đo lường bằng tỷ số nào?', opts: [
    'Tỷ số giữa Đầu ra (Outputs) chia cho Đầu vào (Inputs)',
    'Tỷ số giữa Tổng doanh thu trừ đi Tổng chi phí biến đổi',
    'Tỷ số giữa Số lao động đang làm việc chia cho Số máy móc hư hỏng',
    'Tỷ số giữa Hàng tồn kho cuối kỳ chia cho Hàng bán trả lại'
  ], exp: 'Năng suất phản ánh hiệu quả sử dụng tài nguyên: Productivity = Total Outputs / Total Inputs.' },
  { ch: 1, lvl: 'Vận dụng', q: 'Một xưởng cơ khí sử dụng 4 công nhân làm việc 8 giờ/ngày, sản xuất được 320 chi tiết máy hoàn chỉnh. Năng suất lao động đơn yếu tố của xưởng là bao nhiêu?', opts: [
    '10 chi tiết máy/giờ công lao động',
    '80 chi tiết máy/giờ công lao động',
    '40 chi tiết máy/giờ công lao động',
    '4 chi tiết máy/giờ công lao động'
  ], exp: 'Tổng số giờ công = 4 công nhân * 8 giờ = 32 giờ công. Năng suất = 320 chi tiết / 32 giờ = 10 chi tiết/giờ công.' },
  { ch: 1, lvl: 'Thông hiểu', q: 'Năng suất đa yếu tố (Multi-factor Productivity) vượt trội hơn năng suất một yếu tố ở điểm nào?', opts: [
    'Xem xét đồng thời sự kết hợp của nhiều nguồn lực đầu vào như lao động, vật tư, năng lượng và vốn',
    'Chỉ cần đo lường số lượng công nhân mà bỏ qua chi phí nguyên vật liệu',
    'Không cần quy đổi giá trị về cùng một đơn vị tiền tệ chung',
    'Luôn cho kết quả là một số nguyên dương cố định'
  ], exp: 'Năng suất đa yếu tố quy đổi các đầu vào (lao động, nguyên liệu, năng lượng, vốn) về cùng đơn vị tiền tệ để đánh giá hiệu quả phối hợp toàn diện.' },
  { ch: 1, lvl: 'Nhận biết', q: 'Ba chiến lược cạnh tranh chính mà chức năng quản trị vận hành đóng góp cho doanh nghiệp là gì?', opts: [
    'Khác biệt hóa (Differentiation), Chi phí thấp (Cost leadership), và Đáp ứng nhanh (Response)',
    'Bán phá giá, Độc quyền phân phối, và Trì hoãn giao hàng',
    'Cắt giảm nhân sự, Đóng cửa nhà xưởng, và Tăng giờ làm không lương',
    'Tăng chiết khấu, Khuyến mãi bốc thăm, và Tài trợ sự kiện'
  ], exp: 'Quản trị vận hành tạo lợi thế qua: Khác biệt hóa (chất lượng/độc đáo), Tối ưu chi phí (giá thành thấp), và Thời gian đáp ứng (giao hàng nhanh, linh hoạt).' },
  { ch: 1, lvl: 'Thông hiểu', q: 'Trong chuỗi giá trị nội bộ, mối quan hệ giữa chức năng Sản xuất, Marketing và Tài chính là gì?', opts: [
    'Quan hệ hữu cơ tương hỗ: Marketing tạo cầu, Tài chính thu xếp vốn, Sản xuất tạo ra sản phẩm đáp ứng cầu',
    'Quan hệ hoàn toàn độc lập, phòng ban nào chỉ biết công việc phòng ban đó',
    'Sản xuất luôn chi phối và áp đặt kế hoạch cho cả hai bộ phận còn lại',
    'Tài chính chỉ xuất hiện khi doanh nghiệp chuẩn bị giải thể'
  ], exp: 'Ba chức năng cốt lõi (Operations, Marketing, Finance) tạo thành kiềng ba chân vận hành bền vững của doanh nghiệp.' },
  { ch: 1, lvl: 'Vận dụng', q: 'Một công ty áp dụng công nghệ tự động hóa làm sản lượng đầu ra tăng 15% trong khi tổng chi phí đầu vào giảm 5%. Tốc độ tăng trưởng năng suất xấp xỉ bao nhiêu?', opts: [
    '+21,05%',
    '+10,00%',
    '+5,25%',
    '-20,00%'
  ], exp: 'P_mới / P_cũ = (1 + 0.15) / (1 - 0.05) = 1.15 / 0.95 = 1.2105 => Tăng 21.05%.' },
  { ch: 1, lvl: 'Vận dụng cao', q: 'Thách thức hiện đại lớn nhất đối với nhà quản trị sản xuất toàn cầu trong bối cảnh ESG và cách mạng công nghiệp 4.0 là gì?', opts: [
    'Cân bằng giữa hiệu quả chi phí, tính linh hoạt công nghệ số và sự phát triển bền vững bảo vệ môi trường',
    'Triệt tiêu hoàn toàn sự tham gia của con người trong mọi khâu sản xuất',
    'Tích trữ hàng tồn kho nguyên liệu tối đa trong kho để đón đầu lạm phát',
    'Chuyển toàn bộ nhà máy về các quốc gia không có luật lao động'
  ], exp: 'Quản trị hiện đại đòi hỏi tích hợp chuỗi cung ứng xanh (Green Supply Chain), chuyển đổi số (IoT, AI) và trách nhiệm xã hội bên cạnh lợi nhuận kinh tế.' },

  // CHƯƠNG 2: DỰ BÁO NHU CẦU SẢN XUẤT (10 câu)
  { ch: 2, lvl: 'Nhận biết', q: 'Dự báo nhu cầu sản xuất (Demand Forecasting) đóng vai trò gì trong quản trị vận hành?', opts: [
    'Là cơ sở định hướng khởi đầu cho mọi quyết định về năng lực, mặt bằng, vật tư và nhân sự',
    'Chỉ là báo cáo thống kê quá khứ nộp cho cơ quan thuế',
    'Dùng để kiểm kê số tài sản cố định hao mòn trong năm',
    'Quyết định mức lương hưu của cán bộ quản lý'
  ], exp: 'Dự báo là tiền đề cho hoạch định năng lực, lập lịch biểu sản xuất, đặt hàng nguyên vật liệu và bố trí lao động.' },
  { ch: 2, lvl: 'Nhận biết', q: 'Phương pháp dự báo nào sau đây thuộc nhóm phương pháp Định tính (Qualitative method)?', opts: [
    'Phương pháp lấy ý kiến chuyên gia Delphi (Delphi Method)',
    'Phương pháp san bằng số mũ (Exponential Smoothing)',
    'Phương pháp trung bình trượt giản đơn (Simple Moving Average)',
    'Mô hình hồi quy tuyến tính (Linear Regression)'
  ], exp: 'Phương pháp Delphi, ý kiến ban điều hành, tổng hợp lực lượng bán hàng và khảo sát thị trường là các kỹ thuật định tính dựa trên trực giác và chuyên gia.' },
  { ch: 2, lvl: 'Thông hiểu', q: 'Đặc điểm mấu chốt của kỹ thuật dự báo Delphi là gì?', opts: [
    'Các chuyên gia làm việc độc lập qua nhiều vòng phiếu kín ẩn danh để loại bỏ hiệu ứng đám đông',
    'Các chuyên gia tập trung tranh luận công khai tại hội trường lớn đến khi có một người thắng cuộc',
    'Nhập dữ liệu chuỗi thời gian vào máy tính và chạy thuật toán hồi quy',
    'Lấy ý kiến của khách hàng vãng lai ngẫu nhiên trên đường phố'
  ], exp: 'Delphi thu thập ý kiến qua các bảng câu hỏi lặp nhiều vòng, ẩn danh danh tính chuyên gia để tránh sự áp đặt ý kiến của cá nhân có quyền lực.' },
  { ch: 2, lvl: 'Thông hiểu', q: 'Chuỗi thời gian (Time series) của nhu cầu sản phẩm thường chịu tác động bởi 4 thành phần nào?', opts: [
    'Xu hướng (Trend), Mùa vụ (Seasonality), Chu kỳ (Cycles) và Biến động ngẫu nhiên (Random variations)',
    'Lãi suất, Lạm phát, Tỷ giá hối đoái và Thuế nhập khẩu',
    'Giá bán, Chiết khấu, Bao bì và Màu sắc sản phẩm',
    'Tiền lương, Thưởng chuyên cần, Bảo hiểm và Trợ cấp thôi việc'
  ], exp: 'Bốn thành phần cấu thành chuỗi thời gian là Xu hướng, Tính thời vụ, Tính chu kỳ kinh tế và Các biến động ngẫu nhiên không dự báo trước.' },
  { ch: 2, lvl: 'Vận dụng', q: 'Nhu cầu thực tế của sản phẩm trong 3 tháng gần nhất lần lượt là: Tháng 1: 120 chiếc; Tháng 2: 130 chiếc; Tháng 3: 140 chiếc. Dự báo nhu cầu tháng 4 theo phương pháp trung bình trượt 3 tháng là:', opts: [
    '130 chiếc',
    '140 chiếc',
    '125 chiếc',
    '150 chiếc'
  ], exp: 'F_4 = (120 + 130 + 140) / 3 = 390 / 3 = 130 chiếc.' },
  { ch: 2, lvl: 'Vận dụng', q: 'Trong phương pháp san bằng số mũ đơn: Dự báo tháng trước F_t = 100, Nhu cầu thực tế A_t = 110, Hệ số san bằng alpha = 0.2. Nhu cầu dự báo cho kỳ tiếp theo F_(t+1) là:', opts: [
    '102',
    '108',
    '112',
    '105'
  ], exp: 'F_(t+1) = F_t + alpha * (A_t - F_t) = 100 + 0.2 * (110 - 100) = 100 + 2 = 102.' },
  { ch: 2, lvl: 'Thông hiểu', q: 'Chỉ số đo lường độ lệch tuyệt đối bình quân (MAD - Mean Absolute Deviation) cho biết điều gì?', opts: [
    'Mức độ sai lệch trung bình về độ lớn giữa giá trị dự báo và nhu cầu thực tế',
    'Tỷ lệ phần trăm doanh số đã thanh toán bằng tiền mặt',
    'Thời gian trung bình một đơn hàng nằm chờ trong kho',
    'Hệ số co giãn của cầu theo giá sản phẩm'
  ], exp: 'MAD = Tổng |Thực tế - Dự báo| / n. Phản ánh sai số dự báo trung bình theo cùng đơn vị tính với dữ liệu gốc.' },
  { ch: 2, lvl: 'Thông hiểu', q: 'Khi lựa chọn hệ số san bằng alpha trong mô hình san bằng số mũ, giá trị alpha cao (gần bằng 1) phù hợp khi nào?', opts: [
    'Khi thị trường có sự biến động nhanh và nhà quản trị muốn dự báo phản ứng nhạy bén với dữ liệu mới nhất',
    'Khi thị trường vô cùng ổn định và muốn triệt tiêu mọi biến động ngẫu nhiên',
    'Khi dữ liệu quá khứ hoàn toàn chính xác và không bao giờ đổi thay',
    'Khi không có bất kỳ số liệu thực tế nào từ thị trường'
  ], exp: 'Alpha lớn gán trọng số cao cho nhu cầu thực tế kỳ gần nhất, giúp đường dự báo bám sát các biến động đột ngột của thị trường.' },
  { ch: 2, lvl: 'Vận dụng', q: 'Nếu sai số tích lũy RSFE = +80 và MAD = 20, chỉ số theo dõi tín hiệu (Tracking Signal - TS) là bao nhiêu?', opts: [
    '+4',
    '-4',
    '+1600',
    '+0.25'
  ], exp: 'Tracking Signal = RSFE / MAD = 80 / 20 = +4. TS dương lớn cho thấy mô hình đang liên tục dự báo thấp hơn nhu cầu thực tế.' },
  { ch: 2, lvl: 'Vận dụng cao', q: 'Khi phát hiện Tracking Signal vượt ra ngoài ngưỡng kiểm soát cho phép (thường là từ -4 đến +4 MAD), nhà quản trị cần thực hiện hành động nào?', opts: [
    'Rà soát và hiệu chỉnh lại mô hình dự báo vì mô hình đã xuất hiện sai lệch hệ thống (bias)',
    'Sa thải toàn bộ nhân viên bán hàng của công ty ngay lập tức',
    'Tăng gấp đôi giá bán để giảm cầu thực tế xuống ngang bằng mức dự báo',
    'Giữ nguyên mô hình và bỏ qua vì Tracking Signal không có ý nghĩa thực tế'
  ], exp: 'TS vượt ngưỡng (-4; +4) báo hiệu mô hình dự báo bị lệch có hệ thống (luôn quá cao hoặc quá thấp), cần rà soát lại tham số hoặc đổi mô hình.' },

  // CHƯƠNG 3: HOẠCH ĐỊNH NĂNG LỰC SẢN XUẤT (10 câu)
  { ch: 3, lvl: 'Nhận biết', q: 'Năng lực thiết kế (Design Capacity) của một nhà máy được định nghĩa là gì?', opts: [
    'Sản lượng đầu ra tối đa theo lý thuyết mà hệ thống có thể đạt được trong điều kiện lý tưởng',
    'Sản lượng thực tế đạt được sau khi trừ đi mọi hao hụt và hỏng hóc thiết bị',
    'Sản lượng tối thiểu cần bán để hòa vốn kinh doanh',
    'Số lượng máy móc được lưu giữ trong kho phụ tùng thay thế'
  ], exp: 'Năng lực thiết kế là mức sản lượng tối đa về mặt kỹ thuật trong điều kiện hoạt động hoàn hảo không có sự cố ngừng máy.' },
  { ch: 3, lvl: 'Nhận biết', q: 'Năng lực hiệu quả (Effective Capacity) khác với năng lực thiết kế ở chỗ nào?', opts: [
    'Năng lực hiệu quả đã tính đến các giới hạn vận hành thực tế như bảo dưỡng, lịch nghỉ ca và cơ cấu sản phẩm',
    'Năng lực hiệu quả luôn lớn hơn năng lực thiết kế gấp hai lần',
    'Năng lực hiệu quả chỉ áp dụng cho doanh nghiệp xuất khẩu',
    'Năng lực hiệu quả không phụ thuộc vào công nghệ của nhà xưởng'
  ], exp: 'Năng lực hiệu quả là mức sản lượng kỳ vọng có thể đạt được khi tính đến các yếu tố quản lý thực tế (bảo trì, đổi khuôn, mệt mỏi lao động).' },
  { ch: 3, lvl: 'Thông hiểu', q: 'Tỷ lệ sử dụng năng lực (Utilization) và Hiệu suất vận hành (Efficiency) được tính lần lượt như thế nào?', opts: [
    'Tỷ lệ sử dụng = Sản lượng thực tế / Năng lực thiết kế; Hiệu suất = Sản lượng thực tế / Năng lực hiệu quả',
    'Tỷ lệ sử dụng = Năng lực thiết kế / Sản lượng thực tế; Hiệu suất = Năng lực hiệu quả / Sản lượng thực tế',
    'Tỷ lệ sử dụng = Doanh thu / Chi phí; Hiệu suất = Lợi nhuận / Vốn chủ sở hữu',
    'Tỷ lệ sử dụng = Hàng tồn kho / Năng lực thiết kế; Hiệu suất = Phế phẩm / Sản lượng thực tế'
  ], exp: 'Utilization = Actual Output / Design Capacity; Efficiency = Actual Output / Effective Capacity.' },
  { ch: 3, lvl: 'Vận dụng', q: 'Một xưởng bánh có năng lực thiết kế 1.200 ổ bánh/ngày, năng lực hiệu quả là 1.000 ổ bánh/ngày. Sản lượng thực tế đạt 900 ổ bánh/ngày. Hiệu suất (Efficiency) của xưởng là:', opts: [
    '90%',
    '75%',
    '120%',
    '83.3%'
  ], exp: 'Hiệu suất = Sản lượng thực tế / Năng lực hiệu quả = 900 / 1.000 = 90% (Tỷ lệ sử dụng là 900 / 1.200 = 75%).' },
  { ch: 3, lvl: 'Thông hiểu', q: 'Hiệu quả kinh tế theo quy mô (Economies of Scale) phát biểu rằng:', opts: [
    'Khi quy mô sản lượng tăng lên, chi phí cố định bình quân trên một đơn vị sản phẩm sẽ giảm xuống',
    'Quy mô nhà máy càng nhỏ thì chi phí trên một đơn vị sản phẩm càng rẻ',
    'Sản xuất càng nhiều thì giá bán trên thị trường sẽ càng tăng vọt',
    'Doanh nghiệp chỉ cần mở rộng nhà máy thì lợi nhuận sẽ tự động tăng vô hạn'
  ], exp: 'Hiệu quả kinh tế theo quy mô giúp hạ giá thành đơn vị nhờ phân bổ chi phí cố định và chuyên môn hóa lao động cho đến khi chạm điểm phi kinh tế theo quy mô.' },
  { ch: 3, lvl: 'Thông hiểu', q: 'Hiện tượng Phi kinh tế theo quy mô (Diseconomies of Scale) xảy ra khi nào?', opts: [
    'Khi nhà máy mở rộng vượt quá quy mô tối ưu khiến chi phí phối hợp, quản lý và ùn tắc làm tăng chi phí bình quân',
    'Khi doanh nghiệp tuyển thêm công nhân có trình độ đại học',
    'Khi giá nguyên vật liệu đầu vào giảm 50%',
    'Khi khách hàng trả tiền trước cho đơn đặt hàng lớn'
  ], exp: 'Vượt quá điểm dung lượng tối ưu, bộ máy quản lý trở nên cồng kềnh, chi phí giao tiếp và điều hành tăng vọt làm chi phí bình quân tăng trở lại.' },
  { ch: 3, lvl: 'Vận dụng', q: 'Một cơ sở may mặc có chi phí cố định FC = 120.000.000 đồng/tháng. Biến phí cho một chiếc áo VC = 80.000 đồng. Giá bán đơn vị P = 200.000 đồng. Sản lượng hòa vốn (BEP) là bao nhiêu chiếc?', opts: [
    '1.000 chiếc',
    '600 chiếc',
    '1.500 chiếc',
    '1.200 chiếc'
  ], exp: 'Q_BEP = FC / (P - VC) = 120.000.000 / (200.000 - 80.000) = 120.000.000 / 120.000 = 1.000 chiếc.' },
  { ch: 3, lvl: 'Thông hiểu', q: 'Khoảng đệm năng lực (Capacity Cushion) là khái niệm chỉ:', opts: [
    'Lượng năng lực dự phòng dôi dư vượt trên nhu cầu dự báo nhằm đối phó với biến động đột xuất',
    'Lớp đệm cao su gắn dưới chân đế máy móc để giảm rung chấn',
    'Khoảng cách giữa hai dây chuyền sản xuất kế cận nhau',
    'Khoản tiền trợ cấp thất nghiệp dành cho công nhân dôi dư'
  ], exp: 'Capacity cushion = 100% - Tỷ lệ sử dụng. Giúp doanh nghiệp hấp thụ các cú sốc gia tăng đột biến của nhu cầu hoặc sự cố máy hỏng.' },
  { ch: 2, lvl: 'Vận dụng', q: 'Doanh nghiệp hoạt động trong ngành dịch vụ có nhu cầu biến động mạnh và không thể lưu kho (như bệnh viện, hàng không) thường duy trì chính sách khoảng đệm năng lực như thế nào?', opts: [
    'Duy trì khoảng đệm năng lực dương lớn (Positive/High capacity cushion)',
    'Duy trì khoảng đệm năng lực bằng 0 để tiết kiệm chi phí',
    'Duy trì khoảng đệm năng lực âm để khách hàng phải xếp hàng dài',
    'Chỉ thuê mặt bằng ngắn hạn theo từng giờ'
  ], exp: 'Ngành dịch vụ cần khoảng đệm lớn để đảm bảo chất lượng phục vụ và không bỏ lỡ khách hàng trong giờ cao điểm khi dịch vụ không thể tích trữ.' },
  { ch: 3, lvl: 'Vận dụng cao', q: 'Khi phân tích cây quyết định (Decision Tree) để mở rộng năng lực sản xuất trong điều kiện rủi ro, nhà quản trị căn cứ vào tiêu chuẩn nào để chọn phương án tối ưu?', opts: [
    'Giá trị tiền tệ kỳ vọng cao nhất (Highest Expected Monetary Value - EMV)',
    'Phương án có tổng chi phí đầu tư ban đầu thấp nhất bất kể doanh thu',
    'Ý kiến chủ quan của nhà cung cấp thiết bị máy móc',
    'Phương án có thời gian xây dựng lâu nhất để đón đầu công nghệ'
  ], exp: 'Tiêu chuẩn EMV tính tổng trọng số xác suất nhân với kết quả kinh tế của từng kịch bản để tìm ra quyết định đem lại lợi ích trung bình kỳ vọng cao nhất.' },

  // CHƯƠNG 4: ĐỊNH VỊ DOANH NGHIỆP VÀ BỐ TRÍ MẶT BẰNG (10 câu)
  { ch: 4, lvl: 'Nhận biết', q: 'Mục tiêu trọng tâm của quyết định định vị địa điểm doanh nghiệp (Location Strategy) là gì?', opts: [
    'Tối đa hóa lợi ích về địa điểm đối với doanh nghiệp (tối thiểu chi phí đối với sản xuất, tối đa doanh thu đối với dịch vụ)',
    'Tìm kiếm khu đất có diện tích rộng nhất bất kể vị trí giao thông',
    'Chọn nơi gần nhà của giám đốc công ty nhất để tiện đi lại',
    'Xây dựng nhà xưởng tại nơi có mức thuế tiêu thụ đặc biệt cao nhất'
  ], exp: 'Định vị sản xuất hướng tới tối thiểu hóa tổng chi phí vận tải, lao động; định vị bán lẻ/dịch vụ hướng tới tiếp cận thị trường và tối đa hóa doanh thu.' },
  { ch: 4, lvl: 'Nhận biết', q: 'Phương pháp Tọa độ trung tâm (Center-of-Gravity Method) được sử dụng để giải quyết bài toán nào?', opts: [
    'Tìm vị trí đặt kho phân phối trung tâm nhằm tối thiểu hóa tổng chi phí vận chuyển hàng hóa giữa các điểm',
    'Tính toán trọng tâm của một cỗ máy để tránh đổ ngã khi lắp ráp',
    'Xác định điểm cân bằng lực trên dây chuyền kéo sợi',
    'Định vị vị trí đặt quầy thu ngân trong siêu thị'
  ], exp: 'Center of Gravity tìm tọa độ (x, y) cho trung tâm phân phối dựa trên tọa độ vị trí và khối lượng hàng hóa vận chuyển đến các điểm tiêu thụ.' },
  { ch: 4, lvl: 'Thông hiểu', q: 'Phương pháp Đánh giá các yếu tố có trọng số (Factor-Rating Method) có ưu điểm nổi bật nào?', opts: [
    'Cho phép kết hợp cả các yếu tố định lượng (chi phí, khoảng cách) và yếu tố định tính (chính sách, văn hóa, chất lượng sống)',
    'Chỉ cần dựa vào một con số duy nhất là giá thuê đất mỗi mét vuông',
    'Loại bỏ hoàn toàn vai trò của các nhà quản lý trong việc ra quyết định',
    'Luôn đưa ra kết quả không bao giờ cần điều chỉnh'
  ], exp: 'Factor-Rating là kỹ thuật khách quan hóa quyết định đa tiêu chí, kết hợp giữa trọng số mức độ quan trọng và điểm số đánh giá từng địa điểm.' },
  { ch: 4, lvl: 'Thông hiểu', q: 'Bốn kiểu bố trí mặt bằng sản xuất cơ bản trong doanh nghiệp là gì?', opts: [
    'Bố trí theo sản phẩm (dây chuyền), Bố trí theo quy trình, Bố trí vị trí cố định, và Bố trí theo nhóm (tế bào sản xuất)',
    'Bố trí hình tròn, Bố trí hình tam giác, Bố trí hình ziczac và Bố trí ngẫu nhiên',
    'Bố trí theo màu sắc, Bố trí theo thương hiệu, Bố trí theo giá tiền và Bố trí theo độ tuổi',
    'Bố trí trong nhà, Bố trí ngoài trời, Bố trí trên mái và Bố trí dưới tầng hầm'
  ], exp: '4 dạng mặt bằng kinh điển: Product layout (dây chuyền), Process layout (theo công nghệ), Fixed-position layout (vị trí cố định như đóng tàu), Cellular layout (tế bào sản xuất).' },
  { ch: 4, lvl: 'Thông hiểu', q: 'Bố trí theo sản phẩm (Product Layout / Assembly Line) phù hợp nhất với loại hình sản xuất nào?', opts: [
    'Sản xuất khối lượng lớn (Mass production) với sản phẩm có mức độ tiêu chuẩn hóa rất cao',
    'Sản xuất đơn chiếc theo đơn đặt hàng đặc biệt có yêu cầu kỹ thuật thay đổi liên tục',
    'Đóng tàu thủy ngầm hoặc xây dựng công trình cầu đường vượt sông',
    'Xưởng sửa chữa đồ gỗ thủ công mỹ nghệ cao cấp'
  ], exp: 'Mặt bằng theo sản phẩm bố trí máy móc theo trình tự gia công của một sản phẩm chuẩn hóa, đạt tốc độ gia công nhanh và chi phí đơn vị rất thấp.' },
  { ch: 4, lvl: 'Thông hiểu', q: 'Bố trí mặt bằng theo quy trình (Process / Functional Layout) mang lại ưu điểm lớn nhất là gì?', opts: [
    'Tính linh hoạt rất cao đối với sự thay đổi của chủng loại sản phẩm và sự cố máy móc',
    'Chi phí vận chuyển nguyên vật liệu nội bộ cực kỳ thấp',
    'Không đòi hỏi công nhân phải có tay nghề chuyên môn cao',
    'Thời gian chu kỳ sản xuất ngắn nhất trong tất cả các dạng bố trí'
  ], exp: 'Bố trí gom nhóm máy móc cùng chức năng (khoan, phay, hàn) cho phép xử lý linh hoạt nhiều đơn hàng khác nhau mà không bị tê liệt khi một máy hỏng.' },
  { ch: 4, lvl: 'Thông hiểu', q: 'Đặc trưng của bố trí vị trí cố định (Fixed-Position Layout) là gì?', opts: [
    'Sản phẩm đứng yên tại một vị trí, công nhân, máy móc và vật liệu được đưa đến xung quanh sản phẩm',
    'Công nhân đứng yên một chỗ và sản phẩm di chuyển ngang qua trên băng tải',
    'Máy móc được cố định vĩnh viễn và không bao giờ được phép bảo trì',
    'Văn phòng làm việc của ban giám đốc đặt tại trung tâm của xưởng cơ khí'
  ], exp: 'Áp dụng cho sản phẩm quá cồng kềnh, nặng nề (máy bay, tàu thủy, tòa nhà): vật thể được thi công tại chỗ, thiết bị di chuyển đến xung quanh.' },
  { ch: 4, lvl: 'Vận dụng', q: 'Một dây chuyền có tổng thời gian các bước công việc T = 60 phút. Thời gian chu kỳ chu trình C = 10 phút. Số trạm làm việc tối thiểu theo lý thuyết (N_min) là bao nhiêu?', opts: [
    '6 trạm',
    '10 trạm',
    '5 trạm',
    '600 trạm'
  ], exp: 'N_min = Tổng thời gian T / Chu kỳ C = 60 / 10 = 6 trạm làm việc.' },
  { ch: 4, lvl: 'Vận dụng', q: 'Nếu một dây chuyền gồm 5 trạm làm việc thực tế, thời gian chu kỳ là 8 phút, và tổng thời gian các công việc là 32 phút. Hiệu suất cân bằng dây chuyền (Line Balance Efficiency) là:', opts: [
    '80%',
    '85%',
    '75%',
    '90%'
  ], exp: 'Hiệu suất = Tổng thời gian T / (Số trạm n * Chu kỳ C) = 32 / (5 * 8) = 32 / 40 = 80% (Thời gian nhàn rỗi là 20%).' },
  { ch: 4, lvl: 'Vận dụng cao', q: 'Trong thiết kế mặt bằng bán lẻ (Retail Layout), chiến lược bố trí các sản phẩm có tần suất mua cao (như sữa, bánh mì tươi) ở sâu phía cuối siêu thị nhằm mục đích gì?', opts: [
    'Buộc khách hàng phải đi qua nhiều gian hàng khác, tối đa hóa thời gian lưu lại và kích thích mua hàng ngẫu hứng',
    'Để nhân viên bốc dỡ hàng hóa không phải đi xa từ cửa chính',
    'Bảo quản sản phẩm tránh ánh sáng mặt trời chiếu trực tiếp từ cửa vào',
    'Giảm thiểu tiền thuê mặt bằng ở khu vực phía trước siêu thị'
  ], exp: 'Retail layout tối ưu hóa doanh thu trên mỗi mét vuông sàn bằng cách dẫn dắt hành trình mua sắm của người tiêu dùng qua các sản phẩm có biên lợi nhuận cao.' },

  // CHƯƠNG 5: HOẠCH ĐỊNH TỔNG HỢP (AGGREGATE PLANNING) (10 câu)
  { ch: 5, lvl: 'Nhận biết', q: 'Hoạch định tổng hợp (Aggregate Planning) thuộc cấp độ hoạch định nào và có khoảng thời gian lập kế hoạch thường là bao lâu?', opts: [
    'Kế hoạch trung hạn (Intermediate-range), thường từ 3 đến 18 tháng',
    'Kế hoạch tác nghiệp ngắn hạn (Short-range), theo từng ngày hoặc từng ca',
    'Kế hoạch chiến lược dài hạn (Long-range), từ 10 đến 20 năm',
    'Kế hoạch kiểm toán đột xuất trong vòng 24 giờ'
  ], exp: 'Hoạch định tổng hợp khớp nối giữa chiến lược dài hạn và lịch biểu sản xuất ngắn hạn, thường có tầm nhìn 3 - 18 tháng theo các nhóm sản phẩm quy đổi chung.' },
  { ch: 5, lvl: 'Nhận biết', q: 'Thuật ngữ "Tổng hợp" (Aggregate) trong hoạch định tổng hợp mang ý nghĩa gì?', opts: [
    'Lập kế hoạch cho các nhóm sản phẩm đồng nhất hoặc quy đổi về một đơn vị đo lường chung thay vì từng mã SKU riêng lẻ',
    'Cộng dồn toàn bộ số tiền mặt có trong két sắt của các chi nhánh',
    'Gộp chung tất cả các phòng ban trong công ty thành một ban duy nhất',
    'Tính tổng số ngày nghỉ phép của người lao động trong một năm'
  ], exp: 'Thay vì lập kế hoạch chi tiết cho hàng ngàn mã sản phẩm riêng biệt, nhà quản trị gom nhóm (ví dụ: số tấn thép, số gallon sơn, số giờ công) để điều phối nguồn lực vĩ mô.' },
  { ch: 5, lvl: 'Thông hiểu', q: 'Chiến lược đuổi theo nhu cầu (Chase Strategy) trong hoạch định tổng hợp hoạt động theo nguyên tắc nào?', opts: [
    'Điều chỉnh tốc độ sản xuất hoặc quy mô lực lượng lao động (tuyển thêm/cho nghỉ) khớp chính xác với nhu cầu từng thời kỳ',
    'Duy trì tốc độ sản xuất và lực lượng lao động ổn định liên tục, dùng tồn kho để hấp thụ chênh lệch',
    'Chỉ nhận sản xuất đơn hàng khi khách hàng đã thanh toán 100% tiền mặt',
    'Từ chối sản xuất trong các tháng có nhu cầu tăng cao'
  ], exp: 'Chase Strategy tuyển dụng/sa thải lao động theo nhịp nhu cầu thực tế nhằm triệt tiêu hàng tồn kho thành phẩm nhưng làm tăng chi phí biến động nhân sự.' },
  { ch: 5, lvl: 'Thông hiểu', q: 'Chiến lược sản xuất mức bằng nhau (Level Strategy) có ưu điểm nổi bật nào?', opts: [
    'Lực lượng lao động và trang thiết bị hoạt động ổn định, tránh chi phí tuyển dụng sa thải và duy trì sĩ khí người lao động',
    'Triệt tiêu hoàn toàn chi phí lưu kho và bảo quản sản phẩm',
    'Không bao giờ xảy ra tình trạng thiếu hàng hay giao trễ hạn',
    'Công nhân không bao giờ phải làm việc quá 4 giờ một ngày'
  ], exp: 'Level Strategy giữ mức sản xuất không đổi: mùa thấp điểm tồn kho tích lũy, mùa cao điểm xả kho đáp ứng, giúp lực lượng lao động có tính ổn định cao.' },
  { ch: 5, lvl: 'Thông hiểu', q: 'Biện pháp nào sau đây là chiến lược Tác động đến Nhu cầu (Demand Option) trong hoạch định tổng hợp?', opts: [
    'Khuyến mãi giảm giá trong mùa thấp điểm và định giá linh hoạt theo thời gian',
    'Tăng thời gian làm thêm giờ (Overtime) trong tháng cao điểm',
    'Thuê gia công ngoài (Subcontracting) khi nhà máy quá tải',
    'Sa thải công nhân hợp đồng ngắn hạn khi hết đơn hàng'
  ], exp: 'Định giá linh hoạt, quảng cáo trái mùa, đặt hàng trước là các giải pháp phía cầu (Demand options) nhằm chủ động dịch chuyển đường cầu san phẳng tải.' },
  { ch: 5, lvl: 'Thông hiểu', q: 'Thuê gia công ngoài (Subcontracting) thường được xem là giải pháp linh hoạt nhưng có nhược điểm lớn nào?', opts: [
    'Chi phí đơn vị thường cao và có rủi ro mất kiểm soát về chất lượng cũng như lộ bí quyết công nghệ',
    'Doanh nghiệp bắt buộc phải chuyển giao toàn bộ máy móc cho đối tác',
    'Không thể áp dụng đối với bất kỳ sản phẩm hữu hình nào',
    'Luật pháp cấm hoàn toàn hành vi thuê ngoài gia công'
  ], exp: 'Subcontracting đáp ứng nhanh nhu cầu đột xuất nhưng làm biên lợi nhuận mỏng và rủi ro chất lượng kém ảnh hưởng uy tín thương hiệu chính.' },
  { ch: 5, lvl: 'Vận dụng', q: 'Doanh nghiệp áp dụng chiến lược Level Strategy: Nhu cầu 6 tháng tới lần lượt là 1.000, 1.200, 1.500, 1.300, 1.100, 900 sản phẩm. Mức sản xuất bình quân ổn định mỗi tháng là:', opts: [
    '1.167 sản phẩm/tháng',
    '1.000 sản phẩm/tháng',
    '1.500 sản phẩm/tháng',
    '1.300 sản phẩm/tháng'
  ], exp: 'Tổng nhu cầu = 7.000 sản phẩm. Mức sản xuất bình quân = 7.000 / 6 = 1.166,67 => 1.167 sản phẩm/tháng.' },
  { ch: 5, lvl: 'Thông hiểu', q: 'Quản trị doanh thu / Định giá suất lợi (Yield / Revenue Management) được ứng dụng hiệu quả nhất trong ngành nào?', opts: [
    'Các ngành dịch vụ có năng lực dễ bị hư hỏng theo thời gian và chi phí biên thấp (như khách sạn, hàng không)',
    'Các mỏ khai thác than đá và quặng sắt lộ thiên',
    'Các nhà máy sản xuất gạch nung thủ công',
    'Các nông trại trồng lúa nước xuất khẩu'
  ], exp: 'Yield Management phân bổ đúng loại năng lực cho đúng khách hàng với đúng mức giá tại đúng thời điểm (ghế máy bay trống sau cất cánh có giá trị = 0).' },
  { ch: 5, lvl: 'Vận dụng', q: 'Kế hoạch sản xuất tổng hợp (Aggregate Plan) sau khi được phân rã chi tiết (Disaggregation) sẽ tạo thành tài liệu quan trọng nào?', opts: [
    'Lịch trình sản xuất tổng thể (Master Production Schedule - MPS)',
    'Bảng cân đối kế toán tài chính năm',
    'Hợp đồng lao động cá nhân của giám đốc điều hành',
    'Biên bản thanh lý máy móc hết hạn sử dụng'
  ], exp: 'Quá trình phân rã kế hoạch tổng hợp xác định cụ thể sản xuất mặt hàng nào, số lượng bao nhiêu, vào tuần nào, tạo thành MPS.' },
  { ch: 5, lvl: 'Vận dụng cao', q: 'Khi lựa chọn giữa chiến lược Chase, Level hay Hybrid (hỗn hợp), nhà quản trị cần xây dựng hàm mục tiêu toán học nhằm:', opts: [
    'Tối thiểu hóa tổng chi phí gồm: chi phí sản xuất thông thường, làm thêm giờ, thuê ngoài, lưu kho, tuyển dụng và phạt thiếu hàng',
    'Tối đa hóa số lượng công nhân làm việc tại phân xưởng bất chấp chi phí',
    'Triệt tiêu toàn bộ ngân sách chi tiêu của phòng nhân sự',
    'Đảm bảo không bao giờ có bất kỳ sản phẩm nào được lưu trữ trong kho quá 1 giờ'
  ], exp: 'Hoạch định tổng hợp là bài toán quy hoạch tuyến tính (Linear Programming) tối ưu hóa tổng chi phí vận hành trên toàn bộ chu kỳ kế hoạch.' },

  // CHƯƠNG 6: HOẠCH ĐỊNH NHU CẦU NGUYÊN VẬT LIỆU (MRP VÀ ERP) (10 câu)
  { ch: 6, lvl: 'Nhận biết', q: 'Hệ thống Hoạch định nhu cầu nguyên vật liệu (MRP - Material Requirements Planning) được thiết kế chuyên biệt cho loại nhu cầu nào?', opts: [
    'Nhu cầu phụ thuộc (Dependent Demand)',
    'Nhu cầu độc lập (Independent Demand)',
    'Nhu cầu ngẫu nhiên không có quy luật',
    'Nhu cầu vô hạn của thị trường xuất khẩu'
  ], exp: 'MRP quản lý nhu cầu phụ thuộc - nhu cầu về các chi tiết, linh kiện, bán thành phẩm được suy ra trực tiếp từ cấu trúc của sản phẩm hoàn chỉnh.' },
  { ch: 6, lvl: 'Nhận biết', q: 'Ba dữ liệu đầu vào (Inputs) cốt lõi bắt buộc phải có để vận hành hệ thống MRP bao gồm:', opts: [
    'Lịch trình sản xuất tổng thể (MPS), Bảng định mức vật tư (BOM), và Dữ liệu hồ sơ tồn kho (Inventory Records)',
    'Báo cáo lưu chuyển tiền tệ, Danh sách cổ đông, và Bảng lương nhân viên',
    'Chiến lược kinh doanh 5 năm, Điều lệ công ty, và Hợp đồng bảo hiểm xã hội',
    'Catalog giới thiệu sản phẩm, Biên lai thu tiền điện thoại, và Giấy phép kinh doanh'
  ], exp: 'Hệ thống MRP cần: MPS (sản xuất cái gì, khi nào), BOM (cần những linh kiện gì để lắp ráp), và Inventory records (đang có sẵn bao nhiêu trong kho).' },
  { ch: 6, lvl: 'Thông hiểu', q: 'Bảng định mức vật tư (BOM - Bill of Materials) thể hiện điều gì?', opts: [
    'Bản kê chi tiết danh mục toàn bộ nguyên liệu, cụm chi tiết, linh kiện và số lượng cần thiết để cấu thành 1 đơn vị sản phẩm hoàn chỉnh',
    'Bảng báo giá niêm yết các loại vật tư kim khí trên thị trường',
    'Danh sách họ tên công nhân phụ trách gia công từng sản phẩm',
    'Lịch xuất hóa đơn giá trị gia tăng của nhà cung ứng'
  ], exp: 'BOM là cây cấu trúc sản phẩm dạng phân tầng (product tree), mô tả tỷ lệ và thứ tự lắp ráp từ nguyên vật liệu thô đến sản phẩm cuối cùng.' },
  { ch: 6, lvl: 'Thông hiểu', q: 'Thời gian thực hiện (Lead Time) trong hệ thống MRP được định nghĩa là:', opts: [
    'Khoảng thời gian cần thiết từ khi phát lệnh đặt hàng/sản xuất cho đến khi vật tư về đến kho sẵn sàng sử dụng',
    'Thời gian một công nhân nghỉ giải lao giữa ca làm việc',
    'Thời hạn hiệu lực của giấy phép thành lập doanh nghiệp',
    'Thời gian bảo hành miễn phí của sản phẩm cho người tiêu dùng'
  ], exp: 'Lead time bao gồm thời gian đặt hàng, vận chuyển, sản xuất, kiểm định và nhập kho; MRP căn cứ vào đó để phát lệnh ngược thời gian (Time-phasing).' },
  { ch: 6, lvl: 'Vận dụng', q: 'Sản phẩm X cần 2 linh kiện A và 3 linh kiện B. Để sản xuất 50 sản phẩm X, số lượng linh kiện A gộp (Gross requirements) cần thiết là:', opts: [
    '100 linh kiện A',
    '150 linh kiện A',
    '50 linh kiện A',
    '250 linh kiện A'
  ], exp: 'Nhu cầu gộp linh kiện A = 50 * 2 = 100 linh kiện.' },
  { ch: 6, lvl: 'Vận dụng', q: 'Nhu cầu gộp của chi tiết C là 200 chiếc. Lượng tồn kho khả dụng hiện có là 40 chiếc, lượng hàng đang trên đường về là 20 chiếc. Nhu cầu thực tế (Net Requirements) là:', opts: [
    '140 chiếc',
    '200 chiếc',
    '160 chiếc',
    '180 chiếc'
  ], exp: 'Net Requirements = Gross Requirements - (Available Inventory + Scheduled Receipts) = 200 - (40 + 20) = 140 chiếc.' },
  { ch: 6, lvl: 'Thông hiểu', q: 'Sự tiến hóa từ MRP I lên MRP II (Manufacturing Resource Planning) đánh dấu bước mở rộng quan trọng nào?', opts: [
    'Tích hợp thêm việc lập kế hoạch năng lực máy móc, tài chính, lao động và điều độ sàn xưởng',
    'Bỏ hoàn toàn việc theo dõi nguyên vật liệu trong kho',
    'Chuyển từ phần mềm máy tính sang ghi chép sổ tay thủ công hoàn toàn',
    'Chỉ phục vụ cho việc thanh toán tiền tệ quốc tế'
  ], exp: 'MRP II mở rộng hệ thống vòng lặp kín (Closed-loop) bao gồm cả quản trị tài chính, năng lực sản xuất (CRP) và các nguồn lực sản xuất toàn diện.' },
  { ch: 6, lvl: 'Thông hiểu', q: 'Hệ thống Hoạch định nguồn lực doanh nghiệp (ERP - Enterprise Resource Planning) là gì?', opts: [
    'Hệ thống phần mềm tích hợp toàn diện cơ sở dữ liệu chung của mọi phân hệ: sản xuất, tài chính, kế toán, nhân sự, chuỗi cung ứng và bán hàng',
    'Một trang web thương mại điện tử chuyên bán lẻ đồ chơi trẻ em',
    'Thiết bị đo độ ẩm tự động gắn trên các bao tải hạt nhựa',
    'Quy chế chi tiêu nội bộ do giám đốc tài chính ban hành'
  ], exp: 'ERP là hệ thống phần mềm quản trị doanh nghiệp hợp nhất trên một cơ sở dữ liệu duy nhất, chia sẻ thông tin thời gian thực giữa mọi phòng ban.' },
  { ch: 6, lvl: 'Thông hiểu', q: 'Quy tắc xác định cỡ lô "Lô đổi lô" (Lot-for-Lot - L4L) trong MRP có đặc điểm gì?', opts: [
    'Quy mô đơn hàng phát lệnh đúng bằng nhu cầu thực tế của từng kỳ, giúp triệt tiêu tồn kho lưu trữ',
    'Mỗi lần đặt hàng luôn cố định đúng 1.000 sản phẩm bất kể nhu cầu',
    'Chỉ đặt hàng vào ngày thứ Hai đầu tiên của mỗi tháng',
    'Số lượng đặt hàng luôn gấp đôi số lượng tồn kho khả dụng'
  ], exp: 'Quy tắc L4L đặt hàng chính xác số lượng cần cho kỳ đó, tối thiểu hóa chi phí lưu kho nhưng có thể phát sinh chi phí thiết lập máy/đặt hàng cao.' },
  { ch: 6, lvl: 'Vận dụng cao', q: 'Yếu tố quan trọng hàng đầu quyết định sự thành bại khi triển khai dự án ERP tại doanh nghiệp sản xuất là gì?', opts: [
    'Độ chính xác của dữ liệu danh mục (BOM, tồn kho >= 95%), sự cam kết của lãnh đạo cấp cao và quản trị sự thay đổi văn hóa tổ chức',
    'Chọn phần mềm có giá thành đắt nhất trên thị trường',
    'Thay thế toàn bộ đội ngũ nhân sự cũ bằng sinh viên mới tốt nghiệp',
    'Ngắt toàn bộ kết nối mạng Internet để bảo mật thông tin tuyệt đối'
  ], exp: 'Hệ thống ERP hoạt động theo nguyên lý "Garbage in, Garbage out". Dữ liệu sai lệch sẽ làm sụp đổ toàn bộ kế hoạch; do đó độ chính xác dữ liệu và quản trị con người là yếu tố sống còn.' },

  // CHƯƠNG 7: QUẢN TRỊ HÀNG TỒN KHO (INVENTORY MANAGEMENT) (10 câu)
  { ch: 7, lvl: 'Nhận biết', q: 'Hàng tồn kho trong doanh nghiệp sản xuất thường tồn tại dưới 4 hình thái chính nào?', opts: [
    'Nguyên vật liệu thô, Bán thành phẩm dở dang (WIP), Phụ tùng bảo dưỡng sửa chữa (MRO), và Thành phẩm',
    'Tiền mặt, Cổ phiếu, Trái phiếu, và Bất động sản đầu tư',
    'Máy tính để bàn, Xe ô tô đưa đón, Bàn ghế giám đốc, và Điều hòa',
    'Hóa đơn đỏ, Phiếu chi tiền mặt, Giấy biên nhận, và Sổ phụ ngân hàng'
  ], exp: '4 dạng tồn kho vật lý: Raw materials (nguyên liệu), Work-in-process (sản phẩm dở dang), Maintenance/Repair/Operating (MRO), và Finished goods (thành phẩm).' },
  { ch: 7, lvl: 'Nhận biết', q: 'Mô hình Lượng đặt hàng kinh tế cơ bản (EOQ - Economic Order Quantity) nhằm mục tiêu tìm ra quy mô đơn hàng tối ưu để:', opts: [
    'Tối thiểu hóa tổng chi phí hàng tồn kho (gồm tổng chi phí đặt hàng và tổng chi phí lưu kho)',
    'Tối đa hóa số lượng hàng hóa được xếp chặt kín trong kho',
    'Triệt tiêu hoàn toàn chi phí mua hàng từ nhà sản xuất',
    'Tối thiểu hóa số lượng hóa đơn phải in ra giấy'
  ], exp: 'Mô hình EOQ cân bằng đánh đổi giữa Chi phí đặt hàng (giảm khi quy mô lô tăng) và Chi phí lưu kho (tăng khi quy mô lô tăng) để tối thiểu tổng chi phí.' },
  { ch: 7, lvl: 'Thông hiểu', q: 'Nguyên lý Phân tích hàng tồn kho ABC dựa trên quy luật nào?', opts: [
    'Quy luật Pareto (80/20): Nhóm A chiếm khoảng 15% chủng loại nhưng chiếm 70-80% tổng giá trị tiền tệ',
    'Bảng chữ cái tiếng Anh sắp xếp từ ký tự A đến Z theo tên mặt hàng',
    'Phân loại theo màu sắc của tem nhãn dán trên thùng carton',
    'Xếp hạng theo cân nặng vật lý của từng kiện hàng'
  ], exp: 'Phân tích ABC tập trung kiểm soát chặt chẽ nhóm A (giá trị cao, số lượng ít) để tối ưu hóa nguồn vốn lưu động của doanh nghiệp.' },
  { ch: 7, lvl: 'Thông hiểu', q: 'Công thức tính quy mô đặt hàng tối ưu EOQ là gì (với D: Nhu cầu năm, S: Chi phí mỗi lần đặt hàng, H: Chi phí lưu giữ 1 đơn vị/năm)?', opts: [
    'Q* = Căn bậc hai của (2 * D * S / H)',
    'Q* = (D * S) / (2 * H)',
    'Q* = Căn bậc hai của (D * H / 2 * S)',
    'Q* = 2 * D * S * H'
  ], exp: 'Công thức kinh điển EOQ: Q* = sqrt(2DS / H).' },
  { ch: 7, lvl: 'Vận dụng', q: 'Nhu cầu hàng năm D = 1.000 sản phẩm, Chi phí mỗi lần đặt hàng S = 50.000 đồng, Chi phí lưu kho H = 25.000 đồng/sản phẩm/năm. Lượng đặt hàng kinh tế Q* là:', opts: [
    '63 sản phẩm (xấp xỉ sqrt(4.000))',
    '200 sản phẩm',
    '100 sản phẩm',
    '40 sản phẩm'
  ], exp: 'Q* = sqrt((2 * 1000 * 50000) / 25000) = sqrt(100.000.000 / 25.000) = sqrt(4.000) xấp xỉ 63,25 => 63 sản phẩm.' },
  { ch: 7, lvl: 'Vận dụng', q: 'Điểm đặt hàng lại (ROP - Reorder Point) trong điều kiện nhu cầu và thời gian giao hàng đã biết chắc chắn được tính bằng:', opts: [
    'ROP = d * L (Nhu cầu bình quân mỗi ngày nhân với Thời gian giao hàng tính bằng ngày)',
    'ROP = d / L (Nhu cầu mỗi ngày chia cho Thời gian giao hàng)',
    'ROP = EOQ + L',
    'ROP = Tổng lượng hàng bán được trong năm chia cho 365'
  ], exp: 'ROP là mức tồn kho mà khi lượng hàng giảm xuống chạm mức đó, doanh nghiệp phải phát lệnh đặt hàng mới ngay để hàng về vừa kịp lúc hết hàng.' },
  { ch: 7, lvl: 'Thông hiểu', q: 'Mục đích chính của việc duy trì Tồn kho an toàn (Safety Stock - SS) là gì?', opts: [
    'Phòng ngừa rủi ro đứt gãy nguồn cung do nhu cầu thị trường tăng đột biến hoặc nhà cung ứng giao hàng trễ hạn',
    'Tăng diện tích chiếm dụng kho bãi để ngăn đối thủ thuê kho',
    'Giúp doanh nghiệp che giấu các khoản lỗ lũy kế trên sổ sách',
    'Dùng để thưởng cho nhân viên vào các dịp lễ tết'
  ], exp: 'Safety stock là lớp đệm bảo hiểm bảo vệ doanh nghiệp trước sự bất định của nhu cầu và độ trễ giao hàng (Lead time variation).' },
  { ch: 7, lvl: 'Thông hiểu', q: 'Mô hình Lô sản xuất kinh tế (POQ / EPQ - Production Order Quantity) khác với mô hình EOQ ở giả định cốt lõi nào?', opts: [
    'Hàng được sản xuất và nhập kho dần dần theo tốc độ sản xuất p thay vì được giao toàn bộ một lần ngay tức thì',
    'Doanh nghiệp không phải tốn bất kỳ chi phí chuẩn bị máy móc nào',
    'Nhu cầu sản phẩm luôn bằng 0',
    'Sản phẩm không bao giờ bị hao mòn trong quá trình lưu trữ'
  ], exp: 'EPQ áp dụng khi doanh nghiệp tự sản xuất và xuất kho đồng thời, mức tồn kho tối đa thấp hơn EOQ do hàng vừa sản xuất vừa được tiêu thụ.' },
  { ch: 7, lvl: 'Vận dụng', q: 'Nhu cầu bình quân d = 20 đơn vị/ngày, Lead time L = 5 ngày, Tồn kho an toàn SS = 30 đơn vị. Điểm đặt hàng lại ROP là bao nhiêu?', opts: [
    '130 đơn vị',
    '100 đơn vị',
    '70 đơn vị',
    '150 đơn vị'
  ], exp: 'ROP = (d * L) + SS = (20 * 5) + 30 = 100 + 30 = 130 đơn vị.' },
  { ch: 7, lvl: 'Vận dụng cao', q: 'Mô hình Hàng hóa một thời kỳ (Single-period / Newsboy Model) giải quyết bài toán tồn kho cho loại sản phẩm nào?', opts: [
    'Sản phẩm có tính mùa vụ cao hoặc dễ phân hủy (như báo hàng ngày, hoa tươi, thực phẩm tươi sống, áo thời trang theo sự kiện)',
    'Thép cuộn xây dựng và xi măng công nghiệp lưu kho 5 năm',
    'Phụ tùng thay thế của động cơ phản lực máy bay thương mại',
    'Vàng miếng tích trữ phòng ngừa rủi ro tỷ giá'
  ], exp: 'Mô hình Newsboy tối ưu hóa sự đánh đổi giữa chi phí tồn thừa (Cost of overage) và chi phí thiếu hụt (Cost of underage) cho các sản phẩm có chu kỳ sống cực ngắn.' },

  // CHƯƠNG 8: ĐIỀU ĐỘ VÀ KIỂM SOÁT TIẾN ĐỘ SẢN XUẤT (10 câu)
  { ch: 8, lvl: 'Nhận biết', q: 'Điều độ sản xuất (Operations Scheduling) là hoạt động nhằm giải quyết vấn đề cốt lõi nào?', opts: [
    'Phân bổ công việc cụ thể cho từng máy móc, thiết bị và nhân công theo từng mốc thời gian chi tiết',
    'Lập kế hoạch doanh thu năm cho hội đồng quản trị',
    'Tuyển dụng thêm 500 công nhân phục vụ cho nhà máy mới',
    'Ký kết hợp đồng tín dụng hạn mức với ngân hàng'
  ], exp: 'Điều độ là khâu tác nghiệp ngắn hạn cuối cùng, biến lịch trình sản xuất tổng thể thành các lệnh sản xuất cụ thể trên từng máy theo từng giờ.' },
  { ch: 8, lvl: 'Nhận biết', q: 'Biểu đồ Gantt (Gantt Chart) trong điều độ sản xuất được sử dụng phổ biến nhằm mục đích gì?', opts: [
    'Biểu diễn trực quan tiến độ thực hiện các công việc và mức độ tải của máy móc theo trục thời gian',
    'Tính toán chính xác thuế giá trị gia tăng phải nộp hàng tháng',
    'Vẽ sơ đồ cơ cấu tổ chức nhân sự của công ty mẹ',
    'Đo lường điện năng tiêu thụ của dây chuyền ép nhựa'
  ], exp: 'Gantt chart hiển thị các thanh công việc theo trục thời gian thực, giúp nhà quản trị theo dõi tiến độ tải máy và phát hiện chậm trễ tức thì.' },
  { ch: 8, lvl: 'Thông hiểu', q: 'Quy tắc ưu tiên thứ tự gia công FCFS (First Come, First Served) có nghĩa là:', opts: [
    'Công việc nào đến xưởng trước sẽ được đưa vào máy gia công trước',
    'Công việc nào có thời gian gia công ngắn nhất sẽ được làm trước',
    'Công việc nào có hạn giao hàng sớm nhất sẽ được ưu tiên làm trước',
    'Khách hàng nào quen biết thân thiết với giám đốc sẽ được ưu tiên làm trước'
  ], exp: 'FCFS xử lý công việc tuần tự theo thứ tự tiếp nhận, thường được khách hàng coi là công bằng nhưng không tối ưu về thời gian trễ.' },
  { ch: 8, lvl: 'Thông hiểu', q: 'Quy tắc ưu tiên SPT (Shortest Processing Time) có ưu điểm vượt trội nào?', opts: [
    'Tối thiểu hóa thời gian dòng chảy trung bình (Flow time) và giảm tối đa số lượng công việc dở dang trong hệ thống',
    'Đảm bảo không bao giờ có công việc nào bị trễ hạn giao hàng',
    'Rất công bằng đối với các đơn hàng có khối lượng gia công cực lớn',
    'Luôn tối đa hóa doanh thu của xưởng sản xuất'
  ], exp: 'SPT tối ưu hóa dòng chảy công việc nhanh nhất, giải phóng máy móc nhanh và hạ thấp mức WIP trong phân xưởng.' },
  { ch: 8, lvl: 'Thông hiểu', q: 'Quy tắc EDD (Earliest Due Date) thường là lựa chọn tối ưu khi mục tiêu hàng đầu của nhà quản trị là:', opts: [
    'Tối thiểu hóa độ trễ hạn tối đa của các đơn hàng (Minimizing maximum lateness)',
    'Tối đa hóa thời gian nhàn rỗi của máy móc thiết bị',
    'Tối thiểu hóa số lượng công nhân vận hành trong ca',
    'Tối đa hóa chi phí lưu kho của xưởng'
  ], exp: 'Quy tắc EDD ưu tiên đơn hàng có hạn giao hàng gần nhất, giúp giảm thiểu số đơn hàng giao trễ cho khách hàng.' },
  { ch: 8, lvl: 'Vận dụng', q: 'Quy tắc Johnson (Johnson\'s Rule) được thiết kế đặc thù để tối ưu hóa thứ tự gia công cho bài toán nào?', opts: [
    'Điều độ n công việc đi tuần tự qua 2 máy móc/trung tâm làm việc nhằm tối thiểu hóa tổng thời gian hoàn thành (Makespan)',
    'Điều độ 1 công việc duy nhất trên 100 máy móc song song',
    'Tính toán lương sản phẩm cho công nhân làm việc theo tổ nhóm',
    'Xếp lịch phỏng vấn tuyển dụng ứng viên cho phòng kinh doanh'
  ], exp: 'Quy tắc Johnson tìm thứ tự gia công tối ưu cho n công việc qua 2 máy (M1 -> M2), triệt tiêu thời gian chờ nhàn rỗi và cực tiểu hóa Makespan.' },
  { ch: 8, lvl: 'Vận dụng', q: 'Tỷ số tới hạn (Critical Ratio - CR) được tính bằng: (Thời hạn còn lại đến ngày giao) / (Thời gian gia công còn lại). Nếu CR < 1, điều đó báo hiệu:', opts: [
    'Công việc đang bị chậm tiến độ nghiêm trọng và chắc chắn sẽ trễ hạn nếu không được đẩy nhanh can thiệp',
    'Công việc đang hoàn thành trước hạn rất xa và có nhiều thời gian dự trữ',
    'Công việc đã hoàn thành 100% và đang chờ xuất xưởng',
    'Công việc bị hủy bỏ do khách hàng từ chối nhận'
  ], exp: 'CR < 1 chứng tỏ thời gian gia công cần thiết lớn hơn thời gian còn lại đến hạn chót; đơn hàng này đang trong tình trạng báo động khẩn cấp.' },
  { ch: 8, lvl: 'Thông hiểu', q: 'Điều độ xuôi (Forward Scheduling) khác với Điều độ ngược (Backward Scheduling) như thế nào?', opts: [
    'Điều độ xuôi bắt đầu lịch trình ngay khi nhận được đơn hàng; Điều độ ngược bắt đầu từ thời hạn giao hàng tính ngược lại',
    'Điều độ xuôi chỉ làm việc ban ngày; Điều độ ngược chỉ làm việc ca đêm',
    'Điều độ xuôi cho phép máy móc chạy lùi lại phía sau',
    'Hai phương pháp này hoàn toàn giống nhau không có điểm khác biệt'
  ], exp: 'Forward scheduling lập kế hoạch tiến từ thời điểm hiện tại; Backward scheduling đi ngược từ ngày khách hàng yêu cầu giao để xác định ngày bắt đầu muộn nhất.' },
  { ch: 8, lvl: 'Thông hiểu', q: 'Hiện tượng "Nút thắt cổ chai" (Bottleneck) trong dây chuyền sản xuất được định nghĩa là gì?', opts: [
    'Công đoạn có năng lực sản xuất thấp nhất và quy định tốc độ đầu ra của toàn bộ hệ thống',
    'Điểm giao nhau giữa đường ống dẫn nước và dây điện cao thế',
    'Khu vực tập trung rác thải công nghiệp của nhà máy',
    'Nơi đặt máy chấm công bằng vân tay của công nhân'
  ], exp: 'Theo Lý thuyết điểm hạn chế (Theory of Constraints - TOC), công đoạn nghẽn cổ chai giới hạn thông lượng (throughput) của toàn bộ nhà máy.' },
  { ch: 8, lvl: 'Vận dụng cao', q: 'Theo nguyên lý của Lý thuyết các điểm hạn chế (Theory of Constraints - Goldratt), để tăng sản lượng của toàn bộ hệ thống, nhà quản lý phải tập trung hành động vào đâu?', opts: [
    'Tập trung khai thác tối đa và nâng cao năng lực của chính trạm thắt cổ chai (Exploit the bottleneck)',
    'Tăng tốc độ làm việc của các trạm không bị nghẽn lên gấp đôi',
    'Cho trạm nghẽn cổ chai ngừng hoạt động để tiết kiệm năng lượng',
    'Chuyển toàn bộ công nhân của trạm thắt sang làm công việc quét dọn'
  ], exp: 'Một giờ lãng phí tại trạm nghẽn là một giờ mất đi của toàn bộ hệ thống. Muốn tăng năng lực tổng thể bắt buộc phải giải phóng và hỗ trợ trạm nghẽn.' },

  // CHƯƠNG 9: QUẢN LÝ CHẤT LƯỢNG TOÀN DIỆN (TQM) VÀ SIX SIGMA (10 câu)
  { ch: 9, lvl: 'Nhận biết', q: 'Quản lý chất lượng toàn diện (TQM - Total Quality Management) nhấn mạnh triết lý cốt lõi nào?', opts: [
    'Chất lượng là trách nhiệm của toàn bộ tổ chức, hướng tới sự thỏa mãn của khách hàng và cải tiến liên tục',
    'Chất lượng chỉ là trách nhiệm duy nhất của các nhân viên phòng KCS / QC',
    'Chỉ cần kiểm tra loại bỏ phế phẩm ở khâu đóng gói cuối cùng là đủ',
    'Chất lượng tỷ lệ thuận với số lượng văn bản xử phạt công nhân'
  ], exp: 'TQM bao trùm toàn bộ tổ chức, từ nhà cung ứng đến khách hàng, với 3 trụ cột: Định hướng khách hàng, Cải tiến liên tục (Kaizen), và Trao quyền cho nhân viên.' },
  { ch: 9, lvl: 'Nhận biết', q: 'Chu trình PDCA kinh điển của W. Edwards Deming bao gồm 4 bước liên hoàn nào?', opts: [
    'Kế hoạch (Plan) -> Thực hiện (Do) -> Kiểm tra (Check) -> Hành động / Chuẩn hóa (Act)',
    'Mua hàng (Purchase) -> Phân phối (Deliver) -> Thu tiền (Cash) -> Kiểm toán (Audit)',
    'Thiết kế (Prepare) -> Chạy thử (Drive) -> Sửa chữa (Correct) -> Bỏ qua (Avoid)',
    'Tuyển dụng (People) -> Giao việc (Delegate) -> Kiểm soát (Control) -> Thưởng phạt (Award)'
  ], exp: 'Chu trình Deming PDCA là nền tảng của quản trị cải tiến liên tục trong TQM và hệ thống tiêu chuẩn ISO 9001.' },
  { ch: 9, lvl: 'Thông hiểu', q: 'Chi phí chất lượng (Cost of Quality - COQ) được cấu thành từ 4 nhóm chi phí nào?', opts: [
    'Chi phí phòng ngừa, Chi phí đánh giá, Chi phí sai hỏng nội bộ, và Chi phí sai hỏng bên ngoài',
    'Chi phí tiền lương, Chi phí thuê nhà xưởng, Tiền điện, và Tiền nước',
    'Chi phí quảng cáo, Khuyến mãi, Hoa hồng môi giới, và Tiếp khách',
    'Tiền phạt vi phạm giao thông, Lệ phí cầu đường, và Phí kiểm định xe'
  ], exp: 'COQ gồm: Prevention (ngăn ngừa), Appraisal (đo lường đánh giá), Internal failure (phế phẩm trong xưởng), External failure (bảo hành, đền bù khách hàng).' },
  { ch: 9, lvl: 'Thông hiểu', q: 'Trong 4 nhóm chi phí chất lượng, nhóm chi phí nào gây thiệt hại tài chính và uy tín nặng nề nhất cho doanh nghiệp?', opts: [
    'Chi phí sai hỏng bên ngoài (External failure costs như thu hồi sản phẩm, kiện tụng, mất khách hàng)',
    'Chi phí phòng ngừa đầu tư cho đào tạo công nhân',
    'Chi phí kiểm định mua sắm máy đo lường chất lượng',
    'Chi phí phế phẩm tái chế ngay tại xưởng gia công'
  ], exp: 'Sai hỏng bên ngoài (lọt đến tay người tiêu dùng) phá hủy danh tiếng thương hiệu, phát sinh án phạt pháp lý và chi phí thu hồi sản phẩm khổng lồ.' },
  { ch: 9, lvl: 'Nhận biết', q: 'Hệ thống Six Sigma (6 Sigma) đặt mục tiêu mức độ sai lỗi tối đa trong sản xuất là bao nhiêu?', opts: [
    'Không quá 3,4 lỗi trên 1 triệu cơ hội (3.4 DPMO - Defects Per Million Opportunities)',
    'Không quá 3,4% trên tổng sản lượng sản xuất ra',
    'Không quá 34 sản phẩm hỏng trên 1.000 sản phẩm',
    'Chính xác 0% lỗi tuyệt đối trong mọi trường hợp'
  ], exp: 'Đẳng cấp chất lượng 6 Sigma tương ứng với 99.99966% sản phẩm hoàn hảo, chỉ cho phép tối đa 3,4 lỗi trên mỗi một triệu cơ hội xuất hiện lỗi.' },
  { ch: 9, lvl: 'Thông hiểu', q: 'Quy trình cải tiến tiêu chuẩn 5 bước của phương pháp luận Six Sigma viết tắt là gì?', opts: [
    'DMAIC (Define - Measure - Analyze - Improve - Control)',
    'SWOT (Strengths - Weaknesses - Opportunities - Threats)',
    'SMART (Specific - Measurable - Achievable - Relevant - Time-bound)',
    'PESTEL (Political - Economic - Social - Tech - Environment - Legal)'
  ], exp: 'Quy trình DMAIC: Xác định vấn đề -> Đo lường hiện trạng -> Phân tích nguyên nhân gốc rễ -> Cải tiến giải pháp -> Kiểm soát duy trì thành quả.' },
  { ch: 9, lvl: 'Thông hiểu', q: 'Biểu đồ nhân quả (Ishikawa / Fishbone Diagram / Xương cá) được dùng để:', opts: [
    'Nhận diện và phân loại có hệ thống các nguyên nhân gốc rễ tiềm tàng dẫn đến một sự cố chất lượng',
    'Tính toán tỷ lệ phần trăm đóng góp doanh thu của các sản phẩm',
    'Theo dõi sự biến động của giá cổ phiếu công ty trên sàn',
    'Lập lịch trực nhật cho các tổ sản xuất'
  ], exp: 'Biểu đồ xương cá nhóm các nguyên nhân theo 6M (Man, Machine, Material, Method, Measurement, Mother Nature) để tìm căn nguyên lỗi.' },
  { ch: 9, lvl: 'Thông hiểu', q: 'Biểu đồ Pareto trong quản lý chất lượng giúp nhà quản lý:', opts: [
    'Tách biệt "một số ít nguyên nhân trọng yếu" gây ra phần lớn sai lỗi khỏi "nhiều nguyên nhân thứ yếu" (nguyên lý 80/20)',
    'Vẽ sơ đồ bố trí hệ thống chữa cháy tự động trong phân xưởng',
    'Xác định công thức hóa học của các hợp chất cao phân tử',
    'Đo lường mức độ hài lòng về bữa ăn ca của người lao động'
  ], exp: 'Biểu đồ Pareto kết hợp đồ thị cột (tần suất lỗi) và đường lũy kế để ưu tiên giải quyết 20% nguyên nhân gây ra 80% khuyết tật.' },
  { ch: 9, lvl: 'Thông hiểu', q: 'Cơ chế Poka-Yoke (Mistake-Proofing / Chống sai lỗi) trong sản xuất tinh gọn (Lean) có nghĩa là:', opts: [
    'Thiết kế thiết bị hoặc quy trình sao cho công nhân không thể mắc lỗi ngớ ngẩn (hoặc phát hiện dừng máy ngay lập tức nếu có lỗi)',
    'Phạt trừ lương gấp ba lần nếu công nhân làm rơi dụng cụ làm việc',
    'Yêu cầu công nhân phải đọc thuộc lòng quy trình trước mỗi ca làm',
    'Lắp đặt camera giám sát 24/7 trên từng vị trí thao tác'
  ], exp: 'Poka-Yoke (ví dụ đầu cắm USB không cắm ngược được, cảm biến cửa máy giặt đóng mới quay) ngăn chặn sai sót con người ngay từ thiết kế cơ khí.' },
  { ch: 9, lvl: 'Vận dụng cao', q: 'Biểu đồ kiểm soát quá trình bằng kỹ thuật thống kê (SPC - Statistical Process Control Chart) phân biệt hai loại biến động nào?', opts: [
    'Biến động ngẫu nhiên thông thường (Common causes) và Biến động có nguyên nhân đặc biệt cần can thiệp (Special causes)',
    'Biến động giá nguyên liệu và Biến động lãi suất vay ngân hàng',
    'Biến động thời tiết mùa mưa và Biến động thời tiết mùa khô',
    'Biến động số lượng nhân viên nam và nhân viên nữ'
  ], exp: 'SPC dùng các đường giới hạn UCL/LCL để giám sát quá trình: biến động ngẫu nhiên là nội tại của hệ thống, chỉ can thiệp khi xuất hiện nguyên nhân đặc biệt làm điểm rơi ra ngoài biên.' }
];

console.log(`Operations Management: Loaded ${raw.length} raw questions.`);
const questions = buildQuestions(meta, raw);
saveSubjectQuestions('operations-management', questions);
