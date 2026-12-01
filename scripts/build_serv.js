import fs from 'fs';
import { buildQuestions, saveSubjectQuestions } from './question_helper.js';

const subjects = JSON.parse(fs.readFileSync('src/data/subjects.json', 'utf8'));
const meta = { ...subjects.find(s => s.id === 'production-and-service'), prefix: 'serv' };

// 90 unique questions (10 per chapter x 9 chapters)
const raw = [
  // CHƯƠNG 1: TỔNG QUAN VỀ HỆ THỐNG SẢN XUẤT VÀ DỊCH VỤ (10 câu)
  { ch: 1, lvl: 'Nhận biết', q: 'Bốn đặc tính cơ bản phân biệt dịch vụ với sản xuất sản phẩm hàng hóa vật chất (mô hình IHIP) là:', opts: [
    'Tính vô hình (Intangibility), Tính không đồng nhất (Heterogeneity), Tính đồng thời (Inseparability), và Tính dễ phân hủy (Perishability)',
    'Tính cố định, Tính độc quyền, Tính bền vững, và Tính có thể lưu kho',
    'Tính chịu lực, Tính dẫn điện, Tính chống ẩm, và Tính phát quang',
    'Tính sinh lời, Tính khấu hao, Tính thanh khoản, và Tính rủi ro vốn'
  ], exp: 'Mô hình IHIP kinh điển xác định 4 thuộc tính bản chất của dịch vụ: Vô hình, Dị biệt khó chuẩn hóa, Sản xuất và tiêu dùng đồng thời, Không thể cất trữ vào kho.' },
  { ch: 1, lvl: 'Nhận biết', q: 'Khái niệm "Gói dịch vụ" (Service Package) theo James Fitzsimmons bao gồm 5 thành phần nào?', opts: [
    'Phương tiện hỗ trợ, Hàng hóa tạo điều kiện, Thông tin, Dịch vụ hiện diện rõ ràng, và Dịch vụ tiềm ẩn',
    'Vỏ hộp bao bì, Tem chống hàng giả, Hóa đơn VAT, Giấy bảo hành, và Túi nilon',
    'Tiền mặt, Thẻ tín dụng, Mã QR ngân hàng, Séc chuyển khoản, và Tiền ảo',
    'Trang web, Biển quảng cáo, Đồng phục nhân viên, Bàn tiếp khách, và Điều hòa'
  ], exp: 'Gói dịch vụ gồm: Supporting facility, Facilitating goods, Information, Explicit services, và Implicit services cấu thành trải nghiệm tổng thể của khách hàng.' },
  { ch: 1, lvl: 'Thông hiểu', q: 'Đặc tính "Đồng thời giữa sản xuất và tiêu dùng" (Inseparability) của dịch vụ dẫn đến hệ quả quản trị nào?', opts: [
    'Khách hàng trực tiếp tham gia vào quá trình cung ứng dịch vụ với tư cách là người đồng sản xuất (Co-producer)',
    'Doanh nghiệp có thể sản xuất tích trữ sẵn hàng triệu sản phẩm trong kho khi vắng khách',
    'Có thể tiến hành kiểm tra KCS chất lượng trước khi dịch vụ được chuyển giao cho khách hàng',
    'Khách hàng hoàn toàn không thể đánh giá được chất lượng dịch vụ'
  ], exp: 'Do sự tiếp xúc trực tiếp, khách hàng hiện diện trong quy trình sản xuất (ví dụ bệnh nhân tại phòng khám), đóng vai trò đồng sáng tạo giá trị.' },
  { ch: 1, lvl: 'Thông hiểu', q: 'Đặc tính "Dễ phân hủy / Không thể lưu kho" (Perishability) của dịch vụ đặt ra bài toán quản trị cấp bách nào?', opts: [
    'Đồng bộ hóa năng lực cung ứng với sự biến động thất thường của nhu cầu khách hàng theo từng khung giờ',
    'Xây dựng các kho chứa hàng có diện tích hàng ngàn mét vuông',
    'Phun hóa chất bảo quản để dịch vụ không bị mốc hỏng',
    'Đóng gói hút chân không dịch vụ trước khi xuất khẩu'
  ], exp: 'Một ghế máy bay cất cánh còn trống hay một phòng khách sạn không có khách ở đêm nay sẽ mất đi vĩnh viễn doanh thu, đòi hỏi kỹ thuật khớp cung - cầu sắc bén.' },
  { ch: 1, lvl: 'Thông hiểu', q: 'Ma trận Quy trình Dịch vụ (Service Process Matrix) của Roger Schmenner phân loại dịch vụ dựa trên hai chiều kích nào?', opts: [
    'Mức độ tương tác / Tùy biến (Degree of interaction and customization) và Mức độ thâm dụng lao động (Degree of labor intensity)',
    'Giá bán dịch vụ và Chi phí thuê mặt bằng',
    'Số lượng nhân viên và Tổng tài sản cố định',
    'Tuổi thọ thương hiệu và Vốn góp điều lệ'
  ], exp: 'Ma trận Schmenner chia 4 nhóm dịch vụ: Dịch vụ đại chúng (Mass service), Nhà máy dịch vụ (Service factory), Dịch vụ chuyên nghiệp (Professional service), và Cửa hàng dịch vụ (Service shop).' },
  { ch: 1, lvl: 'Vận dụng', q: 'Một công ty luật chuyên tư vấn các vụ kiện sáp nhập xuyên quốc gia phức tạp thuộc góc nào trong Ma trận quy trình dịch vụ?', opts: [
    'Dịch vụ chuyên nghiệp (Professional Service: Mức độ tùy biến cao, Thâm dụng lao động cao)',
    'Nhà máy dịch vụ (Service Factory: Thâm dụng vốn cao, Tùy biến thấp)',
    'Dịch vụ đại chúng (Mass Service: Thâm dụng lao động cao, Tùy biến thấp)',
    'Cơ sở tự phục vụ tự động (Automated Kiosk)'
  ], exp: 'Tư vấn pháp lý đòi hỏi chuyên môn cá nhân hóa cao cho từng khách hàng và sử dụng nhiều giờ công của các luật sư cao cấp.' },
  { ch: 1, lvl: 'Thông hiểu', q: 'Hiện tượng "Phục vụ hóa sản phẩm" (Servitization of Manufacturing) trong kinh doanh hiện đại là gì?', opts: [
    'Các doanh nghiệp sản xuất chuyển từ bán sản phẩm đơn thuần sang cung cấp giải pháp trọn gói kèm dịch vụ bảo dưỡng, vận hành và tư vấn',
    'Các nhà máy đóng cửa sản xuất để mở các quán nước giải khát',
    'Ép buộc người mua hàng phải làm phục vụ viên trong nhà máy',
    'Tặng kèm các bữa ăn miễn phí cho khách mua máy bay'
  ], exp: 'Servitization (như Rolls-Royce không chỉ bán động cơ máy bay mà bán "Power-by-the-Hour" - giờ bay vận hành an toàn) giúp tạo doanh thu bền vững và gắn kết khách hàng.' },
  { ch: 1, lvl: 'Vận dụng', q: 'Một hãng hàng không giá rẻ và một khu nghỉ dưỡng khách sạn 5 sao có đặc điểm vận hành chung nào?', opts: [
    'Đều thuộc mô hình "Nhà máy dịch vụ" (Service Factory) với mức đầu tư vốn máy móc cơ sở hạ tầng rất lớn',
    'Đều có chi phí nhân công bằng 0',
    'Đều không có bất kỳ rủi ro nào về biến động nhu cầu',
    'Đều chỉ hoạt động vào ban đêm'
  ], exp: 'Cả hai đều có mức đầu tư tài sản cố định khổng lồ (máy bay, tòa nhà resort), thâm dụng vốn cao và chi phí biên phục vụ thêm một khách là tương đối nhỏ.' },
  { ch: 1, lvl: 'Thông hiểu', q: 'Khái niệm "Khoảnh khắc sự thật" (Moment of Truth) do Jan Carlzon khởi xướng trong quản trị dịch vụ mang ý nghĩa gì?', opts: [
    'Mọi điểm tiếp xúc trực tiếp giữa khách hàng và nhân viên tổ chức, nơi chất lượng dịch vụ được kiểm nghiệm và cảm nhận tức thì',
    'Thời điểm thanh tra thuế vào lập biên bản xử phạt công ty',
    'Giờ mở cửa văn phòng giao dịch vào buổi sáng',
    'Khoảnh khắc ký kết hợp đồng công chứng chuyển nhượng vốn'
  ], exp: 'Moment of Truth là những giây phút tiếp xúc định đoạt: chỉ cần một thái độ ứng xử không tốt của nhân viên tuyến đầu sẽ phá hủy toàn bộ ấn tượng tốt đẹp của khách.' },
  { ch: 1, lvl: 'Vận dụng cao', q: 'Để giải quyết xung đột cố hữu giữa tính hiệu quả kinh tế theo quy mô (chuẩn hóa) và sự hài lòng của khách hàng (cá nhân hóa) trong dịch vụ, giải pháp chiến lược tối ưu là:', opts: [
    'Tùy biến đại chúng (Mass Customization) và tách biệt rõ ràng giữa khu vực hậu trường (Back-office) chuẩn hóa và tiền sảnh (Front-office) linh hoạt',
    'Từ chối mọi yêu cầu đặc biệt của khách hàng và chỉ phục vụ duy nhất 1 kiểu mẫu',
    'Chuyển toàn bộ nhân viên tiền sảnh về làm việc trong kho',
    'Tăng giá dịch vụ lên gấp mười lần để giảm bớt số lượng khách hàng'
  ], exp: 'Thiết kế hệ thống dịch vụ theo mô hình Front-stage/Back-stage giúp tối đa hóa hiệu suất xử lý ở hậu trường mà vẫn tạo cảm giác được chăm sóc riêng biệt ở tiền sảnh.' },

  // CHƯƠNG 2: THIẾT KẾ SẢN PHẨM VÀ PHÁT TRIỂN DỊCH VỤ MỚI (10 câu)
  { ch: 2, lvl: 'Nhận biết', q: 'Công cụ "Sơ đồ thiết kế dịch vụ" (Service Blueprinting) có thành phần nhận diện đặc thù nào so với lưu đồ sản xuất thông thường?', opts: [
    'Đường ranh giới khả kiến (Line of Visibility) phân tách hoạt động tiền sảnh có thể nhìn thấy và hoạt động hậu trường ẩn giấu',
    'Bảng cân đối dòng tiền phát sinh theo ngày',
    'Danh sách họ tên và số căn cước công dân của khách hàng',
    'Bản đồ vị trí các cột mốc ranh giới đất đai'
  ], exp: 'Service Blueprint vạch rõ 3 đường phân cách: Line of interaction (tương tác khách), Line of visibility (nhìn thấy được), và Line of internal interaction (hỗ trợ hậu trường).' },
  { ch: 2, lvl: 'Nhận biết', q: 'Triển khai chức năng chất lượng (QFD - Quality Function Deployment) thông qua "Ngôi nhà chất lượng" (House of Quality) nhằm mục đích gì?', opts: [
    'Chuyển hóa tiếng nói và mong muốn của khách hàng (VoC) thành các thông số kỹ thuật thiết kế kỹ thuật cụ thể',
    'Tính toán khối lượng xi măng và sắt thép cần thiết để xây trụ sở công ty',
    'Lập dự toán chi phí tiền thuê bảo vệ và lao công tòa nhà',
    'Thiết kế phòng trưng bày sản phẩm theo phong thủy'
  ], exp: 'House of Quality là ma trận đa chiều ánh xạ giữa "Cái gì" (Customer requirements) và "Như thế nào" (Engineering characteristics) để bảo đảm sản phẩm đáp ứng kỳ vọng thị trường.' },
  { ch: 2, lvl: 'Thông hiểu', q: 'Thiết kế sản phẩm theo phương pháp "Kỹ thuật đồng thời" (Concurrent / Simultaneous Engineering) vượt trội hơn kỹ thuật truyền thống tuần tự ở chỗ nào?', opts: [
    'Các bộ phận Thiết kế, Sản xuất, Mua hàng và Marketing cùng tham gia song song ngay từ đầu, giúp rút ngắn chu kỳ phát triển và giảm chi phí sửa đổi',
    'Mỗi phòng ban chỉ làm việc một mình và chuyển giao hồ sơ qua một bức tường ngăn cách',
    'Không cần phải chế tạo thử sản phẩm mẫu',
    'Loại bỏ hoàn toàn công đoạn thử nghiệm độ bền sản phẩm'
  ], exp: 'Concurrent engineering phá bỏ rào cản ngăn cách (throw-it-over-the-wall), tích hợp phản hồi sản xuất và lắp ráp ngay từ bản vẽ thiết kế sơ bộ.' },
  { ch: 2, lvl: 'Thông hiểu', q: 'Nguyên lý Thiết kế vì sản xuất và lắp ráp (DFMA - Design for Manufacture and Assembly) hướng tới mục tiêu cốt lõi nào?', opts: [
    'Đơn giản hóa cấu trúc sản phẩm, giảm số lượng chi tiết linh kiện và chuẩn hóa để lắp ráp dễ dàng, nhanh chóng và ít sai sót',
    'Thiết kế sản phẩm càng nhiều chi tiết phức tạp càng tốt để khó bị sao chép',
    'Sử dụng các loại ốc vít có kích thước đặc biệt không thể mua được trên thị trường',
    'Bắt buộc công nhân phải sử dụng kính lúp khi thao tác'
  ], exp: 'DFMA giảm thiểu số lượng linh kiện, thiết kế tự định vị và loại bỏ thao tác chỉnh sửa, giúp hạ giá thành sản xuất và nâng cao độ tin cậy.' },
  { ch: 2, lvl: 'Thông hiểu', q: 'Thiết kế theo mô-đun (Modular Design) mang lại ưu thế chiến lược nổi bật nào cho doanh nghiệp?', opts: [
    'Cho phép tạo ra vô số biến thể sản phẩm khác nhau bằng cách kết hợp các cụm linh kiện chuẩn hóa sẵn có với chi phí thấp',
    'Ngăn cản hoàn toàn việc sửa chữa hay thay thế linh kiện khi hỏng',
    'Làm cho sản phẩm trở nên cực kỳ nặng nề và cồng kềnh',
    'Buộc khách hàng phải tự chế tạo linh kiện tại nhà'
  ], exp: 'Modular design là chìa khóa của tùy biến đại chúng (như máy tính cá nhân hoặc đồ nội thất IKEA), vừa đáp ứng nhu cầu đa dạng vừa giữ được lợi thế quy mô.' },
  { ch: 2, lvl: 'Vận dụng', q: 'Một ngân hàng số thiết kế quy trình mở tài khoản qua eKYC trên điện thoại: nếu hệ thống tự động xác thực khuôn mặt thất bại 3 lần thì sẽ tự chuyển sang kết nối cuộc gọi video với chuyên viên. Trong Service Blueprint, điểm này được gọi là gì?', opts: [
    'Điểm lỗi tiềm tàng và Kế hoạch khắc phục dự phòng (Fail point and Recovery path)',
    'Đường ranh giới nội bộ',
    'Khoản thanh toán phụ phí ngoài luồng',
    'Lệnh cấm giao dịch vĩnh viễn'
  ], exp: 'Service blueprint định vị các Fail points (điểm dễ trục trặc) và thiết kế sẵn quy trình dự phòng xử lý để bảo đảm trải nghiệm khách hàng không bị tắc nghẽn.' },
  { ch: 2, lvl: 'Thông hiểu', q: 'Mô hình Kano phân loại các thuộc tính chất lượng của sản phẩm / dịch vụ thành 3 nhóm cơ bản nào?', opts: [
    'Thuộc tính cơ bản bắt buộc (Must-be), Thuộc tính tính năng tỷ lệ thuận (One-dimensional), và Thuộc tính gây thích thú bất ngờ (Attractive/Delighter)',
    'Thuộc tính rẻ tiền, Thuộc tính trung bình, và Thuộc tính đắt tiền',
    'Thuộc tính nhập khẩu, Thuộc tính nội địa, và Thuộc tính liên doanh',
    'Thuộc tính nhìn thấy, Thuộc tính ngửi thấy, và Thuộc tính nếm thấy'
  ], exp: 'Mô hình Kano phân biệt: Yếu tố tối thiểu đương nhiên phải có (Must-be), Yếu tố càng nhiều càng thỏa mãn (Performance), và Yếu tố gây ngạc nhiên tạo đột phá (Delighters).' },
  { ch: 2, lvl: 'Vận dụng', q: 'Khi một khách sạn trang bị điều hòa nhiệt độ hoạt động tốt trong phòng ngủ mùa hè, khách hàng coi đây là thuộc tính nào theo mô hình Kano?', opts: [
    'Thuộc tính bắt buộc (Must-be: có không khen, nhưng thiếu sẽ vô cùng tức giận)',
    'Thuộc tính gây thích thú bất ngờ (Delighter)',
    'Thuộc tính trung lập không quan tâm',
    'Thuộc tính tiêu cực gây thất vọng'
  ], exp: 'Điều hòa mát trong khách sạn là tiện nghi cơ bản hiển nhiên; nếu hoạt động khách coi là bình thường, nhưng nếu hỏng khách sẽ phàn nàn gay gắt.' },
  { ch: 2, lvl: 'Thông hiểu', q: 'Thiết kế bền vững hướng tới môi trường (Design for Environment - DfE) tuân thủ nguyên tắc 3R nào?', opts: [
    'Giảm thiểu (Reduce) - Tái sử dụng (Reuse) - Tái chế (Recycle)',
    'Nhanh (Rapid) - Đáng tin cậy (Reliable) - Mạnh mẽ (Robust)',
    'Đọc (Read) - Ghi (Record) - Báo cáo (Report)',
    'Nghiên cứu (Research) - Đổi mới (Revise) - Thưởng (Reward)'
  ], exp: 'Nguyên lý 3R của DfE hướng đến tối thiểu hóa phát thải tài nguyên, tái sử dụng linh kiện tháo rời và tái chế vật liệu khi hết vòng đời sản phẩm.' },
  { ch: 2, lvl: 'Vận dụng cao', q: 'Khi áp dụng tư duy "Design Thinking" vào thiết kế quy trình khám bệnh tại bệnh viện, bước đầu tiên bắt buộc phải là gì?', opts: [
    'Thấu cảm (Empathize): Quan sát, phỏng vấn và trực tiếp trải nghiệm cảm xúc sợ hãi, bối rối của người bệnh và thân nhân',
    'Mua ngay một dàn máy tính đắt tiền nhất để cài đặt phần mềm bệnh án điện tử',
    'Tăng gấp đôi giá viện phí để sàng lọc bệnh nhân nghèo',
    'Yêu cầu bác sĩ làm việc 24/24 không được nghỉ ngơi'
  ], exp: 'Design Thinking bắt đầu từ sự thấu cảm sâu sắc con người (Human-centered), đào sâu những nỗi đau (pain points) chưa được nói ra của người dùng.' },

  // CHƯƠNG 3: LỰA CHỌN QUY TRÌNH VÀ PHÂN TÍCH DÒNG CHẢY (10 câu)
  { ch: 3, lvl: 'Nhận biết', q: 'Năm loại hình cấu trúc quy trình sản xuất cơ bản được sắp xếp theo mức độ sản lượng từ thấp đến cao là:', opts: [
    'Quy trình dự án (Project) -> Quy trình đơn chiếc / Theo lô xưởng (Job shop / Batch) -> Quy trình lắp ráp (Repetitive / Assembly) -> Quy trình liên tục (Continuous)',
    'Quy trình thủ công -> Quy trình nửa tự động -> Quy trình toàn tự động -> Quy trình vũ trụ',
    'Quy trình trong nước -> Quy trình khu vực -> Quy trình đa quốc gia -> Quy trình toàn cầu',
    'Quy trình loại 1 -> Quy trình loại 2 -> Quy trình loại 3 -> Quy trình loại 4'
  ], exp: 'Ma trận Sản phẩm - Quy trình (Hayes & Wheelwright): Project (đơn chiếc quy mô lớn) -> Job Shop -> Batch -> Repetitive/Assembly Line -> Continuous (hóa chất, lọc dầu).' },
  { ch: 3, lvl: 'Nhận biết', q: 'Quy trình sản xuất liên tục (Continuous Process) có đặc trưng nhận diện nổi bật nào?', opts: [
    'Sản lượng cực lớn, sản phẩm chuẩn hóa cao độ, dòng nguyên liệu chảy liên tục không ngừng nghỉ 24/7 và thâm dụng vốn thiết bị tự động rất lớn',
    'Mỗi sản phẩm được làm thủ công bằng tay theo ý thích của từng người thợ',
    'Máy móc chỉ hoạt động 1 giờ mỗi tuần rồi nghỉ ngơi',
    'Công nhân có thể tùy ý thay đổi kích thước sản phẩm theo cảm xúc'
  ], exp: 'Áp dụng cho lọc dầu, nhà máy thép, sản xuất bia, hóa chất: đầu tư vốn khổng lồ, ngừng dây chuyền gây thiệt hại vô cùng nghiêm trọng.' },
  { ch: 3, lvl: 'Thông hiểu', q: 'Ma trận Sản phẩm - Quy trình (Product-Process Matrix) của Hayes và Wheelwright cảnh báo điều gì khi doanh nghiệp nằm lệch khỏi đường chéo chính?', opts: [
    'Doanh nghiệp sẽ rơi vào tình trạng thiếu linh hoạt (nếu quy trình quá cứng nhắc so với sản phẩm) hoặc chi phí sản xuất quá cao (nếu quy trình quá phân tán)',
    'Doanh nghiệp sẽ được miễn hoàn toàn thuế giá trị gia tăng',
    'Máy móc thiết bị sẽ tự động tăng công suất lên gấp đôi',
    'Công nhân sẽ đồng loạt yêu cầu tăng lương'
  ], exp: 'Đường chéo khớp giữa cấu trúc sản phẩm và quy trình: lệch khỏi đường chéo dẫn đến bất tương thích chiến lược, gây lãng phí chi phí hoặc mất tính thích ứng.' },
  { ch: 3, lvl: 'Thông hiểu', q: 'Khái niệm "Thời gian chu kỳ" (Cycle Time) trong phân tích dòng chảy quy trình được định nghĩa là:', opts: [
    'Khoảng thời gian bình quân giữa hai sản phẩm đầu ra hoàn chỉnh liên tiếp được tạo ra từ hệ thống',
    'Tổng thời gian tính từ khi xây dựng nhà máy đến khi giải thể',
    'Thời hạn bảo hành miễn phí của sản phẩm cho người tiêu dùng',
    'Thời gian công nhân ngủ trưa tại phân xưởng'
  ], exp: 'Cycle time = Thời gian hoạt động khả dụng / Sản lượng yêu cầu. Quy định nhịp độ (Takt time) xuất xưởng của các đơn vị thành phẩm kế tiếp nhau.' },
  { ch: 3, lvl: 'Thông hiểu', q: 'Khái niệm "Thời gian thông lượng" (Throughput Time / Lead Time) khác với "Thời gian chu kỳ" (Cycle Time) ở điểm nào?', opts: [
    'Thời gian thông lượng là toàn bộ thời gian cần thiết để một đơn vị sản phẩm đi qua từ đầu đến cuối toàn bộ các công đoạn của quy trình',
    'Thời gian thông lượng luôn bằng đúng 1 giây',
    'Thời gian thông lượng chỉ tính thời gian vận chuyển trên xe tải ngoài đường',
    'Hai khái niệm này hoàn toàn đồng nghĩa và có cùng một giá trị'
  ], exp: 'Throughput time tính hành trình của một đơn vị hàng hóa qua mọi khâu (gia công, chờ đợi, vận chuyển, kiểm định); Cycle time là nhịp xuất xưởng giữa 2 sản phẩm.' },
  { ch: 3, lvl: 'Vận dụng', q: 'Theo Định luật Little (Little\'s Law), mối quan hệ giữa Số lượng sản phẩm dở dang trong hệ thống (WIP), Tốc độ thông lượng (Throughput rate - R) và Thời gian thông lượng (Throughput time - T) là:', opts: [
    'WIP = R * T (hoặc Tồn kho = Tốc độ dòng chảy nhân với Thời gian lưu lại trong hệ thống)',
    'WIP = R / T',
    'WIP = T / R',
    'WIP = R + T'
  ], exp: 'Định luật Little kinh điển: I = R * T. Muốn giảm thời gian chờ đợi (T) tại tốc độ phục vụ cố định (R), bắt buộc phải cắt giảm mức tồn kho dở dang (WIP).' },
  { ch: 3, lvl: 'Vận dụng', q: 'Một quy trình phục vụ khách tại quầy gồm 3 bước nối tiếp: Bước 1 (2 phút/khách), Bước 2 (5 phút/khách), Bước 3 (3 phút/khách). Năng lực phục vụ tối đa của toàn bộ quy trình này bị khống chế ở mức:', opts: [
    '12 khách/giờ (do Bước 2 là trạm thắt nút cổ chai với 5 phút/khách)',
    '30 khách/giờ',
    '20 khách/giờ',
    '6 khách/giờ'
  ], exp: 'Bước 2 mất 5 phút/khách => Năng lực tối đa = 60 phút / 5 phút = 12 khách/giờ. Nút cổ chai quy định năng lực của toàn bộ chuỗi.' },
  { ch: 3, lvl: 'Thông hiểu', q: 'Hiện tượng "Tắc nghẽn / Dồn ứ" (Starving và Blocking) trong dây chuyền sản xuất có ý nghĩa là gì?', opts: [
    'Starving là công đoạn sau phải dừng chờ vì công đoạn trước làm chậm; Blocking là công đoạn trước phải dừng vì công đoạn sau đã đầy chỗ chứa',
    'Công nhân bị bỏ đói và dây chuyền bị khóa xích sắt',
    'Mất tín hiệu kết nối Internet toàn bộ nhà máy',
    'Máy tính văn phòng bị nhiễm virus mã độc'
  ], exp: 'Starving (đói việc) và Blocking (nghẽn lối ra) là hai biểu hiện mất cân bằng dây chuyền làm lãng phí năng lực vận hành.' },
  { ch: 3, lvl: 'Thông hiểu', q: 'Tái thiết kế quy trình kinh doanh (BPR - Business Process Reengineering) của Michael Hammer nhấn mạnh điều gì?', opts: [
    'Tư duy lại căn bản và tái thiết kế triệt để các quy trình nhằm đạt được sự cải thiện vượt bậc về chi phí, chất lượng, tốc độ và dịch vụ',
    'Chỉnh sửa nhỏ giọt từng chút một các biểu mẫu giấy tờ văn phòng cũ',
    'Mua thêm máy in mới để in báo cáo dày hơn',
    'Thay đổi màu sơn của tất cả các bàn ghế làm việc'
  ], exp: 'BPR là sự thay đổi mang tính cách mạng (Clean slate), đập đi xây lại quy trình từ gốc rễ dựa trên năng lực công nghệ thông tin để tạo đột phá.' },
  { ch: 3, lvl: 'Vận dụng cao', q: 'Để tối ưu hóa dòng chảy giá trị trong chuỗi quy trình cung ứng dịch vụ y tế, nhà phân tích quy trình sử dụng Bản đồ chuỗi giá trị (Value Stream Mapping - VSM) nhằm loại bỏ loại hoạt động nào?', opts: [
    'Các hoạt động không tạo ra giá trị gia tăng (Non-value-added activities) như thời gian bệnh nhân phải ngồi chờ đợi, di chuyển lòng vòng và điền lặp lại thông tin',
    'Hoạt động khám chữa bệnh trực tiếp của bác sĩ chuyên khoa',
    'Việc cấp phát thuốc theo đúng đơn thuốc đã kê',
    'Các xét nghiệm máu tối cần thiết để chẩn đoán bệnh'
  ], exp: 'VSM phân tách rõ: Hoạt động tạo giá trị gia tăng (VA), Không tạo giá trị nhưng cần thiết (NNVA), và Lãng phí thuần túy (NVA) để triệt tiêu triệt để.' },

  // CHƯƠNG 4: QUẢN LÝ CHẤT LƯỢNG DỊCH VỤ VÀ MÔ HÌNH SERVQUAL (10 câu)
  { ch: 4, lvl: 'Nhận biết', q: 'Chất lượng dịch vụ (Service Quality) được đo lường chuẩn xác nhất dựa trên thước đo nào?', opts: [
    'Mức độ chênh lệch giữa Sự kỳ vọng của khách hàng (Expectations) và Cảm nhận thực tế nhận được (Perceptions): Q = P - E',
    'Số lượng bằng cấp quốc tế treo trên tường phòng khách của giám đốc',
    'Chi phí quảng cáo đã chi ra trên truyền hình vào khung giờ vàng',
    'Độ dày của cuốn sổ tay quy định văn hóa ứng xử của nhân viên'
  ], exp: 'Theo Parasuraman, Zeithaml và Berry (PZB), chất lượng dịch vụ là khoảng cách giữa nhận thức thực tế của khách hàng so với kỳ vọng ban đầu của họ.' },
  { ch: 4, lvl: 'Nhận biết', q: 'Năm chiều kích cốt lõi đánh giá chất lượng dịch vụ trong thang đo SERVQUAL kinh điển bao gồm:', opts: [
    'Sự tin cậy (Reliability), Sự đáp ứng (Responsiveness), Năng lực phục vụ / Sự đảm bảo (Assurance), Sự đồng cảm (Empathy), và Phương tiện hữu hình (Tangibles)',
    'Giá rẻ, Giao nhanh, Khuyến mãi nhiều, Quà tặng kèm, và Đổi trả dễ',
    'Đồng phục đẹp, Bàn ghế sang trọng, Âm nhạc du dương, Hương thơm ngào ngạt, và Máy lạnh sâu',
    'Vốn lớn, Uy tín lâu năm, Quan hệ rộng, Thương hiệu quen, và Quy mô đông'
  ], exp: 'Thang đo RATER (Reliability, Assurance, Tangibles, Empathy, Responsiveness) là bộ khung chuẩn hóa toàn cầu đo lường chất lượng dịch vụ.' },
  { ch: 4, lvl: 'Thông hiểu', q: 'Trong 5 chiều kích của mô hình SERVQUAL, chiều kích nào thường được khách hàng đánh giá là quan trọng nhất?', opts: [
    'Sự tin cậy (Reliability: Thực hiện dịch vụ đúng cam kết, chuẩn xác, đáng tin cậy ngay từ lần đầu tiên)',
    'Phương tiện hữu hình (Tangibles)',
    'Màu sắc của biển quảng cáo',
    'Chất lượng giấy in biên nhận hóa đơn'
  ], exp: 'Hàng trăm nghiên cứu thực nghiệm xác nhận: Reliability là nền tảng cốt lõi của chất lượng dịch vụ; nếu không làm đúng cam kết thì mọi sự đồng cảm hay cơ sở vật chất đều vô nghĩa.' },
  { ch: 4, lvl: 'Thông hiểu', q: 'Trong Mô hình 5 khoảng cách chất lượng dịch vụ (Gap Model of Service Quality), Khoảng cách 1 (Gap 1) xảy ra do:', opts: [
    'Ban lãnh đạo không thấu hiểu chính xác những gì khách hàng thực sự kỳ vọng',
    'Nhân viên tiếp tân cố tình nói dối khách hàng',
    'Hệ thống máy chủ mạng bị mất kết nối Internet',
    'Khách hàng quên mang theo tiền mặt khi thanh toán'
  ], exp: 'Gap 1 (Management Perception Gap): Khoảng cách nhận thức giữa kỳ vọng của khách hàng và sự thấu hiểu của cấp quản trị do thiếu nghiên cứu thị trường.' },
  { ch: 4, lvl: 'Thông hiểu', q: 'Khoảng cách 5 (Gap 5) trong mô hình PZB là khoảng cách nào và chịu tác động trực tiếp từ đâu?', opts: [
    'Khoảng cách giữa Dịch vụ kỳ vọng và Dịch vụ cảm nhận; là hàm số tích lũy của 4 khoảng cách nội bộ phía trước (Gap 1 + Gap 2 + Gap 3 + Gap 4)',
    'Khoảng cách địa lý từ nhà khách hàng đến trụ sở công ty',
    'Khoảng cách về chênh lệch tỷ giá giữa đồng USD và VND',
    'Khoảng cách tuổi tác giữa nhân viên và khách hàng'
  ], exp: 'Gap 5 là khoảng cách chất lượng dịch vụ cảm nhận cuối cùng của khách hàng; để xóa bỏ Gap 5, doanh nghiệp phải đóng kín 4 khoảng cách nội bộ (Gaps 1-4).' },
  { ch: 4, lvl: 'Thông hiểu', q: 'Khái niệm "Phục hồi dịch vụ" (Service Recovery) trong quản trị dịch vụ là gì?', opts: [
    'Những hành động có hệ thống mà doanh nghiệp thực hiện để giải quyết sai sót và lấy lại niềm tin của khách hàng sau khi sự cố dịch vụ xảy ra',
    'Việc khởi kiện khách hàng vì hành vi làm hư hỏng tài sản công ty',
    'Đóng cửa cơ sở kinh doanh trong vòng 1 tháng để sửa chữa',
    'Cắt toàn bộ tiền thưởng của nhân viên làm hỏng việc'
  ], exp: 'Service Recovery biến một trải nghiệm tồi tệ thành cơ hội gắn kết thông qua việc lắng nghe, xin lỗi chân thành, khắc phục nhanh chóng và đền bù thỏa đáng.' },
  { ch: 4, lvl: 'Thông hiểu', q: 'Hiện tượng "Nghịch lý phục hồi dịch vụ" (Service Recovery Paradox) mô tả tình huống kỳ diệu nào?', opts: [
    'Khách hàng gặp sự cố dịch vụ nhưng được xử lý xuất sắc có thể trở nên trung thành và hài lòng hơn cả khách hàng chưa từng gặp sự cố',
    'Khách hàng không bao giờ than phiền là những người sẽ rời bỏ công ty nhanh nhất',
    'Càng phục vụ tệ hại thì doanh thu của công ty lại càng tăng cao',
    'Khách hàng luôn muốn nhận bồi thường bằng cổ phiếu'
  ], exp: 'Nghịch lý xảy ra khi quy trình phục hồi vượt trên cả kỳ vọng, chứng minh tinh thần trách nhiệm và sự tận tụy của thương hiệu trong cơn khủng hoảng cá nhân của khách.' },
  { ch: 4, lvl: 'Vận dụng', q: 'Một hãng bán lẻ trực tuyến ban hành chính sách "Đảm bảo dịch vụ vô điều kiện" (Unconditional Service Guarantee): Nếu giao trễ quá 30 phút, bữa ăn hoàn toàn miễn phí. Cam kết này mang lại lợi ích quản trị lớn nhất là gì?', opts: [
    'Xóa bỏ hoàn toàn rủi ro cảm nhận của khách hàng, đồng thời tạo áp lực nội bộ buộc toàn bộ quy trình phải vận hành chuẩn xác',
    'Làm cho công ty nhanh chóng rơi vào tình trạng phá sản vì phải tặng đồ miễn phí',
    'Khách hàng sẽ luôn cố tình chặn xe giao hàng để được ăn miễn phí',
    'Miễn trừ hoàn toàn trách nhiệm pháp lý cho nhân viên giao hàng'
  ], exp: 'Bảo hành dịch vụ mạnh mẽ định vị niềm tin trên thị trường và hoạt động như cơ chế cảnh báo sớm buộc quy trình nội bộ phải đạt độ tin cậy tuyệt đối.' },
  { ch: 4, lvl: 'Vận dụng', q: 'Chỉ số đo lường mức độ thiện cảm của khách hàng Net Promoter Score (NPS) được tính toán dựa trên câu hỏi cốt lõi nào?', opts: [
    '"Trên thang điểm từ 0 đến 10, khả năng quý khách sẽ giới thiệu công ty/dịch vụ của chúng tôi cho bạn bè hoặc đồng nghiệp là bao nhiêu?"',
    '"Quý khách có nghĩ rằng công ty chúng tôi có nhiều tiền mặt hay không?"',
    '"Quý khách đã chi tiêu bao nhiêu tiền trong vòng 1 năm qua?"',
    '"Quý khách có muốn mua cổ phiếu của công ty chúng tôi hay không?"'
  ], exp: 'NPS = % Người ủng hộ (Promoters: 9-10 điểm) trừ đi % Người chỉ trích gièm pha (Detractors: 0-6 điểm); phản ánh tiềm năng tăng trưởng hữu cơ của doanh nghiệp.' },
  { ch: 4, lvl: 'Vận dụng cao', q: 'Khi triển khai hệ thống quản trị chất lượng dịch vụ số, việc thu thập phản hồi của khách hàng (VoC) theo thời gian thực (Real-time feedback) giúp tổ chức giải quyết được khoảng cách nào hiệu quả nhất?', opts: [
    'Đóng kín Khoảng cách 3 (Sai lệch giữa tiêu chuẩn dịch vụ và thực tế chuyển giao) bằng cách can thiệp điều chỉnh tức thì trước khi khách rời đi',
    'Xóa bỏ thuế tiêu thụ đặc biệt của ngành dịch vụ',
    'Loại bỏ hoàn toàn sự phụ thuộc vào hạ tầng máy chủ',
    'Giảm tiền lương chi trả cho đội ngũ lập trình viên'
  ], exp: 'Phản hồi tức thì qua app/màn hình đánh giá tại chỗ giúp nhà quản lý phát hiện sự cố ngay tại thời điểm phục vụ và cứu vãn tình huống trước khi trở thành khiếu nại công khai.' },

  // CHƯƠNG 5: QUẢN LÝ HÀNG CHỜ VÀ LÝ THUYẾT XẾP HÀNG (QUEUING THEORY) (10 câu)
  { ch: 5, lvl: 'Nhận biết', q: 'Trong Lý thuyết xếp hàng, ký hiệu chuẩn Kendall M/M/1 biểu thị một hệ thống dịch vụ có đặc trưng nào?', opts: [
    'Dòng khách đến ngẫu nhiên theo phân phối Poisson (Markovian), thời gian phục vụ phân phối số mũ (Markovian), và có 1 kênh/quầy phục vụ duy nhất',
    'Khách hàng bắt buộc phải là nam giới, phục vụ trong 1 phút, tại 1 địa điểm cố định',
    'Hệ thống quản lý sản xuất cơ khí gồm 1 máy dập kim loại nặng',
    'Kế hoạch sản xuất hàng tháng của phân xưởng dệt sợi'
  ], exp: 'Ký hiệu Kendall A/B/c: A là quy luật đến (M = Poisson), B là quy luật thời gian phục vụ (M = Số mũ), c là số lượng máy/quầy phục vụ song song (1 server).' },
  { ch: 5, lvl: 'Nhận biết', q: 'Hai chi phí đánh đổi cơ bản trong mô hình quản trị hàng chờ là gì?', opts: [
    'Chi phí nâng cao năng lực phục vụ (Cung cấp thêm quầy/nhân viên) và Chi phí chờ đợi của khách hàng (Mất khách, suy giảm uy tín, lãng phí thời gian)',
    'Chi phí quảng cáo trên báo chí và Chi phí in ấn catalogue',
    'Chi phí tiền điện chiếu sáng và Tiền nước sinh hoạt',
    'Chi phí đồng phục nhân viên và Chi phí gửi xe của khách'
  ], exp: 'Mô hình chi phí hàng chờ tìm điểm dung hòa tối ưu (Tổng chi phí nhỏ nhất) giữa Chi phí năng lực cung ứng (tăng khi thêm quầy) và Chi phí chờ đợi (giảm khi thêm quầy).' },
  { ch: 5, lvl: 'Thông hiểu', q: 'Điều kiện tiên quyết để một hệ thống xếp hàng M/M/1 không rơi vào tình trạng hàng chờ dài vô hạn (bùng nổ tắc nghẽn) là:', opts: [
    'Tốc độ phục vụ trung bình (mu) phải lớn hơn Tốc độ khách đến trung bình (lambda), hay hệ số sử dụng rho = lambda / mu < 1',
    'Tốc độ khách đến phải luôn gấp đôi tốc độ phục vụ',
    'Tất cả khách hàng đều phải thanh toán bằng thẻ tín dụng quốc tế',
    'Số lượng ghế ngồi trong phòng chờ phải lớn hơn 1 triệu chiếc'
  ], exp: 'Nếu lambda >= mu, số lượng người đến nhanh hơn khả năng giải quyết của quầy; dòng người xếp hàng sẽ tích lũy dài ra vô hạn theo thời gian.' },
  { ch: 5, lvl: 'Thông hiểu', q: 'Hiện tượng "Khách bỏ đi" (Balking) và "Khách bỏ dở hàng chờ" (Reneging) trong hành vi xếp hàng lần lượt có nghĩa là:', opts: [
    'Balking: Thấy hàng chờ quá dài nên quyết định không vào xếp hàng; Reneging: Đã vào xếp hàng một lúc nhưng sốt ruột và bỏ đi trước khi được phục vụ',
    'Balking: Khách trả tiền thừa; Reneging: Khách đòi trả lại hàng',
    'Balking: Khách mua nhiều hàng; Reneging: Khách không mang theo tiền',
    'Hai hành vi này hoàn toàn giống nhau không có điểm khác biệt'
  ], exp: 'Balking xảy ra ngay từ cửa (không tham gia hàng); Reneging xảy ra trong hàng chờ (mất kiên nhẫn bỏ cuộc giữa chừng).' },
  { ch: 5, lvl: 'Vận dụng', q: 'Một cây xăng có 1 trụ bơm (M/M/1). Xe đến với tốc độ bình quân lambda = 20 xe/giờ. Nhân viên bơm được bình quân mu = 25 xe/giờ. Hệ số sử dụng (Tỷ lệ bận rộn) của trụ bơm này là:', opts: [
    '80% (rho = 20 / 25 = 0.8)',
    '125%',
    '50%',
    '20%'
  ], exp: 'Hệ số sử dụng rho = lambda / mu = 20 / 25 = 0.8 (80%). Xác suất trụ bơm nhàn rỗi là P_0 = 1 - rho = 20%.' },
  { ch: 5, lvl: 'Vận dụng', q: 'Với hệ thống trên (lambda = 20, mu = 25), số lượng xe trung bình đang có mặt trong toàn bộ hệ thống (L) là bao nhiêu chiếc?', opts: [
    '4 chiếc (L = lambda / (mu - lambda) = 20 / (25 - 20) = 4)',
    '1 chiếc',
    '5 chiếc',
    '0.8 chiếc'
  ], exp: 'Công thức M/M/1: L = lambda / (mu - lambda) = 20 / 5 = 4 xe (bao gồm cả xe đang được bơm và các xe đang đứng chờ trong hàng).' },
  { ch: 5, lvl: 'Thông hiểu', q: 'Mô hình "Một hàng rào đơn phục vụ nhiều quầy song song" (Snake Line / Single queue - Multiple servers) vượt trội hơn mô hình "Mỗi quầy một hàng riêng" ở điểm nào?', opts: [
    'Đảm bảo tuyệt đối nguyên tắc công bằng (đến trước phục vụ trước - FCFS), loại bỏ cảm giác ức chế khi chọn nhầm hàng đi chậm',
    'Làm cho khách hàng phải chờ đợi lâu hơn gấp mười lần',
    'Đòi hỏi diện tích mặt bằng rộng gấp một trăm lần',
    'Bắt buộc khách hàng phải mua vé trước 1 tháng'
  ], exp: 'Snake line triệt tiêu hiện tượng quầy trống nhưng khách vẫn phải chờ do kẹt ở hàng bên cạnh, đem lại cảm giác công bằng tuyệt đối cho khách hàng.' },
  { ch: 5, lvl: 'Thông hiểu', q: 'Theo nguyên lý tâm lý học hàng chờ của David Maister, "Thời gian chờ đợi không có việc gì làm" (Unoccupied time) tạo cảm giác như thế nào so với "Thời gian chờ đợi có việc để làm" (Occupied time)?', opts: [
    'Thời gian chờ không có việc gì làm luôn mang lại cảm giác dài hơn rất nhiều so với thời gian thực tế',
    'Thời gian chờ không có việc gì làm trôi qua nhanh như một cái chớp mắt',
    'Hai loại thời gian này mang lại cảm nhận hoàn toàn giống hệt nhau',
    'Khách hàng luôn thích ngồi nhìn vào bức tường trống không có gì'
  ], exp: 'Định luật tâm lý Maister: Giữ cho khách bận rộn (xem menu, xem tivi, đọc tạp chí, gương soi) làm phân tán sự chú ý và rút ngắn thời gian chờ đợi cảm nhận.' },
  { ch: 5, lvl: 'Vận dụng', q: 'Nhiều công viên giải trí (như Disneyland) lắp đặt hệ thống xếp hàng hình ziczac và bố trí các bảng thông báo thời gian chờ ước tính cố tình phóng đại hơn thực tế nhằm mục đích tâm lý gì?', opts: [
    'Che giấu chiều dài thực của dòng người, và tạo tâm lý vui sướng bất ngờ khi khách được vào chơi sớm hơn thời gian dự báo',
    'Để khách bị lạc đường không tìm thấy lối vào trò chơi',
    'Tiết kiệm chi phí chiếu sáng của công viên',
    'Buộc khách hàng phải quay về nhà ngay lập tức'
  ], exp: 'Kỳ vọng được quản trị khôn khéo: Dự báo 45 phút nhưng chỉ chờ 30 phút biến sự chờ đợi thành trải nghiệm vượt trên kỳ vọng của khách.' },
  { ch: 5, lvl: 'Vận dụng cao', q: 'Hệ thống xếp hàng ảo (Virtual Queuing) kết hợp ứng dụng đặt chỗ trên điện thoại di động giúp giải quyết triệt để vấn đề hàng chờ dịch vụ như thế nào?', opts: [
    'Chuyển đổi hoàn toàn thời gian chờ đợi vật lý mệt mỏi thành thời gian tự do có ích, giải phóng không gian mặt bằng và nâng cao trải nghiệm khách',
    'Bắt buộc khách hàng phải nộp phạt nếu không đến đúng từng giây',
    'Loại bỏ hoàn toàn sự tồn tại của các nhân viên phục vụ',
    'Tăng gấp đôi số lượng người chen lấn xô đẩy tại cửa ra vào'
  ], exp: 'Xếp hàng ảo qua app cho phép khách tự do dạo chơi mua sắm, nhận thông báo đẩy khi đến lượt, biến lãng phí thời gian thành trải nghiệm tiện nghi hiện đại.' },

  // CHƯƠNG 6: QUẢN TRỊ CHUỖI CUNG ỨNG SẢN XUẤT VÀ DỊCH VỤ (10 câu)
  { ch: 6, lvl: 'Nhận biết', q: 'Chuỗi cung ứng (Supply Chain) được định nghĩa chuẩn xác là gì?', opts: [
    'Mạng lưới toàn cầu các tổ chức, con người, công nghệ, hoạt động và tài nguyên phối hợp chuyển dịch sản phẩm/dịch vụ từ nhà cung cấp ban đầu đến khách hàng cuối cùng',
    'Đoàn xe tải chở hàng chạy trên đường cao tốc',
    'Hợp đồng mua bán ngoại thương ký kết giữa hai doanh nghiệp',
    'Dãy các kệ chứa hàng bằng sắt đặt trong nhà kho'
  ], exp: 'Chuỗi cung ứng kết nối dòng chảy vật chất, thông tin và tài chính từ khâu khai thác nguyên liệu thô qua gia công, phân phối đến tận tay người tiêu dùng cuối.' },
  { ch: 6, lvl: 'Nhận biết', q: 'Ba dòng chảy cơ bản luân chuyển liên tục trong bất kỳ chuỗi cung ứng nào bao gồm:', opts: [
    'Dòng sản phẩm/vật chất (Product/Physical flow), Dòng thông tin (Information flow), và Dòng tài chính/tiền tệ (Financial/Funds flow)',
    'Dòng điện, Dòng nước, và Dòng khí đốt',
    'Dòng xe cộ, Dòng người đi bộ, và Dòng hành lý',
    'Dòng văn bản, Dòng nghị quyết, và Dòng quy chế'
  ], exp: '3 dòng chảy huyết mạch: Sản phẩm chảy xuôi từ nguồn đến khách; Tài chính chảy ngược từ khách về nguồn; Thông tin chảy hai chiều tương hỗ.' },
  { ch: 6, lvl: 'Thông hiểu', q: 'Hiệu ứng "Chiếc roi da" (Bullwhip Effect) trong chuỗi cung ứng là hiện tượng gì?', opts: [
    'Sự biến động nhu cầu bị khuếch đại ngày càng lớn khi truyền ngược từ điểm bán lẻ ngược dòng lên nhà phân phối, nhà sản xuất và nhà cung cấp vật liệu',
    'Nhà quản lý sử dụng roi da để đốc thúc công nhân bốc dỡ hàng nhanh hơn',
    'Giá bán lẻ sản phẩm giảm mạnh theo hình xoắn ốc',
    'Chi phí vận chuyển đường biển tăng vọt do bão biển'
  ], exp: 'Bullwhip effect do méo mó thông tin, tích trữ an toàn đa tầng và đặt hàng theo lô lớn gây ra dao động tồn kho khổng lồ ở đầu nguồn chuỗi.' },
  { ch: 6, lvl: 'Thông hiểu', q: 'Nguyên nhân cốt lõi nào sau đây trực tiếp kích hoạt hiệu ứng Bullwhip Effect?', opts: [
    'Thiếu chia sẻ thông tin nhu cầu thực tế tại điểm bán (POS), đặt hàng theo lô lớn, và tâm lý găm hàng tích trữ khi khan hiếm',
    'Xe tải vận chuyển hàng hóa bị thủng lốp trên đường đi',
    'Công nhân nhà máy đồng loạt xin nghỉ phép vào ngày chủ nhật',
    'Nhà nước hạ lãi suất tái cấp vốn ngân hàng'
  ], exp: 'Chia sẻ dữ liệu POS thời gian thực và áp dụng Vendor-Managed Inventory (VMI) là giải pháp hàng đầu để dập tắt hiệu ứng roi da.' },
  { ch: 6, lvl: 'Thông hiểu', q: 'Mô hình Quản trị hàng tồn kho do nhà cung cấp quản lý (VMI - Vendor-Managed Inventory) có cơ chế hoạt động như thế nào?', opts: [
    'Nhà cung cấp chủ động tiếp cận dữ liệu tồn kho của người mua và tự chịu trách nhiệm quyết định thời điểm cũng như số lượng bổ sung hàng',
    'Người mua tự đến kho của nhà cung cấp để tự sản xuất hàng hóa',
    'Nhà cung cấp chiếm quyền sở hữu toàn bộ công ty của người mua',
    'Hàng hóa được phát miễn phí cho người qua đường'
  ], exp: 'VMI giúp nhà cung cấp chủ động điều phối kế hoạch sản xuất dựa trên mức tồn thực tế của khách hàng, giảm tồn kho an toàn cho cả hai bên.' },
  { ch: 6, lvl: 'Thông hiểu', q: 'Chiến lược Trì hoãn phân biệt sản phẩm (Postponement / Delayed Differentiation) mang lại ưu thế gì?', opts: [
    'Duy trì sản phẩm ở trạng thái chung bán thành phẩm lâu nhất có thể, chỉ hoàn thiện công đoạn cá nhân hóa sau khi nhận được đơn hàng thực tế',
    'Trì hoãn việc giao hàng cho khách hàng thêm 6 tháng để kiểm tra độ bền',
    'Từ chối trả lời email hỏi hàng của khách hàng tiềm năng',
    'Ngừng sản xuất sản phẩm vĩnh viễn không lý do'
  ], exp: 'Postponement (như Benetton dệt áo len màu mộc trước, chỉ nhuộm màu khi biết xu hướng màu hot mùa đó) giúp giảm tồn kho thành phẩm chuyên biệt và dự báo chuẩn xác hơn.' },
  { ch: 6, lvl: 'Thông hiểu', q: 'Kỹ thuật giao nhận hàng hóa qua kho "Cross-Docking" trong Logistics có đặc điểm vận hành nào?', opts: [
    'Hàng từ xe tải nhập vào được phân loại và bốc thẳng sang xe tải xuất xưởng ngay lập tức mà hầu như không cần lưu kho bảo quản',
    'Hàng hóa được ngâm dưới nước biển để khử trùng trước khi bán',
    'Xe chở hàng phải vượt qua các đường ray xe lửa nguy hiểm',
    'Tất cả hàng hóa bắt buộc phải được đóng trong các thùng gỗ lớn'
  ], exp: 'Cross-docking (nổi tiếng tại Walmart) luân chuyển hàng trong vòng dưới 24 giờ, triệt tiêu chi phí lưu kho và nhân công xếp dỡ hàng vào giá kệ.' },
  { ch: 6, lvl: 'Vận dụng', q: 'Theo phân loại ma trận chiến lược chuỗi cung ứng của Marshall Fisher, sản phẩm tiêu dùng chức năng (Functional Products) đòi hỏi chuỗi cung ứng thuộc loại nào?', opts: [
    'Chuỗi cung ứng hiệu quả chi phí vật chất (Physically Efficient Supply Chain)',
    'Chuỗi cung ứng thích ứng phản hồi nhanh nhạy (Market-Responsive Supply Chain)',
    'Chuỗi cung ứng hoàn toàn đóng kín không kết nối mạng',
    'Chuỗi cung ứng không có bất kỳ nhà kho nào'
  ], exp: 'Sản phẩm chức năng (nhu cầu ổn định, vòng đời dài, biên lợi nhuận thấp) cần chuỗi cung ứng tập trung tối ưu hóa chi phí và hiệu suất quy mô.' },
  { ch: 6, lvl: 'Vận dụng', q: 'Ngược lại, sản phẩm có tính chất đổi mới sáng tạo (Innovative Products như thời trang mùa, điện thoại công nghệ mới) cần chuỗi cung ứng nào?', opts: [
    'Chuỗi cung ứng thích ứng phản hồi nhanh (Responsive Supply Chain)',
    'Chuỗi cung ứng chi phí thấp tuyệt đối chậm chạp',
    'Chuỗi cung ứng dự trữ tồn kho khổng lồ trong 10 năm',
    'Chuỗi cung ứng hoàn toàn dựa vào vận tải đường thủy chậm'
  ], exp: 'Sản phẩm đổi mới (vòng đời ngắn vài tháng, nhu cầu khó đoán, biên lãi cao) cần chuỗi cung ứng tốc độ cao, linh hoạt để tránh lỗi thời và đứt hàng.' },
  { ch: 6, lvl: 'Vận dụng cao', q: 'Xu hướng "Nearshoring" và "Friendshoring" trong tái cấu trúc chuỗi cung ứng toàn cầu sau các đứt gãy đại dịch nhằm mục tiêu sống còn nào?', opts: [
    'Đưa sản xuất về gần thị trường tiêu thụ hoặc các quốc gia đồng minh thân thiện để tăng cường khả năng chống chịu (Resilience) và giảm thiểu rủi ro địa chính trị',
    'Tìm kiếm nơi có chi phí nhân công rẻ nhất thế giới bất chấp khoảng cách và bất ổn',
    'Chuyển sang chỉ sử dụng thư tay gửi qua đường bưu điện thay cho internet',
    'Xóa bỏ hoàn toàn việc giao thương buôn bán quốc tế'
  ], exp: 'Resilience (khả năng thích ứng chống chịu) đã thay thế tư duy tối ưu chi phí đơn thuần; đa dạng hóa nguồn cung và rút ngắn khoảng cách địa lý bảo vệ chuỗi trước cú sốc.' },

  // CHƯƠNG 7: QUẢN TRỊ TINH GỌN (LEAN OPERATIONS) VÀ JIT (10 câu)
  { ch: 7, lvl: 'Nhận biết', q: 'Hệ thống Sản xuất Tinh gọn (Lean Production) bắt nguồn từ hệ thống sản xuất của hãng xe hơi nào?', opts: [
    'Hệ thống sản xuất Toyota (TPS - Toyota Production System)',
    'Hãng xe hơi Ford của Mỹ',
    'Tập đoàn xe hơi Volkswagen của Đức',
    'Hãng siêu xe Ferrari của Ý'
  ], exp: 'Lean bắt nguồn từ TPS do Taiichi Ohno và Shigeo Shingo tiên phong phát triển sau Thế chiến II, định hình nền tảng quản trị sản xuất hiện đại.' },
  { ch: 7, lvl: 'Nhận biết', q: 'Mục tiêu tối thượng và cốt lõi nhất của triết lý Quản trị Tinh gọn (Lean) là gì?', opts: [
    'Loại bỏ triệt để mọi dạng lãng phí (Muda) trong toàn bộ chuỗi giá trị và liên tục tạo ra giá trị gia tăng tối đa cho khách hàng',
    'Sa thải 80% nhân viên của công ty để cắt giảm tiền lương',
    'Bán tháo toàn bộ máy móc nhà xưởng để chuyển sang kinh doanh chứng khoán',
    'Sản xuất sản phẩm có chất lượng thấp nhất có thể để bán giá rẻ'
  ], exp: 'Lean tập trung nhận diện và triệt tiêu 7 loại lãng phí (Muda), tối ưu hóa dòng chảy giá trị với chi phí và thời gian ngắn nhất.' },
  { ch: 7, lvl: 'Thông hiểu', q: 'Bảy loại lãng phí kinh điển (Muda) trong hệ thống Lean bao gồm:', opts: [
    'Sản xuất thừa, Chờ đợi, Vận chuyển, Quy trình thừa, Tồn kho dư thừa, Thao tác thừa, và Khuyết tật/Phế phẩm (TIMWOOD)',
    'Tiền bạc, Đất đai, Nhà cửa, Xe cộ, Máy bay, Tàu thủy và Vàng bạc',
    'Điện thoại, Nước máy, Xăng xe, Khí đốt, Internet, Báo giấy và Bút mực',
    'Ăn uống, Giải trí, Mua sắm, Du lịch, Thể thao, Ca nhạc và Khiêu vũ'
  ], exp: 'Chữ viết tắt TIMWOOD: Transportation, Inventory, Motion, Waiting, Overproduction, Overprocessing, Defects. Lãng phí số 1 nguy hiểm nhất là Sản xuất thừa.' },
  { ch: 7, lvl: 'Thông hiểu', q: 'Hệ thống Kéo (Pull System) khác với Hệ thống Đẩy (Push System) truyền thống ở điểm cốt lõi nào?', opts: [
    'Hệ thống Kéo chỉ sản xuất khi có tín hiệu nhu cầu thực tế từ công đoạn sau kéo về; Hệ thống Đẩy sản xuất theo lịch trình dự báo rồi đẩy vào kho',
    'Hệ thống Kéo dùng dây thừng để kéo hàng; Hệ thống Đẩy dùng tay công nhân để đẩy xe',
    'Hệ thống Kéo chỉ làm việc ngoài trời; Hệ thống Đẩy chỉ làm việc trong nhà',
    'Hai hệ thống này hoàn toàn giống nhau về mặt vận hành'
  ], exp: 'Push sản xuất dựa trên dự báo tích tồn kho; Pull (JIT) sản xuất chính xác cái gì, khi nào và số lượng bao nhiêu mà công đoạn sau yêu cầu.' },
  { ch: 7, lvl: 'Thông hiểu', q: 'Thẻ Kanban trong hệ thống sản xuất Just-in-Time đóng vai trò như thế nào?', opts: [
    'Là tín hiệu vật lý hoặc điện tử cấp quyền sản xuất hoặc lệnh vận chuyển chi tiết vật tư giữa các công đoạn',
    'Là thẻ chấm công đi làm hàng ngày của công nhân nhà máy',
    'Là thẻ ngân hàng dùng để rút tiền mặt tại cây ATM',
    'Là thẻ hội viên của câu lạc bộ thể thao công đoàn'
  ], exp: 'Kanban (nghĩa là biển hiệu/thẻ) là công cụ điều phối trực quan của hệ thống Pull, ngăn chặn tình trạng sản xuất vượt mức cho phép.' },
  { ch: 7, lvl: 'Thông hiểu', q: 'Kỹ thuật Chuyển đổi khuôn dập nhanh trong vòng dưới 10 phút (SMED - Single-Minute Exchange of Die) mang lại tác dụng gì?', opts: [
    'Cho phép sản xuất với quy mô lô cực nhỏ (Lot size = 1) mà không làm tăng chi phí chuẩn bị máy, nâng cao tính linh hoạt sản xuất',
    'Tăng thời gian dừng máy lên gấp mười lần để bảo dưỡng',
    'Buộc công nhân phải vứt bỏ khuôn cũ đi sau mỗi ca làm việc',
    'Chỉ được phép sử dụng cho các máy móc chạy bằng xăng dầu'
  ], exp: 'Shigeo Shingo phát minh SMED tách biệt thao tác chuẩn bị bên ngoài (External setup) và bên trong (Internal setup), hạ thời gian đổi mã từ nhiều giờ xuống dưới 10 phút.' },
  { ch: 7, lvl: 'Thông hiểu', q: 'Nguyên tắc 5S trong Lean là chữ viết tắt của 5 từ tiếng Nhật nào?', opts: [
    'Seiri (Sàng lọc) - Seiton (Sắp xếp) - Seiso (Sạch sẽ) - Seiketsu (Săn sóc) - Shitsuke (Sẵn sàng)',
    'Sushi - Sashimi - Sake - Samurai - Sayonara',
    'Sony - Sharp - Sanyo - Suzuki - Subaru',
    'Saigon - Songkhla - Seoul - Sydney - Seattle'
  ], exp: '5S là nền tảng của văn hóa nơi làm việc trực quan, an toàn và hiệu quả: Sort (Sàng lọc), Set in order (Sắp xếp), Shine (Sạch sẽ), Standardize (Chuẩn hóa), Sustain (Duy trì).' },
  { ch: 7, lvl: 'Thông hiểu', q: 'Khái niệm "Andon" và quyền tự chủ dừng dây chuyền (Jidoka / Autonomation) có ý nghĩa gì trong Lean?', opts: [
    'Hệ thống bảng đèn hiển thị trực quan cảnh báo sự cố và trao quyền cho bất kỳ công nhân nào phát hiện lỗi đều có thể bấm dừng cả dây chuyền',
    'Biển báo giảm tốc độ giao thông đặt trước cổng nhà máy',
    'Lệnh cấm công nhân nói chuyện riêng trong giờ làm việc',
    'Quy định về việc tắt hết đèn chiếu sáng trong giờ nghỉ trưa'
  ], exp: 'Jidoka (tự động hóa có yếu tố con người) ngăn chặn việc chuyển tiếp phế phẩm sang công đoạn kế tiếp; dừng máy ngay tại chỗ để giải quyết dứt điểm nguyên nhân gốc rễ.' },
  { ch: 7, lvl: 'Vận dụng', q: 'Hình ảnh ẩn dụ "Hạ thấp mực nước trong dòng sông để lộ ra các tảng đá ngầm" trong lý thuyết Lean giải thích mục đích của việc gì?', opts: [
    'Cắt giảm lượng hàng tồn kho đệm dư thừa để làm bộc lộ các vấn đề nội tại của sản xuất (máy hỏng, công nhân kém, nhà cung cấp trễ) để triệt để giải quyết',
    'Xây dựng đập thủy điện để tích trữ nước phục vụ mùa khô',
    'Hút bùn đáy hồ để nuôi trồng thủy sản nước ngọt',
    'Bán tháo toàn bộ hàng hóa bị ướt nước mưa'
  ], exp: 'Tồn kho đóng vai trò như mực nước cao che giấu các yếu kém vận hành; Lean chủ động rút nước (giảm tồn kho) để ép tổ chức phải sửa chữa các "tảng đá ngầm".' },
  { ch: 7, lvl: 'Vận dụng cao', q: 'Khi triển khai chuyển đổi Lean tại các tổ chức dịch vụ (như văn phòng công chứng, bảo hiểm, bệnh viện), khó khăn lớn nhất thường nằm ở đâu?', opts: [
    'Dòng chảy công việc và lãng phí trong dịch vụ thường vô hình (nằm trong máy tính, email, quy trình phê duyệt), đòi hỏi số hóa và trực quan hóa quy trình',
    'Nhân viên văn phòng không biết cách sử dụng các loại chổi quét nhà',
    'Bắt buộc các cơ quan này phải sản xuất ra những chiếc xe hơi Toyota',
    'Luật pháp cấm hoàn toàn việc áp dụng Lean trong ngành dịch vụ'
  ], exp: 'Lean Service đòi hỏi "vật chất hóa" dòng chảy thông tin ẩn giấu bằng VSM dịch vụ, loại bỏ thời gian phê duyệt chờ ký vô ích và chuẩn hóa công việc tri thức.' },

  // CHƯƠNG 8: QUẢN TRỊ BẢO TRÌ VÀ ĐỘ TIN CẬY HỆ THỐNG (10 câu)
  { ch: 8, lvl: 'Nhận biết', q: 'Hai chiến lược bảo trì cơ bản trong doanh nghiệp sản xuất là gì?', opts: [
    'Bảo trì phòng ngừa (Preventive Maintenance) và Bảo trì phục hồi / Sự cố (Breakdown / Corrective Maintenance)',
    'Bảo trì ban ngày và Bảo trì ban đêm',
    'Bảo trì có tính phí và Bảo trì miễn phí',
    'Bảo trì trong nước và Bảo trì tại nước ngoài'
  ], exp: 'Preventive maintenance thực hiện định kỳ trước khi hỏng; Breakdown maintenance chỉ tiến hành sau khi thiết bị đã hỏng hóc dừng hoạt động.' },
  { ch: 8, lvl: 'Nhận biết', q: 'Chỉ số "Thời gian trung bình giữa các lần hỏng hóc" (MTBF - Mean Time Between Failures) phản ánh điều gì?', opts: [
    'Độ tin cậy của hệ thống thiết bị (thời gian thiết bị vận hành liên tục ổn định trước khi phát sinh lỗi hỏng tiếp theo)',
    'Thời gian bảo hành của hợp đồng mua sắm máy móc',
    'Số năm làm việc của nhân viên kỹ thuật bảo dưỡng',
    'Thời gian một ca làm việc của công nhân'
  ], exp: 'MTBF = Tổng thời gian hoạt động khả dụng / Số lần hỏng. MTBF càng lớn chứng tỏ thiết bị có độ tin cậy càng cao.' },
  { ch: 8, lvl: 'Thông hiểu', q: 'Chỉ số "Thời gian trung bình để sửa chữa" (MTTR - Mean Time To Repair) đo lường khía cạnh nào?', opts: [
    'Khả năng bảo trì bảo dưỡng của hệ thống (thời gian cần thiết để khắc phục, sửa chữa và đưa máy móc trở lại hoạt động bình thường)',
    'Thời gian vận chuyển máy móc từ cảng về nhà máy',
    'Thời gian chờ đợi hóa đơn thanh toán tiền điện',
    'Thời gian công nhân nghỉ ốm nằm viện'
  ], exp: 'MTTR = Tổng thời gian sửa chữa / Số lần sửa. Phản ánh năng lực chẩn đoán, phụ tùng sẵn có và tay nghề của đội ngũ bảo trì.' },
  { ch: 8, lvl: 'Thông hiểu', q: 'Độ khả dụng của thiết bị (System Availability - A) được tính toán chuẩn mực bằng công thức nào?', opts: [
    'A = MTBF / (MTBF + MTTR)',
    'A = MTTR / MTBF',
    'A = MTBF - MTTR',
    'A = (MTBF + MTTR) / MTTR'
  ], exp: 'Hệ số sẵn sàng Availability = Uptime / (Uptime + Downtime) = MTBF / (MTBF + MTTR).' },
  { ch: 8, lvl: 'Thông hiểu', q: 'Đường cong bồn tắm (Bathtub Curve) mô tả tỷ lệ hỏng hóc của thiết bị qua 3 giai đoạn vòng đời nào?', opts: [
    'Giai đoạn tử vong sớm (Infant mortality / Hao mòn ban đầu) -> Giai đoạn hoạt động ổn định (Tỷ lệ hỏng ngẫu nhiên không đổi) -> Giai đoạn hao mòn tự nhiên (Wear-out)',
    'Giai đoạn thiết kế -> Giai đoạn sản xuất -> Giai đoạn thanh lý',
    'Giai đoạn mùa xuân -> Giai đoạn mùa hè -> Giai đoạn mùa thu',
    'Giai đoạn tăng tốc -> Giai đoạn đi đều -> Giai đoạn phanh gấp'
  ], exp: 'Bathtub curve: Hỏng nhiều lúc mới lắp do lỗi chế tạo (Infant mortality); hỏng ngẫu nhiên thấp ở tuổi trung niên; và hỏng tăng vọt khi già cỗi hết niên hạn.' },
  { ch: 8, lvl: 'Thông hiểu', q: 'Hệ thống Quản lý bảo trì tổng thể năng suất (TPM - Total Productive Maintenance) nhấn mạnh nguyên lý nào?', opts: [
    'Bảo trì tự quản (Autonomous Maintenance): Trao quyền và đào tạo chính người công nhân vận hành máy hàng ngày chịu trách nhiệm vệ sinh, bôi trơn và phát hiện sớm dấu hiệu bất thường',
    'Chỉ thuê các chuyên gia nước ngoài với chi phí cực cao đến bảo dưỡng máy',
    'Để máy chạy tự do đến khi nào phát nổ thì mua máy mới',
    'Giao toàn bộ trách nhiệm bảo trì cho nhân viên phòng tài chính'
  ], exp: 'Trụ cột Jishu Hozen (Autonomous maintenance) của TPM xóa bỏ tư duy "Tôi vận hành, anh sửa chữa"; biến người vận hành thành người chăm sóc máy móc.' },
  { ch: 8, lvl: 'Vận dụng', q: 'Một hệ thống gồm 3 bộ phận mắc nối tiếp nhau. Độ tin cậy của từng bộ phận lần lượt là: R1 = 0.95; R2 = 0.90; R3 = 0.90. Độ tin cậy chung của toàn bộ hệ thống là:', opts: [
    '0.7695 (xấp xỉ 77%: R = 0.95 * 0.90 * 0.90)',
    '0.95',
    '0.90',
    '0.27'
  ], exp: 'Hệ thống nối tiếp: Độ tin cậy tổng thể = Tích số độ tin cậy của các thành phần = 0.95 * 0.9 * 0.9 = 0.7695 (luôn thấp hơn độ tin cậy của bộ phận yếu nhất).' },
  { ch: 8, lvl: 'Vận dụng', q: 'Biện pháp kỹ thuật hiệu quả nhất để nâng cao đột biến độ tin cậy của một cụm chi tiết xung yếu trong hệ thống nối tiếp là:', opts: [
    'Lắp đặt thêm thành phần dự phòng song song (Redundancy)',
    'Sơn lại màu sắc của cỗ máy cho thật sáng bóng',
    'Tăng tốc độ vòng quay của trục động cơ lên gấp đôi',
    'Cắt giảm thời gian nghỉ giữa các ca làm việc của máy'
  ], exp: 'Dự phòng song song (Backup/Redundant component) bảo đảm nếu bộ phận chính hỏng, bộ phận phụ tự động đóng mạch thay thế, đưa độ tin cậy lên mức gần như tuyệt đối.' },
  { ch: 8, lvl: 'Thông hiểu', q: 'Bảo trì dự đoán (Predictive Maintenance / Condition-based Maintenance) sử dụng công nghệ nào để đưa ra quyết định can thiệp?', opts: [
    'Cảm biến giám sát tình trạng thời gian thực (phân tích độ rung, soi nhiệt hồng ngoại, phân tích hạt mài mòn trong dầu bôi trơn)',
    'Quan sát bằng mắt thường từ khoảng cách 100 mét',
    'Dự đoán dựa trên ngày tháng năm sinh của giám đốc nhà máy',
    'Chờ khi thiết bị bốc khói cháy đen mới tiến hành sửa chữa'
  ], exp: 'Predictive maintenance dùng IoT và cảm biến phân tích rung động/nhiệt để sửa chữa đúng lúc chi tiết sắp hỏng, không sớm lãng phí và không muộn gây thảm họa.' },
  { ch: 8, lvl: 'Vận dụng cao', q: 'Chỉ số Hiệu suất thiết bị tổng thể (OEE - Overall Equipment Effectiveness) được cấu thành từ tích số của 3 tỷ lệ nào?', opts: [
    'Độ khả dụng (Availability) * Hiệu suất vận hành (Performance) * Tỷ lệ chất lượng (Quality)',
    'Giá thành máy * Công suất điện * Khối lượng sắt thép',
    'Số lượng công nhân * Số giờ làm thêm * Tiền lương',
    'Doanh thu thuần * Lợi nhuận gộp * Thuế thu nhập'
  ], exp: 'OEE = Availability * Performance * Quality. Đo lường tỷ lệ thời gian sản xuất thực sự hoàn hảo; điểm số OEE chuẩn thế giới (World-class) là >= 85%.' },

  // CHƯƠNG 9: XU HƯỚNG HIỆN ĐẠI: CHUYỂN ĐỔI SỐ, BỀN VỮNG VÀ KINH TẾ TUẦN HOÀN (10 câu)
  { ch: 9, lvl: 'Nhận biết', q: 'Bản sao số (Digital Twin) trong nhà máy thông minh là công nghệ gì?', opts: [
    'Mô hình mô phỏng ảo bằng phần mềm phản ánh chính xác trạng thái vật lý thời gian thực của thiết bị, quy trình hoặc toàn bộ nhà xưởng',
    'Máy photocopy màu dùng để in các tài liệu kỹ thuật',
    'Hai cỗ máy cơ khí có kích thước và hình dáng giống hệt nhau đặt cạnh nhau',
    'Một trang mạng xã hội nội bộ dành riêng cho công nhân giao lưu'
  ], exp: 'Digital Twin kết nối dữ liệu cảm biến thời gian thực với mô hình 3D ảo, cho phép dự báo hỏng hóc, thử nghiệm thay đổi và tối ưu quy trình mà không làm gián đoạn nhà máy thực.' },
  { ch: 9, lvl: 'Nhận biết', q: 'Mô hình Kinh tế tuần hoàn (Circular Economy) thay thế mô hình kinh tế tuyến tính truyền thống "Khai thác - Sản xuất - Vứt bỏ" (Take-Make-Dispose) bằng chu trình nào?', opts: [
    'Thiết kế khép kín nhằm tái sử dụng, tái chế, tái sản xuất và phục hồi nguyên vật liệu tối đa để không sinh ra rác thải chôn lấp',
    'Sản xuất thật nhanh rồi mang ra đổ toàn bộ xuống biển',
    'Chỉ sử dụng duy nhất các loại máy móc làm bằng gỗ tự nhiên',
    'Cấm người tiêu dùng không được mua sắm đồ dùng mới'
  ], exp: 'Kinh tế tuần hoàn duy trì giá trị của vật tư và tài nguyên trong nền kinh tế lâu nhất có thể thông qua chu trình kỹ thuật và chu trình sinh học khép kín.' },
  { ch: 9, lvl: 'Thông hiểu', q: 'Chuỗi cung ứng khép kín (Closed-Loop Supply Chain) tích hợp hai luồng cung ứng nào?', opts: [
    'Chuỗi cung ứng xuôi (Forward supply chain) và Chuỗi cung ứng ngược (Reverse logistics: thu hồi, sửa chữa, tái chế sản phẩm cũ)',
    'Chuỗi cung ứng đường sắt và Chuỗi cung ứng hàng không',
    'Chuỗi cung ứng nội bộ và Chuỗi cung ứng xuất khẩu',
    'Chuỗi cung ứng tiền mặt và Chuỗi cung ứng séc chuyển khoản'
  ], exp: 'Closed-loop supply chain quản lý toàn bộ vòng đời sản phẩm, chịu trách nhiệm thu hồi bao bì, linh kiện hết hạn sử dụng để tái chế vào quy trình sản xuất mới.' },
  { ch: 9, lvl: 'Thông hiểu', q: 'Logistics ngược (Reverse Logistics) đối mặt với thách thức quản trị lớn nhất nào so với Logistics xuôi truyền thống?', opts: [
    'Độ bất định rất cao về thời gian tiếp nhận, chất lượng sản phẩm thu hồi, số lượng không dự báo trước và bao bì không đồng nhất',
    'Các phương tiện xe tải bị cấm chạy lùi trên đường phố',
    'Pháp luật cấm vận chuyển hàng hóa đã qua sử dụng',
    'Khách hàng không bao giờ chịu trả lại sản phẩm hỏng'
  ], exp: 'Logistics ngược xử lý dòng sản phẩm từ khách hàng quay về nguồn, khó kiểm soát chất lượng hao mòn và phân tán nhiều địa điểm thu gom nhỏ lẻ.' },
  { ch: 9, lvl: 'Thông hiểu', q: 'Công nghệ Internet vạn vật công nghiệp (IIoT - Industrial Internet of Things) tạo bước nhảy vọt nào cho điều hành sản xuất?', opts: [
    'Kết nối vạn vật qua cảm biến mạng, cung cấp khả năng hiển thị dữ liệu thời gian thực và tự động tối ưu hóa quyết định vận hành',
    'Thay thế hoàn toàn sự tồn tại của con người trên hành tinh',
    'Giúp máy móc có thể tự sáng tác các bài thơ văn học',
    'Làm giảm giá mua nguyên vật liệu xuống bằng 0'
  ], exp: 'IIoT kết nối thiết bị với nền tảng điện toán đám mây, cho phép theo dõi tình trạng máy, điều phối dòng hàng và can thiệp bảo trì dự đoán chính xác từng giây.' },
  { ch: 9, lvl: 'Thông hiểu', q: 'Khái niệm "Sản xuất bồi đắp" (Additive Manufacturing / Công nghệ in 3D) mang lại lợi thế đột phá nào?', opts: [
    'Chế tạo các hình học phức tạp nguyên khối mà phương pháp cắt gọt truyền thống bất khả thi, giảm hao phí phôi thừa và cho phép cá nhân hóa tối đa tại chỗ',
    'Chỉ có thể sản xuất đồ chơi bằng nhựa dẻo',
    'Làm tăng trọng lượng của linh kiện máy móc lên gấp mười lần',
    'Đòi hỏi phải xây dựng các nhà máy khổng lồ hàng ngàn hécta'
  ], exp: 'In 3D đắp từng lớp vật liệu (additive) thay vì phay tiện gọt bỏ (subtractive), tạo ra chi tiết siêu nhẹ cho hàng không vũ trụ và y tế mà không cần khuôn mẫu đắt đỏ.' },
  { ch: 9, lvl: 'Vận dụng', q: 'Khi một hãng máy tính thiết kế sản phẩm theo tiêu chuẩn "Quyền được sửa chữa" (Right to Repair) và dễ tháo rời linh kiện (Design for Disassembly), hãng đang trực tiếp đóng góp vào trụ cột nào của ESG?', opts: [
    'Trụ cột Môi trường (Environmental: Giảm rác thải điện tử e-waste và kéo dài tuổi thọ vật tư)',
    'Trụ cột Xã hội về bình đẳng giới',
    'Trụ cột Quản trị về công bố thù lao ban điều hành',
    'Trụ cột Tài chính về huy động vốn trái phiếu'
  ], exp: 'Thiết kế dễ sửa chữa, dễ tháo rời linh kiện thuộc trụ cột Môi trường (E) trong ESG, ngăn chặn hàng triệu tấn rác thải công nghệ chôn lấp độc hại.' },
  { ch: 9, lvl: 'Vận dụng', q: 'Công nghệ Blockchain (Sổ cái phân tán) được ứng dụng trong chuỗi cung ứng sản xuất thực phẩm nhằm giải quyết bài toán cấp bách nào?', opts: [
    'Truy xuất nguồn gốc minh bạch không thể giả mạo (Traceability) từ nông trại đến bàn ăn, nâng cao độ an toàn vệ sinh thực phẩm',
    'Tăng tốc độ sinh trưởng của rau củ quả trong nhà kính',
    'Loại bỏ hoàn toàn công đoạn vận chuyển hàng hóa',
    'Thay thế toàn bộ các đầu bếp chuyên nghiệp'
  ], exp: 'Blockchain ghi nhận bất biến từng mắt xích vận chuyển, nhiệt độ bảo quản và giấy kiểm định, giúp người tiêu dùng quét mã QR xác thực nguồn gốc minh bạch tuyệt đối.' },
  { ch: 9, lvl: 'Thông hiểu', q: 'Đánh giá vòng đời sản phẩm (LCA - Life Cycle Assessment) là phương pháp khoa học nhằm:', opts: [
    'Đo lường toàn diện các tác động môi trường của một sản phẩm từ khi khai thác quặng mỏ thô đến sản xuất, sử dụng và tiêu hủy cuối cùng (Cradle-to-Grave)',
    'Tính toán chính xác giá bán cổ phiếu công ty trong 20 năm tới',
    'Xác định tuổi thọ trung bình của các cổ đông sáng lập',
    'Lập kế hoạch tổ chức tiệc sinh nhật cho nhân viên'
  ], exp: 'LCA là công cụ chuẩn hóa ISO 14040/14044 đo đạc dấu chân carbon (Carbon footprint), tiêu thụ nước và phát thải ô nhiễm trên toàn bộ vòng đời sản phẩm.' },
  { ch: 9, lvl: 'Vận dụng cao', q: 'Chỉ số "Dấu chân carbon Phạm vi 3" (Scope 3 Carbon Emissions) trong báo cáo phát triển bền vững của doanh nghiệp bao gồm phát thải nào khó kiểm soát nhất?', opts: [
    'Toàn bộ phát thải gián tiếp phát sinh từ chuỗi giá trị (nguồn cung cấp nguyên liệu thượng nguồn và việc sử dụng sản phẩm hạ nguồn của người tiêu dùng)',
    'Phát thải trực tiếp từ ống khói nhà máy của công ty (Scope 1)',
    'Phát thải gián tiếp từ lượng điện mua ngoài để thắp sáng văn phòng (Scope 2)',
    'Lượng khói bốc ra từ ấm đun nước trong phòng khách'
  ], exp: 'Scope 3 thường chiếm từ 70% đến 90% tổng lượng phát thải của doanh nghiệp nhưng nằm ngoài tầm kiểm soát trực tiếp, đòi hỏi hợp tác sâu rộng với các nhà cung ứng và đối tác.' }
];

console.log(`Production and Service Management: Loaded ${raw.length} raw questions.`);
const questions = buildQuestions(meta, raw);
saveSubjectQuestions('production-and-service', questions);
