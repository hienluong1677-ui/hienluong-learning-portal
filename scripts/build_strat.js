import fs from 'fs';
import { buildQuestions, saveSubjectQuestions } from './question_helper.js';

const subjects = JSON.parse(fs.readFileSync('src/data/subjects.json', 'utf8'));
const meta = { ...subjects.find(s => s.id === 'strategic-management'), prefix: 'strat' };

// 90 unique questions (10 per chapter x 9 chapters)
const raw = [
  // CHƯƠNG 1 (10 câu)
  { ch: 1, lvl: 'Nhận biết', q: 'Quy trình quản trị chiến lược chuẩn mực bao gồm ba giai đoạn liên hoàn nào sau đây?', opts: [
    'Hoạch định chiến lược, Thực thi chiến lược và Đánh giá kiểm soát chiến lược',
    'Nghiên cứu thị trường, Quảng cáo bán hàng và Quyết toán thuế',
    'Tuyển dụng nhân sự, Đào tạo nội bộ và Thanh lý tài sản',
    'Dự báo doanh thu, Lập sổ kế toán và Chia cổ tức'
  ], exp: 'Quản trị chiến lược gồm 3 giai đoạn nối tiếp và phản hồi liên tục: Hoạch định (Formulation), Thực thi (Implementation) và Đánh giá (Evaluation).' },
  { ch: 1, lvl: 'Nhận biết', q: 'Tuyên bố Tầm nhìn (Vision Statement) của một doanh nghiệp trả lời câu hỏi cốt lõi nào?', opts: [
    'Chúng ta muốn trở thành tổ chức như thế nào trong tương lai dài hạn?',
    'Lĩnh vực kinh doanh và khách hàng hiện tại của chúng ta là gì?',
    'Ngân sách chi tiêu quý tới của từng phòng ban là bao nhiêu?',
    'Mức lương thưởng cuối năm của nhân viên được tính theo công thức nào?'
  ], exp: 'Tầm nhìn định hướng khát vọng dài hạn trong tương lai, còn sứ mệnh trả lời lĩnh vực kinh doanh và lý do tồn tại hiện tại.' },
  { ch: 1, lvl: 'Thông hiểu', q: 'Điểm khác biệt cốt lõi giữa Chiến lược cấp công ty (Corporate Strategy) và Chiến lược cấp đơn vị kinh doanh (Business Strategy) là gì?', opts: [
    'Cấp công ty quyết định nên kinh doanh trong những ngành nào; cấp kinh doanh quyết định cách cạnh tranh thắng lợi trong từng ngành cụ thể',
    'Cấp công ty chỉ lập kế hoạch ngắn hạn dưới 1 năm; cấp kinh doanh lập kế hoạch 10 năm',
    'Cấp công ty do trưởng phòng marketing soạn thảo; cấp kinh doanh do tổ trưởng sản xuất phê duyệt',
    'Hai cấp chiến lược này có nội dung và phạm vi hoàn toàn trùng khớp nhau'
  ], exp: 'Chiến lược cấp công ty xác định danh mục ngành kinh doanh và phân bổ nguồn lực giữa các SBU; chiến lược cấp kinh doanh tập trung tạo lợi thế cạnh tranh trong một ngành riêng biệt.' },
  { ch: 1, lvl: 'Nhận biết', q: 'Theo Fred R. David, một tuyên bố sứ mệnh toàn diện thường bao gồm bao nhiêu thành phần cơ bản?', opts: [
    '9 thành phần (khách hàng, sản phẩm, thị trường, công nghệ, sinh tồn, triết lý, bản sắc, cộng đồng, nhân viên)',
    '3 thành phần (doanh thu, lợi nhuận, cổ tức)',
    '5 thành phần (sản xuất, kho bãi, vận tải, bán lẻ, bảo hành)',
    '12 thành phần kỹ thuật tài chính'
  ], exp: 'Fred R. David đề xuất 9 thành phần chuẩn giúp tuyên bố sứ mệnh truyền tải trọn vẹn giá trị tới mọi bên liên quan.' },
  { ch: 1, lvl: 'Thông hiểu', q: 'Vì sao lợi thế cạnh tranh của một doanh nghiệp thường chỉ mang tính tạm thời chứ không vĩnh viễn?', opts: [
    'Vì đối thủ cạnh tranh liên tục học hỏi, sao chép hoặc phát minh công nghệ mới làm xói mòn lợi thế cũ',
    'Vì pháp luật giới hạn thời gian tồn tại lợi thế cạnh tranh tối đa 2 năm',
    'Vì khách hàng luôn ngừng mua sản phẩm khi doanh nghiệp có lợi thế',
    'Vì chi phí sản xuất luôn tự động tăng gấp đôi mỗi năm'
  ], exp: 'Môi trường cạnh tranh năng động khiến mọi lợi thế đều có nguy cơ bị bắt chước hoặc thay thế nếu doanh nghiệp ngừng đổi mới.' },
  { ch: 1, lvl: 'Thông hiểu', q: 'Đơn vị kinh doanh chiến lược (SBU - Strategic Business Unit) có đặc điểm nhận diện nào?', opts: [
    'Là một bộ phận hoặc dòng sản phẩm độc lập có thị trường, tập đối thủ cạnh tranh và kế hoạch chiến lược riêng biệt',
    'Là một phòng ban chức năng như phòng hành chính hoặc phòng bảo vệ',
    'Là danh sách các nhà cung cấp nguyên liệu bên ngoài doanh nghiệp',
    'Là khoản vay vốn lưu động ngắn hạn của công ty mẹ'
  ], exp: 'SBU là đơn vị hoạt động độc lập trong tập đoàn đa ngành, có thể hoạch định chiến lược cạnh tranh và hạch toán kết quả riêng.' },
  { ch: 1, lvl: 'Vận dụng', q: 'Một tập đoàn quyết định bán mảng bất động sản để tập trung 100% vốn vào lĩnh vực năng lượng tái tạo và công nghệ số. Quyết định này thuộc cấp chiến lược nào?', opts: [
    'Chiến lược cấp công ty (Corporate Strategy)',
    'Chiến lược cấp chức năng marketing',
    'Chiến lược tác nghiệp phân xưởng',
    'Chiến lược kiểm soát chất lượng sản phẩm'
  ], exp: 'Lựa chọn ngành nghề kinh doanh, thoái vốn và phân bổ nguồn lực giữa các lĩnh vực là nội dung cốt lõi của chiến lược cấp công ty.' },
  { ch: 1, lvl: 'Vận dụng', q: 'Chiến lược của phòng Marketing tung chiến dịch định vị thương hiệu cao cấp cho dòng sữa hạt hữu cơ thuộc cấp chiến lược nào?', opts: [
    'Chiến lược cấp chức năng hỗ trợ cho chiến lược khác biệt hóa cấp kinh doanh',
    'Chiến lược tích hợp dọc cấp công ty',
    'Chiến lược đa dạng hóa không liên quan',
    'Chiến lược thanh lý tài sản doanh nghiệp'
  ], exp: 'Kế hoạch hành động chuyên sâu của phòng Marketing là chiến lược cấp chức năng phục vụ thực thi chiến lược kinh doanh.' },
  { ch: 1, lvl: 'Vận dụng', q: 'Khi mục tiêu dài hạn của công ty là tăng thị phần từ 15% lên 25% trong 3 năm, vai trò của "Mục tiêu hàng năm" trong giai đoạn thực thi chiến lược là gì?', opts: [
    'Cụ thể hóa mục tiêu dài hạn thành chỉ tiêu định lượng từng năm làm cơ sở phân bổ ngân sách và đánh giá quản lý',
    'Thay thế hoàn toàn tầm nhìn và sứ mệnh của doanh nghiệp',
    'Loại bỏ nhu cầu giám sát kết quả hoạt động từng quý',
    'Chỉ dùng để báo cáo thuế cuối năm mà không gắn với phòng ban'
  ], exp: 'Mục tiêu hàng năm là cầu nối chuyển hóa chiến lược dài hạn thành hành động cụ thể hàng năm cho từng bộ phận.' },
  { ch: 1, lvl: 'Vận dụng cao', q: 'Nhiều doanh nghiệp có bản kế hoạch chiến lược rất bài bản nhưng vẫn thất bại trên thực tế. Theo nghiên cứu quản trị chiến lược, nguyên nhân phổ biến nhất nằm ở đâu?', opts: [
    'Khoảng cách ở khâu thực thi: thiếu gắn kết giữa chiến lược với cơ cấu tổ chức, nguồn lực, hệ thống KPI và văn hóa đội ngũ',
    'Bản tuyên bố tầm nhìn dài hơn 3 câu văn',
    'Doanh nghiệp dành quá ít tiền cho việc in ấn tài liệu chiến lược',
    'Sự tồn tại của quá ít cấp quản trị trung gian'
  ], exp: 'Thực thi chiến lược đòi hỏi kỷ luật vận hành, truyền thông rõ ràng, phân bổ đủ nguồn lực và cơ chế khen thưởng đồng bộ; hoạch định tốt mà thực thi rời rạc sẽ thất bại.' },

  // CHƯƠNG 2 (10 câu)
  { ch: 2, lvl: 'Nhận biết', q: 'Trong mô hình phân tích môi trường vĩ mô PESTEL, chữ cái "L" đại diện cho nhóm yếu tố nào?', opts: [
    'Pháp lý (Legal - luật lao động, luật cạnh tranh, tiêu chuẩn an toàn, bảo vệ dữ liệu)',
    'Lãnh đạo nội bộ (Leadership)',
    'Hậu cần kho vận (Logistics)',
    'Lòng trung thành khách hàng (Loyalty)'
  ], exp: 'PESTEL viết tắt của Political (Chính trị), Economic (Kinh tế), Social (Xã hội), Technological (Công nghệ), Environmental (Môi trường tự nhiên) và Legal (Pháp lý).' },
  { ch: 2, lvl: 'Nhận biết', q: 'Yếu tố nào sau đây KHÔNG thuộc môi trường vĩ mô PESTEL?', opts: [
    'Áp lực ép giá từ các nhà cung cấp nguyên liệu chính của doanh nghiệp',
    'Biến động tỷ giá hối đoái và lãi suất cho vay của hệ thống ngân hàng',
    'Xu hướng già hóa dân số và lối sống tiêu dùng xanh',
    'Chính sách thuế xuất nhập khẩu và hiệp định thương mại tự do'
  ], exp: 'Quyền lực thương lượng của nhà cung ứng thuộc môi trường ngành (5 lực lượng Porter), không thuộc môi trường vĩ mô PESTEL.' },
  { ch: 2, lvl: 'Thông hiểu', q: 'Trong Ma trận đánh giá các yếu tố bên ngoài (EFE), tổng trọng số của tất cả các cơ hội và thách thức phải đáp ứng yêu cầu nào?', opts: [
    'Luôn bằng đúng 1,0 (hay 100%)',
    'Bằng 4,0 tương ứng thang điểm đánh giá',
    'Bằng số lượng yếu tố liệt kê trong bảng',
    'Lớn hơn 2,5 để chứng tỏ doanh nghiệp mạnh'
  ], exp: 'Trọng số trong ma trận EFE biểu thị tỷ trọng tầm quan trọng tương đối của từng yếu tố đối với ngành, tổng luôn bằng 1,0.' },
  { ch: 2, lvl: 'Thông hiểu', q: 'Trong Ma trận EFE, điểm phản ứng từ 1 đến 4 của từng dòng yếu tố biểu thị điều gì?', opts: [
    'Mức độ hiệu quả trong chiến lược phản ứng hiện tại của riêng doanh nghiệp trước cơ hội hoặc thách thức đó',
    'Mức độ tăng trưởng trung bình của toàn nền kinh tế quốc dân',
    'Xác suất xảy ra của biến cố trong 10 năm tới',
    'Tỷ trọng đóng góp doanh thu của sản phẩm chủ lực'
  ], exp: 'Trọng số đánh giá tầm quan trọng với NGÀNH, còn điểm 1 đến 4 đánh giá năng lực phản ứng của DOANH NGHIỆP (4 = rất tốt, 3 = trên trung bình, 2 = trung bình, 1 = kém).' },
  { ch: 2, lvl: 'Nhận biết', q: 'Mức tổng điểm có trọng số trung bình của Ma trận EFE (và IFE) là bao nhiêu?', opts: [
    '2,50 điểm trên thang từ 1,0 đến 4,0',
    '5,00 điểm trên thang 10',
    '1,00 điểm',
    '3,50 điểm'
  ], exp: 'Thang điểm từ 1 đến 4 có mức trung bình toán học là 2,50; điểm trên 2,5 cho thấy doanh nghiệp đang phản ứng tốt hơn mức trung bình.' },
  { ch: 2, lvl: 'Thông hiểu', q: 'Cơ chế điều chỉnh biên giới carbon (CBAM) của Liên minh châu Âu tác động tới doanh nghiệp xuất khẩu thép và dệt may Việt Nam thuộc nhóm yếu tố nào của PESTEL?', opts: [
    'Nhóm Môi trường tự nhiên và Pháp lý thương mại quốc tế',
    'Nhóm Nhân khẩu học xã hội',
    'Nhóm Văn hóa tổ chức nội bộ',
    'Nhóm Sức mạnh tài chính doanh nghiệp'
  ], exp: 'CBAM là quy định pháp lý gắn liền với tiêu chuẩn giảm phát thải khí nhà kính và bảo vệ môi trường.' },
  { ch: 2, lvl: 'Vận dụng', q: 'Lạm phát tăng cao khiến lãi suất vay vốn tăng mạnh và thu nhập khả dụng thực tế của người dân giảm. Đây là tác động trực tiếp từ nhóm yếu tố nào và gợi mở phản ứng chiến lược nào?', opts: [
    'Yếu tố Kinh tế; doanh nghiệp nên tối ưu cấu trúc nợ vay, kiểm soát dòng tiền và bổ sung dòng sản phẩm tối ưu chi phí',
    'Yếu tố Công nghệ; doanh nghiệp nên tăng giá bán gấp đôi ngay lập tức',
    'Yếu tố Tự nhiên; doanh nghiệp nên thay đổi nhận diện logo thương hiệu',
    'Yếu tố Xã hội; doanh nghiệp nên ngừng toàn bộ hoạt động bán hàng'
  ], exp: 'Lạm phát và lãi suất thuộc nhóm Kinh tế; phản ứng quản trị phù hợp là kiểm soát đòn bẩy tài chính, tối ưu chi phí và điều chỉnh cơ cấu sản phẩm phù hợp sức mua.' },
  { ch: 2, lvl: 'Vận dụng', q: 'Một công ty lập Ma trận EFE đạt tổng điểm có trọng số là 1,85. Kết luận chiến lược chính xác nhất từ con số này là gì?', opts: [
    'Chiến lược hiện tại của công ty chưa tận dụng tốt các cơ hội và còn yếu trong việc phòng tránh các thách thức từ môi trường bên ngoài',
    'Công ty đang dẫn đầu tuyệt đối toàn ngành về khả năng thích ứng vĩ mô',
    'Môi trường vĩ mô hoàn toàn không có bất kỳ cơ hội kinh doanh nào',
    'Công ty bắt buộc phải giải thể ngay trong năm hiện tại'
  ], exp: 'Điểm 1,85 thấp hơn đáng kể so với ngưỡng trung bình 2,50, cho thấy khả năng nắm bắt cơ hội và hóa giải thách thức đang yếu.' },
  { ch: 2, lvl: 'Vận dụng', q: 'Sự bùng nổ của trí tuệ nhân tạo tạo sinh (Generative AI) tác động thế nào đến các công ty dịch vụ nội dung và lập trình phần mềm dưới góc độ phân tích PESTEL?', opts: [
    'Thuộc yếu tố Công nghệ, vừa là cơ hội nâng cao năng suất mạnh mẽ vừa là thách thức đào thải các mô hình gia công đơn giản',
    'Thuộc yếu tố Chính trị và chỉ ảnh hưởng đến cơ quan nhà nước',
    'Chỉ tạo ra thách thức mà không mang lại bất kỳ cơ hội nào',
    'Không ảnh hưởng đến chuỗi giá trị ngành dịch vụ'
  ], exp: 'Một xu hướng vĩ mô lớn như AI thường mang tính hai mặt: mở ra cơ hội bứt phá năng suất cho doanh nghiệp chủ động ứng dụng và đe dọa đơn vị chậm đổi mới.' },
  { ch: 2, lvl: 'Vận dụng cao', q: 'Khi xây dựng Ma trận EFE, lỗi phương pháp nào sau đây thường làm sai lệch hoàn toàn kết quả phân tích chiến lược?', opts: [
    'Liệt kê yếu tố quá chung chung không định lượng được, nhầm lẫn điểm mạnh nội bộ thành cơ hội bên ngoài và gán trọng số cảm tính',
    'Sử dụng từ 12 đến 18 yếu tố cơ hội và thách thức trọng yếu',
    'Gán tổng trọng số của tất cả các yếu tố bằng đúng 1,0',
    'Tham khảo số liệu thống kê vĩ mô và báo cáo ngành cập nhật'
  ], exp: 'Nhầm lẫn giữa yếu tố nội bộ (điểm mạnh) và yếu tố bên ngoài (cơ hội) hoặc diễn đạt mơ hồ là sai sót phổ biến nhất khi lập EFE.' },

  // CHƯƠNG 3 (10 câu)
  { ch: 3, lvl: 'Nhận biết', q: 'Mô hình 5 lực lượng cạnh tranh (Five Forces) do học giả chiến lược nào đề xuất?', opts: [
    'Michael E. Porter',
    'Frederick W. Taylor',
    'Abraham Maslow',
    'W. Edwards Deming'
  ], exp: 'Michael E. Porter công bố mô hình 5 lực lượng cạnh tranh trong tác phẩm kinh điển Competitive Strategy năm 1980.' },
  { ch: 3, lvl: 'Nhận biết', q: 'Lực lượng nào sau đây KHÔNG nằm trong 5 lực lượng cạnh tranh của Michael Porter?', opts: [
    'Tỷ lệ lạm phát và tăng trưởng GDP quốc gia',
    'Cạnh tranh giữa các đối thủ hiện có trong ngành',
    'Nguy cơ từ các đối thủ tiềm năng mới gia nhập',
    'Quyền lực thương lượng của khách hàng và nhà cung ứng'
  ], exp: 'Lạm phát và GDP thuộc môi trường vĩ mô PESTEL; 5 lực lượng Porter gồm đối thủ hiện tại, người mới gia nhập, sản phẩm thay thế, khách hàng và nhà cung ứng.' },
  { ch: 3, lvl: 'Thông hiểu', q: 'Khi rào cản gia nhập ngành rất cao (đòi hỏi vốn khổng lồ, bằng sáng chế độc quyền, tính kinh tế theo quy mô lớn), tác động đến cấu trúc ngành là gì?', opts: [
    'Giảm áp lực từ các đối thủ tiềm năng mới và góp phần bảo vệ biên lợi nhuận của các doanh nghiệp hiện hữu',
    'Tăng mạnh số lượng doanh nghiệp mới gia nhập hàng tháng',
    'Loại bỏ hoàn toàn quyền lực thương lượng của nhà cung cấp',
    'Khiến mọi sản phẩm thay thế biến mất khỏi thị trường'
  ], exp: 'Rào cản gia nhập cao ngăn cản đối thủ mới thâm nhập dễ dàng, giữ cho cường độ cạnh tranh ổn định hơn.' },
  { ch: 3, lvl: 'Thông hiểu', q: 'Điều kiện nào sau đây làm TĂNG mạnh quyền lực thương lượng của khách hàng đối với doanh nghiệp?', opts: [
    'Khách hàng mua khối lượng rất lớn, sản phẩm của các hãng ít khác biệt và chi phí chuyển đổi nhà cung cấp rất thấp',
    'Sản phẩm mang tính độc quyền sáng chế cao và không có hàng thay thế',
    'Số lượng khách hàng rất đông đảo nhưng mỗi người chỉ mua giá trị rất nhỏ',
    'Chi phí chuyển đổi sang dùng sản phẩm của đối thủ cực kỳ đắt đỏ'
  ], exp: 'Khi người mua tập trung, mua số lượng lớn, dễ so sánh và đổi nhà cung cấp không tốn phí, họ có vị thế mạnh để ép giá hoặc đòi hỏi chất lượng cao hơn.' },
  { ch: 3, lvl: 'Thông hiểu', q: 'Rào cản rút lui khỏi ngành cao (máy móc chuyên dụng khó bán lại, chi phí đền bù hợp đồng lớn) ảnh hưởng như thế nào đến cạnh tranh giữa các đối thủ hiện tại?', opts: [
    'Làm cạnh tranh nội ngành thêm khốc liệt vì các doanh nghiệp thua lỗ vẫn cố bám trụ và cắt giảm giá để duy trì dòng tiền',
    'Làm giảm cạnh tranh nội ngành vì doanh nghiệp yếu nhanh chóng đóng cửa',
    'Không ảnh hưởng gì đến hành vi định giá trong ngành',
    'Giúp tất cả doanh nghiệp trong ngành tự động tăng biên lợi nhuận'
  ], exp: 'Rào cản rút lui cao giữ công suất dư thừa tồn tại lâu trong ngành, dễ châm ngòi cho các cuộc chiến giảm giá kéo dài.' },
  { ch: 3, lvl: 'Nhận biết', q: 'Mục đích chính của Ma trận Hình ảnh Cạnh tranh (CPM - Competitive Profile Matrix) là gì?', opts: [
    'Nhận diện các đối thủ cạnh tranh chính và so sánh điểm mạnh yếu của doanh nghiệp với họ trên các yếu tố thành công then chốt',
    'Phân tích cơ cấu chi phí cố định và chi phí biến đổi của một dây chuyền sản xuất',
    'Xác định vị trí địa lý tối ưu để đặt nhà kho trung tâm',
    'Tính toán lượng đặt hàng kinh tế EOQ cho nguyên vật liệu'
  ], exp: 'CPM đối chiếu trực tiếp doanh nghiệp với các đối thủ lớn nhất theo cùng bộ tiêu chí thành công cốt lõi (CSF) và cùng trọng số.' },
  { ch: 3, lvl: 'Vận dụng', q: 'Trong ngành hàng không thương mại, việc Boeing và Airbus nắm gần như toàn bộ nguồn cung máy bay thân rộng khiến áp lực nào trong mô hình Porter ở mức rất cao?', opts: [
    'Quyền lực thương lượng của nhà cung ứng',
    'Áp lực từ rào cản gia nhập thấp',
    'Quyền lực của lực lượng lao động phổ thông',
    'Áp lực từ sản phẩm thay thế giá rẻ trên đường bay xuyên lục địa'
  ], exp: 'Nguồn cung tập trung vào rất ít nhà cung cấp không có thay thế làm quyền lực thương lượng của nhà cung ứng cực cao.' },
  { ch: 3, lvl: 'Vận dụng', q: 'Sự phát triển mạnh của các nền tảng họp trực tuyến (Zoom, Microsoft Teams) tạo ra áp lực cạnh tranh nào đối với phân khúc khách du lịch công vụ của ngành hàng không và khách sạn hội nghị?', opts: [
    'Áp lực từ sản phẩm và dịch vụ thay thế',
    'Áp lực từ nhà cung cấp thiết bị khách sạn',
    'Rào cản rút lui khỏi ngành hàng không',
    'Sức mạnh nội bộ của doanh nghiệp lữ hành'
  ], exp: 'Họp trực tuyến đến từ ngành công nghệ phần mềm nhưng đáp ứng cùng nhu cầu gặp gỡ trao đổi công việc, là sản phẩm thay thế điển hình cho chuyến công tác truyền thống.' },
  { ch: 3, lvl: 'Vận dụng', q: 'Một hệ sinh thái công nghệ thiết kế dữ liệu đám mây, đồng hồ thông minh, máy tính bảng và điện thoại đồng bộ chặt chẽ với nhau. Chiến lược này nhằm tác động trực tiếp vào yếu tố nào trong mô hình 5 lực lượng?', opts: [
    'Tăng mạnh chi phí chuyển đổi (Switching Cost), qua đó giảm quyền lực thương lượng của khách hàng và giữ chân khách hàng',
    'Giảm rào cản gia nhập ngành để khuyến khích đối thủ mới',
    'Tăng quyền lực thương lượng của các nhà cung cấp linh kiện',
    'Xóa bỏ hoàn toàn chi phí nghiên cứu phát triển'
  ], exp: 'Hệ sinh thái gắn kết làm khách hàng tốn nhiều thời gian, dữ liệu và chi phí phụ kiện nếu rời bỏ, giúp doanh nghiệp bảo vệ biên lợi nhuận cao.' },
  { ch: 3, lvl: 'Vận dụng cao', q: 'Khi áp dụng mô hình 5 lực lượng Porter, điểm khác biệt quan trọng giữa "bản đồ nhóm chiến lược" (Strategic Group Map) và phân tích toàn ngành là gì?', opts: [
    'Nhóm chiến lược giúp nhận diện chính xác những đối thủ theo đuổi mô hình tương đồng đang cạnh tranh trực diện nhất thay vì đánh đồng mọi công ty trong ngành',
    'Nhóm chiến lược chỉ áp dụng cho các doanh nghiệp nhà nước độc quyền',
    'Bản đồ nhóm chiến lược thay thế hoàn toàn nhu cầu phân tích môi trường nội bộ',
    'Mọi doanh nghiệp trong cùng một ngành luôn nằm trong cùng một nhóm chiến lược'
  ], exp: 'Ví dụ trong ngành ô tô, hãng siêu xe hạng sang và hãng xe phổ thông giá rẻ thuộc hai nhóm chiến lược khác nhau với rào cản di chuyển riêng, không cạnh tranh trực tiếp cùng tệp khách hàng.' },

  // CHƯƠNG 4 (10 câu)
  { ch: 4, lvl: 'Nhận biết', q: 'Theo khung phân tích VRIO của Jay Barney, một nguồn lực tạo ra "Lợi thế cạnh tranh bền vững" khi đáp ứng đầy đủ bốn tiêu chí nào?', opts: [
    'Có giá trị (Valuable), Khan hiếm (Rare), Khó bắt chước (Inimitable) và Được tổ chức khai thác hiệu quả (Organized)',
    'Giá rẻ, Quy mô lớn, Dễ mua trên thị trường và Có tính thanh khoản cao',
    'Chỉ cần có giá trị và được quảng cáo rộng rãi trên truyền thông',
    'Sở hữu nhiều bất động sản và có vay nợ ngân hàng lớn'
  ], exp: 'Cả 4 yếu tố V-R-I-O đều phải đạt "Có" thì nguồn lực mới chuyển hóa thành lợi thế cạnh tranh bền vững dài hạn.' },
  { ch: 4, lvl: 'Nhận biết', q: 'Trong Chuỗi giá trị (Value Chain) của Michael Porter, hoạt động nào sau đây thuộc nhóm 5 HOẠT ĐỘNG CHÍNH (Primary Activities)?', opts: [
    'Hậu cần đầu vào, Vận hành sản xuất, Hậu cần đầu ra, Marketing bán hàng và Dịch vụ sau bán hàng',
    'Quản trị nguồn nhân lực và Kế toán tài chính',
    'Cơ sở hạ tầng quản trị doanh nghiệp và Phát triển công nghệ',
    'Hoạt động thu mua thiết bị văn phòng'
  ], exp: '5 hoạt động chính trực tiếp tạo ra và chuyển giao sản phẩm tới khách hàng; 4 hoạt động hỗ trợ là Hạ tầng, Nhân lực, Công nghệ và Thu mua.' },
  { ch: 4, lvl: 'Thông hiểu', q: 'Nếu một doanh nghiệp sở hữu nguồn lực vừa Có giá trị (V) vừa Khan hiếm (R) nhưng đối thủ có thể DỄ DÀNG sao chép trong thời gian ngắn (I = Không), hệ quả cạnh tranh là gì?', opts: [
    'Chỉ mang lại lợi thế cạnh tranh tạm thời (Temporary Competitive Advantage)',
    'Mang lại lợi thế cạnh tranh bền vững suốt nhiều thập kỷ',
    'Gây ra bất lợi cạnh tranh ngay lập tức',
    'Chỉ đạt mức ngang bằng cạnh tranh ngay từ đầu'
  ], exp: 'Có V và R nhưng thiếu I thì lợi thế nhanh chóng bị đối thủ bắt chước, nên chỉ là lợi thế cạnh tranh tạm thời.' },
  { ch: 4, lvl: 'Thông hiểu', q: 'Vì sao các nguồn lực vô hình (văn hóa đổi mới, uy tín thương hiệu, bí quyết phối hợp nhóm) thường khó bị bắt chước hơn nguồn lực hữu hình (máy móc, nhà xưởng)?', opts: [
    'Vì chúng được tích lũy qua lịch sử đặc thù, có tính phức tạp xã hội và tính mơ hồ nhân quả nên đối thủ khó mua lại hay sao chép',
    'Vì nguồn lực vô hình không tốn chi phí để xây dựng',
    'Vì nguồn lực hữu hình không thể mua được trên thị trường',
    'Vì nguồn lực vô hình luôn được ghi nhận đầy đủ trên bảng cân đối kế toán'
  ], exp: 'Máy móc có thể mua nếu có tiền, nhưng văn hóa tổ chức, niềm tin khách hàng và tri thức ẩn đòi hỏi quá trình tích lũy lâu dài khó sao chép.' },
  { ch: 4, lvl: 'Nhận biết', q: 'Trong Ma trận đánh giá các yếu tố nội bộ (IFE), điểm số 3 và điểm số 4 được dùng để đánh giá nhóm yếu tố nào?', opts: [
    'Điểm mạnh nội bộ (3 là điểm mạnh nhỏ, 4 là điểm mạnh lớn)',
    'Điểm yếu nội bộ (3 là điểm yếu nhỏ, 4 là điểm yếu lớn)',
    'Cơ hội từ thị trường bên ngoài',
    'Thách thức từ đối thủ cạnh tranh'
  ], exp: 'Quy ước chuẩn Ma trận IFE: 1 = Điểm yếu lớn, 2 = Điểm yếu nhỏ, 3 = Điểm mạnh nhỏ, 4 = Điểm mạnh lớn.' },
  { ch: 4, lvl: 'Thông hiểu', q: 'Trong Chuỗi giá trị Porter, việc cải tiến mối liên kết giữa "Phát triển công nghệ" (hoạt động hỗ trợ) và "Vận hành" (hoạt động chính) mang lại giá trị gì?', opts: [
    'Tối ưu hóa quy trình sản xuất, hạ thấp chi phí đơn vị hoặc nâng cao chất lượng khác biệt để mở rộng biên lợi nhuận',
    'Làm tăng sự tách biệt giữa các phòng ban chuyên môn',
    'Loại bỏ hoàn toàn vai trò của bộ phận bán hàng và dịch vụ',
    'Bắt buộc doanh nghiệp phải thu hẹp quy mô hoạt động'
  ], exp: 'Lợi thế cạnh tranh không chỉ đến từ từng hoạt động đơn lẻ mà còn từ sự tối ưu hóa và liên kết chặt chẽ giữa các khâu trong chuỗi giá trị.' },
  { ch: 4, lvl: 'Vận dụng', q: 'Một doanh nghiệp có phát minh công nghệ rất giá trị, hiếm và được bảo hộ độc quyền (V, R, I đều đạt), nhưng bộ máy quản trị quan liêu, thiếu vốn thương mại hóa và nội bộ mâu thuẫn không thể tung ra thị trường. Theo khung VRIO, doanh nghiệp đang thiếu yếu tố nào?', opts: [
    'Thiếu yếu tố Tổ chức (O - Organized to capture value), dẫn đến lợi thế cạnh tranh chưa được khai thác',
    'Thiếu yếu tố Giá trị (V)',
    'Thiếu yếu tố Khan hiếm (R)',
    'Thiếu yếu tố Khó bắt chước (I)'
  ], exp: 'Nếu tổ chức không có cơ cấu, quy trình và hệ thống khuyến khích phù hợp để thương mại hóa, nguồn lực V-R-I chỉ dừng ở tiềm năng chưa khai thác.' },
  { ch: 4, lvl: 'Vận dụng', q: 'Doanh nghiệp A phân tích chuỗi giá trị và nhận thấy khâu vận tải giao nhận tự làm tốn chi phí cao hơn 30% so với thị trường và không tạo khác biệt cho khách hàng. Quyết định tối ưu là gì?', opts: [
    'Thuê ngoài (Outsourcing) hoạt động logistics cho đơn vị chuyên nghiệp để tập trung nguồn lực vào năng lực cốt lõi',
    'Đầu tư thêm gấp đôi đội xe tải bất chấp hiệu suất thấp',
    'Cắt giảm chất lượng sản phẩm chính để bù chi phí vận tải',
    'Ngừng giao hàng cho khách ở xa'
  ], exp: 'Phân tích chuỗi giá trị giúp xác định khâu nào không phải năng lực cốt lõi và kém hiệu quả chi phí để thuê ngoài (Outsourcing) một cách thông minh.' },
  { ch: 4, lvl: 'Vận dụng', q: 'Một công ty có tổng điểm có trọng số trong Ma trận IFE đạt 3,15. Nhận định nào sau đây phản ánh đúng thực trạng nội bộ của công ty?', opts: [
    'Công ty có vị thế nội bộ vững mạnh, điểm mạnh nổi trội hơn hẳn điểm yếu',
    'Công ty đang ở tình trạng nội bộ rất yếu kém cần tái cấu trúc khẩn cấp',
    'Môi trường kinh tế vĩ mô đang cực kỳ thuận lợi cho công ty',
    'Công ty có điểm mạnh và điểm yếu hoàn toàn cân bằng ở mức thấp'
  ], exp: 'Tổng điểm IFE trên 2,5 (đặc biệt trên 3,0) thể hiện nền tảng nội bộ mạnh.' },
  { ch: 4, lvl: 'Vận dụng cao', q: 'Khái niệm "Tính mơ hồ nhân quả" (Causal Ambiguity) trong phân tích năng lực cốt lõi tạo rào cản chống sao chép như thế nào?', opts: [
    'Đối thủ không thể xác định chính xác mắt xích hay bí quyết nào thực sự tạo nên thành công vượt trội của doanh nghiệp nên không biết bắt chước từ đâu',
    'Doanh nghiệp cố tình công bố báo cáo tài chính sai sự thật',
    'Khách hàng không hiểu công dụng của sản phẩm nên mua vì tò mò',
    'Nhân viên không hiểu mục tiêu chiến lược của ban giám đốc'
  ], exp: 'Khi lợi thế đến từ sự kết hợp tinh tế của hàng trăm quy trình, thói quen và tương tác văn hóa, đối thủ rất khó giải mã công thức thành công để sao chép.' },

  // CHƯƠNG 5 (10 câu)
  { ch: 5, lvl: 'Nhận biết', q: 'Trong Ma trận SWOT, nhóm chiến lược "WO" (Điểm yếu - Cơ hội) nhằm mục tiêu gì?', opts: [
    'Khắc phục những điểm yếu nội bộ bằng cách tận dụng các cơ hội thuận lợi từ môi trường bên ngoài',
    'Sử dụng điểm mạnh nội bộ để khai thác cơ hội thị trường',
    'Sử dụng điểm mạnh nội bộ để hóa giải thách thức từ bên ngoài',
    'Thu hẹp phòng thủ để giảm điểm yếu và tránh rủi ro bên ngoài'
  ], exp: 'Chiến lược WO hướng tới vượt qua điểm yếu bên trong thông qua tận dụng cơ hội bên ngoài (như hợp tác công nghệ, gọi vốn khi thị trường thuận lợi).' },
  { ch: 5, lvl: 'Nhận biết', q: 'Hai trục đo lường của Ma trận BCG (Boston Consulting Group) là gì?', opts: [
    'Thị phần tương đối (trục ngang) và Tốc độ tăng trưởng của ngành (trục dọc)',
    'Tổng điểm IFE (trục ngang) và Tổng điểm EFE (trục dọc)',
    'Chi phí sản xuất (trục ngang) và Giá bán sản phẩm (trục dọc)',
    'Số lượng nhân sự (trục ngang) và Lợi nhuận sau thuế (trục dọc)'
  ], exp: 'BCG định vị các SBU theo Thị phần tương đối và Tốc độ tăng trưởng thị trường để quản trị dòng tiền danh mục đầu tư.' },
  { ch: 5, lvl: 'Thông hiểu', q: 'Trong Ma trận BCG, vai trò tài chính quan trọng nhất của các đơn vị kinh doanh thuộc ô "Bò sữa" (Cash Cows) là gì?', opts: [
    'Tạo ra dòng tiền dương dồi dào vượt nhu cầu tái đầu tư để tài trợ cho các ô Ngôi sao và Dấu hỏi tiềm năng',
    'Hấp thụ toàn bộ vốn vay ngân hàng để giành thị phần mới',
    'Cần bán thanh lý ngay lập tức vì ngành tăng trưởng chậm',
    'Luôn chịu lỗ nặng để duy trì hình ảnh thương hiệu'
  ], exp: 'Bò sữa có thị phần cao trong ngành bão hòa nên sinh tiền rất mạnh với chi phí đầu tư mở rộng thấp, đóng vai trò trụ cột tài chính nuôi các mảng tăng trưởng.' },
  { ch: 5, lvl: 'Thông hiểu', q: 'Trong Ma trận Bên trong - Bên ngoài (IE Matrix), một SBU có điểm IFE = 3,4 và điểm EFE = 3,2 sẽ rơi vào vùng nào và phù hợp nhóm chiến lược nào?', opts: [
    'Vùng I (Phát triển và Xây dựng) - ưu tiên thâm nhập thị trường, phát triển thị trường, phát triển sản phẩm hoặc tích hợp',
    'Vùng III (Thu hoạch hoặc Loại bỏ) - ưu tiên thoái vốn hoặc thu hẹp',
    'Vùng II (Nắm giữ và Duy trì) - chỉ giữ nguyên quy mô hiện tại',
    'Vùng phá sản bắt buộc phải giải thể'
  ], exp: 'Điểm IFE từ 3,0 đến 4,0 và EFE từ 3,0 đến 4,0 nằm ở ô I (vùng Phát triển và Xây dựng mạnh mẽ).' },
  { ch: 5, lvl: 'Nhận biết', q: 'Trong khung 3 giai đoạn hoạch định chiến lược của Fred R. David, Ma trận QSPM nằm ở giai đoạn nào?', opts: [
    'Giai đoạn 3 - Giai đoạn ra quyết định lựa chọn chiến lược ưu tiên',
    'Giai đoạn 1 - Giai đoạn nhập liệu đầu vào',
    'Giai đoạn 2 - Giai đoạn kết hợp xây dựng phương án',
    'Giai đoạn kiểm toán tài chính sau khi kết thúc năm'
  ], exp: 'Giai đoạn 1 gồm EFE, IFE, CPM; Giai đoạn 2 gồm SWOT, SPACE, BCG, IE; Giai đoạn 3 dùng QSPM để chọn phương án tối ưu nhất.' },
  { ch: 5, lvl: 'Thông hiểu', q: 'Khi vectơ định hướng trong Ma trận SPACE nằm ở góc phần tư phía trên bên phải (Sức mạnh tài chính FS cao và Sức mạnh ngành IS cao), doanh nghiệp đang ở tư thế chiến lược nào?', opts: [
    'Tư thế Tấn công (Aggressive) - tận dụng sức mạnh nội bộ để mở rộng thị phần, tích hợp hoặc đa dạng hóa',
    'Tư thế Phòng thủ (Defensive) - cắt giảm chi phí và thoái vốn',
    'Tư thế Thận trọng (Conservative) - giữ nguyên thị trường cũ không mạo hiểm',
    'Tư thế rút lui khỏi toàn bộ thị trường'
  ], exp: 'Góc phần tư trên - phải của SPACE là tư thế Tấn công (Aggressive) khi cả nội lực tài chính lẫn sức mạnh ngành đều vượt trội.' },
  { ch: 5, lvl: 'Vận dụng', q: 'Một SBU đạt doanh thu 400 tỷ đồng trong ngành đang tăng trưởng 22%/năm, trong khi đối thủ dẫn đầu ngành đạt doanh thu 800 tỷ đồng. SBU này nằm ở ô nào của Ma trận BCG?', opts: [
    'Ô Dấu hỏi (Question Mark) vì thị phần tương đối bằng 0,5 (< 1,0) nhưng tốc độ tăng trưởng ngành cao (22%)',
    'Ô Ngôi sao (Star) vì thị phần tương đối cao',
    'Ô Bò sữa (Cash Cow) vì doanh thu lớn',
    'Ô Chó mực (Dog) vì chưa đứng vị trí số 1'
  ], exp: 'Thị phần tương đối = 400 / 800 = 0,5 < 1,0 kết hợp tăng trưởng ngành cao 22% nên nằm tại ô Dấu hỏi.' },
  { ch: 5, lvl: 'Vận dụng', q: 'Trong Ma trận QSPM, khi đánh giá giữa Chiến lược A (Mở rộng xuất khẩu) và Chiến lược B (Mở chuỗi bán lẻ nội địa), tổng điểm hấp dẫn TAS của A là 5,85 và của B là 4,90. Điều này cho biết điều gì?', opts: [
    'Chiến lược A có mức độ hấp dẫn tổng hợp cao hơn dựa trên các yếu tố nội bộ và bên ngoài đã lượng hóa',
    'Chiến lược B chắc chắn sẽ gây thua lỗ nếu triển khai',
    'Doanh nghiệp có thể bỏ qua bước kiểm tra năng lực tài chính thực thi A',
    'Trọng số của các yếu tố trong QSPM bị tính sai'
  ], exp: 'QSPM so sánh tính hấp dẫn tương đối giữa các phương án thay thế khả thi; TAS cao hơn chỉ ra lựa chọn ưu tiên hàng đầu.' },
  { ch: 5, lvl: 'Vận dụng', q: 'Một doanh nghiệp có dòng tiền dồi dào từ sản phẩm truyền thống (S) nhưng thiếu đội ngũ kỹ sư AI (W), trong khi thị trường đang có nhiều startup công nghệ nhỏ gọi vốn gặp khó khăn (O). Phương án mua lại một startup AI để bổ sung năng lực thuộc nhóm chiến lược SWOT nào?', opts: [
    'Kết hợp nhóm SO và WO (dùng sức mạnh tài chính S khắc phục điểm yếu công nghệ W để nắm cơ hội O)',
    'Nhóm chiến lược WT (phòng thủ thu hẹp)',
    'Chiến lược thanh lý giải thể doanh nghiệp',
    'Chiến lược thu hoạch ngắn hạn'
  ], exp: 'Mua lại startup công nghệ giúp trực tiếp lấp đầy điểm yếu kỹ sư AI bằng nguồn vốn mạnh khi thị trường định giá startup thuận lợi.' },
  { ch: 5, lvl: 'Vận dụng cao', q: 'Hạn chế lớn nhất của Ma trận BCG khiến nhiều tập đoàn hiện đại không dùng nó làm công cụ duy nhất để phân bổ vốn là gì?', opts: [
    'Chỉ dựa vào 2 biến số (thị phần và tăng trưởng), bỏ qua sự cộng hưởng giữa các SBU và bỏ qua các nhân tố hấp dẫn khác của ngành',
    'Quá phức tạp không thể vẽ được bằng bảng tính',
    'Không áp dụng được cho doanh nghiệp có từ 2 dòng sản phẩm trở lên',
    'Chỉ đánh giá yếu tố nội bộ mà hoàn toàn không xét yếu tố thị trường'
  ], exp: 'BCG đơn giản hóa thực tế thành 2 trục, đôi khi đánh giá thấp giá trị chiến lược của các SBU hỗ trợ hệ sinh thái hoặc thị trường ngách sinh lời cao dù thị phần nhỏ.' },

  // CHƯƠNG 6 (10 câu)
  { ch: 6, lvl: 'Nhận biết', q: 'Theo Ma trận Ansoff, việc doanh nghiệp đưa sản phẩm HIỆN TẠI vào tiêu thụ ở một khu vực địa lý hoặc phân khúc khách hàng MỚI được gọi là chiến lược nào?', opts: [
    'Phát triển thị trường (Market Development)',
    'Thâm nhập thị trường (Market Penetration)',
    'Phát triển sản phẩm (Product Development)',
    'Đa dạng hóa không liên quan'
  ], exp: 'Ma trận Ansoff gồm: Thâm nhập (SP cũ - TT cũ), Phát triển thị trường (SP cũ - TT mới), Phát triển sản phẩm (SP mới - TT cũ) và Đa dạng hóa (SP mới - TT mới).' },
  { ch: 6, lvl: 'Nhận biết', q: 'Việc một hãng sản xuất cà phê rang xay đầu tư mua lại các nông trại trồng cà phê để chủ động nguồn hạt nguyên liệu chất lượng cao thuộc chiến lược nào?', opts: [
    'Tích hợp dọc về phía sau (Backward Vertical Integration)',
    'Tích hợp dọc về phía trước (Forward Vertical Integration)',
    'Tích hợp ngang (Horizontal Integration)',
    'Đa dạng hóa không liên quan'
  ], exp: 'Kiểm soát hoặc sở hữu nhà cung cấp đầu vào là tích hợp dọc về phía sau.' },
  { ch: 6, lvl: 'Thông hiểu', q: 'Chiến lược tích hợp dọc về phía trước (Forward Integration) đặc biệt phù hợp khi nào?', opts: [
    'Các nhà phân phối hiện tại quá đắt đỏ, thiếu tin cậy hoặc không đảm bảo chất lượng dịch vụ đến người tiêu dùng cuối',
    'Nhà cung cấp nguyên liệu thô đang tăng giá đột biến',
    'Doanh nghiệp muốn rút lui hoàn toàn khỏi khâu tiếp xúc khách hàng',
    'Ngành kinh doanh đang bước vào giai đoạn suy thoái mạnh'
  ], exp: 'Tích hợp dọc về phía trước giúp doanh nghiệp kiểm soát trực tiếp kênh phân phối, dữ liệu khách hàng và biên lợi nhuận bán lẻ.' },
  { ch: 6, lvl: 'Thông hiểu', q: 'Mục tiêu cốt lõi của Chiến lược đa dạng hóa liên quan (Related Diversification) là khai thác yếu tố nào?', opts: [
    'Hiệu ứng cộng hưởng (Synergy) thông qua chia sẻ công nghệ, thương hiệu, kênh phân phối hoặc bí quyết quản trị giữa các ngành gần nhau',
    'Phân tán vốn vào các ngành hoàn toàn xa lạ không có bất kỳ điểm chung nào',
    'Cắt giảm toàn bộ danh mục xuống chỉ còn một sản phẩm duy nhất',
    'Tránh sự kiểm tra của cơ quan thuế'
  ], exp: 'Đa dạng hóa liên quan tạo ra giá trị gia tăng khi các SBU tận dụng chung chuỗi giá trị và năng lực cốt lõi.' },
  { ch: 6, lvl: 'Nhận biết', q: 'Khi hai công ty độc lập cùng góp vốn lập ra một pháp nhân mới để triển khai dự án công nghệ lớn hoặc thâm nhập thị trường nước ngoài, hình thức hợp tác này gọi là gì?', opts: [
    'Liên doanh (Joint Venture)',
    'Thanh lý giải thể (Liquidation)',
    'Thu hẹp hoạt động (Retrenchment)',
    'Sáp nhập thâu tóm thù địch'
  ], exp: 'Liên doanh (Joint Venture) hình thành một thực thể kinh doanh mới do các đối tác đồng sở hữu, chia sẻ vốn, công nghệ và rủi ro.' },
  { ch: 6, lvl: 'Thông hiểu', q: 'Chiến lược phòng thủ "Thoái vốn" (Divestiture) khác với "Thanh lý" (Liquidation) ở điểm cơ bản nào?', opts: [
    'Thoái vốn là bán đi một bộ phận hoặc SBU kém hiệu quả để tập trung cho mảng cốt lõi; Thanh lý là bán toàn bộ tài sản và chấm dứt hoạt động doanh nghiệp',
    'Thoái vốn là mua thêm cổ phần đối thủ; Thanh lý là mở rộng nhà máy',
    'Hai thuật ngữ này có ý nghĩa hoàn toàn giống nhau',
    'Thoái vốn chỉ áp dụng cho doanh nghiệp đã phá sản'
  ], exp: 'Thoái vốn giúp doanh nghiệp tái cơ cấu khỏe mạnh hơn bằng cách bán mảng không còn phù hợp; thanh lý là phương án cuối cùng khi không thể cứu vãn.' },
  { ch: 6, lvl: 'Vận dụng', q: 'Một hãng bán lẻ điện máy mua lại một chuỗi bán lẻ điện máy đối thủ cùng phân khúc để nhanh chóng nâng thị phần từ 25% lên 42% và tăng sức mặc cả với nhà sản xuất. Đây là chiến lược gì?', opts: [
    'Tích hợp ngang (Horizontal Integration)',
    'Tích hợp dọc về phía sau',
    'Đa dạng hóa không liên quan',
    'Thu hẹp phòng thủ'
  ], exp: 'Mua lại hoặc sáp nhập đối thủ cạnh tranh trực tiếp cùng công đoạn trong chuỗi giá trị là chiến lược tích hợp ngang.' },
  { ch: 6, lvl: 'Vận dụng', q: 'Một công ty sản xuất nước tinh khiết đóng chai tận dụng hệ thống 100.000 điểm bán lẻ sẵn có để tung thêm dòng sản phẩm trà thảo mộc và nước điện giải. Đây là chiến lược nào?', opts: [
    'Phát triển sản phẩm (hoặc đa dạng hóa liên quan chặt chẽ nhờ cộng hưởng kênh phân phối)',
    'Đa dạng hóa không liên quan',
    'Tích hợp dọc về phía sau',
    'Chiến lược thoái vốn'
  ], exp: 'Tung sản phẩm đồ uống mới trên nền tảng khách hàng và kênh phân phối hiện có giúp khai thác tối đa cộng hưởng marketing và phân phối.' },
  { ch: 6, lvl: 'Vận dụng', q: 'Rủi ro lớn nhất khi một doanh nghiệp thực hiện chiến lược Tích hợp dọc quá sâu (tự làm tất cả từ nguyên liệu thô đến bán lẻ) trong môi trường công nghệ biến đổi nhanh là gì?', opts: [
    'Tăng mạnh chi phí cố định, giảm tính linh hoạt chiến lược và khó chuyển đổi nhanh khi công nghệ mới xuất hiện',
    'Mất hoàn toàn quyền kiểm soát chất lượng sản phẩm',
    'Giảm quy mô tài sản của doanh nghiệp',
    'Bắt buộc phải bán sản phẩm với giá bằng 0'
  ], exp: 'Tự làm tất cả làm phình to tài sản cố định và ràng buộc doanh nghiệp vào công nghệ cũ; nếu công nghệ ngành thay đổi, chi phí chuyển đổi sẽ rất lớn.' },
  { ch: 6, lvl: 'Vận dụng cao', q: 'Theo Michael Porter, một thương vụ đa dạng hóa vào ngành mới chỉ thực sự tạo ra giá trị cho cổ đông khi vượt qua đủ 3 bài kiểm định nào?', opts: [
    'Kiểm định độ hấp dẫn ngành, Kiểm định chi phí gia nhập và Kiểm định khả năng tạo giá trị gia tăng (Better-off Test)',
    'Kiểm định giá cổ phiếu ngắn hạn, Kiểm định quảng cáo và Kiểm định số nhân sự',
    'Chỉ cần doanh thu hợp nhất sau thương vụ tăng lên là đủ',
    'Chỉ cần ngành mới có tốc độ tăng trưởng trên 5% mỗi năm'
  ], exp: 'Nếu chi phí mua lại quá đắt hoặc không tạo ra năng lực cộng hưởng vượt trội (Better-off), đa dạng hóa sẽ phá hủy thay vì gia tăng giá trị cổ đông.' },

  // CHƯƠNG 7 (10 câu)
  { ch: 7, lvl: 'Nhận biết', q: 'Ba chiến lược cạnh tranh tổng quát cấp kinh doanh của Michael Porter bao gồm những chiến lược nào?', opts: [
    'Dẫn đầu về chi phí, Khác biệt hóa và Tập trung hóa',
    'Tích hợp dọc, Tích hợp ngang và Đa dạng hóa',
    'Thu hẹp, Thoái vốn và Thanh lý',
    'Lãnh đạo độc đoán, Dân chủ và Tự do'
  ], exp: 'Porter phân chia chiến lược cấp kinh doanh theo nguồn lợi thế (chi phí thấp/khác biệt hóa) và phạm vi thị trường (rộng/hẹp).' },
  { ch: 7, lvl: 'Thông hiểu', q: 'Trọng tâm năng lực cốt lõi để thực thi thành công chiến lược Dẫn đầu về chi phí (Cost Leadership) là gì?', opts: [
    'Khai thác tính kinh tế theo quy mô, chuẩn hóa sản phẩm, tối ưu hóa quy trình sản xuất và kiểm soát chặt chẽ chi phí toàn chuỗi cung ứng',
    'Cắt giảm chất lượng cốt lõi của sản phẩm xuống mức thấp nhất để giảm giá',
    'Chi ngân sách nghiên cứu mẫu mã thời trang xa xỉ nhất ngành',
    'Chỉ bán hàng cho nhóm khách hàng có thu nhập siêu cao'
  ], exp: 'Dẫn đầu chi phí đòi hỏi hiệu suất vận hành xuất sắc để có tổng chi phí thấp nhất ngành trong khi vẫn giữ chất lượng khách hàng chấp nhận.' },
  { ch: 7, lvl: 'Thông hiểu', q: 'Doanh nghiệp theo đuổi chiến lược Khác biệt hóa (Differentiation) thu được biên lợi nhuận cao hơn trung bình ngành nhờ cơ chế nào?', opts: [
    'Tạo ra giá trị độc đáo về tính năng, thiết kế, thương hiệu hoặc trải nghiệm khiến khách hàng trung thành và sẵn lòng trả mức giá cao hơn',
    'Bán sản phẩm rẻ hơn mọi đối thủ cạnh tranh trên thị trường',
    'Không cần quan tâm đến chi phí vận hành và quản lý',
    'Cấm đối thủ bán sản phẩm tương tự bằng biện pháp hành chính'
  ], exp: 'Khác biệt hóa giảm độ nhạy cảm về giá của khách hàng, cho phép định giá cao (premium price) lớn hơn chi phí bỏ thêm để tạo sự khác biệt.' },
  { ch: 7, lvl: 'Thông hiểu', q: 'Trạng thái "Bị kẹt ở giữa" (Stuck in the Middle) theo cảnh báo của Michael Porter mô tả tình cảnh nào của doanh nghiệp?', opts: [
    'Không đủ quy mô để đạt chi phí thấp nhất nhưng cũng không đủ độc đáo để tạo sự khác biệt khiến khách hàng sẵn sàng trả giá cao',
    'Đứng vị trí thứ hai về thị phần trong ngành tăng trưởng nhanh',
    'Có hai nhà máy nằm ở hai miền khác nhau của đất nước',
    'Vừa kinh doanh trực tuyến vừa có cửa hàng vật lý'
  ], exp: 'Doanh nghiệp bị kẹt ở giữa mất khách nhạy cảm giá về tay hãng chi phí thấp và mất khách ưa chất lượng về tay hãng khác biệt hóa, nên biên lợi nhuận rất mỏng.' },
  { ch: 7, lvl: 'Nhận biết', q: 'Khung 4 hành động (Four Actions Framework) trong Chiến lược Đại dương xanh gồm bốn động tác nào?', opts: [
    'Loại bỏ (Eliminate), Giảm bớt (Reduce), Gia tăng (Raise) và Sáng tạo (Create)',
    'Lập kế hoạch, Thực hiện, Kiểm tra và Hành động',
    'Mua lại, Sáp nhập, Liên doanh và Thoái vốn',
    'Dự báo, Sản xuất, Lưu kho và Giao hàng'
  ], exp: 'Khung 4 hành động giúp tái cấu trúc đường giá trị nhằm đồng thời tạo ra sự khác biệt mới và giảm chi phí ở những yếu tố ngành đang cạnh tranh thừa.' },
  { ch: 7, lvl: 'Thông hiểu', q: 'Tại sao chiến lược Tập trung hóa (Focus Strategy) thường là lựa chọn khôn ngoan cho các doanh nghiệp vừa và nhỏ?', opts: [
    'Cho phép dồn toàn bộ nguồn lực hạn chế để phục vụ xuất sắc một phân khúc ngách chuyên biệt mà các tập đoàn lớn thường bỏ qua hoặc phục vụ kém hiệu quả',
    'Không cần tìm hiểu nhu cầu khách hàng và không có rủi ro',
    'Đảm bảo chiếm ngay lập tức 50% thị phần toàn quốc',
    'Không bao giờ phải đối mặt với sản phẩm thay thế'
  ], exp: 'Thay vì đối đầu trực diện về quy mô với các tập đoàn khổng lồ, tập trung vào phân khúc ngách giúp doanh nghiệp nhỏ tạo vị thế vững chắc.' },
  { ch: 7, lvl: 'Vận dụng', q: 'Một hãng đồng hồ sản xuất thủ công giới hạn chỉ 500 chiếc/năm với bộ máy cơ tinh xảo bán cho giới sưu tầm siêu giàu. Hãng đang áp dụng chiến lược cạnh tranh nào?', opts: [
    'Tập trung hóa dựa trên sự khác biệt hóa (Focused Differentiation)',
    'Dẫn đầu về chi phí trên toàn thị trường',
    'Tập trung hóa dựa trên chi phí thấp',
    'Chiến lược phòng thủ thu hẹp'
  ], exp: 'Phục vụ một phân khúc rất hẹp (giới sưu tầm siêu giàu) bằng sản phẩm độc bản tinh xảo là Tập trung khác biệt hóa.' },
  { ch: 7, lvl: 'Vận dụng', q: 'Rủi ro nghiêm trọng nhất đối với một doanh nghiệp đang theo đuổi chiến lược Dẫn đầu về chi phí là gì?', opts: [
    'Đột phá công nghệ mới của đối thủ làm vô hiệu hóa lợi thế chi phí cũ hoặc sự thay đổi thị hiếu khiến khách hàng không còn ưa sản phẩm chuẩn hóa đơn điệu',
    'Khách hàng quá trung thành với thương hiệu',
    'Biên lợi nhuận tăng quá cao gây khó khăn quản lý',
    'Nhà cung cấp giảm giá nguyên liệu đầu vào'
  ], exp: 'Quá tập trung cắt giảm chi phí có thể khiến doanh nghiệp chậm nhận ra xu hướng công nghệ mới hoặc thay đổi nhu cầu của khách hàng.' },
  { ch: 7, lvl: 'Vận dụng', q: 'Một chuỗi phòng tập thể hình loại bỏ hồ bơi, xông hơi đắt đỏ và nhân viên lễ tân (Loại bỏ/Giảm bớt), nhưng mở cửa tự động 24/7 bằng ứng dụng điện thoại với máy tập hiện đại và giá hội viên rất rẻ (Gia tăng/Sáng tạo). Đây là ứng dụng của tư duy chiến lược nào?', opts: [
    'Đổi mới giá trị theo Chiến lược Đại dương xanh',
    'Chiến lược tích hợp dọc về phía sau',
    'Chiến lược đa dạng hóa không liên quan',
    'Trạng thái bị kẹt ở giữa'
  ], exp: 'Mô hình đồng thời cắt bỏ chi phí ở yếu tố khách hàng phổ thông ít dùng và tạo ra giá trị tiện lợi 24/7 là tinh thần Đổi mới giá trị của Đại dương xanh.' },
  { ch: 7, lvl: 'Vận dụng cao', q: 'Trong trường hợp chiến tranh giá nổ ra trong một ngành có 2 đối thủ chính (Hãng A có chi phí đơn vị 70 và Hãng B có chi phí đơn vị 85), tại sao Hãng A (Dẫn đầu chi phí) có lợi thế sống còn vượt trội?', opts: [
    'Khi giá thị trường giảm xuống 78, Hãng B đã chịu lỗ phải rút lui hoặc kiệt quệ, trong khi Hãng A vẫn thu được lợi nhuận dương để tiếp tục củng cố thị phần',
    'Hãng A không phải trả thuế doanh nghiệp',
    'Hãng B luôn bán được sản lượng nhiều hơn khi chịu lỗ',
    'Chiến tranh giá không ảnh hưởng đến lợi nhuận của bất kỳ bên nào'
  ], exp: 'Lợi thế chi phí thấp nhất đóng vai trò lá chắn bảo vệ doanh nghiệp vẫn có lãi ngay cả khi các đối thủ đã rơi vào vùng thua lỗ.' },

  // CHƯƠNG 8 (10 câu)
  { ch: 8, lvl: 'Nhận biết', q: 'Luận điểm kinh điển "Cấu trúc đi theo chiến lược" (Structure Follows Strategy) là kết quả nghiên cứu nổi tiếng của học giả nào?', opts: [
    'Alfred D. Chandler',
    'Adam Smith',
    'Vilfredo Pareto',
    'John Maynard Keynes'
  ], exp: 'Alfred Chandler chứng minh qua nghiên cứu lịch sử các tập đoàn lớn Mỹ rằng khi chiến lược thay đổi, cơ cấu tổ chức phải thay đổi theo để tránh suy giảm hiệu suất.' },
  { ch: 8, lvl: 'Thông hiểu', q: 'Tại sao cơ cấu tổ chức theo chức năng truyền thống thường trở nên kém hiệu quả khi một doanh nghiệp chuyển sang chiến lược đa dạng hóa nhiều dòng sản phẩm và mở rộng đa quốc gia?', opts: [
    'Gây quá tải quyết định tại ban lãnh đạo cao nhất, chậm thích ứng với đặc thù từng thị trường và khó quy trách nhiệm lợi nhuận riêng cho từng dòng sản phẩm',
    'Vì cơ cấu chức năng không cho phép tuyển dụng kế toán trưởng',
    'Vì cơ cấu chức năng tốn nhiều chi phí nhân sự trùng lặp hơn cơ cấu theo bộ phận',
    'Vì nhân viên chuyên môn không thể làm việc cùng nhau'
  ], exp: 'Khi quy mô và sự đa dạng vượt ngưỡng, cấu trúc theo bộ phận (Divisional/SBU) giúp phân quyền linh hoạt và gắn rõ trách nhiệm kết quả từng mảng.' },
  { ch: 8, lvl: 'Thông hiểu', q: 'Theo mô hình 8 bước dẫn dắt thay đổi tổ chức của John Kotter, bước đầu tiên quan trọng nhất lãnh đạo cần làm là gì?', opts: [
    'Tạo lập cảm giác cấp bách (Establish a Sense of Urgency) để toàn tổ chức hiểu rõ vì sao bắt buộc phải thay đổi',
    'Sa thải ngay toàn bộ quản lý trung gian',
    'Thay đổi khẩu hiệu và sơn lại văn phòng',
    'Bỏ qua ý kiến phản hồi của nhân viên tuyến đầu'
  ], exp: 'Không tạo được nhận thức rõ về tính cấp thiết, sự tự mãn và sức ỳ sẽ làm mọi nỗ lực thay đổi chiến lược thất bại ngay từ bước đầu.' },
  { ch: 8, lvl: 'Nhận biết', q: 'Công cụ quan trọng giúp doanh nghiệp bảo đảm các phòng ban thực thi đúng ưu tiên chiến lược khi lập kế hoạch tài chính là gì?', opts: [
    'Phân bổ nguồn lực và ngân sách gắn trực tiếp với các mục tiêu chiến lược trọng tâm thay vì chia bình quân theo năm cũ',
    'Cắt giảm đều 20% ngân sách của mọi phòng ban bất kể hiệu quả',
    'Chi tiêu tự do không cần phê duyệt kế hoạch',
    'Chỉ phân bổ ngân sách cho bộ phận hành chính văn phòng'
  ], exp: 'Ngân sách là biểu hiện thực chất nhất của chiến lược; nơi nào không được ưu tiên nguồn lực sẽ không thể thực thi chiến lược.' },
  { ch: 8, lvl: 'Thông hiểu', q: 'Mối quan hệ giữa Văn hóa doanh nghiệp và Thực thi chiến lược được phản ánh đúng nhất qua nhận định nào?', opts: [
    'Văn hóa doanh nghiệp cần được định hình và căn chỉnh hỗ trợ chiến lược; nếu văn hóa xung đột với chiến lược mới, chiến lược rất dễ thất bại',
    'Văn hóa doanh nghiệp hoàn toàn tách biệt và không ảnh hưởng đến hiệu quả chiến lược',
    'Chiến lược có thể thay đổi hoàn toàn văn hóa chỉ trong vòng một tuần',
    'Chỉ các công ty dịch vụ mới cần quan tâm đến văn hóa doanh nghiệp'
  ], exp: 'Câu nói nổi tiếng trong quản trị "Văn hóa ăn chiến lược vào bữa sáng" nhấn mạnh nếu hành vi, niềm tin đội ngũ đi ngược lại chiến lược thì kế hoạch sẽ bị vô hiệu hóa.' },
  { ch: 8, lvl: 'Nhận biết', q: 'Biện pháp nào sau đây KHÔNG giúp giảm bớt sự kháng cự thay đổi của nhân viên khi doanh nghiệp chuyển đổi số?', opts: [
    'Giữ bí mật hoàn toàn kế hoạch và áp đặt đột ngột không giải thích hay đào tạo',
    'Truyền thông minh bạch mục tiêu và lợi ích của sự thay đổi',
    'Mời đại diện nhân viên tham gia góp ý thiết kế quy trình mới',
    'Tổ chức đào tạo kỹ năng mới và ghi nhận các thắng lợi bước đầu'
  ], exp: 'Sự thiếu minh bạch và thiếu hỗ trợ đào tạo làm gia tăng nỗi lo sợ mất việc hoặc thất bại, khiến sức kháng cự tăng mạnh.' },
  { ch: 8, lvl: 'Vận dụng', q: 'Một công ty muốn chuyển từ chiến lược sản xuất hàng loạt giá rẻ sang chiến lược đổi mới sản phẩm sáng tạo nhanh, nhưng hệ thống khen thưởng vẫn chỉ thưởng cho việc "không bao giờ mắc bất kỳ sai sót nhỏ nào". Điều gì sẽ xảy ra?', opts: [
    'Nhân viên sẽ ngại thử nghiệm ý tưởng mới vì sợ bị phạt, làm chiến lược đổi mới bị đình trệ do xung đột với hệ thống khen thưởng',
    'Nhân viên sẽ tự động sáng tạo ra nhiều sản phẩm đột phá hơn',
    'Chi phí sản xuất sẽ tự động giảm xuống một nửa',
    'Khách hàng sẽ không quan tâm đến chất lượng sản phẩm'
  ], exp: 'Hệ thống đo lường và khen thưởng phải khuyến khích đúng hành vi mà chiến lược yêu cầu (chấp nhận thử nghiệm có kiểm soát và học hỏi nhanh).' },
  { ch: 8, lvl: 'Vận dụng', q: 'Trong mô hình 7S của McKinsey, ba yếu tố "Cứng" (Hard S) dễ nhận diện trên văn bản bao gồm những yếu tố nào?', opts: [
    'Chiến lược (Strategy), Cấu trúc (Structure) và Hệ thống (Systems)',
    'Giá trị chung, Phong cách lãnh đạo và Đội ngũ nhân sự',
    'Kỹ năng, Văn hóa và Cảm xúc nhân viên',
    'Khách hàng, Đối thủ và Nhà cung cấp'
  ], exp: 'Mô hình McKinsey 7S gồm 3 yếu tố cứng (Strategy, Structure, Systems) và 4 yếu tố mềm (Shared Values, Style, Staff, Skills).' },
  { ch: 8, lvl: 'Vận dụng', q: 'Khi triển khai một chiến lược tái cấu trúc kéo dài 2 năm, tại sao John Kotter nhấn mạnh việc phải tạo ra các "Thắng lợi ngắn hạn" (Short-term Wins) trong 6 tháng đầu?', opts: [
    'Giúp chứng minh tính đúng đắn của chiến lược, củng cố niềm tin, duy trì động lực đội ngũ và làm suy yếu luồng ý kiến hoài nghi',
    'Để kết thúc dự án sớm mà không cần làm tiếp 18 tháng còn lại',
    'Để che giấu các vấn đề tài chính dài hạn',
    'Để giảm bớt nhu cầu giao tiếp với nhân viên'
  ], exp: 'Thắng lợi ngắn hạn rõ ràng tạo đà tâm lý tích cực và bằng chứng thuyết phục giúp tổ chức kiên trì theo đuổi mục tiêu dài hạn.' },
  { ch: 8, lvl: 'Vận dụng cao', q: 'Một tập đoàn sáp nhập công ty đối thủ có văn hóa làm việc hoàn toàn trái ngược (một bên kỷ luật chặt chẽ, một bên tự do khởi nghiệp) nhưng ban lãnh đạo không có kế hoạch hòa nhập văn hóa sau M&A. Rủi ro lớn nhất trong thực thi là gì?', opts: [
    'Xung đột nội bộ kéo dài, chảy máu nhân tài chủ chốt và không đạt được hiệu ứng cộng hưởng kỳ vọng sau sáp nhập',
    'Tổng số nhân viên tự động tăng gấp đôi mà không cần tuyển dụng',
    'Chi phí công nghệ thông tin giảm xuống bằng 0',
    'Thương hiệu mới ngay lập tức được toàn bộ khách hàng yêu thích'
  ], exp: 'Hơn một nửa các thương vụ M&A thất bại trong việc tạo giá trị kỳ vọng xuất phát trực tiếp từ xung đột văn hóa và thiếu kế hoạch tích hợp sau sáp nhập (PMI).' },

  // CHƯƠNG 9 (10 câu)
  { ch: 9, lvl: 'Nhận biết', q: 'Thẻ điểm cân bằng (Balanced Scorecard - BSC) đánh giá hiệu quả chiến lược doanh nghiệp thông qua bốn khía cạnh nào?', opts: [
    'Tài chính, Khách hàng, Quy trình nội bộ, và Học hỏi phát triển',
    'Lợi nhuận, Doanh thu, Chi phí cố định và Nợ vay',
    'Sản xuất, Kho bãi, Vận tải và Mua hàng',
    'Chính trị, Kinh tế, Xã hội và Công nghệ'
  ], exp: 'Kaplan và Norton thiết kế BSC cân bằng giữa chỉ tiêu tài chính kết quả và 3 nhóm chỉ tiêu dẫn dắt dài hạn: Khách hàng, Quy trình nội bộ và Học hỏi phát triển.' },
  { ch: 9, lvl: 'Nhận biết', q: 'Trong quy trình đánh giá chiến lược, ba hoạt động cơ bản bao gồm những bước nào?', opts: [
    'Rà soát nền tảng chiến lược, Đo lường kết quả thực hiện và Thực hiện hành động điều chỉnh',
    'Tuyển dụng nhân sự, Ký hợp đồng cung ứng và Giao hàng',
    'Đăng ký giấy phép kinh doanh, Mở tài khoản ngân hàng và In hóa đơn',
    'Phân tích đối thủ, Đặt tên thương hiệu và Chọn màu logo'
  ], exp: 'Đánh giá chiến lược liên tục kiểm tra lại giả định nền tảng, đo lường hiệu suất thực tế so với kế hoạch và đưa ra điều chỉnh kịp thời.' },
  { ch: 9, lvl: 'Thông hiểu', q: 'Tại sao việc chỉ dựa vào các chỉ số tài chính (lợi nhuận, doanh thu quý) để đánh giá chiến lược lại không đủ?', opts: [
    'Vì chỉ số tài chính là chỉ số trễ (phản ánh kết quả quá khứ) và dễ thúc đẩy hành vi cắt giảm đầu tư dài hạn vào nhân sự, chất lượng và khách hàng',
    'Vì các chỉ số tài chính hoàn toàn không liên quan đến sự sống còn của doanh nghiệp',
    'Vì doanh nghiệp không thể đo lường được doanh thu và chi phí',
    'Vì cơ quan quản lý cấm sử dụng báo cáo tài chính để đánh giá'
  ], exp: 'Chỉ số tài chính cần thiết nhưng mang tính trễ; BSC bổ sung các chỉ số dẫn dắt (Leading Indicators) về học hỏi, quy trình và khách hàng để bảo đảm thành công bền vững.' },
  { ch: 9, lvl: 'Thông hiểu', q: 'Theo Richard Rumelt, tiêu chí "Tính nhất quán" (Consistency) trong đánh giá chiến lược đòi hỏi điều gì?', opts: [
    'Các mục tiêu và chính sách giữa các bộ phận trong tổ chức không được mâu thuẫn hoặc triệt tiêu lẫn nhau',
    'Doanh nghiệp không bao giờ được phép thay đổi sản phẩm trong suốt 20 năm',
    'Tất cả đối thủ trong ngành đều phải dùng cùng một mức giá',
    'Ngân sách mọi năm phải giữ nguyên không tăng không giảm'
  ], exp: '4 tiêu chí của Rumelt gồm: Nhất quán (Consistency), Hòa hợp với môi trường (Consonance), Khả thi về nguồn lực (Feasibility) và Tạo lợi thế (Advantage).' },
  { ch: 9, lvl: 'Nhận biết', q: 'Chỉ số "Tỷ lệ hài lòng khách hàng (CSAT)" và "Chỉ số khách hàng trung thành (NPS)" thuộc khía cạnh nào trong Thẻ điểm cân bằng BSC?', opts: [
    'Khía cạnh Khách hàng',
    'Khía cạnh Tài chính',
    'Khía cạnh Quy trình nội bộ',
    'Khía cạnh Học hỏi phát triển'
  ], exp: 'CSAT, NPS, thị phần và tỷ lệ giữ chân khách hàng là những KPI tiêu biểu của khía cạnh Khách hàng.' },
  { ch: 9, lvl: 'Thông hiểu', q: 'Vai trò cốt lõi của "Kế hoạch dự phòng" (Contingency Plan) trong kiểm soát chiến lược là gì?', opts: [
    'Chuẩn bị sẵn phương án hành động thay thế để kích hoạt nhanh khi các sự kiện rủi ro trọng yếu xảy ra, giảm thiểu thời gian lúng túng và thiệt hại',
    'Thay thế hoàn toàn kế hoạch chiến lược chính thức ngay từ đầu năm',
    'Dùng để ghi nhận chi phí hành chính văn phòng hàng tháng',
    'Ngăn chặn hoàn toàn mọi biến động kinh tế vĩ mô trên thế giới'
  ], exp: 'Kế hoạch dự phòng tăng tốc độ phản ứng chiến lược trước các cú sốc lớn như đứt gãy chuỗi cung ứng, biến động tỷ giá hay khủng hoảng truyền thông.' },
  { ch: 9, lvl: 'Vận dụng', q: 'Trong bản đồ chiến lược BSC của một doanh nghiệp bán lẻ, mối quan hệ nhân quả logic đi từ nền tảng lên kết quả cuối cùng theo trình tự nào?', opts: [
    'Đào tạo nhân viên am hiểu sản phẩm (Học hỏi) -> Tư vấn nhanh và chuẩn xác (Quy trình) -> Khách hàng hài lòng quay lại (Khách hàng) -> Tăng trưởng doanh thu bền vững (Tài chính)',
    'Tăng trưởng lợi nhuận -> Giảm giờ đào tạo -> Tăng thời gian chờ của khách -> Giảm chất lượng quy trình',
    'Tài chính quyết định trực tiếp mà không cần quy trình hay nhân sự',
    'Bốn khía cạnh hoạt động độc lập hoàn toàn không liên kết với nhau'
  ], exp: 'Bản đồ chiến lược (Strategy Map) liên kết chuỗi nhân quả từ dưới lên trên: Học hỏi phát triển -> Quy trình nội bộ -> Khách hàng -> Tài chính.' },
  { ch: 9, lvl: 'Vận dụng', q: 'Khi kiểm soát chiến lược giữa năm, doanh nghiệp phát hiện đối thủ lớn vừa tung công nghệ mới khiến thị phần sụt giảm 6% và mục tiêu doanh thu không còn khả thi theo cách làm cũ. Hành động đúng đắn là gì?', opts: [
    'Rà soát lại các giả định nền tảng trong EFE/IFE và kịp thời điều chỉnh kế hoạch hành động hoặc tái phân bổ nguồn lực thích ứng',
    'Giữ nguyên kế hoạch cũ chờ đến hết 5 năm mới đánh giá lại',
    'Yêu cầu bộ phận kế toán điều chỉnh cách ghi nhận số liệu cho đẹp báo cáo',
    'Ngừng toàn bộ hoạt động đo lường KPI trong 6 tháng cuối năm'
  ], exp: 'Đánh giá chiến lược hiệu quả phải dẫn đến hành động điều chỉnh kịp thời trước khi sai lệch vượt tầm kiểm soát.' },
  { ch: 9, lvl: 'Vận dụng', q: 'Chỉ số "Số giờ đào tạo kỹ năng số trung bình trên mỗi nhân viên" và "Tỷ lệ gắn kết nhân sự" thuộc khía cạnh nào của Thẻ điểm cân bằng BSC?', opts: [
    'Khía cạnh Học hỏi và phát triển (Learning and Growth)',
    'Khía cạnh Tài chính',
    'Khía cạnh Khách hàng',
    'Khía cạnh Quy trình giao nhận'
  ], exp: 'Năng lực đội ngũ, hệ thống công nghệ thông tin và văn hóa tổ chức là ba trụ cột của khía cạnh Học hỏi và phát triển.' },
  { ch: 9, lvl: 'Vận dụng cao', q: 'Một doanh nghiệp thiết lập tới 28 chỉ số KPI cho mỗi trưởng bộ phận dẫn đến việc nhân viên mất hàng giờ làm báo cáo nhưng kết quả kinh doanh không cải thiện. Nguyên nhân quản trị cốt lõi là gì?', opts: [
    'Dàn trải quá nhiều chỉ số không phân biệt đâu là yếu tố sống còn, làm phân tán sự tập trung nguồn lực và tăng chi phí hành chính đối phó',
    'Vì doanh nghiệp áp dụng Thẻ điểm cân bằng BSC',
    'Vì 28 chỉ số vẫn là quá ít so với yêu cầu chuẩn mực',
    'Vì nhân viên không cần đo lường hiệu suất làm việc'
  ], exp: 'Hệ thống kiểm soát chiến lược tốt phải tinh gọn, tập trung vào các chỉ số trọng yếu (thường 3 đến 5 KPI cốt lõi mỗi vai trò) bám sát trực tiếp mục tiêu chiến lược.' }
];

const questions = buildQuestions(meta, raw);
saveSubjectQuestions('strategic-management', questions);
