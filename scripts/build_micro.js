import fs from 'fs';
import { buildQuestions, saveSubjectQuestions } from './question_helper.js';

const subjects = JSON.parse(fs.readFileSync('src/data/subjects.json', 'utf8'));
const meta = { ...subjects.find(s => s.id === 'microeconomics'), prefix: 'micro' };

// 90 unique questions (10 per chapter x 9 chapters), opts[0] is ALWAYS correct before balanced rotation
const raw = [
  // CHƯƠNG 1 (10 câu)
  { ch: 1, lvl: 'Nhận biết', q: 'Kinh tế học vi mô tập trung nghiên cứu đối tượng chủ yếu nào sau đây?', opts: [
    'Hành vi ra quyết định của từng hộ gia đình, doanh nghiệp và sự vận hành của từng thị trường cụ thể',
    'Tốc độ tăng trưởng tổng sản phẩm quốc nội (GDP) và tỷ lệ lạm phát toàn quốc',
    'Chính sách tiền tệ của ngân hàng trung ương và cán cân thanh toán quốc tế',
    'Tổng mức thất nghiệp của nền kinh tế và nợ công của chính phủ'
  ], exp: 'Kinh tế vi mô nghiên cứu hành vi của các đơn vị kinh tế riêng lẻ (người tiêu dùng, doanh nghiệp) và sự hình thành giá, sản lượng trên từng thị trường cụ thể.' },
  { ch: 1, lvl: 'Nhận biết', q: 'Chi phí cơ hội của một phương án lựa chọn được định nghĩa chính xác là gì?', opts: [
    'Giá trị của phương án thay thế tốt nhất bị bỏ qua khi đưa ra lựa chọn đó',
    'Tổng giá trị của tất cả các phương án thay thế bị từ bỏ cộng lại',
    'Toàn bộ chi phí bằng tiền mặt được hạch toán trên sổ sách kế toán',
    'Khoản chi phí cố định đã bỏ ra trong quá khứ và không thể thu hồi'
  ], exp: 'Chi phí cơ hội chỉ tính giá trị của duy nhất phương án thay thế tốt nhất kế tiếp bị hy sinh khi chọn một hành động.' },
  { ch: 1, lvl: 'Thông hiểu', q: 'Một điểm nằm phía bên trong đường giới hạn khả năng sản xuất (PPF) phản ánh trạng thái nào của nền kinh tế?', opts: [
    'Nền kinh tế hoạt động kém hiệu quả, còn nguồn lực chưa được sử dụng hết hoặc bị lãng phí',
    'Nền kinh tế đang sử dụng toàn bộ nguồn lực ở mức hiệu quả tối đa',
    'Mức sản lượng bất khả thi không thể đạt được với công nghệ hiện tại',
    'Nền kinh tế đang đạt tốc độ tăng trưởng dài hạn cao nhất'
  ], exp: 'Các điểm trên đường PPF thể hiện hiệu quả sản xuất; điểm nằm bên trong cho thấy nền kinh tế có thể sản xuất thêm hàng hóa này mà không cần hy sinh hàng hóa kia do đang có nguồn lực nhàn rỗi.' },
  { ch: 1, lvl: 'Thông hiểu', q: 'Đường giới hạn khả năng sản xuất (PPF) có dạng cong lõm về phía gốc tọa độ thể hiện quy luật kinh tế nào?', opts: [
    'Quy luật chi phí cơ hội ngày càng tăng khi mở rộng sản xuất một mặt hàng',
    'Quy luật chi phí cơ hội không đổi giữa mọi ngành sản xuất',
    'Quy luật lợi ích cận biên tăng dần khi tiêu dùng thêm hàng hóa',
    'Quy luật cung hàng hóa luôn đồng biến với giá yếu tố đầu vào'
  ], exp: 'Do nguồn lực không hoàn toàn đồng nhất giữa các ngành, càng chuyển nhiều nguồn lực sang sản xuất một hàng hóa thì lượng hàng hóa khác phải hy sinh càng tăng dần.' },
  { ch: 1, lvl: 'Nhận biết', q: 'Nhận định nào sau đây thuộc phạm vi của kinh tế học chuẩn tắc (Normative Economics)?', opts: [
    'Chính phủ nên tăng mức trợ cấp giáo dục để giảm bất bình đẳng thu nhập trong xã hội',
    'Khi giá xăng tăng 15%, lượng tiêu thụ xăng trong ngắn hạn giảm khoảng 4%',
    'Việc tăng lương tối thiểu làm tăng chi phí lao động của doanh nghiệp dệt may',
    'Tỷ lệ lạm phát năm nay cao hơn 1,2 điểm phần trăm so với năm ngoái'
  ], exp: 'Kinh tế học chuẩn tắc đưa ra phán xét giá trị và khuyến nghị mang tính chủ quan ("nên", "cần phải"), không thể kiểm chứng thuần túy bằng số liệu thực nghiệm.' },
  { ch: 1, lvl: 'Thông hiểu', q: 'Theo nguyên lý tư duy cận biên, một doanh nghiệp duy lý nên quyết định mở rộng thêm một đơn vị hoạt động khi nào?', opts: [
    'Lợi ích cận biên (MB) lớn hơn hoặc bằng chi phí cận biên (MC)',
    'Tổng lợi ích (TB) vẫn lớn hơn 0 bất kể chi phí tăng thêm là bao nhiêu',
    'Chi phí trung bình (ATC) lớn hơn lợi ích cận biên (MB)',
    'Chi phí chìm trong quá khứ lớn hơn doanh thu hiện tại'
  ], exp: 'Quyết định cận biên tối ưu đòi hỏi so sánh phần lợi ích tăng thêm (MB) với phần chi phí tăng thêm (MC); chỉ thực hiện khi MB >= MC.' },
  { ch: 1, lvl: 'Vận dụng', q: 'Một sinh viên bỏ ra 20 triệu đồng tiền học phí và 4 triệu đồng mua sách cho 1 năm học thay vì đi làm hưởng lương 100 triệu đồng/năm. Chi phí ăn ở 40 triệu đồng/năm là như nhau dù đi học hay đi làm. Chi phí cơ hội của năm học này là bao nhiêu?', opts: [
    '124 triệu đồng',
    '164 triệu đồng',
    '24 triệu đồng',
    '100 triệu đồng'
  ], exp: 'Chi phí cơ hội gồm chi phí trực tiếp phát sinh do đi học (20 + 4 = 24 triệu) cộng thu nhập bị bỏ qua (100 triệu) = 124 triệu đồng. Chi phí ăn ở 40 triệu phát sinh ở cả hai phương án nên không tính là chi phí cơ hội tăng thêm.' },
  { ch: 1, lvl: 'Vận dụng', q: 'Sự kiện nào sau đây làm toàn bộ đường giới hạn khả năng sản xuất (PPF) của một quốc gia dịch chuyển hẳn ra phía ngoài?', opts: [
    'Đột phá công nghệ tự động hóa và gia tăng chất lượng nguồn nhân lực toàn xã hội',
    'Tỷ lệ thất nghiệp giảm từ 6% xuống 3% khi nền kinh tế phục hồi chu kỳ',
    'Người tiêu dùng thay đổi thị hiếu chuyển từ mua nông sản sang hàng công nghiệp',
    'Chính phủ áp dụng thuế suất mới để phân phối lại thu nhập giữa các vùng'
  ], exp: 'Giảm thất nghiệp chỉ đưa nền kinh tế từ điểm bên trong tiến ra đường PPF; chỉ gia tăng nguồn lực hoặc tiến bộ công nghệ mới mở rộng năng lực sản xuất làm đường PPF dịch ra ngoài.' },
  { ch: 1, lvl: 'Vận dụng', q: 'Một xưởng thủ công trong một ngày có thể làm tối đa 10 chiếc bàn hoặc 40 chiếc ghế (chi phí cơ hội không đổi). Chi phí cơ hội để sản xuất thêm 1 chiếc bàn là bao nhiêu?', opts: [
    '4 chiếc ghế',
    '0,25 chiếc ghế',
    '10 chiếc ghế',
    '40 chiếc ghế'
  ], exp: 'Làm 10 bàn phải hy sinh 40 ghế, do đó chi phí cơ hội của 1 chiếc bàn bằng 40 / 10 = 4 chiếc ghế.' },
  { ch: 1, lvl: 'Vận dụng cao', q: 'Một hãng hàng không có chuyến bay sắp cất cánh còn 10 ghế trống với chi phí bình quân mỗi ghế là 1,5 triệu đồng, nhưng chi phí cận biên để chở thêm 1 hành khách chỉ là 150 nghìn đồng. Một hành khách trả giá 500 nghìn đồng vào phút chót. Về mặt tư duy cận biên, hãng nên quyết định thế nào?', opts: [
    'Nên bán vé vì doanh thu cận biên 500 nghìn đồng lớn hơn chi phí cận biên 150 nghìn đồng, giúp tăng lợi nhuận thêm 350 nghìn đồng',
    'Không nên bán vì giá vé 500 nghìn đồng thấp hơn chi phí bình quân 1,5 triệu đồng mỗi ghế',
    'Không nên bán vì tổng chi phí chuyến bay sẽ tăng vượt tổng doanh thu',
    'Chỉ nên bán nếu khách đồng ý trả đúng mức chi phí cố định phân bổ là 1,5 triệu đồng'
  ], exp: 'Chi phí chuyến bay gần như đã cố định (chi phí chìm); bán thêm 1 ghế trống với giá 500 nghìn đồng lớn hơn chi phí biên 150 nghìn đồng mang lại phần đóng góp lợi nhuận ròng 350 nghìn đồng.' },

  // CHƯƠNG 2 (10 câu)
  { ch: 2, lvl: 'Nhận biết', q: 'Yếu tố nào sau đây gây ra sự di chuyển DỌC theo đường cầu của một mặt hàng thay vì làm dịch chuyển toàn bộ đường cầu?', opts: [
    'Sự thay đổi giá bán của chính mặt hàng đó trên thị trường',
    'Sự gia tăng thu nhập bình quân của người tiêu dùng',
    'Sự thay đổi giá của mặt hàng thay thế trực tiếp',
    'Chiến dịch quảng cáo làm thay đổi mạnh thị hiếu khách hàng'
  ], exp: 'Thay đổi giá của chính hàng hóa đó làm thay đổi lượng cầu (di chuyển dọc đường cầu). Các yếu tố ngoài giá mới làm dịch chuyển toàn bộ đường cầu.' },
  { ch: 2, lvl: 'Nhận biết', q: 'Nếu hai hàng hóa X và Y là hàng hóa bổ sung trong tiêu dùng (như máy in và hộp mực in), khi giá hàng X tăng mạnh thì đường cầu hàng Y sẽ biến đổi thế nào?', opts: [
    'Đường cầu hàng Y dịch chuyển sang trái (cầu giảm)',
    'Đường cầu hàng Y dịch chuyển sang phải (cầu tăng)',
    'Chỉ xảy ra sự trượt dọc lên trên theo đường cầu hàng Y',
    'Đường cầu hàng Y giữ nguyên không chịu bất kỳ ảnh hưởng nào'
  ], exp: 'Khi giá máy in tăng, người tiêu dùng mua ít máy in hơn, dẫn đến nhu cầu mua mực in bổ sung giảm ở mọi mức giá, làm đường cầu mực in dịch chuyển sang trái.' },
  { ch: 2, lvl: 'Thông hiểu', q: 'Khi Chính phủ áp dụng mức giá trần có hiệu lực (thấp hơn giá cân bằng) cho dịch vụ thuê nhà, hệ quả tất yếu nào sẽ xuất hiện trên thị trường?', opts: [
    'Tình trạng thiếu hụt nhà cho thuê vì lượng cầu vượt quá lượng cung',
    'Tình trạng dư thừa phòng trống do chủ nhà xây thêm quá nhiều',
    'Giá thuê thị trường tự động tăng cao hơn mức giá cân bằng cũ',
    'Tổng thặng dư xã hội đạt mức cực đại nhờ chi phí thuê giảm'
  ], exp: 'Giá trần có hiệu lực nằm dưới giá cân bằng khiến người muốn thuê nhiều hơn trong khi chủ nhà cắt giảm nguồn cung, tạo ra thiếu hụt kéo dài.' },
  { ch: 2, lvl: 'Thông hiểu', q: 'Đối với một loại hàng hóa thứ cấp (Inferior Good), khi thu nhập của người tiêu dùng tăng lên thì điều gì sẽ xảy ra?', opts: [
    'Đường cầu của hàng hóa đó dịch chuyển sang trái vì người mua chuyển sang hàng cao cấp hơn',
    'Đường cầu của hàng hóa đó dịch chuyển mạnh sang phải',
    'Đường cung của hàng hóa đó tự động dịch chuyển sang trái',
    'Giá cân bằng của hàng hóa đó chắc chắn sẽ tăng vọt'
  ], exp: 'Hàng hóa thứ cấp có cầu biến động ngược chiều với thu nhập: khi thu nhập tăng, người tiêu dùng mua ít hàng thứ cấp hơn và chuyển sang sản phẩm chất lượng cao hơn.' },
  { ch: 2, lvl: 'Nhận biết', q: 'Thặng dư tiêu dùng (Consumer Surplus) trên đồ thị cung cầu được biểu diễn bằng phần diện tích nào?', opts: [
    'Phần diện tích nằm dưới đường cầu và nằm phía trên đường giá thị trường',
    'Phần diện tích nằm trên đường cung và nằm dưới đường giá thị trường',
    'Toàn bộ phần diện tích hình chữ nhật tính bằng giá nhân sản lượng',
    'Phần diện tích nằm giữa đường cung và trục hoành'
  ], exp: 'Thặng dư tiêu dùng đo phần chênh lệch giữa giá sẵn lòng trả (đường cầu) và mức giá thực tế phải trả trên thị trường.' },
  { ch: 2, lvl: 'Thông hiểu', q: 'Nếu chi phí nguyên vật liệu đầu vào để sản xuất bánh mì tăng mạnh đồng thời các yếu tố khác không đổi, trạng thái cân bằng thị trường bánh mì sẽ thay đổi ra sao?', opts: [
    'Đường cung dịch chuyển sang trái, giá cân bằng tăng và sản lượng cân bằng giảm',
    'Đường cung dịch chuyển sang phải, giá cân bằng giảm và sản lượng tăng',
    'Đường cầu dịch chuyển sang trái, cả giá và sản lượng đều giảm',
    'Đường cầu dịch chuyển sang phải, giá tăng và sản lượng tăng'
  ], exp: 'Giá đầu vào tăng làm tăng chi phí sản xuất, khiến đường cung dịch chuyển sang trái, đẩy giá cân bằng lên cao hơn và làm giảm sản lượng giao dịch.' },
  { ch: 2, lvl: 'Vận dụng', q: 'Thị trường sản phẩm A có hàm cầu Qd = 120 - 3P và hàm cung Qs = 20 + 2P (P tính bằng nghìn đồng). Giá và sản lượng cân bằng của thị trường là bao nhiêu?', opts: [
    'Pe = 20 nghìn đồng và Qe = 60 đơn vị',
    'Pe = 25 nghìn đồng và Qe = 45 đơn vị',
    'Pe = 15 nghìn đồng và Qe = 75 đơn vị',
    'Pe = 30 nghìn đồng và Qe = 80 đơn vị'
  ], exp: 'Cân bằng xảy ra khi Qd = Qs: 120 - 3P = 20 + 2P suy ra 5P = 100 hay Pe = 20; thay vào ta có Qe = 20 + 2(20) = 60 đơn vị.' },
  { ch: 2, lvl: 'Vận dụng', q: 'Với hàm cầu Qd = 120 - 3P và hàm cung Qs = 20 + 2P, nếu Nhà nước áp giá sàn bắt buộc là P = 26 nghìn đồng, thị trường sẽ ở trạng thái nào?', opts: [
    'Dư thừa 30 đơn vị hàng hóa',
    'Thiếu hụt 30 đơn vị hàng hóa',
    'Dư thừa 12 đơn vị hàng hóa',
    'Thị trường vẫn giữ nguyên trạng thái cân bằng'
  ], exp: 'Tại P = 26: Qs = 20 + 2(26) = 72 đơn vị; Qd = 120 - 3(26) = 42 đơn vị. Lượng dư thừa = Qs - Qd = 72 - 42 = 30 đơn vị.' },
  { ch: 2, lvl: 'Vận dụng', q: 'Khi đồng thời xảy ra hai sự kiện: thu nhập người tiêu dùng tăng (hàng thông thường) VÀ công nghệ sản xuất cải tiến mạnh giúp hạ giá thành, kết quả chắc chắn nhất trên thị trường là gì?', opts: [
    'Sản lượng cân bằng chắc chắn tăng, còn giá cân bằng không xác định rõ chiều biến động',
    'Giá cân bằng chắc chắn tăng, còn sản lượng cân bằng không xác định rõ',
    'Cả giá cân bằng và sản lượng cân bằng đều chắc chắn giảm mạnh',
    'Giá cân bằng chắc chắn giữ nguyên không thay đổi'
  ], exp: 'Cả đường cầu và đường cung đều dịch chuyển sang phải nên sản lượng cân bằng chắc chắn tăng; còn giá có thể tăng, giảm hoặc giữ nguyên tùy độ dịch chuyển mạnh yếu của cung và cầu.' },
  { ch: 2, lvl: 'Vận dụng cao', q: 'Chính phủ đánh thuế tiêu thụ t = 10 nghìn đồng/đơn vị vào người bán trên thị trường có Qd = 100 - P và Qs = P (cân bằng ban đầu Pe = 50, Qe = 50). Giá người mua phải trả sau thuế và phần thuế người mua gánh chịu là bao nhiêu?', opts: [
    'Người mua trả 55 nghìn đồng và gánh chịu 5 nghìn đồng thuế mỗi đơn vị',
    'Người mua trả 60 nghìn đồng và gánh chịu toàn bộ 10 nghìn đồng thuế',
    'Người mua vẫn trả 50 nghìn đồng vì thuế đánh vào người bán',
    'Người mua trả 52 nghìn đồng và gánh chịu 2 nghìn đồng thuế'
  ], exp: 'Hàm cung mới sau thuế đánh vào người bán là P = Qs + 10 (hay Qs = P - 10). Cân bằng mới: 100 - P = P - 10 suy ra 2P = 110 hay P_mua = 55, P_ban = 45. Do độ dốc cung và cầu bằng nhau, mỗi bên chia đôi 5 nghìn đồng tiền thuế.' },

  // CHƯƠNG 3 (10 câu)
  { ch: 3, lvl: 'Nhận biết', q: 'Nếu hệ số co giãn của cầu theo giá của một hàng hóa có trị tuyệt đối |Ed| = 0,4 thì cầu hàng hóa đó thuộc loại nào?', opts: [
    'Cầu co giãn ít (kém co giãn theo giá)',
    'Cầu co giãn nhiều theo giá',
    'Cầu co giãn đơn vị',
    'Cầu hoàn toàn không co giãn'
  ], exp: 'Khi 0 < |Ed| < 1, phần trăm thay đổi lượng cầu nhỏ hơn phần trăm thay đổi giá, gọi là cầu co giãn ít (inelastic).' },
  { ch: 3, lvl: 'Nhận biết', q: 'Hệ số co giãn chéo giữa hai mặt hàng X và Y có giá trị EXY = +1,8 cho thấy mối quan hệ nào giữa hai hàng hóa này?', opts: [
    'X và Y là hai hàng hóa thay thế cho nhau',
    'X và Y là hai hàng hóa bổ sung cho nhau',
    'X và Y là hai hàng hóa hoàn toàn độc lập',
    'Cả X và Y đều là hàng hóa thứ cấp'
  ], exp: 'Co giãn chéo dương (EXY > 0) cho thấy giá hàng Y tăng làm lượng cầu hàng X tăng, chứng tỏ X và Y là hàng hóa thay thế.' },
  { ch: 3, lvl: 'Thông hiểu', q: 'Khi cầu một sản phẩm là co giãn nhiều (|Ed| > 1), nếu doanh nghiệp thực hiện chiến dịch giảm giá bán 10% thì tổng doanh thu (TR) sẽ thay đổi ra sao?', opts: [
    'Tổng doanh thu tăng vì lượng bán tăng với tỷ lệ lớn hơn 10%',
    'Tổng doanh thu giảm vì giá bán bị hạ thấp',
    'Tổng doanh thu giữ nguyên không thay đổi',
    'Tổng doanh thu giảm đúng 10% tương ứng mức giảm giá'
  ], exp: 'Khi |Ed| > 1, giảm giá làm lượng cầu tăng mạnh hơn tỷ lệ giảm giá, do đó tích TR = P x Q tăng lên.' },
  { ch: 3, lvl: 'Thông hiểu', q: 'Trong trường hợp hàng hóa có hệ số co giãn cầu theo thu nhập EI = 2,2, hàng hóa đó được xếp vào nhóm nào?', opts: [
    'Hàng hóa xa xỉ (hàng thông thường cao cấp)',
    'Hàng hóa thiết yếu thông thường',
    'Hàng hóa thứ cấp',
    'Hàng hóa Giffen'
  ], exp: 'Hàng xa xỉ có EI > 1 (tỷ lệ tăng tiêu dùng nhanh hơn tỷ lệ tăng thu nhập); hàng thiết yếu có 0 < EI < 1; hàng thứ cấp có EI < 0.' },
  { ch: 3, lvl: 'Nhận biết', q: 'Trên một đường cầu tuyến tính dốc xuống từ trái sang phải, tổng doanh thu (TR) đạt giá trị cực đại tại điểm có độ co giãn bằng bao nhiêu?', opts: [
    'Tại trung điểm đường cầu, nơi |Ed| = 1 (co giãn đơn vị)',
    'Tại giao điểm của đường cầu với trục tung (|Ed| tiến tới vô cùng)',
    'Tại giao điểm của đường cầu với trục hoành (Ed = 0)',
    'Tại mọi điểm nằm phía dưới trung điểm đường cầu'
  ], exp: 'Tổng doanh thu đạt cực đại đúng khi doanh thu cận biên MR = 0, tương ứng tại điểm |Ed| = 1.' },
  { ch: 3, lvl: 'Thông hiểu', q: 'Yếu tố nào sau đây thường làm cho cầu đối với một sản phẩm trở nên CO GIÃN NHIỀU hơn theo giá?', opts: [
    'Sản phẩm có rất nhiều mặt hàng thay thế gần và người mua có thời gian dài để điều chỉnh',
    'Sản phẩm là thuốc đặc trị duy nhất giữ tính mạng và không có thuốc thay thế',
    'Chi tiêu cho sản phẩm chỉ chiếm tỷ trọng rất nhỏ trong ngân sách hộ gia đình',
    'Khoảng thời gian xem xét cực kỳ ngắn (chỉ vài ngày)'
  ], exp: 'Càng nhiều hàng thay thế gần, tỷ trọng chi tiêu càng lớn và thời gian điều chỉnh càng dài thì người mua càng nhạy cảm với giá (cầu càng co giãn).' },
  { ch: 3, lvl: 'Vận dụng', q: 'Khi giá vé xem phim tăng từ 80 nghìn đồng lên 100 nghìn đồng, lượng vé bán giảm từ 1.200 vé xuống 800 vé. Theo phương pháp co giãn trung điểm (co giãn khoảng), độ co giãn của cầu theo giá bằng bao nhiêu?', opts: [
    'Ed = -1,8',
    'Ed = -0,55',
    'Ed = -1,0',
    'Ed = -2,5'
  ], exp: 'Theo công thức trung điểm: %delta Q = (800 - 1200) / 1000 = -40%; %delta P = (100 - 80) / 90 = +22,22%. Suy ra Ed = -40% / 22,22% = -1,8.' },
  { ch: 3, lvl: 'Vận dụng', q: 'Một hàm cầu thị trường có dạng Q = 200 - 4P. Độ co giãn điểm của cầu theo giá tại mức giá P = 20 bằng bao nhiêu?', opts: [
    'Ed = -0,67',
    'Ed = -1,50',
    'Ed = -4,00',
    'Ed = -0,25'
  ], exp: 'Tại P = 20 ta có Q = 200 - 4(20) = 120. Công thức co giãn điểm Ed = (dQ/dP) x (P/Q) = (-4) x (20/120) = -2/3 xấp xỉ -0,67.' },
  { ch: 3, lvl: 'Vận dụng', q: 'Khi Chính phủ đánh thuế tiêu thụ đặc biệt vào một mặt hàng có cầu rất kém co giãn (như thuốc lá) trong khi cung khá co giãn, phần lớn gánh nặng thuế sẽ rơi vào bên nào?', opts: [
    'Người tiêu dùng chịu phần lớn gánh nặng thuế',
    'Nhà sản xuất chịu gần như toàn bộ gánh nặng thuế',
    'Hai bên luôn chia đều chính xác 50% và 50%',
    'Không bên nào phải chịu vì thuế tự triệt tiêu'
  ], exp: 'Nguyên lý phân bổ thuế: bên nào có độ co giãn ÍT hơn (ít khả năng rút lui khỏi giao dịch khi giá đổi) sẽ gánh phần lớn tiền thuế.' },
  { ch: 3, lvl: 'Vận dụng cao', q: 'Một hợp tác xã nông nghiệp áp dụng giống mới giúp năng suất lúa toàn vùng tăng 30%, trong khi cầu gạo trong nước có |Ed| = 0,25. Điều gì có khả năng cao xảy ra với giá gạo và tổng doanh thu của nông dân nếu không có kênh xuất khẩu?', opts: [
    'Giá gạo giảm mạnh hơn 30% và tổng doanh thu của nông dân giảm xuống',
    'Giá gạo tăng nhẹ và tổng doanh thu tăng thêm 30%',
    'Giá gạo giữ nguyên và tổng doanh thu tăng gấp đôi',
    'Giá gạo giảm đúng 10% nên tổng doanh thu tăng đáng kể'
  ], exp: 'Vì cầu gạo rất kém co giãn (|Ed| = 0,25 < 1), cung tăng mạnh làm giá giảm sâu hơn nhiều so với mức tăng lượng bán, dẫn tới tổng doanh thu giảm (nghịch lý được mùa mất giá).' },

  // CHƯƠNG 4 (10 câu)
  { ch: 4, lvl: 'Nhận biết', q: 'Quy luật lợi ích cận biên giảm dần (Law of Diminishing Marginal Utility) phát biểu điều gì?', opts: [
    'Khi tiêu dùng liên tiếp thêm các đơn vị của cùng một hàng hóa, lợi ích tăng thêm từ mỗi đơn vị sau sẽ nhỏ dần đi',
    'Càng tiêu dùng nhiều hàng hóa thì tổng lợi ích luôn giảm xuống ngay từ đơn vị đầu tiên',
    'Lợi ích cận biên của mọi hàng hóa luôn bằng hằng số không đổi',
    'Người tiêu dùng luôn sẵn sàng trả giá cao hơn cho đơn vị hàng hóa thứ hai so với đơn vị thứ nhất'
  ], exp: 'Quy luật lợi ích cận biên giảm dần cho biết mức thỏa mãn tăng thêm (MU) giảm dần khi số lượng tiêu dùng liên tiếp tăng lên.' },
  { ch: 4, lvl: 'Nhận biết', q: 'Khi tổng lợi ích (TU) đạt giá trị cực đại thì lợi ích cận biên (MU) có giá trị bằng bao nhiêu?', opts: [
    'Bằng 0 (MU = 0)',
    'Đạt giá trị cực đại dương',
    'Nhỏ hơn 0 (MU < 0)',
    'Bằng đúng mức giá thị trường của hàng hóa'
  ], exp: 'Chừng nào MU > 0 thì TU còn tăng; khi MU = 0 thì TU đạt đỉnh cực đại; nếu tiếp tục tiêu dùng khiến MU < 0 thì TU bắt đầu giảm.' },
  { ch: 4, lvl: 'Thông hiểu', q: 'Độ dốc của đường ngân sách I = Px.X + Py.Y phản ánh ý nghĩa kinh tế nào?', opts: [
    'Tỷ lệ giá tương đối giữa hai hàng hóa (-Px / Py), tức chi phí cơ hội thị trường của hàng X tính theo hàng Y',
    'Tỷ lệ sở thích chủ quan của người tiêu dùng giữa hàng X và hàng Y',
    'Tổng số tiền thu nhập ròng hàng tháng của hộ gia đình',
    'Lợi ích cận biên của hàng hóa đắt tiền hơn'
  ], exp: 'Đường ngân sách Y = I/Py - (Px/Py).X có hệ số góc là -Px/Py, thể hiện số đơn vị Y phải từ bỏ để mua thêm 1 đơn vị X trên thị trường.' },
  { ch: 4, lvl: 'Thông hiểu', q: 'Tính chất nào sau đây KHÔNG đúng đối với hệ thống đường bàng quan điển hình của một người tiêu dùng duy lý?', opts: [
    'Hai đường bàng quan khác nhau có thể cắt nhau tại điểm tối ưu tiêu dùng',
    'Đường bàng quan dốc xuống từ trái sang phải',
    'Đường bàng quan càng nằm xa gốc tọa độ biểu thị mức lợi ích càng cao',
    'Đường bàng quan lồi về phía gốc tọa độ do tỷ lệ thay thế cận biên giảm dần'
  ], exp: 'Hai đường bàng quan không bao giờ được phép cắt nhau vì sẽ vi phạm giả định tính bắc cầu và giả định thích nhiều hơn ít.' },
  { ch: 4, lvl: 'Nhận biết', q: 'Điều kiện cân bằng tối đa hóa lợi ích của người tiêu dùng khi mua hai hàng hóa X và Y trong giới hạn ngân sách là gì?', opts: [
    'MUx / Px = MUy / Py và Px.X + Py.Y = I',
    'MUx = MUy và X = Y',
    'MUx . Px = MUy . Py và tổng chi tiêu nhỏ hơn I',
    'MUx / Py = MUy / Px'
  ], exp: 'Người tiêu dùng tối ưu hóa lợi ích khi lợi ích cận biên trên mỗi đồng chi tiêu cho các hàng hóa bằng nhau và sử dụng hết ngân sách cho phép.' },
  { ch: 4, lvl: 'Thông hiểu', q: 'Khi giá hàng hóa X giảm xuống (thu nhập I và giá Py không đổi), đường ngân sách sẽ biến đổi hình học như thế nào?', opts: [
    'Xoay ra phía ngoài quanh điểm cố định trên trục tung (trục biểu diễn hàng Y)',
    'Dịch chuyển song song toàn bộ đường ngân sách sang phía phải',
    'Xoay vào phía trong quanh điểm cố định trên trục hoành',
    'Dịch chuyển song song toàn bộ đường ngân sách về phía gốc tọa độ'
  ], exp: 'Lượng mua tối đa hàng Y (I/Py) không đổi trong khi lượng mua tối đa hàng X (I/Px) tăng lên, làm đường ngân sách xoay ra ngoài quanh giao điểm trục Y.' },
  { ch: 4, lvl: 'Vận dụng', q: 'Tại giỏ hàng hiện tại, người tiêu dùng có MUx = 60, Px = 10 và MUy = 40, Py = 10. Để tăng tổng lợi ích với cùng mức ngân sách, người này nên điều chỉnh như thế nào?', opts: [
    'Mua thêm hàng X và giảm mua hàng Y vì mỗi đồng chi cho X mang lại 6 đơn vị lợi ích, cao hơn mức 4 của Y',
    'Mua thêm hàng Y và giảm mua hàng X để cân bằng số lượng hai hàng',
    'Giữ nguyên giỏ hàng vì giá hai hàng hóa đã bằng nhau',
    'Giảm mua đồng thời cả hai hàng X và Y để tiết kiệm ngân sách'
  ], exp: 'Ta có MUx/Px = 6 > MUy/Py = 4. Chuyển bớt tiền từ Y sang mua thêm X sẽ làm tổng lợi ích tăng lên cho tới khi hai tỷ số bằng nhau.' },
  { ch: 4, lvl: 'Vận dụng', q: 'Một người có hàm lợi ích U(X, Y) = X.Y (nên MUx = Y và MUy = X), ngân sách I = 120, giá Px = 4 và Py = 6. Giỏ hàng tối đa hóa lợi ích là bao nhiêu?', opts: [
    'X = 15 và Y = 10',
    'X = 10 và Y = 15',
    'X = 20 và Y = 6',
    'X = 12 và Y = 12'
  ], exp: 'Từ MUx/Px = MUy/Py ta có Y/4 = X/6 suy ra 4X = 6Y. Thay vào ngân sách 4X + 6Y = 120 suy ra 12Y = 120 hay Y = 10 và X = 15.' },
  { ch: 4, lvl: 'Vận dụng', q: 'Khi giá hàng hóa X là hàng thông thường giảm xuống, chiều tác động của hiệu ứng thay thế và hiệu ứng thu nhập lên lượng cầu hàng X diễn ra như thế nào?', opts: [
    'Cả hiệu ứng thay thế và hiệu ứng thu nhập đều làm tăng lượng cầu hàng X',
    'Hiệu ứng thay thế làm tăng lượng cầu nhưng hiệu ứng thu nhập làm giảm lượng cầu',
    'Cả hai hiệu ứng đều làm giảm lượng cầu hàng X',
    'Hiệu ứng thay thế bằng 0 và chỉ có hiệu ứng thu nhập hoạt động'
  ], exp: 'Giá X giảm làm X rẻ tương đối (hiệu ứng thay thế tăng mua X) đồng thời làm sức mua thực tăng lên (hiệu ứng thu nhập tăng mua X đối với hàng thông thường).' },
  { ch: 4, lvl: 'Vận dụng cao', q: 'Nếu thu nhập tiền tệ của người tiêu dùng tăng 10% đồng thời giá của TẤT CẢ các hàng hóa trên thị trường cũng tăng đúng 10%, lựa chọn tối ưu của người tiêu dùng duy lý sẽ thay đổi thế nào?', opts: [
    'Đường ngân sách hoàn toàn không đổi nên giỏ hàng tiêu dùng tối ưu giữ nguyên',
    'Lượng tiêu dùng tất cả hàng hóa tăng thêm 10%',
    'Đường ngân sách dịch song song ra ngoài 10%',
    'Tỷ lệ thay thế cận biên MRS tăng thêm 10%'
  ], exp: 'Nhân cả thu nhập I và mọi mức giá Px, Py với cùng hệ số 1,1 thì phương trình đường ngân sách không thay đổi (thu nhập thực tế không đổi), nên điểm tối ưu giữ nguyên.' },

  // CHƯƠNG 5 (10 câu)
  { ch: 5, lvl: 'Nhận biết', q: 'Sự khác biệt cốt lõi giữa "ngắn hạn" và "dài hạn" trong lý thuyết sản xuất là gì?', opts: [
    'Trong ngắn hạn có ít nhất một yếu tố đầu vào cố định; trong dài hạn mọi yếu tố đầu vào đều có thể thay đổi',
    'Ngắn hạn luôn nhỏ hơn 6 tháng và dài hạn luôn lớn hơn 5 năm',
    'Trong ngắn hạn không có chi phí biến đổi; trong dài hạn không có chi phí cố định',
    'Trong ngắn hạn doanh nghiệp luôn có lãi còn trong dài hạn luôn hòa vốn'
  ], exp: 'Kinh tế học phân biệt ngắn hạn và dài hạn theo khả năng điều chỉnh quy mô đầu vào cố định (như nhà xưởng, máy móc), không dựa vào mốc lịch cố định.' },
  { ch: 5, lvl: 'Nhận biết', q: 'Khoản chi nào sau đây thuộc chi phí cố định (Fixed Cost - FC) trong ngắn hạn của một nhà máy sản xuất?', opts: [
    'Tiền thuê mặt bằng nhà xưởng theo hợp đồng dài hạn và khấu hao máy móc theo thời gian',
    'Chi phí mua nguyên vật liệu trực tiếp cấu thành sản phẩm',
    'Tiền lương trả theo sản phẩm cho công nhân trực tiếp đứng máy',
    'Chi phí điện năng chạy dây chuyền tăng theo số lượng sản phẩm'
  ], exp: 'Chi phí cố định là khoản chi không thay đổi theo mức sản lượng đầu ra trong ngắn hạn (phải trả ngay cả khi Q = 0).' },
  { ch: 5, lvl: 'Thông hiểu', q: 'Mối quan hệ hình học chính xác giữa đường chi phí cận biên (MC) với đường tổng chi phí bình quân (ATC) và đường chi phí biến đổi bình quân (AVC) là gì?', opts: [
    'Đường MC cắt cả đường AVC và đường ATC tại đúng điểm cực tiểu của mỗi đường đó',
    'Đường MC luôn nằm phía trên đường ATC tại mọi mức sản lượng',
    'Đường MC cắt đường ATC tại điểm cực đại của đường ATC',
    'Khi MC đang tăng lên thì ATC chắc chắn cũng phải tăng lên ngay lập tức'
  ], exp: 'Về mặt toán học, chừng nào chi phí tăng thêm MC còn nhỏ hơn mức trung bình ATC thì ATC còn bị kéo xuống; MC cắt ATC (và AVC) đúng tại điểm đáy cực tiểu.' },
  { ch: 5, lvl: 'Thông hiểu', q: 'Khi sản lượng đầu ra tăng lên liên tục, khoảng cách theo chiều dọc giữa đường ATC và đường AVC sẽ biến đổi ra sao?', opts: [
    'Thu hẹp dần lại vì khoảng cách đó chính bằng AFC = FC / Q luôn giảm khi Q tăng',
    'Giãn rộng ra vô hạn vì chi phí biến đổi tăng nhanh',
    'Giữ nguyên không đổi bằng hằng số tại mọi mức sản lượng',
    'Bằng 0 ngay tại điểm hòa vốn của doanh nghiệp'
  ], exp: 'Vì ATC = AVC + AFC nên khoảng cách dọc giữa ATC và AVC chính là AFC = FC / Q, luôn giảm tiến dần về 0 khi sản lượng Q tăng.' },
  { ch: 5, lvl: 'Nhận biết', q: 'Điều kiện tối thiểu hóa chi phí để sản xuất một mức sản lượng mục tiêu cho trước trong dài hạn với hai đầu vào lao động (L, giá w) và vốn (K, giá r) là gì?', opts: [
    'MPL / w = MPK / r (tức tỷ lệ thay thế kỹ thuật cận biên MRTS = w / r)',
    'MPL = MPK bất kể mức giá thuê lao động và vốn',
    'w . L = r . K',
    'MPL / r = MPK / w'
  ], exp: 'Doanh nghiệp đạt tối thiểu hóa chi phí tại tiếp điểm giữa đường đồng lượng và đường đồng phí, nơi sản lượng tăng thêm trên mỗi đồng chi cho lao động và vốn bằng nhau.' },
  { ch: 5, lvl: 'Thông hiểu', q: 'Tính phi kinh tế theo quy mô (Diseconomies of Scale) xảy ra khi doanh nghiệp mở rộng sản lượng dài hạn làm xuất hiện hiện tượng nào?', opts: [
    'Tổng chi phí bình quân dài hạn (LAC) tăng lên do khó khăn trong điều phối và quan liêu bộ máy',
    'Tổng chi phí bình quân dài hạn (LAC) giảm mạnh nhờ mua nguyên liệu giá sỉ',
    'Chi phí cố định bình quân (AFC) giảm xuống bằng 0',
    'Năng suất cận biên của mọi yếu tố sản xuất tăng vọt'
  ], exp: 'Khi quy mô tổ chức vượt quá ngưỡng tối ưu, chi phí quản trị, truyền thông và kiểm soát tăng nhanh đẩy đường LAC dốc lên.' },
  { ch: 5, lvl: 'Vận dụng', q: 'Một doanh nghiệp có hàm tổng chi phí ngắn hạn TC = 200 + 10Q + 2Q^2. Chi phí cận biên (MC) và chi phí cố định bình quân (AFC) tại sản lượng Q = 10 lần lượt bằng bao nhiêu?', opts: [
    'MC = 50 và AFC = 20',
    'MC = 30 và AFC = 10',
    'MC = 40 và AFC = 200',
    'MC = 50 và AFC = 10'
  ], exp: 'Ta có MC = d(TC)/dQ = 10 + 4Q, tại Q = 10 thì MC = 10 + 40 = 50. FC = 200 nên AFC = 200 / 10 = 20.' },
  { ch: 5, lvl: 'Vận dụng', q: 'Một xưởng sản xuất thuê 4 công nhân tạo ra 100 sản phẩm/ngày; khi thuê thêm công nhân thứ 5, tổng sản lượng tăng lên 130 sản phẩm/ngày. Năng suất cận biên (MPL) của công nhân thứ 5 và năng suất trung bình (APL) tại mức 5 công nhân là bao nhiêu?', opts: [
    'MPL = 30 sản phẩm và APL = 26 sản phẩm',
    'MPL = 26 sản phẩm và APL = 30 sản phẩm',
    'MPL = 130 sản phẩm và APL = 25 sản phẩm',
    'MPL = 30 sản phẩm và APL = 25 sản phẩm'
  ], exp: 'MPL = 130 - 100 = 30 sản phẩm; APL = 130 / 5 = 26 sản phẩm/công nhân.' },
  { ch: 5, lvl: 'Vận dụng', q: 'Doanh nghiệp có hàm tổng chi phí TC = 50 + 8Q + 2Q^2. Mức sản lượng Q giúp tổng chi phí bình quân ngắn hạn (ATC) đạt cực tiểu là bao nhiêu?', opts: [
    'Q = 5 đơn vị',
    'Q = 25 đơn vị',
    'Q = 4 đơn vị',
    'Q = 10 đơn vị'
  ], exp: 'ATC = 50/Q + 8 + 2Q đạt cực tiểu khi MC = ATC: 8 + 4Q = 50/Q + 8 + 2Q suy ra 2Q = 50/Q hay Q^2 = 25, chọn Q = 5 đơn vị.' },
  { ch: 5, lvl: 'Vận dụng cao', q: 'Chủ một cửa hàng tự bỏ 2 tỷ đồng vốn tự có để kinh doanh (lãi suất ngân hàng 8%/năm) và bỏ việc cũ lương 300 triệu đồng/năm để tự quản lý. Cuối năm doanh thu đạt 3 tỷ đồng, tổng chi phí mua hàng và thuê mặt bằng nhân công là 2,5 tỷ đồng. Lợi nhuận kế toán và lợi nhuận kinh tế của chủ cửa hàng lần lượt là bao nhiêu?', opts: [
    'Lợi nhuận kế toán là 500 triệu đồng; lợi nhuận kinh tế là 40 triệu đồng',
    'Lợi nhuận kế toán là 500 triệu đồng; lợi nhuận kinh tế là 500 triệu đồng',
    'Lợi nhuận kế toán là 200 triệu đồng; lợi nhuận kinh tế là -160 triệu đồng',
    'Lợi nhuận kế toán là 340 triệu đồng; lợi nhuận kinh tế là 40 triệu đồng'
  ], exp: 'Lợi nhuận kế toán = 3.000 - 2.500 = 500 triệu. Chi phí ẩn = lãi vốn tự có (2.000 x 8% = 160 triệu) + lương bỏ qua (300 triệu) = 460 triệu. Lợi nhuận kinh tế = 500 - 460 = 40 triệu đồng.' },

  // CHƯƠNG 6 (10 câu)
  { ch: 6, lvl: 'Nhận biết', q: 'Đặc trưng nào sau đây KHÔNG thuộc về thị trường cạnh tranh hoàn hảo?', opts: [
    'Sản phẩm của các doanh nghiệp có sự khác biệt hóa rõ rệt về thương hiệu và mẫu mã',
    'Có rất nhiều người mua và người bán quy mô nhỏ so với toàn thị trường',
    'Doanh nghiệp có thể tự do gia nhập và rút lui khỏi ngành không gặp rào cản',
    'Thông tin về giá cả và chất lượng trên thị trường hoàn toàn minh bạch'
  ], exp: 'Thị trường cạnh tranh hoàn hảo đòi hỏi sản phẩm hoàn toàn đồng nhất; sản phẩm khác biệt hóa là đặc trưng của cạnh tranh độc quyền.' },
  { ch: 6, lvl: 'Nhận biết', q: 'Đối với một doanh nghiệp hoạt động trong thị trường cạnh tranh hoàn hảo, mối quan hệ giữa giá bán (P), doanh thu trung bình (AR) và doanh thu cận biên (MR) là gì?', opts: [
    'P = AR = MR và đường cầu doanh nghiệp nằm ngang tại mức giá thị trường',
    'P > MR và đường cầu doanh nghiệp dốc xuống',
    'P < MR khi sản lượng tăng lên',
    'AR luôn lớn gấp đôi MR'
  ], exp: 'Vì doanh nghiệp là người chấp nhận giá (Price Taker), bán thêm mỗi đơn vị đều thu đúng bằng giá P nên P = AR = MR.' },
  { ch: 6, lvl: 'Thông hiểu', q: 'Trong ngắn hạn, doanh nghiệp cạnh tranh hoàn hảo đang chịu lỗ (P < ATC min) nhưng vẫn NÊN tiếp tục sản xuất khi nào?', opts: [
    'Khi giá bán thị trường vẫn lớn hơn chi phí biến đổi bình quân tối thiểu (AVC min < P < ATC min)',
    'Khi giá bán nhỏ hơn chi phí biến đổi bình quân tối thiểu (P < AVC min)',
    'Khi giá bán lớn hơn chi phí cố định bình quân (P > AFC)',
    'Trong mọi trường hợp miễn là tổng doanh thu lớn hơn 0'
  ], exp: 'Khi P > AVC min, doanh thu bù đắp toàn bộ chi phí biến đổi và còn dư một phần trang trải chi phí cố định, nên mức lỗ sẽ nhỏ hơn so với việc đóng cửa (lỗ đúng bằng FC).' },
  { ch: 6, lvl: 'Thông hiểu', q: 'Đường cung ngắn hạn của một doanh nghiệp cạnh tranh hoàn hảo chính là phần nào trên đồ thị chi phí?', opts: [
    'Phần đường chi phí cận biên (MC) nằm phía trên điểm cực tiểu của đường AVC',
    'Toàn bộ đường chi phí cận biên (MC) tính từ gốc tọa độ',
    'Phần đường tổng chi phí bình quân (ATC) dốc lên phía trên điểm hòa vốn',
    'Đường chi phí cố định bình quân (AFC)'
  ], exp: 'Doanh nghiệp chỉ cung ứng sản lượng tại P = MC khi P >= AVC min; dưới ngưỡng đóng cửa AVC min sản lượng cung bằng 0.' },
  { ch: 6, lvl: 'Nhận biết', q: 'Tại trạng thái cân bằng dài hạn của thị trường cạnh tranh hoàn hảo, lợi nhuận kinh tế của doanh nghiệp điển hình bằng bao nhiêu?', opts: [
    'Bằng 0 (tại P = MC = LAC min)',
    'Luôn dương lớn hơn chi phí cơ hội',
    'Luôn âm bằng chi phí cố định',
    'Bằng đúng tổng doanh thu'
  ], exp: 'Tự do gia nhập và rút lui ngành đẩy giá về đúng mức LAC min khiến lợi nhuận kinh tế bằng 0 (doanh nghiệp vẫn đạt lợi nhuận kế toán bình thường).' },
  { ch: 6, lvl: 'Thông hiểu', q: 'Nếu thị trường cạnh tranh hoàn hảo đang ở cân bằng dài hạn và bất ngờ xảy ra cú sốc cầu tăng mạnh, diễn biến điều chỉnh từ ngắn hạn sang dài hạn (trong ngành chi phí không đổi) sẽ như thế nào?', opts: [
    'Ngắn hạn giá tăng và doanh nghiệp có lãi kinh tế; dài hạn doanh nghiệp mới gia nhập kéo giá trở về mức cũ với sản lượng toàn ngành lớn hơn',
    'Giá tăng vĩnh viễn và các doanh nghiệp hiện hữu hưởng siêu lợi nhuận lâu dài',
    'Các doanh nghiệp hiện hữu cắt giảm sản lượng để giữ giá cao',
    'Tổng sản lượng ngành không đổi nhưng số doanh nghiệp giảm đi'
  ], exp: 'Lợi nhuận kinh tế dương trong ngắn hạn thu hút doanh nghiệp mới gia nhập làm cung thị trường dịch sang phải cho đến khi giá quay về mức LAC min ban đầu.' },
  { ch: 6, lvl: 'Vận dụng', q: 'Doanh nghiệp cạnh tranh hoàn hảo có hàm chi phí TC = 100 + 4Q + Q^2. Nếu giá thị trường là P = 24, sản lượng tối đa hóa lợi nhuận và mức lợi nhuận kinh tế bằng bao nhiêu?', opts: [
    'Q* = 10 đơn vị và Lợi nhuận = 0 (hòa vốn kinh tế)',
    'Q* = 10 đơn vị và Lợi nhuận = 100',
    'Q* = 12 đơn vị và Lợi nhuận = 44',
    'Q* = 8 đơn vị và Lợi nhuận = -20'
  ], exp: 'MC = 4 + 2Q. Đặt P = MC: 24 = 4 + 2Q suy ra Q* = 10. Tại Q = 10: TR = 240; TC = 100 + 40 + 100 = 240; Lợi nhuận = 0.' },
  { ch: 6, lvl: 'Vận dụng', q: 'Với doanh nghiệp cạnh tranh hoàn hảo có hàm TC = 160 + 12Q + 2Q^2, mức giá đóng cửa sản xuất trong ngắn hạn là bao nhiêu?', opts: [
    'P = 12 (tại AVC min = 12)',
    'P = 16',
    'P = 20',
    'P = 48'
  ], exp: 'Ta có VC = 12Q + 2Q^2 suy ra AVC = 12 + 2Q. Với Q > 0, đường AVC đạt cực tiểu tiến sát 12 khi Q tiến về 0, nên nếu P < 12 doanh nghiệp sẽ đóng cửa.' },
  { ch: 6, lvl: 'Vận dụng', q: 'Một doanh nghiệp cạnh tranh hoàn hảo đang sản xuất tại mức Q = 50 có P = 30, MC = 38 và ATC = 25. Để tối đa hóa lợi nhuận, doanh nghiệp cần hành động thế nào?', opts: [
    'Cắt giảm sản lượng vì tại Q = 50 chi phí biên MC lớn hơn doanh thu biên P',
    'Tăng thêm sản lượng vì giá đang lớn hơn chi phí bình quân ATC',
    'Giữ nguyên sản lượng vì doanh nghiệp đang có lãi dương',
    'Đóng cửa ngay lập tức vì MC > P'
  ], exp: 'Vì MC = 38 > P = 30, những đơn vị cuối cùng đang làm phát sinh chi phí lớn hơn doanh thu đem lại; giảm sản lượng về điểm MC = P = 30 sẽ giúp tăng tổng lợi nhuận.' },
  { ch: 6, lvl: 'Vận dụng cao', q: 'Một ngành cạnh tranh hoàn hảo có 100 doanh nghiệp giống hệt nhau, mỗi doanh nghiệp có hàm chi phí ngắn hạn TC = 50 + 2Q + 0,5Q^2. Nếu hàm cầu thị trường là Qd = 1.600 - 50P, mức giá cân bằng ngắn hạn của thị trường là bao nhiêu?', opts: [
    'P = 12',
    'P = 10',
    'P = 16',
    'P = 20'
  ], exp: 'Mỗi doanh nghiệp có MC = 2 + Q = P suy ra hàm cung cá nhân q = P - 2 (với P >= 2). Cung thị trường của 100 hãng: Qs = 100(P - 2) = 100P - 200. Cân bằng: 100P - 200 = 1600 - 50P suy ra 150P = 1800 hay P = 12.' },

  // CHƯƠNG 7 (10 câu)
  { ch: 7, lvl: 'Nhận biết', q: 'Độc quyền tự nhiên (Natural Monopoly) hình thành chủ yếu do nguyên nhân nào sau đây?', opts: [
    'Tính kinh tế theo quy mô rất lớn khiến một doanh nghiệp cung ứng toàn thị trường với chi phí thấp hơn nhiều doanh nghiệp',
    'Chính phủ cấm hoàn toàn việc nhập khẩu nguyên liệu thô',
    'Một doanh nghiệp chi ngân sách quảng cáo lớn nhất ngành',
    'Người tiêu dùng chỉ thích mua sản phẩm của một hãng quen thuộc'
  ], exp: 'Độc quyền tự nhiên xuất hiện khi chi phí cố định hạ tầng khổng lồ (điện lực, cấp nước) khiến đường LAC giảm liên tục trên toàn miền cầu thị trường.' },
  { ch: 7, lvl: 'Nhận biết', q: 'Đối với một nhà độc quyền thuần túy đứng trước đường cầu tuyến tính P = a - bQ, phương trình đường doanh thu cận biên (MR) có dạng nào?', opts: [
    'MR = a - 2bQ (có cùng tung độ gốc và độ dốc gấp đôi đường cầu)',
    'MR = a - bQ (trùng hoàn toàn với đường cầu)',
    'MR = a - 0,5bQ (nằm phía trên đường cầu)',
    'MR = a (đường nằm ngang song song trục hoành)'
  ], exp: 'TR = P.Q = aQ - bQ^2, đạo hàm theo Q cho ra MR = a - 2bQ, luôn nằm dưới đường cầu với mọi Q > 0.' },
  { ch: 7, lvl: 'Thông hiểu', q: 'Tại sao nhà độc quyền thuần túy tối đa hóa lợi nhuận (với MC > 0) KHÔNG BAO GIỜ chọn mức giá và sản lượng nằm trên miền cầu co giãn ít (|Ed| < 1)?', opts: [
    'Vì trên miền cầu co giãn ít, doanh thu cận biên MR mang dấu âm nên tăng giá và giảm sản lượng sẽ vừa tăng doanh thu vừa giảm chi phí',
    'Vì luật pháp cấm định giá trên miền cầu co giãn ít',
    'Vì trên miền cầu co giãn ít, chi phí cận biên luôn âm',
    'Vì người tiêu dùng sẽ ngừng mua hoàn toàn khi |Ed| < 1'
  ], exp: 'Mối liên hệ MR = P(1 + 1/Ed) cho thấy khi |Ed| < 1 thì MR < 0, không thể bằng MC > 0. Nhà độc quyền luôn hoạt động trên miền cầu co giãn nhiều (|Ed| > 1).' },
  { ch: 7, lvl: 'Thông hiểu', q: 'Chiến lược phân biệt giá cấp 1 (phân biệt giá hoàn hảo) của nhà độc quyền gây ra tác động gì đến phúc lợi xã hội?', opts: [
    'Triệt tiêu hoàn toàn tổn thất vô ích xã hội (DWL = 0) nhưng chuyển toàn bộ thặng dư tiêu dùng thành lợi nhuận của nhà độc quyền',
    'Làm tăng tổn thất vô ích xã hội lên gấp đôi so với độc quyền định một giá',
    'Làm giảm sản lượng xuống mức tối thiểu và tăng thặng dư tiêu dùng',
    'Khiến nhà độc quyền bị thua lỗ vì phải bán giá thấp cho nhiều người'
  ], exp: 'Khi bán cho từng khách hàng đúng bằng giá sẵn lòng trả tối đa của họ, nhà độc quyền mở rộng sản lượng tới đúng điểm P = MC nên DWL = 0, song thặng dư tiêu dùng bị thu hết về nhà độc quyền.' },
  { ch: 7, lvl: 'Nhận biết', q: 'Chỉ số Lerner đo lường sức mạnh độc quyền của doanh nghiệp được tính theo công thức nào?', opts: [
    'L = (P - MC) / P = -1 / Ed',
    'L = (P - ATC) / P',
    'L = MC / P',
    'L = (MR - MC) / MR'
  ], exp: 'Chỉ số Lerner L = (P - MC) / P nhận giá trị từ 0 (cạnh tranh hoàn hảo) đến gần 1 (sức mạnh độc quyền rất lớn).' },
  { ch: 7, lvl: 'Thông hiểu', q: 'Chính sách áp giá trần P = MC đối với một doanh nghiệp độc quyền tự nhiên thường gặp phải trở ngại thực tế nào?', opts: [
    'Vì đường LAC đang giảm nên MC < ATC, áp giá P = MC sẽ khiến doanh nghiệp độc quyền tự nhiên bị thua lỗ và cần Nhà nước trợ cấp',
    'Doanh nghiệp sẽ thu siêu lợi nhuận lớn hơn trước khi điều tiết',
    'Sản lượng thị trường sẽ giảm mạnh gây thiếu hụt trầm trọng',
    'Chi phí biên sẽ tự động tăng vượt chi phí trung bình'
  ], exp: 'Trong độc quyền tự nhiên, đường ATC dốc xuống nên MC luôn nằm dưới ATC; định giá P = MC tuy hiệu quả phân bổ nhưng khiến P < ATC gây lỗ cho doanh nghiệp.' },
  { ch: 7, lvl: 'Vận dụng', q: 'Một nhà độc quyền có đường cầu P = 100 - Q và chi phí cận biên không đổi MC = 20 (FC = 0). Giá bán và sản lượng tối đa hóa lợi nhuận là bao nhiêu?', opts: [
    'Qm = 40 và Pm = 60',
    'Qm = 80 và Pm = 20',
    'Qm = 50 và Pm = 50',
    'Qm = 30 và Pm = 70'
  ], exp: 'MR = 100 - 2Q. Đặt MR = MC: 100 - 2Q = 20 suy ra Qm = 40; thay vào đường cầu ta được Pm = 100 - 40 = 60.' },
  { ch: 7, lvl: 'Vận dụng', q: 'Từ dữ kiện câu trên (P = 100 - Q và MC = 20), phần tổn thất vô ích xã hội (DWL) do độc quyền gây ra so với cạnh tranh hoàn hảo bằng bao nhiêu?', opts: [
    '800 đơn vị tiền tệ',
    '1.600 đơn vị tiền tệ',
    '400 đơn vị tiền tệ',
    '3.200 đơn vị tiền tệ'
  ], exp: 'Cạnh tranh hoàn hảo có Qc = 80 (tại P = MC = 20). Độc quyền có Qm = 40, Pm = 60. DWL = 0,5 x (60 - 20) x (80 - 40) = 800.' },
  { ch: 7, lvl: 'Vận dụng', q: 'Một rạp chiếu phim thực hiện phân biệt giá cấp 3 giữa sinh viên (cầu co giãn nhiều, |Ed| = 4) và khách đi làm (cầu ít co giãn hơn, |Ed| = 2) với cùng MC = 30 nghìn đồng/vé. Mức giá tối ưu cho hai nhóm lần lượt là bao nhiêu?', opts: [
    'Sinh viên 40 nghìn đồng và khách đi làm 60 nghìn đồng',
    'Sinh viên 60 nghìn đồng và khách đi làm 40 nghìn đồng',
    'Cả hai nhóm đều trả 50 nghìn đồng',
    'Sinh viên 30 nghìn đồng và khách đi làm 90 nghìn đồng'
  ], exp: 'Từ MR = P(1 - 1/|Ed|) = MC: nhóm sinh viên có P1(1 - 1/4) = 30 suy ra P1 = 40; nhóm đi làm có P2(1 - 1/2) = 30 suy ra P2 = 60.' },
  { ch: 7, lvl: 'Vận dụng cao', q: 'Một nhà độc quyền đang bán sản phẩm với giá P = 80 và có chi phí cận biên MC = 40 tại sản lượng tối ưu. Độ co giãn của cầu theo giá tại điểm tối ưu và chỉ số Lerner bằng bao nhiêu?', opts: [
    'Ed = -2 và L = 0,5',
    'Ed = -0,5 và L = 0,5',
    'Ed = -2 và L = 0,25',
    'Ed = -4 và L = 0,75'
  ], exp: 'Chỉ số Lerner L = (80 - 40) / 80 = 0,5. Vì L = -1 / Ed nên Ed = -1 / 0,5 = -2.' },

  // CHƯƠNG 8 (10 câu)
  { ch: 8, lvl: 'Nhận biết', q: 'Thị trường cạnh tranh độc quyền (Monopolistic Competition) có đặc điểm nổi bật nào sau đây?', opts: [
    'Có nhiều doanh nghiệp, tự do gia nhập ngành và sản phẩm có sự khác biệt hóa',
    'Chỉ có duy nhất một doanh nghiệp bán sản phẩm không có hàng thay thế',
    'Có rất nhiều doanh nghiệp bán sản phẩm hoàn toàn giống hệt nhau',
    'Chỉ có 2 đến 3 doanh nghiệp lớn có rào cản gia nhập tuyệt đối'
  ], exp: 'Cạnh tranh độc quyền gồm nhiều người bán, tự do gia nhập và sản phẩm được khác biệt hóa về thương hiệu, chất lượng, dịch vụ hoặc vị trí.' },
  { ch: 8, lvl: 'Thông hiểu', q: 'Ở trạng thái cân bằng dài hạn của thị trường cạnh tranh độc quyền, điều nào sau đây xảy ra?', opts: [
    'Lợi nhuận kinh tế bằng 0, nhưng doanh nghiệp sản xuất với công suất dư thừa và định giá P > MC',
    'Doanh nghiệp sản xuất đúng tại điểm cực tiểu của đường ATC và P = MC',
    'Doanh nghiệp duy trì lợi nhuận kinh tế dương mãi mãi nhờ thương hiệu',
    'Đường cầu của doanh nghiệp trở thành đường thẳng nằm ngang'
  ], exp: 'Đường cầu dốc xuống tiếp xúc với nhánh đi xuống của đường ATC nên P = ATC (lợi nhuận kinh tế bằng 0) nhưng sản lượng nhỏ hơn quy mô hiệu quả ATC min (công suất dư thừa) và P > MC.' },
  { ch: 8, lvl: 'Nhận biết', q: 'Đặc trưng cơ bản nhất phân biệt thị trường độc quyền tập đoàn (Oligopoly) với các cấu trúc thị trường khác là gì?', opts: [
    'Sự phụ thuộc chiến lược lẫn nhau chặt chẽ giữa một vài doanh nghiệp lớn trong ngành',
    'Sản phẩm luôn hoàn toàn đồng nhất không thể phân biệt',
    'Không có bất kỳ rào cản gia nhập nào đối với doanh nghiệp mới',
    'Giá cả biến động liên tục hàng giờ theo quy luật cung cầu thuần túy'
  ], exp: 'Trong độc quyền tập đoàn, mỗi hãng lớn phải tính toán phản ứng chiến lược của đối thủ trước khi quyết định giá, sản lượng hay quảng cáo.' },
  { ch: 8, lvl: 'Thông hiểu', q: 'Khái niệm "Cân bằng Nash" trong lý thuyết trò chơi được hiểu chính xác là gì?', opts: [
    'Trạng thái mà mỗi người chơi chọn chiến lược tốt nhất cho mình khi biết trước lựa chọn của đối thủ và không ai muốn đơn phương thay đổi',
    'Trạng thái luôn mang lại tổng lợi nhuận tối đa cho toàn bộ các doanh nghiệp tham gia',
    'Trạng thái một doanh nghiệp áp đảo buộc tất cả đối thủ phải phá sản',
    'Thỏa thuận bí mật giữa các doanh nghiệp để chia đều thị phần'
  ], exp: 'Cân bằng Nash là điểm ổn định chiến lược mà không bên nào cải thiện được lợi ích nếu chỉ tự mình thay đổi phương án.' },
  { ch: 8, lvl: 'Thông hiểu', q: 'Mô hình "Thế lưỡng nan của tù nhân" (Prisoners\' Dilemma) giải thích hiện tượng thực tế nào trong thị trường độc quyền tập đoàn?', opts: [
    'Sự khó khăn trong việc duy trì thỏa thuận liên kết giữ giá cao (Cartel) vì mỗi thành viên đều có động cơ gian lận riêng',
    'Tại sao các doanh nghiệp độc quyền tập đoàn luôn hợp tác bền vững mãi mãi',
    'Tại sao rào cản gia nhập ngành bằng 0 trong ngành viễn thông',
    'Tại sao chi phí cố định luôn nhỏ hơn chi phí biến đổi'
  ], exp: 'Dù hợp tác mang lại lợi ích chung cao hơn, tư lợi cá nhân tạo thành chiến lược thống trị thúc đẩy mỗi bên phá vỡ thỏa thuận, dẫn tới kết cục cân bằng Nash kém tối ưu hơn cho cả nhóm.' },
  { ch: 8, lvl: 'Nhận biết', q: 'Mô hình đường cầu gãy khúc (Kinked Demand Curve) của Paul Sweezy giải thích hiện tượng gì trong thị trường độc quyền tập đoàn?', opts: [
    'Tính cứng nhắc (ít thay đổi) của giá cả thị trường ngay cả khi chi phí cận biên biến động trong một biên độ nhất định',
    'Giá cả luôn giảm về bằng 0 trong ngắn hạn',
    'Sản lượng thị trường luôn lớn hơn cạnh tranh hoàn hảo',
    'Sự gia nhập tự do của hàng nghìn doanh nghiệp nhỏ'
  ], exp: 'Khi đối thủ theo đuôi giảm giá nhưng không theo tăng giá, đường MR bị gián đoạn theo chiều dọc nên dao động vừa phải của MC không làm thay đổi giá bán tối ưu.' },
  { ch: 8, lvl: 'Vận dụng', q: 'Hai hãng giải khát A và B quyết định "Quảng cáo" hay "Không quảng cáo". Nếu cả hai không quảng cáo mỗi hãng lãi 50 tỷ; cả hai cùng quảng cáo mỗi hãng lãi 30 tỷ; một hãng quảng cáo còn hãng kia không thì hãng quảng cáo lãi 70 tỷ và hãng kia lãi 15 tỷ. Cân bằng Nash của trò chơi một lần này là gì?', opts: [
    'Cả hai hãng cùng chọn Quảng cáo và mỗi hãng lãi 30 tỷ',
    'Cả hai hãng cùng chọn Không quảng cáo và mỗi hãng lãi 50 tỷ',
    'Hãng A quảng cáo, hãng B không quảng cáo',
    'Trò chơi không tồn tại cân bằng Nash'
  ], exp: 'Dù đối thủ chọn gì, Quảng cáo luôn cho lợi ích cao hơn (70 > 50 và 30 > 15). Vậy Quảng cáo là chiến lược thống trị của cả hai, dẫn tới cân bằng Nash (30, 30).' },
  { ch: 8, lvl: 'Vận dụng', q: 'Trong mô hình độc quyền nhị đầu Cournot (cạnh tranh theo sản lượng đồng thời), tổng sản lượng cân bằng của hai doanh nghiệp so với độc quyền thuần túy và cạnh tranh hoàn hảo nằm ở vị trí nào?', opts: [
    'Lớn hơn sản lượng độc quyền thuần túy nhưng nhỏ hơn sản lượng cạnh tranh hoàn hảo',
    'Nhỏ hơn cả sản lượng độc quyền thuần túy',
    'Lớn hơn sản lượng cạnh tranh hoàn hảo',
    'Bằng đúng sản lượng độc quyền thuần túy'
  ], exp: 'Trong mô hình Cournot chuẩn (đường cầu tuyến tính, MC không đổi), tổng sản lượng 2 hãng bằng 2/3 sản lượng cạnh tranh hoàn hảo, lớn hơn mức 1/2 của độc quyền thuần túy.' },
  { ch: 8, lvl: 'Vận dụng', q: 'Tại sao trong thực tế, việc các doanh nghiệp trong ngành độc quyền tập đoàn tương tác lặp đi lặp lại nhiều kỳ có thể giúp họ duy trì hợp tác ngầm tốt hơn trò chơi một lần?', opts: [
    'Vì mối đe dọa bị đối thủ trả đũa giảm giá ở các kỳ sau làm giảm động cơ gian lận ngắn hạn',
    'Vì trò chơi lặp lại làm triệt tiêu hoàn toàn chi phí sản xuất',
    'Vì người tiêu dùng sẽ mất quyền lựa chọn trong dài hạn',
    'Vì số lượng đối thủ tự động giảm xuống còn 1'
  ], exp: 'Chiến lược "ăn miếng trả miếng" (Tit-for-Tat) trong trò chơi lặp lại khiến thiệt hại dài hạn do bị trả đũa lớn hơn lợi ích gian lận trong một kỳ.' },
  { ch: 8, lvl: 'Vận dụng cao', q: 'Một doanh nghiệp cạnh tranh độc quyền ở trạng thái cân bằng dài hạn có đường cầu P = 100 - 2Q và hàm tổng chi phí TC = 200 + 20Q + 2Q^2. Khi kiểm tra tại điểm tối ưu MR = MC (100 - 4Q = 20 + 4Q => Q = 10, P = 80), khẳng định nào sau đây chính xác?', opts: [
    'Doanh nghiệp đang có lợi nhuận kinh tế dương 200 nên chưa ở cân bằng dài hạn và sẽ có đối thủ mới gia nhập',
    'Doanh nghiệp đã đạt cân bằng dài hạn với lợi nhuận kinh tế bằng 0',
    'Doanh nghiệp đang thua lỗ nặng và phải đóng cửa ngay',
    'Doanh nghiệp đang sản xuất tại mức P = MC = 60'
  ], exp: 'Tại Q = 10: TR = 80 x 10 = 800; TC = 200 + 200 + 200 = 600; Lợi nhuận = 200 > 0. Vì còn lãi kinh tế dương, doanh nghiệp mới sẽ gia nhập kéo cầu dịch trái cho tới khi lợi nhuận về 0.' },

  // CHƯƠNG 9 (10 câu)
  { ch: 9, lvl: 'Nhận biết', q: 'Nguyên tắc thuê lao động tối đa hóa lợi nhuận của một doanh nghiệp trên thị trường sản phẩm và lao động cạnh tranh hoàn hảo là gì?', opts: [
    'Giá trị sản phẩm cận biên của lao động bằng mức tiền lương thị trường (VMPL = P x MPL = w)',
    'Năng suất trung bình của lao động bằng mức tiền lương (APL = w)',
    'Tổng chi phí tiền lương bằng tổng doanh thu',
    'Giá trị sản phẩm cận biên của lao động bằng 0'
  ], exp: 'Doanh nghiệp thuê thêm lao động chừng nào giá trị sản lượng tạo thêm (VMPL) còn lớn hơn hoặc bằng tiền lương phải trả (w).' },
  { ch: 9, lvl: 'Nhận biết', q: 'Hàng hóa công cộng thuần túy (Pure Public Goods) có hai đặc tính kinh tế cốt lõi nào?', opts: [
    'Không có tính cạnh tranh trong tiêu dùng và không có tính loại trừ',
    'Có tính cạnh tranh cao và dễ dàng loại trừ người không trả tiền',
    'Không có tính cạnh tranh nhưng loại trừ được người không trả phí',
    'Có tính cạnh tranh nhưng không thể loại trừ người sử dụng'
  ], exp: 'Hàng hóa công cộng thuần túy (như quốc phòng, đèn đường) cho phép nhiều người cùng hưởng lợi mà không làm giảm phần của nhau và không thể ngăn người không trả tiền sử dụng.' },
  { ch: 9, lvl: 'Thông hiểu', q: 'Tại sao thị trường tự do có xu hướng sản xuất QUÁ MỨC tối ưu xã hội đối với các ngành gây ngoại tác tiêu cực (như nhà máy xả khí thải ô nhiễm)?', opts: [
    'Vì doanh nghiệp chỉ tính chi phí tư nhân mà bỏ qua chi phí ngoại tác gây hại cho xã hội (SMC > PMC)',
    'Vì chi phí xã hội thấp hơn chi phí tư nhân',
    'Vì người tiêu dùng từ chối mua sản phẩm gây ô nhiễm',
    'Vì chính phủ luôn trợ cấp cho mọi ngành công nghiệp nặng'
  ], exp: 'Do không phải trả tiền cho thiệt hại môi trường gây ra cho bên thứ ba, doanh nghiệp sản xuất nhiều hơn và định giá thấp hơn mức tối ưu xã hội.' },
  { ch: 9, lvl: 'Thông hiểu', q: 'Hiện tượng "Lựa chọn đối nghịch" (Adverse Selection) phát sinh trong tình huống thông tin bất đối xứng nào?', opts: [
    'Trước khi ký giao dịch, bên có ít thông tin hơn vô tình thu hút chủ yếu nhóm đối tượng có rủi ro cao hoặc chất lượng kém',
    'Sau khi ký hợp đồng, một bên cố tình thay đổi hành vi trở nên bất cẩn hơn vì rủi ro đã có bên khác gánh',
    'Cả người mua và người bán đều có thông tin hoàn hảo như nhau',
    'Chính phủ áp đặt thuế suất quá cao lên thị trường tài chính'
  ], exp: 'Lựa chọn đối nghịch xảy ra TRƯỚC giao dịch do thông tin ẩn (ví dụ thị trường xe cũ "chợ chanh" hay bảo hiểm y tế không sàng lọc).' },
  { ch: 9, lvl: 'Thông hiểu', q: 'Hiện tượng "Rủi ro đạo đức" (Moral Hazard) được minh họa rõ nhất qua ví dụ nào sau đây?', opts: [
    'Chủ xe sau khi mua bảo hiểm mất cắp toàn phần trở nên lơ là, không khóa xe cẩn thận như trước',
    'Người bán xe cũ che giấu lỗi động cơ để bán giá cao cho người mua',
    'Một nhà máy xả nước thải chưa xử lý ra dòng sông chung',
    'Ngư dân đánh bắt cá quá mức tại vùng biển không ai sở hữu'
  ], exp: 'Rủi ro đạo đức là sự thay đổi hành vi theo hướng chấp nhận rủi ro nhiều hơn SAU khi hợp đồng bảo vệ đã được ký kết.' },
  { ch: 9, lvl: 'Nhận biết', q: 'Thuế Pigou (Pigouvian Tax) được thiết kế nhằm mục tiêu kinh tế nào?', opts: [
    'Nội hóa chi phí ngoại tác tiêu cực bằng cách đánh thuế đúng bằng thiệt hại ngoại tác cận biên tại mức tối ưu xã hội',
    'Xóa bỏ hoàn toàn mọi hoạt động sản xuất công nghiệp',
    'Hỗ trợ giá cho các mặt hàng nông sản xuất khẩu',
    'Loại bỏ chênh lệch thông tin trên thị trường chứng khoán'
  ], exp: 'Thuế Pigou buộc chủ thể gây ô nhiễm phải tính đúng chi phí xã hội vào giá thành, đưa sản lượng thị trường về mức hiệu quả xã hội.' },
  { ch: 9, lvl: 'Thông hiểu', q: 'Theo Định lý Coase, các bên tư nhân có thể tự thương lượng giải quyết vấn đề ngoại tác đạt hiệu quả xã hội mà không cần thuế của Nhà nước khi thỏa mãn điều kiện nào?', opts: [
    'Quyền sở hữu tài sản được phân định rõ ràng và chi phí giao dịch thương lượng rất thấp',
    'Số lượng các bên bị ảnh hưởng lên tới hàng triệu người dân',
    'Không cần xác định ai có quyền sở hữu pháp lý đối với tài nguyên',
    'Chính phủ phải trực tiếp quy định hạn mức sản xuất từng nhà máy'
  ], exp: 'Định lý Coase khẳng định thương lượng tư nhân tự đạt kết quả tối ưu nếu quyền sở hữu rõ ràng và chi phí đàm phán không đáng kể.' },
  { ch: 9, lvl: 'Vận dụng', q: 'Một doanh nghiệp bán sản phẩm giá cạnh tranh P = 50 nghìn đồng/sản phẩm, thuê lao động với mức lương w = 300 nghìn đồng/ngày. Năng suất cận biên của lao động thứ 4 là 8 sản phẩm, thứ 5 là 6 sản phẩm, thứ 6 là 4 sản phẩm. Số lao động tối ưu doanh nghiệp nên thuê là bao nhiêu?', opts: [
    '5 lao động',
    '4 lao động',
    '6 lao động',
    '3 lao động'
  ], exp: 'VMPL lao động thứ 4 = 8 x 50 = 400 > 300; lao động thứ 5 = 6 x 50 = 300 = w; lao động thứ 6 = 4 x 50 = 200 < 300. Vậy thuê tối ưu 5 lao động.' },
  { ch: 9, lvl: 'Vận dụng', q: 'Một vùng đánh bắt hải sản tự do ngoài khơi có tính cạnh tranh trong khai thác nhưng không thể loại trừ tàu cá khác. Tài nguyên này thuộc nhóm hàng hóa nào và dễ gặp vấn đề gì?', opts: [
    'Tài nguyên chung (Common Resources) và dễ rơi vào "Bi kịch của tài nguyên chung" bị khai thác cạn kiệt',
    'Hàng hóa công cộng thuần túy và gặp vấn đề thiếu người khai thác',
    'Hàng hóa câu lạc bộ và luôn được bảo tồn tự nhiên',
    'Hàng hóa tư nhân và luôn đạt hiệu quả phân bổ tối ưu'
  ], exp: 'Tài nguyên chung (có cạnh tranh, không loại trừ) dễ bị khai thác quá mức vì mỗi cá nhân hưởng lợi riêng nhưng đẩy chi phí cạn kiệt cho cả cộng đồng.' },
  { ch: 9, lvl: 'Vận dụng cao', q: 'Để khắc phục vấn đề lựa chọn đối nghịch trên thị trường lao động và hàng hóa bền (ô tô, điện tử), hai cơ chế thị trường tự điều chỉnh quan trọng nhất là gì?', opts: [
    'Phát tín hiệu (Signaling - như bằng cấp uy tín, chế độ bảo hành dài hạn) và Sàng lọc (Screening - như bài kiểm tra tuyển dụng, kiểm định độc lập)',
    'Đánh thuế Pigou và cấp hạn ngạch khai thác',
    'Áp giá trần và sở hữu hóa toàn bộ doanh nghiệp',
    'Cấm quảng cáo thương mại và đồng nhất giá bán trên toàn thị trường'
  ], exp: 'Bên có thông tin phát tín hiệu đáng tin cậy (bằng cấp, bảo hành) và bên thiếu thông tin thực hiện sàng lọc (thi tuyển, thử việc, chứng nhận chất lượng) giúp thu hẹp thông tin bất đối xứng.' }
];

const questions = buildQuestions(meta, raw);
saveSubjectQuestions('microeconomics', questions);
