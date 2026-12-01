import fs from 'fs';
import { buildQuestions, saveSubjectQuestions } from './question_helper.js';

const subjects = JSON.parse(fs.readFileSync('src/data/subjects.json', 'utf8'));
const meta = { ...subjects.find(s => s.id === 'management-principles'), prefix: 'mgmt' };

// 90 unique questions (10 per chapter x 9 chapters)
const raw = [
  // CHƯƠNG 1: TỔNG QUAN VỀ QUẢN TRỊ VÀ TỔ CHỨC (10 câu)
  { ch: 1, lvl: 'Nhận biết', q: 'Quản trị (Management) được định nghĩa một cách khoa học và toàn diện là gì?', opts: [
    'Quá trình phối hợp và giám sát các hoạt động công việc của người khác để hoàn thành mục tiêu với hiệu quả và hiệu suất cao',
    'Hoạt động ra lệnh và bắt buộc cấp dưới phải tuyệt đối phục tùng mệnh lệnh cá nhân',
    'Hoạt động thanh tra tài chính và quyết toán thuế thu nhập doanh nghiệp hàng quý',
    'Kỹ năng sử dụng thành thạo các phần mềm tin học văn phòng của nhân viên kế toán'
  ], exp: 'Quản trị là quá trình làm việc với và thông qua người khác để đạt mục tiêu chung của tổ chức một cách hiệu quả (Effectiveness) và hiệu suất (Efficiency).' },
  { ch: 1, lvl: 'Nhận biết', q: 'Bốn chức năng cơ bản của tiến trình quản trị theo lý thuyết hiện đại bao gồm:', opts: [
    'Hoạch định (Planning), Tổ chức (Organizing), Lãnh đạo (Leading) và Kiểm soát (Controlling)',
    'Sản xuất, Bán hàng, Thu tiền và Quyết toán công nợ',
    'Tuyển dụng, Khen thưởng, Kỷ luật và Trợ cấp thôi việc',
    'Quảng cáo, Khuyến mãi, Hội thảo và Bốc thăm may mắn'
  ], exp: 'Bộ khung P-O-L-C (Planning - Organizing - Leading - Controlling) kế thừa từ Henri Fayol là bốn chức năng kinh điển của mọi nhà quản trị.' },
  { ch: 1, lvl: 'Thông hiểu', q: 'Sự khác biệt cốt lõi giữa "Hiệu suất" (Efficiency) và "Hiệu quả" (Effectiveness) là gì?', opts: [
    'Hiệu suất là "làm đúng cách" (tối thiểu hóa lãng phí đầu vào); Hiệu quả là "làm đúng việc" (đạt được mục tiêu đầu ra)',
    'Hiệu suất chỉ áp dụng cho giám đốc; Hiệu quả chỉ áp dụng cho công nhân trực tiếp sản xuất',
    'Hiệu suất đo bằng tiền mặt; Hiệu quả đo bằng số giờ làm việc trong ngày',
    'Hai thuật ngữ này hoàn toàn đồng nghĩa và có thể thay thế cho nhau trong mọi tình huống'
  ], exp: 'Efficiency liên quan đến phương tiện (doing things right - chi phí thấp nhất); Effectiveness liên quan đến cứu cánh (doing the right things - đạt mục tiêu đề ra).' },
  { ch: 1, lvl: 'Thông hiểu', q: 'Ba cấp bậc quản trị điển hình trong cơ cấu tổ chức doanh nghiệp là gì?', opts: [
    'Nhà quản trị cấp cao (Top managers), cấp trung (Middle managers) và cấp cơ sở (First-line managers)',
    'Nhà quản trị trong nước, khu vực và toàn cầu',
    'Nhà quản trị chính thức, bán thời gian và tập sự',
    'Nhà quản trị kỹ thuật, kinh doanh và văn phòng'
  ], exp: 'Phân cấp quản trị gồm: Cấp cao (định hướng chiến lược), Cấp trung (điều phối chiến thuật), Cấp cơ sở (giám sát tác nghiệp hàng ngày).' },
  { ch: 1, lvl: 'Thông hiểu', q: 'Theo Robert L. Katz, ba kỹ năng thiết yếu của nhà quản trị bao gồm:', opts: [
    'Kỹ năng tư duy (Conceptual), Kỹ năng nhân sự (Human) và Kỹ năng chuyên môn kỹ thuật (Technical)',
    'Kỹ năng đàm phán, Kỹ năng phiên dịch và Kỹ năng lái xe',
    'Kỹ năng lập trình máy tính, Kỹ năng kế toán và Kỹ năng vẽ thiết kế',
    'Kỹ năng thuyết phục khách hàng, Kỹ năng thu hồi nợ và Kỹ năng biểu diễn'
  ], exp: 'Mô hình Katz chỉ ra 3 kỹ năng: Kỹ năng tư duy (quan trọng nhất với cấp cao), kỹ năng nhân sự (quan trọng với mọi cấp), kỹ năng kỹ thuật (cần nhiều ở cấp cơ sở).' },
  { ch: 1, lvl: 'Thông hiểu', q: 'Theo Henry Mintzberg, mười vai trò của nhà quản trị được chia thành 3 nhóm lớn nào?', opts: [
    'Vai trò quan hệ con người (Interpersonal), Vai trò thông tin (Informational) và Vai trò ra quyết định (Decisional)',
    'Vai trò chủ tịch, Vai trò thư ký và Vai trò thủ quỹ',
    'Vai trò kiểm toán, Vai trò thanh tra và Vai trò pháp chế',
    'Vai trò người mua, Vai trò người bán và Vai trò người vận chuyển'
  ], exp: 'Mintzberg phân loại 10 vai trò thành 3 nhóm: Quan hệ con người (đại diện, lãnh đạo, liên lạc); Thông tin (thu thập, phổ biến, phát ngôn); Ra quyết định (doanh nhân, xử lý xáo trộn, phân bổ tài nguyên, đàm phán).' },
  { ch: 1, lvl: 'Vận dụng', q: 'Khi một tổ trưởng phân xưởng hướng dẫn trực tiếp công nhân mới vận hành máy dập kim loại, tổ trưởng đang sử dụng chủ yếu kỹ năng nào?', opts: [
    'Kỹ năng chuyên môn kỹ thuật (Technical skill)',
    'Kỹ năng hoạch định chiến lược đa quốc gia',
    'Kỹ năng cấu trúc lại vốn chủ sở hữu',
    'Kỹ năng quan hệ ngoại giao với các đại sứ quán'
  ], exp: 'Nhà quản trị cấp cơ sở (tổ trưởng) cần nắm vững kỹ năng kỹ thuật chuyên môn để chỉ dẫn trực tiếp quy trình thao tác máy móc cho cấp dưới.' },
  { ch: 1, lvl: 'Thông hiểu', q: 'Đặc điểm chung của mọi "Tổ chức" (Organization) bao gồm ba yếu tố cốt lõi nào?', opts: [
    'Có mục đích riêng biệt (Mục tiêu), có tập hợp con người (Nhân sự), và có cơ cấu mang tính hệ thống (Cấu trúc)',
    'Có tài khoản ngân hàng, có văn phòng mặt phố, và có xe hơi đưa đón',
    'Có con dấu đỏ, có bảng hiệu chữ nổi, và có đồng phục màu xanh',
    'Có giấy chứng nhận quyền sử dụng đất, có kho hàng lớn, và có bảo vệ'
  ], exp: 'Mọi tổ chức đều có: (1) Mục đích xác định; (2) Con người phối hợp làm việc; (3) Cấu trúc phân định vai trò, quyền hạn và trách nhiệm.' },
  { ch: 1, lvl: 'Vận dụng', q: 'Một tổng giám đốc dành phần lớn thời gian trong tuần để phân tích xu hướng kinh tế vĩ mô và quyết định sáp nhập doanh nghiệp khác, vị này đang thể hiện kỹ năng nào rõ rệt nhất?', opts: [
    'Kỹ năng tư duy chiến lược (Conceptual skill)',
    'Kỹ năng sửa chữa thiết bị cơ điện văn phòng',
    'Kỹ năng hạch toán kế toán chi tiết từng hóa đơn',
    'Kỹ năng bốc xếp hàng hóa tại kho cảng'
  ], exp: 'Kỹ năng tư duy giúp nhà quản trị cấp cao nhìn nhận bức tranh tổng thể, thấu hiểu mối tương quan phức tạp và đưa ra quyết định dài hạn.' },
  { ch: 1, lvl: 'Vận dụng cao', q: 'Trong thời đại công nghệ số và trí tuệ nhân tạo (AI), vai trò của nhà quản trị thay đổi như thế nào?', opts: [
    'Chuyển từ kiểm soát mệnh lệnh hà khắc sang vai trò người điều phối, truyền cảm hứng, trao quyền và thúc đẩy học tập liên tục',
    'Trở nên lỗi thời và bị thay thế 100% bằng thuật toán máy tính trong mọi tổ chức',
    'Chỉ tập trung vào việc giám sát thời gian ra vào văn phòng của nhân viên bằng camera',
    'Ngừng hoàn toàn việc đào tạo con người để chờ đợi người máy làm thay'
  ], exp: 'Quản trị hiện đại coi con người là vốn tài nguyên tri thức quý giá nhất; nhà quản trị trở thành nhà huấn luyện (coach) khơi mở tiềm năng sáng tạo.' },

  // CHƯƠNG 2: SỰ TIẾN HÓA CỦA CÁC LÝ THUYẾT QUẢN TRỊ (10 câu)
  { ch: 2, lvl: 'Nhận biết', q: 'Ai được tôn vinh là "Cha đẻ của phong trào Quản trị theo khoa học" (Scientific Management)?', opts: [
    'Frederick Winslow Taylor',
    'Henri Fayol',
    'Max Weber',
    'Elton Mayo'
  ], exp: 'F.W. Taylor là người khởi xướng thuyết Quản trị khoa học với tác phẩm nổi tiếng "The Principles of Scientific Management" (1911).' },
  { ch: 2, lvl: 'Nhận biết', q: 'Tác giả nào đã xây dựng thuyết "Tổ chức hành chính quan liêu lý tưởng" (Bureaucracy) dựa trên quyền lực pháp lý hợp lý?', opts: [
    'Max Weber',
    'Adam Smith',
    'Chester Barnard',
    'Douglas McGregor'
  ], exp: 'Nhà xã hội học Đức Max Weber đề xuất mô hình hành chính quan liêu lý tưởng với hệ thống cấp bậc rõ ràng, phân công lao động chuyên môn hóa và quy tắc văn bản chặt chẽ.' },
  { ch: 2, lvl: 'Thông hiểu', q: 'Đóng góp lý thuyết mang tính bước ngoặt của Henri Fayol cho khoa học quản trị là gì?', opts: [
    'Đề xuất 14 nguyên tắc quản trị tổng quát và nhận diện 5 chức năng quản trị cơ bản (Dự báo - Tổ chức - Chỉ huy - Phối hợp - Kiểm tra)',
    'Phát minh ra máy tính cơ học dùng trong kế toán kho',
    'Xây dựng bảng lương tối thiểu cho công nhân ngành dệt may',
    'Sáng lập ra phương pháp bấm giờ thao tác công nhân trên dây chuyền'
  ], exp: 'Fayol tiếp cận quản trị từ góc nhìn toàn diện cấp cao (Administrative Management) với 14 nguyên tắc vàng định hướng hoạt động của tổ chức.' },
  { ch: 2, lvl: 'Thông hiểu', q: 'Các thí nghiệm tại nhà máy Hawthorne (Hawthorne Studies) do Elton Mayo chủ trì đã mở ra trường phái quản trị nào?', opts: [
    'Trường phái Hành vi và Các mối quan hệ con người (Human Relations Movement)',
    'Trường phái Quản trị khoa học máy móc cổ điển',
    'Trường phái Định lượng và Khoa học quản lý',
    'Trường phái Tự động hóa sản xuất bằng robot'
  ], exp: 'Hawthorne Studies chứng minh rằng yếu tố tâm lý xã hội, sự quan tâm của cấp trên và chuẩn mực của nhóm không chính thức ảnh hưởng quyết định đến năng suất lao động.' },
  { ch: 2, lvl: 'Thông hiểu', q: 'Thuyết X và Thuyết Y của Douglas McGregor mô tả điều gì về bản chất con người trong quản trị?', opts: [
    'Thuyết X nhìn nhận con người lười biếng, trốn tránh trách nhiệm; Thuyết Y nhìn nhận con người tích cực, có trách nhiệm và thích làm việc nếu được khích lệ',
    'Thuyết X chỉ dùng cho lao động nữ; Thuyết Y chỉ dùng cho lao động nam',
    'Thuyết X áp dụng cho doanh nghiệp phá sản; Thuyết Y áp dụng cho doanh nghiệp có lãi',
    'Thuyết X yêu cầu trả lương bằng tiền mặt; Thuyết Y yêu cầu trả lương bằng cổ phiếu'
  ], exp: 'McGregor chỉ ra hai hệ thống giả định đối lập về con người: Thuyết X dẫn đến quản lý độc đoán, Thuyết Y mở đường cho quản trị dân chủ và trao quyền.' },
  { ch: 2, lvl: 'Thông hiểu', q: 'Trường phái Tiếp cận hệ thống (Systems Approach) nhìn nhận tổ chức doanh nghiệp như thế nào?', opts: [
    'Là một hệ thống mở (Open system) bao gồm các bộ phận liên kết chặt chẽ và tương tác liên tục với môi trường bên ngoài',
    'Là một cỗ máy khép kín hoàn toàn không chịu bất kỳ tác động nào từ xã hội',
    'Là tập hợp ngẫu nhiên của những cá nhân không có bất kỳ mối liên hệ nào với nhau',
    'Là một kho chứa hàng đơn thuần không cần có sự phối hợp công việc'
  ], exp: 'Tiếp cận hệ thống xem tổ chức là hệ thống mở nhận đầu vào từ môi trường, chuyển hóa và cung cấp đầu ra, với các phản hồi điều chỉnh liên tục.' },
  { ch: 2, lvl: 'Thông hiểu', q: 'Trường phái Quản trị theo tình huống (Contingency Approach) khẳng định chân lý quản trị nào?', opts: [
    'Không có một phương pháp quản trị duy nhất nào là tối ưu trong mọi hoàn cảnh; hành động quản trị phải phù hợp với bối cảnh thực tế',
    'Chỉ có một cách làm việc duy nhất đúng đắn cho mọi doanh nghiệp trên toàn thế giới',
    'Mọi quyết định quản trị đều phải tuân thủ nghiêm ngặt kinh nghiệm của 100 năm trước',
    'Nhà quản trị không cần suy nghĩ, chỉ cần tung đồng xu để quyết định'
  ], exp: 'Quan điểm tình huống (Nếu... thì...): Phương pháp quản trị phải biến đổi linh hoạt tương thích với đặc thù của con người, công nghệ và môi trường.' },
  { ch: 2, lvl: 'Vận dụng', q: 'Một nhà máy áp dụng phương pháp nghiên cứu thời gian và chuyển động (Time and Motion Study) để loại bỏ các thao tác thừa của công nhân, nhà máy đang áp dụng lý thuyết của ai?', opts: [
    'Frank và Lillian Gilbreth',
    'Abraham Maslow',
    'Mary Parker Follett',
    'Herbert Simon'
  ], exp: 'Vợ chồng Frank và Lillian Gilbreth nổi tiếng với nghiên cứu thời gian - cử động, phân chia các thao tác cơ bản thành các cử động nguyên tố (therbligs) để tăng năng suất.' },
  { ch: 2, lvl: 'Vận dụng', q: 'Nhà quản trị phân quyền cho cấp dưới tự chủ giải quyết vấn đề và chủ động đề xuất sáng kiến, vị này đang thể hiện niềm tin vào triết lý quản trị nào?', opts: [
    'Thuyết Y của Douglas McGregor',
    'Thuyết X của Douglas McGregor',
    'Mô hình quan liêu hà khắc cổ điển',
    'Nguyên tắc quản trị bằng roi vọt thời nô lệ'
  ], exp: 'Thuyết Y tin rằng người lao động có khả năng tự định hướng, tự kiểm soát và giàu óc sáng tạo nếu tổ chức tạo điều kiện phù hợp.' },
  { ch: 2, lvl: 'Vận dụng cao', q: 'Lý thuyết Quản trị học hiện đại tích hợp đóng góp của các trường phái cổ điển, hành vi và định lượng như thế nào để giải quyết thách thức chuyển đổi số?', opts: [
    'Kết hợp quy trình kỷ luật khoa học của Taylor, sự thấu cảm tôn trọng con người của Mayo và dữ liệu phân tích định lượng lớn (Big Data)',
    'Loại bỏ hoàn toàn các lý thuyết cổ điển vì chúng đã hoàn toàn lỗi thời vô dụng',
    'Chỉ sử dụng duy nhất mô hình quan liêu của Max Weber cho tất cả mọi phòng ban',
    'Ngừng áp dụng khoa học và quay trở lại phương thức quản trị bản năng ngẫu hứng'
  ], exp: 'Quản trị hiện đại kế thừa tinh hoa: Hiệu quả quy trình (Cổ điển) + Động lực con người (Hành vi) + Ra quyết định bằng dữ liệu (Định lượng).' },

  // CHƯƠNG 3: MÔI TRƯỜNG QUẢN TRỊ VÀ VĂN HÓA TỔ CHỨC (10 câu)
  { ch: 3, lvl: 'Nhận biết', q: 'Môi trường vĩ mô (General Environment) của doanh nghiệp bao gồm các nhóm yếu tố cấu thành nào?', opts: [
    'Chính trị - Pháp luật, Kinh tế, Xã hội - Văn hóa, Công nghệ, Môi trường tự nhiên và Toàn cầu hóa (PESTLE)',
    'Khách hàng, Đối thủ cạnh tranh, Nhà cung ứng và Đối thủ tiềm ẩn',
    'Ban giám đốc, Nhân viên văn phòng, Bảo vệ và Tạp vụ',
    'Máy móc, Bàn ghế, Máy in và Giấy photocopy'
  ], exp: 'Môi trường vĩ mô tác động gián tiếp và bao trùm lên toàn bộ nền kinh tế, thường được phân tích thông qua khung PESTLE.' },
  { ch: 3, lvl: 'Nhận biết', q: 'Môi trường vi mô / Môi trường ngành (Specific / Task Environment) tác động trực tiếp nhất đến doanh nghiệp gồm những đối tượng nào?', opts: [
    'Khách hàng, Nhà cung cấp, Đối thủ cạnh tranh hiện tại, Đối thủ tiềm ẩn và Sản phẩm thay thế',
    'Khí hậu toàn cầu và chu kỳ biến đổi của các vết đen mặt trời',
    'Chính sách đối ngoại của các nước thuộc bán cầu nam',
    'Luật sở hữu trí tuệ của các quốc gia không có quan hệ ngoại giao'
  ], exp: 'Môi trường đặc thù bao gồm các lực lượng cạnh tranh tác động trực tiếp và thường xuyên tới khả năng sinh lời của doanh nghiệp theo mô hình Porter.' },
  { ch: 3, lvl: 'Thông hiểu', q: 'Độ bất định của môi trường (Environmental Uncertainty) được xác định bởi hai chiều kích cơ bản nào?', opts: [
    'Mức độ thay đổi (Động hay Tĩnh) và Mức độ phức tạp (Đơn giản hay Phức tạp)',
    'Quy mô vốn điều lệ và Số lượng chi nhánh ngân hàng',
    'Khoảng cách địa lý từ công ty đến bờ biển gần nhất',
    'Màu sắc logo và chiều dài tên thương mại của doanh nghiệp'
  ], exp: 'Ma trận bất định môi trường kết hợp giữa Tốc độ thay đổi (Degree of change) và Độ phức tạp của các thành phần môi trường (Degree of complexity).' },
  { ch: 3, lvl: 'Thông hiểu', q: 'Văn hóa tổ chức (Organizational Culture) được định nghĩa là gì?', opts: [
    'Hệ thống các giá trị, niềm tin, chuẩn mực hành vi và giả định chung được các thành viên trong tổ chức chia sẻ và cùng tuân thủ',
    'Trình độ học vấn trung bình của hội đồng quản trị',
    'Số lượng bằng khen và cờ thi đua treo trên tường phòng truyền thống',
    'Các bài hát dân ca được mở vào đầu giờ làm việc mỗi sáng'
  ], exp: 'Văn hóa doanh nghiệp là "nhân cách" của tổ chức, định hình cách suy nghĩ, cảm nhận và hành xử của mọi thành viên đối với các vấn đề bên trong và bên ngoài.' },
  { ch: 3, lvl: 'Thông hiểu', q: 'Theo Edgar Schein, ba tầng bậc của văn hóa tổ chức từ bề nổi đến chiều sâu gồm:', opts: [
    'Tầng cấu trúc hữu hình (Artifacts), Tầng giá trị được tuyên bố (Espoused Values), và Tầng các giả định ngầm hiểu căn bản (Basic Assumptions)',
    'Tầng tiền sảnh, Tầng phòng họp, và Tầng hầm để xe máy',
    'Tầng kế toán, Tầng kinh doanh, và Tầng sản xuất trực tiếp',
    'Tầng giám đốc, Tầng trưởng phòng, và Tầng nhân viên thực tập'
  ], exp: 'Schein chia văn hóa thành 3 tầng: Bề nổi (kiến trúc, trang phục, nghi lễ) -> Giá trị tuyên bố (khẩu hiệu, triết lý) -> Giả định cốt lõi (niềm tin ăn sâu vào tiềm thức).' },
  { ch: 3, lvl: 'Thông hiểu', q: 'Văn hóa tổ chức mạnh (Strong Culture) có đặc điểm nhận diện nào sau đây?', opts: [
    'Các giá trị cốt lõi được đại đa số nhân viên thấu hiểu sâu sắc và cam kết tuân thủ tự giác cao độ',
    'Ban hành hàng ngàn cuốn sổ tay quy chế bắt buộc nhân viên học thuộc lòng',
    'Áp dụng các hình thức xử phạt trừ lương nặng đối với người vi phạm',
    'Nhân viên không bao giờ được phép giao tiếp hay cười nói tại nơi làm việc'
  ], exp: 'Văn hóa mạnh tạo ra sự đồng thuận cao, định hướng hành vi nhất quán mà không cần dựa vào hệ thống kiểm soát hành chính cứng nhắc.' },
  { ch: 3, lvl: 'Vận dụng', q: 'Khi một công ty khởi nghiệp công nghệ hoạt động trong ngành phát triển ứng dụng di động AI, công ty này đang đối mặt với loại môi trường nào?', opts: [
    'Môi trường năng động và phức tạp (Độ bất định rất cao)',
    'Môi trường tĩnh lặng và đơn giản (Độ bất định cực thấp)',
    'Môi trường không có bất kỳ rủi ro nào',
    'Môi trường hoàn toàn được chính phủ bảo hộ độc quyền'
  ], exp: 'Ngành AI có tốc độ đổi mới công nghệ tính theo tuần, thị trường cạnh tranh gay gắt, nhiều bên liên quan => Môi trường biến động và phức tạp cao.' },
  { ch: 3, lvl: 'Vận dụng', q: 'Doanh nghiệp tổ chức lễ vinh danh "Chiến binh xuất sắc của tháng" và trao cúp kỷ niệm trước toàn thể công ty, doanh nghiệp đang sử dụng hình thức biểu trưng văn hóa nào?', opts: [
    'Nghi thức và biểu tượng (Rituals and Symbols)',
    'Quy chế kỷ luật lao động hành chính',
    'Biện pháp kiểm toán nội bộ bất thường',
    'Hợp đồng kinh tế có công chứng'
  ], exp: 'Nghi thức vinh danh là biểu hiện hữu hình của văn hóa nhằm củng cố các giá trị cốt lõi và truyền cảm hứng cho toàn thể nhân viên noi theo hình mẫu.' },
  { ch: 3, lvl: 'Thông hiểu', q: 'Các bên liên quan (Stakeholders) của một doanh nghiệp bao gồm những ai?', opts: [
    'Tất cả các cá nhân, nhóm người bị ảnh hưởng hoặc có thể ảnh hưởng đến các quyết định và hoạt động của doanh nghiệp (nhân viên, khách hàng, cổ đông, cộng đồng, nhà nước)',
    'Chỉ duy nhất những người sở hữu trên 50% cổ phần công ty',
    'Chỉ các cơ quan công an phường nơi doanh nghiệp đặt trụ sở',
    'Chỉ các luật sư đại diện bảo vệ quyền lợi pháp lý cho công ty'
  ], exp: 'Khái niệm Stakeholder bao hàm phạm vi rộng lớn: Nhân viên, Khách hàng, Cổ đông, Nhà cung cấp, Đối tác, Cộng đồng địa phương và Cơ quan quản lý nhà nước.' },
  { ch: 3, lvl: 'Vận dụng cao', q: 'Khi tái cấu trúc văn hóa doanh nghiệp từ thụ động, sợ sai sang văn hóa đổi mới sáng tạo và chấp nhận rủi ro, nhà quản trị cấp cao cần thực hiện hành động quyết định nào?', opts: [
    'Làm gương (Role modeling), khen thưởng tinh thần thử nghiệm dám nghĩ dám làm và không trừng phạt các thất bại có tính xây dựng',
    'Ban hành lệnh cấm nhân viên trao đổi ý tưởng mới nếu chưa được phê duyệt qua 5 cấp',
    'Thay thế ngay lập tức toàn bộ logo và màu sơn văn phòng',
    'Tổ chức kiểm tra trắc nghiệm lý thuyết văn hóa hàng tuần và trừ lương người đạt điểm thấp'
  ], exp: 'Thay đổi văn hóa đòi hỏi sự thay đổi trong hệ thống khen thưởng và hành vi làm gương của người đứng đầu, tạo tâm lý an toàn (psychological safety) cho nhân viên.' },

  // CHƯƠNG 4: QUYẾT ĐỊNH QUẢN TRỊ (MANAGEMENT DECISION MAKING) (10 câu)
  { ch: 4, lvl: 'Nhận biết', q: 'Quyết định quản trị (Managerial Decision) được định nghĩa chuẩn xác là gì?', opts: [
    'Sự lựa chọn một phương án hành động tối ưu nhất trong số hai hay nhiều phương án có thể để giải quyết một vấn đề hoặc nắm bắt cơ hội',
    'Văn bản đóng dấu đỏ của tòa án nhân dân tuyên phạt vi phạm hợp đồng',
    'Sự đồng thuận ngẫu nhiên của tập thể công nhân sau giờ tan ca',
    'Một giấc mơ mang tính trực giác của giám đốc công ty'
  ], exp: 'Ra quyết định là hành vi lựa chọn có chủ đích giữa các phương án khả thi nhằm giải quyết vấn đề hoặc khai thác cơ hội kinh doanh.' },
  { ch: 4, lvl: 'Nhận biết', q: 'Quy trình ra quyết định quản trị duy lý (Rational Decision-Making Process) gồm bao nhiêu bước tiêu chuẩn?', opts: [
    '8 bước (Nhận diện vấn đề -> Xác định tiêu chí -> Phân bổ trọng số -> Phát triển phương án -> Phân tích -> Lựa chọn -> Thực hiện -> Đánh giá)',
    '2 bước (Nghĩ ra ý tưởng -> Thực hiện ngay)',
    '3 bước (Họp giao ban -> Bỏ phiếu kín -> Giải tán)',
    '15 bước thủ tục hành chính công'
  ], exp: 'Quy trình duy lý chuẩn 8 bước của Stephen Robbins bảo đảm tính logic, có hệ thống và hạn chế sai lệch cảm tính của người ra quyết định.' },
  { ch: 4, lvl: 'Thông hiểu', q: 'Mô hình Ra quyết định có tính duy lý giới hạn (Bounded Rationality) của Herbert Simon phát biểu rằng:', opts: [
    'Nhà quản trị luôn cố gắng duy lý nhưng bị giới hạn bởi khả năng xử lý thông tin, thời gian và sự bất định; do đó họ chọn giải pháp "thỏa mãn" (Satisficing) thay vì tối ưu tuyệt đối',
    'Mọi quyết định quản trị đều hoàn toàn sai lầm và không có giá trị',
    'Con người luôn có đầy đủ 100% thông tin hoàn hảo để ra quyết định tối ưu',
    'Nhà quản trị không bao giờ cần thu thập thông tin khi ra quyết định'
  ], exp: 'Herbert Simon (đoạt giải Nobel) chỉ ra giới hạn nhận thức con người: nhà quản trị tìm giải pháp "đủ tốt" thỏa mãn tiêu chuẩn chứ hiếm khi đạt được giải pháp tối ưu toán học tuyệt đối.' },
  { ch: 4, lvl: 'Thông hiểu', q: 'Sự khác biệt giữa Quyết định theo chương trình (Programmed) và Quyết định không theo chương trình (Non-programmed) là gì?', opts: [
    'Quyết định theo chương trình áp dụng cho vấn đề lặp lại, có quy trình chuẩn; Quyết định không theo chương trình xử lý tình huống mới lạ, phức tạp và không cấu trúc',
    'Quyết định theo chương trình do máy tính tự in ra; Quyết định không theo chương trình do con người viết tay',
    'Quyết định theo chương trình chỉ dùng cho sự kiện thể thao; Quyết định không theo chương trình dùng cho ca nhạc',
    'Hai loại quyết định này hoàn toàn giống nhau về mặt bản chất'
  ], exp: 'Programmed decisions dùng thủ tục, quy chế giải quyết việc định kỳ (nhập hàng kho khi chạm ROP); Non-programmed decisions đòi hỏi phán đoán và giải pháp sáng tạo độc nhất.' },
  { ch: 4, lvl: 'Thông hiểu', q: 'Hiện tượng "Tư duy tập thể" (Groupthink) trong ra quyết định nhóm có tác hại nguy hiểm nào?', opts: [
    'Áp lực đồng thuận trong nhóm đè bẹp các ý kiến phản biện độc lập, dẫn đến việc bỏ qua các rủi ro chết người và chọn phương án sai lầm',
    'Giúp nhóm luôn đưa ra những quyết định sáng suốt và hoàn hảo nhất',
    'Làm giảm thời gian thảo luận của cuộc họp xuống còn 0 phút',
    'Khiến các thành viên trong nhóm nộp đơn từ chức hàng loạt'
  ], exp: 'Groupthink là cạm bẫy tâm lý nguy hiểm: các thành viên giữ im lặng để tránh bất hòa, triệt tiêu tư duy phản biện và che giấu các nguy cơ tiềm ẩn.' },
  { ch: 4, lvl: 'Thông hiểu', q: 'Kỹ thuật "Công não" (Brainstorming) có nguyên tắc vàng số một nào cần phải tuân thủ nghiêm ngặt?', opts: [
    'Nghiêm cấm mọi hành vi chỉ trích, phán xét ý kiến trong giai đoạn đề xuất ý tưởng; khuyến khích số lượng và sự phóng khoáng',
    'Người có chức vụ cao nhất sẽ nói toàn bộ thời gian của cuộc họp',
    'Chỉ được phát biểu các ý kiến đã được viết sẵn trong sách giáo khoa',
    'Mỗi người chỉ được phát biểu đúng 3 từ trong vòng 5 giây'
  ], exp: 'Quy tắc cốt lõi của Brainstorming: Tạm dừng phán xét để kích thích não bộ sản sinh tối đa số lượng ý tưởng sáng tạo đột phá.' },
  { ch: 4, lvl: 'Thông hiểu', q: 'Kỹ thuật Nhóm danh nghĩa (Nominal Group Technique - NGT) vượt trội hơn Brainstorming tự do ở điểm nào?', opts: [
    'Hạn chế sự áp đảo của các cá nhân to tiếng, đảm bảo mỗi thành viên đều có cơ hội viết ý kiến độc lập và bỏ phiếu kín xếp hạng phương án',
    'Không cần bất kỳ ai tham gia họp',
    'Bắt buộc các thành viên phải ký cam kết không được bỏ phiếu',
    'Chỉ cho phép giám đốc điều hành đưa ra phương án hành động'
  ], exp: 'NGT cho phép các thành viên ghi ý tưởng ẩn danh, trình bày tuần tự và biểu quyết xếp hạng dân chủ, triệt tiêu hiệu ứng áp chế tâm lý.' },
  { ch: 4, lvl: 'Vận dụng', q: 'Khi một dự án đã thua lỗ 50 tỷ đồng và không còn triển vọng thành công nhưng ban giám đốc vẫn tiếp tục rót thêm 20 tỷ đồng vì "tiếc số tiền đã đổ vào", hiện tượng tâm lý sai lệch này gọi là gì?', opts: [
    'Leo thang cam kết (Escalation of Commitment / Bẫy chi phí chìm - Sunk Cost Fallacy)',
    'Thiên kiến xác nhận (Confirmation Bias)',
    'Thiên kiến quá tự tin (Overconfidence Bias)',
    'Tư duy phản biện duy lý tối ưu'
  ], exp: 'Escalation of commitment là sai lầm phổ biến khi nhà quản lý tiếp tục phân bổ nguồn lực vào một thất bại rõ ràng chỉ để biện minh cho quyết định quá khứ.' },
  { ch: 4, lvl: 'Vận dụng', q: 'Trong điều kiện Ra quyết định có rủi ro (Decision making under risk), nhà quản trị thường sử dụng công cụ nào để tính toán giá trị kỳ vọng của các phương án?', opts: [
    'Cây quyết định (Decision Tree) với tiêu chí Giá trị tiền tệ kỳ vọng (EMV)',
    'Sơ đồ tổ chức nhân sự phòng hành chính',
    'Phiếu khảo sát mức độ hài lòng của nhân viên',
    'Bảng kiểm kê tài sản cố định cuối năm'
  ], exp: 'Cây quyết định mô hình hóa các nhánh quyết định và nút trạng thái tự nhiên kèm xác suất xảy ra, cho phép tính toán EMV để chọn nhánh tối ưu.' },
  { ch: 4, lvl: 'Vận dụng cao', q: 'Để khắc phục triệt để hiện tượng Groupthink trong các cuộc họp chiến lược trọng đại của ban điều hành, nhà lãnh đạo nên chỉ định một thành viên đóng vai trò gì?', opts: [
    'Người phản biện chuyên trách / "Luật sư của quỷ" (Devil\'s Advocate) chuyên tìm kiếm lỗ hổng và rủi ro của phương án',
    'Thư ký ghi chép biên bản không được phép phát biểu',
    'Người phục vụ nước uống và bánh ngọt cho hội trường',
    'Người đếm số lượng người giơ tay biểu quyết đồng thuận'
  ], exp: 'Giao nhiệm vụ "Devil\'s Advocate" hợp thức hóa quyền chất vấn, buộc nhóm phải bảo vệ lập luận trước các tình huống phản biện gai góc nhất.' },

  // CHƯƠNG 5: CHỨC NĂNG HOẠCH ĐỊNH (PLANNING) (10 câu)
  { ch: 5, lvl: 'Nhận biết', q: 'Chức năng Hoạch định (Planning) trong quản trị được định nghĩa là gì?', opts: [
    'Xác định các mục tiêu của tổ chức, thiết lập chiến lược tổng thể và phát triển hệ thống các kế hoạch toàn diện để phối hợp hoạt động',
    'Lắp ráp các chi tiết linh kiện thành sản phẩm máy tính hoàn chỉnh',
    'Thanh tra và xử phạt các nhân viên đi làm muộn',
    'Bán tháo hàng tồn kho lỗi mốt tại hội chợ thương mại'
  ], exp: 'Hoạch định là chức năng khởi đầu của tiến trình quản trị: xác định tổ chức muốn đi về đâu (mục tiêu) và đi bằng con đường nào (kế hoạch hành động).' },
  { ch: 5, lvl: 'Nhận biết', q: 'Mô hình nguyên tắc SMART trong thiết lập mục tiêu quản trị là chữ viết tắt của các từ nào?', opts: [
    'Cụ thể (Specific), Đo lường được (Measurable), Khả thi (Achievable), Phù hợp (Relevant) và Có thời hạn (Time-bound)',
    'Đơn giản (Simple), Hiện đại (Modern), Hấp dẫn (Attractive), Nhanh (Rapid) và Đúng (True)',
    'Bảo mật (Secret), Tối đa (Maximum), Tự động (Auto), Giàu có (Rich) và Kiểm tra (Test)',
    'Tiêu chuẩn (Standard), Thị trường (Market), Hành động (Action), Quy tắc (Rule) và Thuế (Tax)'
  ], exp: 'Mục tiêu SMART đảm bảo tính rõ ràng, có thể định lượng, có tính thách thức nhưng thực tế, gắn với mục tiêu chung và có hạn chót cụ thể.' },
  { ch: 5, lvl: 'Thông hiểu', q: 'Vì sao Hoạch định được xem là "Chức năng tiên phong" (Primary Management Function) của quản trị?', opts: [
    'Vì hoạch định cung cấp định hướng và nền tảng chuẩn mực cho ba chức năng còn lại (Tổ chức, Lãnh đạo, Kiểm tra)',
    'Vì chỉ có tổng giám đốc mới được phép làm công việc hoạch định',
    'Vì hoạch định chiếm 99% tổng ngân sách chi tiêu của doanh nghiệp',
    'Vì sau khi lập kế hoạch xong thì không bao giờ cần kiểm soát công việc nữa'
  ], exp: 'Nếu không có mục tiêu và kế hoạch (Planning), tổ chức không có cơ sở để phân bổ nguồn lực (Organizing), truyền cảm hứng (Leading) hay đo lường kết quả (Controlling).' },
  { ch: 5, lvl: 'Thông hiểu', q: 'Phương pháp Quản trị theo mục tiêu (MBO - Management by Objectives) của Peter Drucker có đặc trưng nổi bật nào?', opts: [
    'Cấp trên và cấp dưới cùng nhau thảo luận, thống nhất thiết lập mục tiêu cụ thể và định kỳ đánh giá tiến độ dựa trên kết quả đạt được',
    'Cấp trên áp đặt chỉ tiêu từ trên xuống một cách tuyệt đối mà không cần lắng nghe cấp dưới',
    'Nhân viên hoàn toàn tự do muốn làm gì thì làm mà không cần báo cáo kết quả',
    'Chỉ đo lường số giờ nhân viên ngồi tại bàn làm việc mỗi ngày'
  ], exp: 'MBO phát huy tính tự giác và cam kết bằng cách để người thực hiện tham gia thiết lập mục tiêu của chính họ gắn kết với mục tiêu tổng thể của tổ chức.' },
  { ch: 5, lvl: 'Thông hiểu', q: 'Phân biệt giữa Kế hoạch chiến lược (Strategic Plans) và Kế hoạch tác nghiệp (Operational Plans):', opts: [
    'Kế hoạch chiến lược áp dụng toàn tổ chức, định hướng dài hạn; Kế hoạch tác nghiệp chi tiết hóa cách thức thực hiện mục tiêu cho từng bộ phận ngắn hạn',
    'Kế hoạch chiến lược chỉ có hiệu lực trong 1 tuần; Kế hoạch tác nghiệp có hiệu lực 50 năm',
    'Kế hoạch chiến lược do nhân viên bảo vệ lập; Kế hoạch tác nghiệp do hội đồng quản trị lập',
    'Hai loại kế hoạch này có nội dung và thời hạn hoàn toàn trùng nhau'
  ], exp: 'Chiến lược (vĩ mô, dài hạn, định hướng tổng thể); Tác nghiệp (vi mô, ngắn hạn hàng ngày/tuần/tháng, chỉ dẫn hành động cụ thể).' },
  { ch: 5, lvl: 'Thông hiểu', q: 'Kế hoạch đơn dụng (Single-use plan) khác với Kế hoạch thường trực (Standing plan) ở điểm nào?', opts: [
    'Kế hoạch đơn dụng được thiết kế riêng cho một tình huống hoặc dự án độc nhất không lặp lại; Kế hoạch thường trực là các chính sách, quy chế hướng dẫn cho các hoạt động lặp đi lặp lại',
    'Kế hoạch đơn dụng chỉ được in ra trên một mặt giấy A4; Kế hoạch thường trực in trên hai mặt',
    'Kế hoạch đơn dụng áp dụng cho công ty một thành viên; Kế hoạch thường trực cho công ty cổ phần',
    'Kế hoạch đơn dụng không có giá trị thực thi pháp lý'
  ], exp: 'Single-use plan (chương trình, dự án mở chi nhánh mới); Standing plan (chính sách tuyển dụng, quy trình thanh toán chi phí công tác).' },
  { ch: 5, lvl: 'Vận dụng', q: 'Mục tiêu nào sau đây thỏa mãn chuẩn xác các tiêu chuẩn của nguyên tắc SMART?', opts: [
    'Đạt doanh thu 50 tỷ đồng từ dòng sản phẩm phần mềm quản lý kho trước ngày 31/12/2026, tăng trưởng 20% so với năm trước',
    'Phấn đấu trở thành công ty có doanh thu bán hàng cao nhất quả đất trong thời gian sớm nhất có thể',
    'Làm việc hết sức mình để làm hài lòng ban giám đốc và quý khách hàng',
    'Tăng thật nhiều lợi nhuận và hạn chế tối đa các khoản chi tiêu lãng phí'
  ], exp: 'Phương án A xác định rõ ràng chỉ tiêu số (50 tỷ đồng, +20%), sản phẩm cụ thể, và có mốc thời hạn tuyệt đối (31/12/2026).' },
  { ch: 5, lvl: 'Thông hiểu', q: 'Hoạch định dự phòng (Contingency Planning) được triển khai nhằm mục đích gì?', opts: [
    'Xác định trước các phương án hành động thay thế khi môi trường xuất hiện các biến cố bất ngờ không mong muốn',
    'Dự trữ sẵn một lượng tiền mặt để chia thưởng cho ban giám đốc',
    'Chuẩn bị hồ sơ pháp lý để khởi kiện khách hàng không chịu trả nợ',
    'Lập danh sách những nhân viên có thể bị sa thải khi giá xăng tăng'
  ], exp: 'Kế hoạch dự phòng (Plan B, Plan C) giúp tổ chức không bị động bất ngờ khi các kịch bản tiêu cực xảy ra trong môi trường kinh doanh bất định.' },
  { ch: 5, lvl: 'Vận dụng', q: 'Kỹ thuật Phân tích điểm hòa vốn (Break-even Analysis) trong hoạch định tài chính hỗ trợ nhà quản trị xác định:', opts: [
    'Mức sản lượng tại đó Tổng doanh thu vừa đủ bù đắp Tổng chi phí (Lợi nhuận = 0)',
    'Số lượng tiền mặt tối đa mà công ty có thể đi vay từ các ngân hàng thương mại',
    'Thời điểm chính xác mà đối thủ cạnh tranh sẽ tuyên bố rút lui khỏi thị trường',
    'Mức thuế thu nhập doanh nghiệp được miễn giảm tối đa'
  ], exp: 'Phân tích hòa vốn giúp lượng hóa rủi ro và xác định ngưỡng an toàn sản lượng tối thiểu cần đạt trước khi bắt đầu có lãi.' },
  { ch: 5, lvl: 'Vận dụng cao', q: 'Trong môi trường kinh doanh biến động cực kỳ nhanh chóng (VUCA), phương pháp hoạch định truyền thống cứng nhắc gặp phải giới hạn lớn nào?', opts: [
    'Kế hoạch dễ trở nên lạc hậu ngay khi vừa ban hành, có thể kìm hãm tính linh hoạt và khả năng chớp thời cơ của nhân viên tuyến đầu',
    'Làm tốn quá nhiều giấy mực in ấn của văn phòng công ty',
    'Khiến các nhà cung cấp từ chối bán chịu nguyên vật liệu',
    'Không thể cài đặt được trên các máy vi tính xách tay thế hệ mới'
  ], exp: 'Môi trường VUCA đòi hỏi chuyển sang mô hình Hoạch định thích ứng (Agile/Adaptive Planning), thiết lập định hướng chiến lược nhưng linh hoạt điều chỉnh chiến thuật tác nghiệp.' },

  // CHƯƠNG 6: CHỨC NĂNG TỔ CHỨC (ORGANIZING) (10 câu)
  { ch: 6, lvl: 'Nhận biết', q: 'Chức năng Tổ chức (Organizing) trong quản trị bao gồm những nội dung cốt lõi nào?', opts: [
    'Xác định những công việc cần làm, ai sẽ làm, nhóm công việc như thế nào, ai báo cáo cho ai, và nơi nào ra quyết định',
    'Hát quốc ca và đọc khẩu hiệu thi đua vào mỗi đầu tuần',
    'Bán cổ phần của công ty cho các nhà đầu tư nước ngoài',
    'Kiểm kê toàn bộ hàng hóa bị hư hỏng trong kho bảo quản'
  ], exp: 'Chức năng tổ chức thiết lập cơ cấu tổ chức, phân công nhiệm vụ, quyền hạn và phân bổ nguồn lực để hiện thực hóa các kế hoạch đã đề ra.' },
  { ch: 6, lvl: 'Nhận biết', q: 'Sáu yếu tố cơ bản trong thiết kế cơ cấu tổ chức bao gồm:', opts: [
    'Chuyên môn hóa công việc, Phân chia bộ phận, Tuyến mệnh lệnh, Tầm hạn quản trị, Tập quyền/Phân quyền, và Chính thức hóa',
    'Kế toán, Bán hàng, Mua hàng, Bảo vệ, Tạp vụ và Lái xe',
    'Bàn làm việc, Ghế xoay, Máy tính để bàn, Điều hòa nhiệt độ, Máy in và Đèn chiếu sáng',
    'Hợp đồng lao động, Bảng chấm công, Phiếu xuất kho, Phiếu thu tiền, Hóa đơn VAT và Giấy báo nợ'
  ], exp: '6 trụ cột thiết kế tổ chức kinh điển: Work specialization, Departmentalization, Chain of command, Span of control, Centralization/Decentralization, Formalization.' },
  { ch: 6, lvl: 'Thông hiểu', q: 'Tầm hạn quản trị (Span of Control) được định nghĩa là gì?', opts: [
    'Số lượng nhân viên mà một nhà quản trị có thể chỉ đạo và giám sát một cách hiệu quả và hiệu suất',
    'Khoảng cách địa lý tính bằng kilômét từ trụ sở công ty đến chi nhánh xa nhất',
    'Thời hạn hiệu lực của quyết định bổ nhiệm giám đốc điều hành',
    'Số lượng bằng cấp chuyên môn tối đa mà một nhà quản trị sở hữu'
  ], exp: 'Tầm hạn quản trị (hạn mức kiểm soát) quyết định số cấp bậc quản trị và số lượng nhà quản lý trong cơ cấu tổ chức (tổ chức cao hay bẹt).' },
  { ch: 6, lvl: 'Thông hiểu', q: 'Sự khác biệt giữa Cơ cấu tổ chức hình tháp (Tall Structure) và Cơ cấu tổ chức nằm ngang/bẹt (Flat Structure) là:', opts: [
    'Cơ cấu hình tháp có tầm hạn quản trị hẹp và nhiều tầng nấc trung gian; cơ cấu bẹt có tầm hạn quản trị rộng và ít cấp quản lý',
    'Cơ cấu hình tháp xây dựng bằng xi măng; cơ cấu bẹt xây dựng bằng gỗ lắp ghép',
    'Cơ cấu hình tháp chỉ có lao động thủ công; cơ cấu bẹt chỉ sử dụng chuyên gia tiến sĩ',
    'Hai cơ cấu này có số lượng cấp bậc quản lý hoàn toàn như nhau'
  ], exp: 'Cơ cấu cao (Tall): kiểm soát chặt chẽ nhưng truyền đạt thông tin chậm và tốn chi phí quản lý; Cơ cấu bẹt (Flat): linh hoạt, phản ứng nhanh và trao quyền lớn.' },
  { ch: 6, lvl: 'Thông hiểu', q: 'Nguyên tắc "Thống nhất chỉ huy" (Unity of Command) của Henri Fayol đòi hỏi điều gì?', opts: [
    'Mỗi nhân viên chỉ nên nhận mệnh lệnh và chịu trách nhiệm báo cáo trực tiếp trước một cấp trên duy nhất',
    'Tất cả mọi người trong công ty phải mặc trang phục có màu sắc giống hệt nhau',
    'Chỉ được phép sử dụng một ngôn ngữ duy nhất trong toàn bộ tài liệu công ty',
    'Mọi quyết định chi tiêu dù nhỏ nhất đều phải do chủ tịch hội đồng quản trị trực tiếp ký'
  ], exp: 'Thống nhất chỉ huy ngăn ngừa tình trạng một nhân viên nhận hai mệnh lệnh xung đột từ hai người quản lý khác nhau gây bối rối và đùn đẩy trách nhiệm.' },
  { ch: 6, lvl: 'Thông hiểu', q: 'Cơ cấu tổ chức Ma trận (Matrix Structure) kết hợp hai loại hình cấu trúc nào và vi phạm nguyên tắc quản trị kinh điển nào?', opts: [
    'Kết hợp cấu trúc theo chức năng và cấu trúc theo dự án/sản phẩm; vi phạm nguyên tắc Thống nhất chỉ huy (có 2 sếp)',
    'Kết hợp cơ cấu gia đình và cơ cấu nhà nước; vi phạm nguyên tắc trả lương bằng tiền mặt',
    'Kết hợp phân xưởng cơ khí và văn phòng du lịch; vi phạm nguyên tắc an toàn lao động',
    'Kết hợp công ty mẹ và chi nhánh nước ngoài; vi phạm nguyên tắc nộp thuế nhập khẩu'
  ], exp: 'Cơ cấu ma trận tối ưu hóa chia sẻ chuyên gia giữa các dự án nhưng nhân viên chịu sự chỉ đạo kép (Dual authority) từ Trưởng phòng chức năng và Trưởng dự án.' },
  { ch: 6, lvl: 'Thông hiểu', q: 'Phân quyền (Decentralization) mang lại lợi ích nổi bật nào cho doanh nghiệp?', opts: [
    'Đẩy việc ra quyết định xuống gần nơi phát sinh vấn đề nhất, nâng cao tốc độ phản ứng và giải phóng thời gian cho lãnh đạo cấp cao',
    'Giúp lãnh đạo cấp cao không cần làm việc gì mà vẫn nhận đủ lương thưởng',
    'Loại bỏ hoàn toàn sự tồn tại của hệ thống tài chính kế toán',
    'Đảm bảo không bao giờ có bất kỳ sai sót nào xảy ra trong tổ chức'
  ], exp: 'Phân quyền tăng tính tự chủ, động viên nhân viên tuyến dưới và giúp doanh nghiệp thích ứng mau lẹ với sự thay đổi của khách hàng địa phương.' },
  { ch: 6, lvl: 'Vận dụng', q: 'Một công ty đa quốc gia tổ chức các bộ phận quản lý thành: Khối Bắc Mỹ, Khối Châu Âu, Khối Châu Á - Thái Bình Dương. Công ty đang áp dụng mô hình phân chia bộ phận nào?', opts: [
    'Phân chia bộ phận theo địa lý (Geographic Departmentalization)',
    'Phân chia bộ phận theo chức năng (Functional Departmentalization)',
    'Phân chia bộ phận theo quy trình công nghệ (Process Departmentalization)',
    'Phân chia bộ phận theo khách hàng mục tiêu (Customer Departmentalization)'
  ], exp: 'Phân chia theo địa lý gom nhóm các hoạt động theo khu vực thị trường lãnh thổ để đáp ứng tốt nhất đặc thù văn hóa và luật pháp sở tại.' },
  { ch: 6, lvl: 'Thông hiểu', q: 'Tổ chức Cơ giới (Mechanistic Organization) khác với Tổ chức Hữu cơ (Organic Organization) ở điểm nào?', opts: [
    'Tổ chức cơ giới cứng nhắc, tập quyền cao, nhiều quy tắc; tổ chức hữu cơ linh hoạt, phi tập trung và thích ứng cao',
    'Tổ chức cơ giới chỉ dùng người máy; tổ chức hữu cơ chỉ trồng rau sạch',
    'Tổ chức cơ giới thuộc sở hữu nhà nước; tổ chức hữu cơ thuộc hợp tác xã',
    'Hai mô hình này hoàn toàn trùng khớp về cách thức phân bổ quyền lực'
  ], exp: 'Mô hình Burns và Stalker: Mechanistic tối ưu cho môi trường ổn định, hiệu quả chi phí; Organic tối ưu cho môi trường biến động, đòi hỏi đổi mới liên tục.' },
  { ch: 6, lvl: 'Vận dụng cao', q: 'Hiện tượng "Tranh giành quyền lực và xung đột vai trò" (Role conflict) thường xuyên xảy ra nhất trong loại hình cơ cấu tổ chức nào?', opts: [
    'Cơ cấu tổ chức Ma trận (Matrix Structure)',
    'Cơ cấu tổ chức đơn giản (Simple Structure)',
    'Cơ cấu tổ chức theo chức năng truyền thống (Functional Structure)',
    'Cơ cấu tổ chức phân ban độc lập (Divisional Structure)'
  ], exp: 'Sự tồn tại của tuyến chỉ đạo kép trong cơ cấu ma trận là nguồn cơn cố hữu gây tranh chấp quyền kiểm soát nhân lực và xung đột ưu tiên công việc.' },

  // CHƯƠNG 7: CHỨC NĂNG LÃNH ĐẠO (LEADING) (10 câu)
  { ch: 7, lvl: 'Nhận biết', q: 'Lãnh đạo (Leadership) được định nghĩa chuẩn xác là gì trong khoa học quản trị?', opts: [
    'Quá trình tạo ảnh hưởng và truyền cảm hứng cho một nhóm người để hướng họ tới việc hoàn thành các mục tiêu chung',
    'Hành vi sử dụng quyền lực cưỡng chế đe dọa sa thải công nhân',
    'Quyền hạn bổ nhiệm người thân vào các vị trí kế toán trưởng',
    'Việc phát biểu các bài diễn văn dài trong các cuộc họp cuối năm'
  ], exp: 'Lãnh đạo là nghệ thuật tác động xã hội (social influence), biến mục tiêu chung thành động lực tự nguyện cống hiến của những người đi theo.' },
  { ch: 7, lvl: 'Nhận biết', q: 'Sự khác biệt cốt lõi giữa "Nhà quản trị" (Manager) và "Nhà lãnh đạo" (Leader) theo John Kotter là:', opts: [
    'Nhà quản trị tạo ra trật tự, duy trì tính ổn định và tính nhất quán; Nhà lãnh đạo đối phó với sự thay đổi, định hướng tầm nhìn tương lai',
    'Nhà quản trị chỉ có bằng đại học; Nhà lãnh đạo không cần đi học',
    'Nhà quản trị làm việc ban ngày; Nhà lãnh đạo làm việc ban đêm',
    'Hai khái niệm này hoàn toàn đồng nghĩa và không có bất kỳ điểm khác biệt nào'
  ], exp: 'Managers cope with complexity (planning, budgeting, controlling); Leaders cope with change (setting direction, aligning people, inspiring).' },
  { ch: 7, lvl: 'Thông hiểu', q: 'Nghiên cứu của Đại học Iowa (Kurt Lewin) đã chỉ ra ba phong cách lãnh đạo cơ bản nào?', opts: [
    'Phong cách độc đoán (Autocratic), Phong cách dân chủ (Democratic), và Phong cách tự do (Laissez-faire)',
    'Phong cách vui vẻ, Phong cách buồn rầu, và Phong cách cáu kỉnh',
    'Phong cách hướng nội, Phong cách hướng ngoại, và Phong cách trung dung',
    'Phong cách truyền thống, Phong cách hiện đại, và Phong cách lai tạo'
  ], exp: 'Lewin phân loại: Độc đoán (tự quyết, áp đặt); Dân chủ (lôi cuốn cấp dưới tham gia bàn bạc); Tự do (để cấp dưới hoàn toàn tự quyết).' },
  { ch: 7, lvl: 'Thông hiểu', q: 'Lưới quản trị (Managerial Grid) của Robert Blake và Jane Mouton đánh giá hành vi lãnh đạo dựa trên hai chiều kích nào?', opts: [
    'Mối quan tâm đến Con người (Concern for people) và Mối quan tâm đến Sản xuất / Công việc (Concern for production)',
    'Mối quan tâm đến Lợi nhuận và Mối quan tâm đến Nộp thuế',
    'Mối quan tâm đến Quản cáo và Mối quan tâm đến Kho bãi',
    'Mối quan tâm đến Pháp luật và Mối quan tâm đến Khí hậu'
  ], exp: 'Ma trận 9x9 của Blake-Mouton xác định 5 phong cách lãnh đạo chính, tối ưu nhất là phong cách Đội ngũ (Team Management - 9,9).' },
  { ch: 7, lvl: 'Thông hiểu', q: 'Mô hình Lãnh đạo theo tình huống của Fred Fiedler khẳng định rằng hiệu quả lãnh đạo phụ thuộc vào sự ăn khớp giữa:', opts: [
    'Phong cách lãnh đạo của cá nhân (đo bằng thang điểm LPC) và Mức độ thuận lợi của tình huống kiểm soát',
    'Màu sắc của trang phục nhà lãnh đạo và thời tiết ngày hôm đó',
    'Độ tuổi của nhà lãnh đạo và số năm thành lập của công ty',
    'Mức tiền lương cơ bản và tiền thưởng tết'
  ], exp: 'Thuyết Fiedler: Phong cách lãnh đạo là cố định (định hướng nhiệm vụ hoặc quan hệ); cần đặt nhà lãnh đạo vào tình huống phù hợp hoặc thay đổi tình huống.' },
  { ch: 7, lvl: 'Thông hiểu', q: 'Thuyết Lãnh đạo tình huống của Hersey và Blanchard (SLT) cho rằng phong cách lãnh đạo nên được điều chỉnh theo yếu tố nào?', opts: [
    'Mức độ sẵn sàng / Sự trưởng thành của người cấp dưới (Readiness of followers về năng lực và sự tự tin)',
    'Chỉ số giá tiêu dùng CPI của nền kinh tế',
    'Tổng tài sản của hội đồng quản trị',
    'Khoảng cách từ nhà riêng của nhân viên tới văn phòng làm việc'
  ], exp: 'Mô hình SLT đưa ra 4 phong cách (Chỉ đạo - S1, Chỉ dẫn/Huấn luyện - S2, Tham gia/Hỗ trợ - S3, Ủy quyền - S4) tương ứng với 4 mức trưởng thành của nhân viên (R1 - R4).' },
  { ch: 7, lvl: 'Thông hiểu', q: 'Lãnh đạo chuyển đổi (Transformational Leadership) vượt trội hơn Lãnh đạo giao dịch (Transactional Leadership) ở đặc điểm nào?', opts: [
    'Truyền cảm hứng, đánh thức lý tưởng cao đẹp, khuyến khích tư duy đột phá và giúp cấp dưới vượt qua lợi ích cá nhân vì sự phát triển chung',
    'Chỉ tập trung vào việc đổi công sức lấy tiền lương và xử phạt khi mắc lỗi',
    'Không cần phải giao tiếp với nhân viên trong suốt quá trình làm việc',
    'Bắt buộc mọi người phải ký cam kết không được nghỉ việc'
  ], exp: 'Lãnh đạo giao dịch dựa trên trao đổi khen thưởng - trách nhiệm; Lãnh đạo chuyển đổi tạo ra sự chuyển biến sâu sắc qua 4 chữ I: Tầm nhìn, Khơi gợi trí tuệ, Thấu cảm cá nhân và Hình mẫu lý tưởng.' },
  { ch: 7, lvl: 'Vận dụng', q: 'Năm nguồn quyền lực của nhà lãnh đạo theo French và Raven bao gồm:', opts: [
    'Quyền lực hợp pháp (Legitimate), Khen thưởng (Reward), Cưỡng chế (Coercive), Chuyên môn (Expert) và Tham chiếu/Thu hút (Referent)',
    'Quyền lực tiền tệ, Quyền lực súng đạn, Quyền lực tòa án, Quyền lực thuế và Quyền lực nhà đất',
    'Quyền lực internet, Quyền lực phát thanh, Quyền lực truyền hình, Quyền lực báo in và Quyền lực mạng xã hội',
    'Quyền lực giám đốc, Quyền lực phó phòng, Quyền lực thư ký, Quyền lực bảo vệ và Quyền lực lái xe'
  ], exp: '3 quyền lực bắt nguồn từ vị trí trong tổ chức (Hợp pháp, Khen thưởng, Cưỡng chế) và 2 quyền lực bắt nguồn từ phẩm chất cá nhân (Chuyên môn, Uy tín cá nhân).' },
  { ch: 7, lvl: 'Vận dụng', q: 'Một nhân viên mới tốt nghiệp rất nhiệt tình, hăng hái cống hiến nhưng chưa có kỹ năng nghiệp vụ thực tế (Mức độ R1). Theo Hersey & Blanchard, nhà quản trị nên dùng phong cách nào?', opts: [
    'Phong cách Chỉ đạo / Nói rõ việc phải làm (Telling / Directing - S1: Nhiệm vụ cao, Quan hệ thấp)',
    'Phong cách Ủy quyền hoàn toàn tự quyết (Delegating - S4)',
    'Phong cách Hỗ trợ tinh thần không hướng dẫn nghiệp vụ (Participating - S3)',
    'Không cần quan tâm và để mặc nhân viên tự xoay sở'
  ], exp: 'Nhân viên có động lực nhưng thiếu năng lực (R1) cần sự chỉ dẫn cặn kẽ từng bước thao tác (high task direction) để tránh sai sót và tích lũy kỹ năng nền tảng.' },
  { ch: 7, lvl: 'Vận dụng cao', q: 'Trí tuệ cảm xúc (EQ - Emotional Intelligence) của Daniel Goleman đóng vai trò quyết định như thế nào đối với một nhà lãnh đạo xuất chúng?', opts: [
    'Giúp tự nhận thức, tự điều chỉnh cảm xúc, thấu cảm với người khác và xây dựng các mối quan hệ bền vững; chiếm hơn 80% sự khác biệt về thành công lãnh đạo',
    'Chỉ là một thuật ngữ giải trí không có bất kỳ giá trị khoa học nào trong quản trị',
    'Chỉ cần thiết đối với diễn viên kịch nói và nhà thơ',
    'Không quan trọng bằng khả năng tính toán cộng trừ nhân chia nhanh bằng mắt'
  ], exp: 'Goleman chỉ ra rằng chỉ số IQ và kỹ thuật chỉ là điều kiện cần (ngưỡng vào cửa); EQ là nhân tố cốt lõi phân biệt nhà lãnh đạo tầm thường với nhà lãnh đạo xuất sắc.' },

  // CHƯƠNG 8: ĐỘNG VIÊN VÀ KHUYẾN KHÍCH NHÂN VIÊN (MOTIVATION) (10 câu)
  { ch: 8, lvl: 'Nhận biết', q: 'Động viên (Motivation) trong quản trị được định nghĩa là gì?', opts: [
    'Quá trình thúc đẩy, định hướng và duy trì nỗ lực của một cá nhân nhằm hướng tới việc đạt được các mục tiêu của tổ chức',
    'Việc tặng quà sinh nhật bằng hoa tươi cho nhân viên nữ',
    'Hành vi nài nỉ cấp dưới ở lại làm thêm giờ không lương',
    'Lời hứa suông của giám đốc về việc tăng lương trong tương lai vô định'
  ], exp: 'Động viên bao gồm 3 yếu tố cốt lõi: Cường độ nỗ lực (Energy), Định hướng mục tiêu (Direction), và Tính bền bỉ kiên trì (Persistence).' },
  { ch: 8, lvl: 'Nhận biết', q: 'Tháp nhu cầu của Abraham Maslow sắp xếp 5 bậc nhu cầu con người từ thấp đến cao theo thứ tự nào?', opts: [
    'Sinh học -> An toàn -> Xã hội / Thuộc về -> Được tôn trọng -> Tự thể hiện bản thân',
    'Tiền bạc -> Xe cộ -> Nhà ở -> Chức vụ -> Quyền lực',
    'Ăn uống -> Ngủ nghỉ -> Mua sắm -> Du lịch -> Đánh bạc',
    'An toàn -> Sinh học -> Tôn trọng -> Xã hội -> Làm giàu'
  ], exp: 'Maslow: Nhu cầu bậc thấp (Sinh lý, An toàn) phải được thỏa mãn cơ bản trước khi con người dịch chuyển sự quan tâm lên nhu cầu bậc cao (Xã hội, Tôn trọng, Khẳng định mình).' },
  { ch: 8, lvl: 'Thông hiểu', q: 'Lý thuyết Hai nhân tố (Two-Factor Theory) của Frederick Herzberg phân biệt hai nhóm yếu tố nào?', opts: [
    'Nhân tố duy trì / Vệ sinh (Hygiene factors) và Nhân tố động viên thực sự (Motivator factors)',
    'Nhân tố tiền mặt và Nhân tố hiện vật',
    'Nhân tố khen thưởng và Nhân tố xử phạt',
    'Nhân tố gia đình và Nhân tố bạn bè'
  ], exp: 'Herzberg chỉ ra: Nhân tố duy trì (lương, điều kiện làm việc) chỉ ngăn ngừa sự bất mãn chứ không tạo động lực; Nhân tố động viên (thành tựu, sự công nhận, bản chất công việc) mới thúc đẩy nỗ lực vượt trội.' },
  { ch: 8, lvl: 'Thông hiểu', q: 'Theo Herzberg, điều gì xảy ra khi công ty tăng lương và cải thiện điều kiện phòng làm việc cho nhân viên?', opts: [
    'Giảm bớt sự bất mãn của nhân viên nhưng chưa chắc đã tạo ra sự thỏa mãn và động lực làm việc tích cực',
    'Ngay lập tức khiến năng suất lao động của toàn bộ công ty tăng gấp đôi',
    'Làm cho toàn bộ nhân viên không bao giờ nộp đơn xin nghỉ việc',
    'Biến tất cả nhân viên trở thành những nhà sáng chế thiên tài'
  ], exp: 'Đối lập với "Bất mãn" không phải là "Thỏa mãn", mà là "Không bất mãn". Tiền lương chỉ là nhân tố vệ sinh giữ người ở trạng thái trung lập.' },
  { ch: 8, lvl: 'Thông hiểu', q: 'Lý thuyết Ba nhu cầu của David McClelland tập trung vào 3 động cơ cốt lõi nào?', opts: [
    'Nhu cầu Thành tựu (nAch), Nhu cầu Quyền lực (nPow), và Nhu cầu Thân thuộc / Gắn kết (nAff)',
    'Nhu cầu Ăn ngon, Nhu cầu Mặc đẹp, và Nhu cầu Đi chơi',
    'Nhu cầu Mua nhà, Nhu cầu Mua xe, và Nhu cầu Gửi tiết kiệm',
    'Nhu cầu Khen ngợi, Nhu cầu Phê bình, và Nhu cầu Im lặng'
  ], exp: 'McClelland phân tích: Người có nAch cao thích thử thách và phản hồi cá nhân; nPow muốn tạo ảnh hưởng kiểm soát người khác; nAff hướng tới quan hệ ấm áp hòa đồng.' },
  { ch: 8, lvl: 'Thông hiểu', q: 'Thuyết Kỳ vọng (Expectancy Theory) của Victor Vroom cho rằng động lực là tích số của 3 biến số nào?', opts: [
    'Kỳ vọng (Expectancy: Nỗ lực -> Kết quả) * Phương tiện (Instrumentality: Kết quả -> Phần thưởng) * Giá trị phần thưởng (Valence)',
    'Thời gian * Tiền lương * Thưởng chuyên cần',
    'Chỉ số IQ * Số năm kinh nghiệm * Bằng thạc sĩ',
    'Nhiệt tình * May mắn * Sự quen biết'
  ], exp: 'Động lực bùng nổ khi cá nhân tin rằng: Nỗ lực sẽ dẫn đến thành tích tốt; Thành tích tốt sẽ được thưởng xứng đáng; và Phần thưởng đó có giá trị cá nhân đối với họ.' },
  { ch: 8, lvl: 'Thông hiểu', q: 'Lý thuyết Công bằng (Equity Theory) của J. Stacey Adams phát biểu rằng người lao động so sánh điều gì?', opts: [
    'Tỷ số giữa Đầu ra cá nhân / Đầu vào cá nhân so với Tỷ số Đầu ra / Đầu vào của những người tham chiếu tương đương',
    'Số lượng tiền mặt có trong ví của mình với tổng tài sản của tổng giám đốc',
    'Thời gian ngủ trưa của mình với thời gian ngủ trưa của bảo vệ cơ quan',
    'Màu sắc của chiếc bàn làm việc của mình với chiếc bàn của đồng nghiệp'
  ], exp: 'Nhân viên so sánh công sức bỏ ra (Inputs: học vấn, kỹ năng, nỗ lực) và đãi ngộ nhận về (Outputs: lương, công nhận) với đồng nghiệp; nếu thấy bất công họ sẽ giảm nỗ lực.' },
  { ch: 8, lvl: 'Vận dụng', q: 'Khi một nhân viên nhận ra đồng nghiệp cùng vị trí có năng suất và trình độ tương đương nhưng lại nhận mức thưởng cao hơn nhiều, theo Thuyết công bằng, nhân viên này có xu hướng hành xử thế nào?', opts: [
    'Giảm mức độ nỗ lực làm việc, đi muộn về sớm, hoặc thậm chí nộp đơn xin thôi việc để tái lập sự cân bằng tâm lý',
    'Cố gắng làm việc gấp mười lần để làm vui lòng người đồng nghiệp đó',
    'Gửi tặng toàn bộ tiền thưởng của mình cho người đồng nghiệp',
    'Không có bất kỳ phản ứng cảm xúc nào'
  ], exp: 'Cảm giác bất công do bị đãi ngộ thấp hơn (underrewarded inequity) dẫn đến suy giảm nỗ lực, phẫn nộ, chống đối ngầm hoặc rời bỏ tổ chức.' },
  { ch: 8, lvl: 'Vận dụng', q: 'Theo Thuyết Đặt mục tiêu (Goal-Setting Theory) của Edwin Locke, loại mục tiêu nào tạo ra mức độ nỗ lực và hiệu quả làm việc cao nhất?', opts: [
    'Mục tiêu cụ thể, có tính thách thức cao nhưng khả thi, và đi kèm với sự phản hồi liên tục về tiến độ',
    'Mục tiêu chung chung mơ hồ như "Hãy cố gắng làm hết sức mình nhé"',
    'Mục tiêu quá dễ dàng ai cũng làm xong trong 5 phút',
    'Mục tiêu hoàn toàn bất khả thi nằm ngoài mọi quy luật vật lý'
  ], exp: 'Mục tiêu rõ ràng, khó khăn nhưng có thể đạt được (specific and challenging goals) thúc đẩy sự tập trung, bền bỉ và sáng tạo vượt trội so với mục tiêu chung chung.' },
  { ch: 8, lvl: 'Vận dụng cao', q: 'Mô hình Đặc điểm công việc (JCM - Job Characteristics Model) của Hackman và Oldham đề xuất 5 đặc trưng cốt lõi nào để làm giàu công việc (Job Enrichment)?', opts: [
    'Sự đa dạng kỹ năng, Tính đồng nhất nhiệm vụ, Tầm quan trọng nhiệm vụ, Quyền tự chủ và Phản hồi từ công việc',
    'Mức lương cơ bản, Thưởng hoa hồng, Phụ cấp ăn trưa, Tiền xăng xe và Tiền điện thoại',
    'Thời gian nghỉ phép, Chế độ bảo hiểm, Khám sức khỏe, Đi du lịch và Đồng phục miễn phí',
    'Vị trí văn phòng, Số tầng nhà xưởng, Diện tích căn tin, Chỗ để ô tô và Điều hòa mát'
  ], exp: '5 đặc tính cốt lõi (Skill variety, Task identity, Task significance, Autonomy, Feedback) tạo ra 3 trạng thái tâm lý tích cực, mang lại động lực nội tại và hiệu suất cao.' },

  // CHƯƠNG 9: CHỨC NĂNG KIỂM SOÁT (CONTROLLING) (10 câu)
  { ch: 9, lvl: 'Nhận biết', q: 'Chức năng Kiểm soát (Controlling) trong quản trị được định nghĩa là gì?', opts: [
    'Tiến trình giám sát, đo lường các hoạt động thực tế, so sánh với tiêu chuẩn và tiến hành các biện pháp điều chỉnh cần thiết',
    'Hành vi lục soát tư trang cá nhân của công nhân khi rời cổng nhà máy',
    'Lắp camera bí mật nghe trộm các cuộc nói chuyện riêng tư của nhân viên',
    'Hoạt động khóa cổng văn phòng đúng 8 giờ sáng'
  ], exp: 'Kiểm soát là chức năng mắt xích khép kín tiến trình P-O-L-C, bảo đảm các mục tiêu và kế hoạch đề ra được thực hiện chuẩn xác trong thực tế.' },
  { ch: 9, lvl: 'Nhận biết', q: 'Tiến trình kiểm soát tiêu chuẩn bao gồm 4 bước liên hoàn nào sau đây?', opts: [
    'Xác định các tiêu chuẩn đo lường -> Đo lường kết quả thực tế -> So sánh thực tế với tiêu chuẩn -> Thực hiện hành động quản trị điều chỉnh',
    'Tuyển dụng công nhân -> Trả lương -> Phát biểu biểu dương -> Sa thải',
    'Lập kế hoạch mua hàng -> Nhận hàng -> Bán hàng -> Chia cổ tức',
    'In biểu mẫu -> Điền thông tin -> Đóng dấu đỏ -> Cất vào tủ hồ sơ'
  ], exp: 'Quy trình 4 bước kinh điển: (1) Thiết lập chuẩn mực; (2) Đo lường; (3) So sánh tìm độ lệch; (4) Điều chỉnh (giữ nguyên, sửa sai hoặc hiệu chỉnh tiêu chuẩn).' },
  { ch: 9, lvl: 'Thông hiểu', q: 'Ba loại hình kiểm soát phân loại theo thời gian tiến hành bao gồm:', opts: [
    'Kiểm soát lường trước (Feedforward), Kiểm soát đồng thời (Concurrent), và Kiểm soát phản hồi (Feedback)',
    'Kiểm soát ban ngày, Kiểm soát ban đêm, và Kiểm soát ngày nghỉ',
    'Kiểm soát cấp cao, Kiểm soát cấp trung, và Kiểm soát cấp cơ sở',
    'Kiểm soát trong nước, Kiểm soát xuất khẩu, và Kiểm soát quá cảnh'
  ], exp: 'Feedforward (ngăn ngừa lỗi trước khi vận hành); Concurrent (giám sát trực tiếp trong lúc đang thực hiện); Feedback (đánh giá nghiệm thu sau khi việc đã hoàn thành).' },
  { ch: 9, lvl: 'Thông hiểu', q: 'Kiểm soát lường trước (Feedforward Control) được đánh giá là loại hình kiểm soát mong muốn nhất vì lý do gì?', opts: [
    'Chủ động ngăn ngừa các vấn đề và sự cố tiềm ẩn xảy ra ngay từ đầu thay vì phải khắc phục hậu quả tốn kém sau này',
    'Không tốn bất kỳ thời gian hay công sức chuẩn bị nào',
    'Loại bỏ hoàn toàn sự tham gia của con người',
    'Giúp doanh nghiệp không bao giờ phải nộp thuế cho nhà nước'
  ], exp: 'Nguyên lý "Phòng bệnh hơn chữa bệnh": Feedforward kiểm tra chất lượng nguyên liệu đầu vào và đào tạo kỹ lưỡng để lỗi không có cơ hội phát sinh.' },
  { ch: 9, lvl: 'Thông hiểu', q: 'Thẻ điểm cân bằng (Balanced Scorecard - BSC) của Kaplan và Norton đo lường hiệu quả tổ chức qua 4 góc nhìn cân bằng nào?', opts: [
    'Tài chính, Khách hàng, Quy trình nội bộ, và Học hỏi và phát triển',
    'Kế toán, Bán hàng, Mua hàng, và Nhân sự',
    'Sản xuất, Kho vận, Bảo vệ, và Pháp chế',
    'Doanh thu, Chi phí, Thuế, và Lãi vay'
  ], exp: 'BSC cân bằng giữa chỉ số tài chính quá khứ (Lagging) với các động lực dẫn dắt phi tài chính tương lai (Leading: Khách hàng, Quy trình nội bộ, Con người).' },
  { ch: 9, lvl: 'Thông hiểu', q: 'Đặc trưng của phương pháp Kiểm soát bằng văn hóa / Kiểm soát bang hội (Clan Control) là gì?', opts: [
    'Điều chỉnh hành vi của các thành viên thông qua các giá trị, niềm tin, truyền thống và chuẩn mực chung được chia sẻ trong tập thể',
    'Sử dụng các hình phạt roi vọt và giam giữ người vi phạm',
    'Ban hành hàng ngàn văn bản pháp quy hành chính dày cộm',
    'Dùng lực lượng vệ sĩ riêng để cưỡng chế thi hành'
  ], exp: 'Clan control phát huy hiệu quả cao trong các tổ chức có tính sáng tạo và gắn kết cao, nơi áp lực chuẩn mực xã hội tự giác điều chỉnh hành vi cá nhân.' },
  { ch: 9, lvl: 'Thông hiểu', q: 'Nguyên tắc ngoại lệ trong kiểm soát (Principle of Exception) chỉ đạo nhà quản trị nên làm gì?', opts: [
    'Chỉ tập trung can thiệp và xử lý những sai lệch mang tính trọng yếu và bất thường vượt ra ngoài giới hạn kiểm soát cho phép',
    'Phải trực tiếp kiểm tra từng chi tiết vụn vặt và can thiệp vào mọi hành động của cấp dưới',
    'Chỉ xử phạt những nhân viên không có mối quan hệ thân thiết với giám đốc',
    'Bỏ qua toàn bộ mọi sai sót diễn ra trong phân xưởng'
  ], exp: 'Nhà quản trị không thể quản lý vi mô mọi việc; nguyên tắc ngoại lệ giúp giải phóng thời gian lãnh đạo để tập trung vào các biến cố nghiêm trọng thực sự.' },
  { ch: 9, lvl: 'Vận dụng', q: 'Một giám sát nhà hàng đứng tại bếp ăn quan sát trực tiếp đầu bếp nêm nếm thức ăn và yêu cầu chỉnh vị ngay trước khi bưng ra cho khách, người giám sát đang thực hiện:', opts: [
    'Kiểm soát đồng thời (Concurrent Control)',
    'Kiểm soát lường trước (Feedforward Control)',
    'Kiểm soát phản hồi nghiệm thu (Feedback Control)',
    'Kiểm toán tài chính hàng năm'
  ], exp: 'Kiểm soát đồng thời diễn ra theo thời gian thực (real-time) trong khi hoạt động đang được triển khai, cho phép chỉnh sửa sai sót tức thì trước khi tạo thành hậu quả.' },
  { ch: 9, lvl: 'Vận dụng', q: 'Sau khi tổng kết kinh doanh cuối năm, công ty phát hiện doanh thu thực tế thấp hơn 25% so với kế hoạch và tiến hành họp phân tích nguyên nhân, đây là ví dụ của:', opts: [
    'Kiểm soát phản hồi (Feedback Control)',
    'Kiểm soát lường trước (Feedforward Control)',
    'Kiểm soát đồng thời (Concurrent Control)',
    'Kiểm soát vô hiệu hóa'
  ], exp: 'Kiểm soát phản hồi đo lường và đánh giá sau khi kết quả đã diễn ra; cung cấp thông tin quý giá để cải tiến công tác hoạch định trong chu kỳ tiếp theo.' },
  { ch: 9, lvl: 'Vận dụng cao', q: 'Mặt trái nguy hiểm của một hệ thống kiểm soát quá mức cứng nhắc, hà khắc và thiếu sự tin cậy đối với người lao động là gì?', opts: [
    'Bóp chết tinh thần chủ động sáng tạo, gây ra tâm lý đối phó, xói mòn sĩ khí và thúc đẩy hành vi che giấu sai phạm',
    'Làm giảm chi phí tiền lương của toàn bộ doanh nghiệp xuống bằng 0',
    'Khiến các nhà cung cấp đồng loạt hạ giá bán sản phẩm',
    'Giúp cổ phiếu của doanh nghiệp tăng giá trần liên tục'
  ], exp: 'Kiểm soát thái quá (Overcontrol) tạo ra văn hóa sợ hãi, nhân viên chỉ làm đúng phận sự tối thiểu, triệt tiêu động lực đổi mới và tìm cách thao túng số liệu báo cáo.' }
];

console.log(`Management Principles: Loaded ${raw.length} raw questions.`);
const questions = buildQuestions(meta, raw);
saveSubjectQuestions('management-principles', questions);
