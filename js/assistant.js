(function () {
  const MATH_RULES = [
    {
      keys: ["hằng đẳng thức", "hang dang thuc", "7 hằng", "bình phương", "lập phương"],
      reply: `<strong>7 Hằng đẳng thức đáng nhớ:</strong><br/>
      1) $(A+B)^2 = A^2+2AB+B^2$<br/>
      2) $(A-B)^2 = A^2-2AB+B^2$<br/>
      3) $A^2-B^2 = (A-B)(A+B)$<br/>
      4) $(A+B)^3 = A^3+3A^2B+3AB^2+B^3$<br/>
      5) $(A-B)^3 = A^3-3A^2B+3AB^2-B^3$<br/>
      6) $A^3+B^3 = (A+B)(A^2-AB+B^2)$<br/>
      7) $A^3-B^3 = (A-B)(A^2+AB+B^2)$`
    },
    {
      keys: ["ta-lét", "talet", "thales", "song song"],
      reply: `<strong>Định lí Ta-lét trong tam giác:</strong><br/>
      • <em>Điều kiện:</em> $MN \\parallel BC$ cắt $AB, AC$ tại $M, N$.<br/>
      • <em>Kết luận:</em> $\\frac{AM}{AB} = \\frac{AN}{AC} = \\frac{MN}{BC}$.`
    },
    {
      keys: ["điểm rơi", "cauchy", "am-gm", "bất đẳng thức", "bdt"],
      reply: `<strong>Kỹ thuật chọn điểm rơi BĐT Cauchy (AM–GM):</strong><br/>
      1. Dự đoán giá trị biến tại dấu '=' (từ biên hoặc tính đối xứng).<br/>
      2. Tách số hạng để hai vế ghép cặp AM–GM <strong>bằng nhau</strong> tại điểm rơi đó.`
    },
    {
      keys: ["nghiệm nguyên", "diophante", "ước số"],
      reply: `<strong>4 Hướng giải PT Nghiệm nguyên:</strong><br/>
      1. Đưa về phương trình ước số $(ax+b)(cy+d)=k$.<br/>
      2. Tổng các bình phương $A^2 + B^2 = m$.<br/>
      3. Xét chia hết / đồng dư $\\pmod 3, \\pmod 4$.<br/>
      4. Kẹp miền / sắp thứ tự biến.`
    },
    {
      keys: ["phân thức", "đkxđ", "mẫu"],
      reply: `<strong>Quy tắc Phân thức &amp; PT chứa ẩn ở mẫu:</strong><br/>
      Luôn tìm ĐKXĐ (mẫu $\\neq 0$) trước khi rút gọn và đối chiếu nghiệm với ĐKXĐ ở bước cuối.`
    },
    {
      keys: ["tứ giác", "hình bình hành", "hình thoi", "hình chữ nhật", "hình vuông"],
      reply: `<strong>Tứ giác đặc biệt:</strong> Hình bình hành + 1 góc vuông = HCN; HBH + 2 đường chéo vuông góc = Hình thoi; Vừa HCN vừa Hình thoi = Hình vuông.`
    }
  ];

  const VAN_RULES = [
    {
      keys: ["tượng hình", "tượng thanh", "từ láy"],
      reply: `<strong>Từ tượng hình &amp; Từ tượng thanh:</strong><br/>
      • <strong>Từ tượng hình:</strong> gợi tả hình ảnh, dáng vẻ, trạng thái của sự vật (<em>móm mém, xộc xệch, liêu xiêu, khẳng khiu</em>).<br/>
      • <strong>Từ tượng thanh:</strong> mô phỏng âm thanh của tự nhiên, con người (<em>rì rào, lộp độp, xào xạc, hu hu</em>).<br/>
      💡 <em>Tác dụng:</em> Làm câu văn, câu thơ giàu giá trị gợi tả và biểu cảm.`
    },
    {
      keys: ["nói quá", "nói giảm", "nói tránh", "tu từ"],
      reply: `<strong>Nói quá &amp; Nói giảm nói tránh:</strong><br/>
      • <strong>Nói quá:</strong> phóng đại mức độ, quy mô để nhấn mạnh, gây ấn tượng (khác với nói khoác).<br/>
      • <strong>Nói giảm nói tránh:</strong> diễn đạt tế nhị, uyển chuyển để tránh gây đau buồn, nặng nề hoặc thô tục (vd: <em>'Bác đã đi rồi sao, Bác ơi!'</em>).`
    },
    {
      keys: ["lão hạc", "chị dậu", "tức nước vỡ bờ", "bé hồng", "trong lòng mẹ", "nhân vật"],
      reply: `<strong>Cách phân tích nhân vật Ngữ văn 8 (4 bước):</strong><br/>
      1. Giới thiệu hoàn cảnh sống của nhân vật.<br/>
      2. Phân tích tính cách qua <strong>hành động, lời nói, diễn biến tâm trạng</strong> (luôn kèm dẫn chứng cụ thể).<br/>
      3. Nhận xét nghệ thuật xây dựng nhân vật (ngôi kể, đối thoại, độc thoại, tương phản...).<br/>
      4. Rút ra thông điệp nhân đạo của tác giả.`
    },
    {
      keys: ["dàn ý", "lập dàn ý", "viết đoạn", "nghị luận", "thuyết minh", "biểu cảm", "tự sự"],
      reply: `<strong>Gợi ý lập dàn ý &amp; viết đoạn văn chuẩn:</strong><br/>
      • <strong>Đoạn văn diễn dịch:</strong> Câu 1 nêu câu chủ đề → Các câu giữa đưa lý lẽ + dẫn chứng → Câu cuối chốt lại ý nghĩa.<br/>
      • <strong>Bài Nghị luận:</strong> Mở bài (Nêu vấn đề) → Thân bài (Giải thích → Phân tích/Chứng minh → Bàn luận mở rộng) → Kết bài (Khẳng định &amp; Liên hệ).<br/>
      • <strong>Bài Thuyết minh:</strong> Nguồn gốc → Cấu tạo/Đặc điểm → Công dụng → Cách bảo quản.`
    },
    {
      keys: ["câu ghép", "thiếu chủ ngữ", "sửa lỗi", "trợ từ", "thán từ", "tình thái từ"],
      reply: `<strong>Ngữ pháp &amp; Sửa lỗi câu lớp 8:</strong><br/>
      • <strong>Câu ghép:</strong> có từ 2 cụm C–V không bao chứa nhau trở lên, nối bằng quan hệ từ hoặc dấu phẩy.<br/>
      • <strong>Sửa lỗi thiếu chủ ngữ:</strong> Khi mở đầu bằng <em>'Qua tác phẩm...'</em> (trạng ngữ), phía sau phải có Chủ ngữ (vd: <em>'Nam Cao đã cho ta thấy...'</em>), không được viết ngay <em>'đã cho ta thấy...'</em>.`
    },
    {
      keys: ["chiếu dời đô", "nước đại việt ta", "hịch tướng sĩ", "ông đồ", "quê hương", "khi con tu hú"],
      reply: `<strong>Gợi ý cảm thụ thơ &amp; văn nghị luận trung đại:</strong><br/>
      • Với <strong>thơ:</strong> chú ý thể thơ, nhịp điệu, hình ảnh giàu sức gợi và biện pháp tu từ (so sánh, nhân hóa, câu hỏi tu từ).<br/>
      • Với <strong>nghị luận trung đại:</strong> chú ý mạch lập luận chặt chẽ, câu văn biền ngẫu sóng đôi và tư tưởng yêu nước, tự hào dân tộc.`
    }
  ];

  const TIN_RULES = [
    {
      keys: ["cpu", "ram", "ssd", "phần cứng", "hệ điều hành", "phan cung"],
      reply: `<strong>Phần cứng &amp; Hệ điều hành:</strong><br/>
      • <strong>CPU:</strong> Bộ xử lý trung tâm ('bộ não' tính toán).<br/>
      • <strong>RAM:</strong> Bộ nhớ tạm thời khi máy chạy (mất dữ liệu khi tắt điện).<br/>
      • <strong>SSD/HDD:</strong> Lưu trữ dữ liệu lâu dài.<br/>
      • <strong>Hệ điều hành:</strong> Phần mềm hệ thống điều phối mọi tài nguyên (Windows, macOS, Linux).`
    },
    {
      keys: ["thuật toán", "thuat toan", "vòng lặp", "rẽ nhánh", "biến", "nổi bọt", "nhị phân", "debug"],
      reply: `<strong>Thuật toán &amp; Lập trình Lớp 8:</strong><br/>
      • <strong>3 Cấu trúc điều khiển:</strong> Tuần tự, Rẽ nhánh (Nếu... thì...), Lặp.<br/>
      • <strong>Tìm kiếm nhị phân:</strong> Chỉ chạy khi danh sách <em>đã sắp xếp</em>.<br/>
      • <strong>Mẹo sửa lỗi (Debug):</strong> Kiểm tra giá trị khởi tạo (<code>tong = 0</code>, <code>tich = 1</code>) và điều kiện dừng của vòng lặp để tránh lặp vô tận.`
    },
    {
      keys: ["bảng tính", "excel", "sum", "average", "biểu đồ", "bang tinh"],
      reply: `<strong>Công thức Bảng tính &amp; Chọn Biểu đồ:</strong><br/>
      • Luôn bắt đầu bằng dấu <code>=</code>: <code>=SUM(A1:A5)</code>, <code>=AVERAGE(...)</code>, <code>=MAX(...)</code>, <code>=IF(điều_kiện, đúng, sai)</code>.<br/>
      • <strong>Địa chỉ tuyệt đối:</strong> <code>$A$1</code> không đổi khi sao chép.<br/>
      • <strong>Biểu đồ:</strong> Cột (so sánh), Đường (xu hướng theo thời gian), Tròn (tỉ lệ %).`
    },
    {
      keys: ["mạng", "internet", "router", "phishing", "lừa đảo", "mật khẩu", "2fa", "ai"],
      reply: `<strong>Mạng Internet &amp; An toàn thông tin:</strong><br/>
      • Đặt mật khẩu ≥8 ký tự (Hoa + thường + số + ký tự đặc biệt) và bật <strong>2FA</strong>.<br/>
      • Không bấm link lạ, không chia sẻ mã OTP.<br/>
      • Dùng AI có trách nhiệm: tham khảo, học hiểu và luôn kiểm chứng lại thông tin.`
    }
  ];

  const GDCD_RULES = [
    {
      keys: ["truyền thống", "đa dạng", "lẽ phải", "cần cù", "sáng tạo"],
      reply: `<strong>Phẩm chất đạo đức GDCD 8:</strong><br/>
      • <strong>Truyền thống &amp; Đa dạng dân tộc:</strong> Tự hào bản sắc Việt, tôn trọng văn hóa các dân tộc khác, không kỳ thị.<br/>
      • <strong>Lao động cần cù, sáng tạo:</strong> Chăm chỉ đều đặn kết hợp đổi mới phương pháp.<br/>
      • <strong>Bảo vệ lẽ phải:</strong> Ủng hộ điều đúng, không bao che gian lận hay sai trái.`
    },
    {
      keys: ["sở hữu", "tài sản", "chiếm hữu", "sử dụng", "định đoạt", "tín ngưỡng", "tôn giáo", "mê tín"],
      reply: `<strong>Quyền sở hữu tài sản &amp; Tự do tín ngưỡng:</strong><br/>
      • <strong>3 quyền sở hữu:</strong> Chiếm hữu (giữ), Sử dụng (khai thác), Định đoạt (bán/tặng/cho). Nhặt được của rơi phải trả lại.<br/>
      • <strong>Tín ngưỡng/Tôn giáo vs Mê tín dị đoan:</strong> Tôn giáo hướng thiện được pháp luật bảo hộ; mê tín dị đoan (bói toán, chữa bệnh bằng bùa phép) gây hại và bị nghiêm cấm.`
    },
    {
      keys: ["bạo lực", "111", "gia đình", "xâm hại", "bắt nạt"],
      reply: `<strong>Phòng chống Bạo lực &amp; An toàn tâm lí:</strong><br/>
      • Bạo lực gồm cả thể chất (đánh đập) và tinh thần (lăng mạ, cô lập, bắt nạt mạng).<br/>
      • Khi gặp hoặc chứng kiến bạo lực: giữ an toàn, KHÔNG im lặng chịu đựng, báo ngay cho cha mẹ, thầy cô hoặc gọi <strong>Tổng đài Quốc gia Bảo vệ Trẻ em 111</strong> (miễn phí 24/7).`
    },
    {
      keys: ["pháp luật", "kỷ luật", "quyền", "nghĩa vụ", "xung đột", "kỹ năng sống"],
      reply: `<strong>Pháp luật – Kỷ luật &amp; Kỹ năng sống:</strong><br/>
      • <strong>Pháp luật:</strong> Quy tắc bắt buộc chung do Nhà nước ban hành; <strong>Kỷ luật:</strong> Nội quy của tập thể/trường học.<br/>
      • <strong>Giải quyết xung đột:</strong> Bình tĩnh → Lắng nghe → Nói bằng thông điệp 'Tôi cảm thấy...' → Cùng tìm giải pháp hòa bình.`
    }
  ];

  const HOA_RULES = [
    {
      keys: ["nguyên tử", "proton", "electron", "hóa trị", "công thức hóa học", "cthh"],
      reply: `<strong>Nguyên tử &amp; Quy tắc Hóa trị:</strong><br/>
      • <strong>Nguyên tử trung hòa:</strong> Số proton ($p$) = số electron ($e$).<br/>
      • <strong>Quy tắc hóa trị:</strong> Với $A_x^a B_y^b$ ta có $x\\cdot a = y\\cdot b \\Rightarrow \\frac{x}{y} = \\frac{b}{a}$ (rút gọn tối giản).<br/>
      💡 Ví dụ: Al(III) và O(II) $\\Rightarrow \\text{Al}_2\\text{O}_3$.`
    },
    {
      keys: ["cân bằng", "phương trình hóa học", "pthh", "bảo toàn khối lượng"],
      reply: `<strong>Cách cân bằng PTHH nhanh:</strong><br/>
      1. Đếm số nguyên tử từng nguyên tố 2 vế.<br/>
      2. Chọn nguyên tố có số nguyên tử lẻ/chẵn khác nhau (như O hoặc Cl) tìm BCNN để đặt hệ số trước.<br/>
      3. Cân bằng kim loại, phi kim còn lại, kiểm tra H và O cuối cùng.<br/>
      ⚠️ <strong>Lưu ý:</strong> Không bao giờ sửa chỉ số nhỏ trong công thức hóa học!`
    },
    {
      keys: ["mol", "thể tích", "tỉ khối", "nồng độ", "c%", "cm"],
      reply: `<strong>Các công thức Mol &amp; Dung dịch cần nhớ:</strong><br/>
      • $n = \\frac{m}{M}$; $V_{\\text{khí (đkc)}} = n \\cdot 24.79\\text{ (lít)}$; $d_{A/\\text{kk}} = \\frac{M_A}{29}$.<br/>
      • $C\\% = \\frac{m_{\\text{ct}}}{m_{\\text{dd}}} \\cdot 100\\%$ ($m_{\\text{dd}} = m_{\\text{ct}} + m_{\\text{dm}}$).<br/>
      • $C_M = \\frac{n}{V_{\\text{dd (lít)}}}$ (nhớ đổi mL sang Lít).`
    },
    {
      keys: ["oxit", "axit", "bazơ", "muối", "ph", "quỳ tím", "hiện tượng"],
      reply: `<strong>Nhận diện Hợp chất vô cơ &amp; Thang pH:</strong><br/>
      • <strong>Axit</strong> (đứng đầu H): $\\text{pH} < 7$, làm quỳ tím hóa <strong>ĐỎ</strong>.<br/>
      • <strong>Bazơ/Kiềm</strong> (có nhóm OH): $\\text{pH} > 7$, làm quỳ tím hóa <strong>XANH</strong>, phenolphtalein hóa <strong>HỒNG</strong>.<br/>
      • <strong>Thí nghiệm:</strong> $\\text{Zn} + \\text{HCl}$ sủi bọt khí $\\text{H}_2$; $\\text{CuSO}_4 + \\text{NaOH}$ tạo kết tủa xanh lam $\\text{Cu(OH)}_2$.`
    }
  ];

  const LY_RULES = [
    {
      keys: ["vận tốc", "chuyển động", "quãng đường", "đều", "không đều", "vận tốc trung bình"],
      reply:
        "🚀 **Chuyển động & Vận tốc (Vật Lý 8)**:\n" +
        "- Công thức vận tốc: $v = \\frac{s}{t}$ (đơn vị chuẩn $m/s$ hoặc $km/h$; $1\\,m/s = 3{,}6\\,km/h$).\n" +
        "- Vận tốc trung bình trên nhiều đoạn đường: $v_{tb} = \\frac{s_1 + s_2 + \\dots}{t_1 + t_2 + \\dots}$ (KHÔNG lấy trung bình cộng các vận tốc trừ khi thời gian bằng nhau!).\n" +
        "- Chuyển động đều có vận tốc không đổi; chuyển động không đều có độ lớn vận tốc thay đổi theo thời gian.",
    },
    {
      keys: ["quán tính", "lực", "cân bằng", "ma sát", "vectơ", "biểu diễn lực"],
      reply:
        "⚖️ **Lực – Quán tính – Ma sát**:\n" +
        "- Hai lực cân bằng: cùng tác dụng lên 1 vật, cùng phương, ngược chiều, cùng độ lớn → vật đứng yên sẽ đứng yên mãi, đang chuyển động sẽ chuyển động thẳng đều.\n" +
        "- **Quán tính**: mọi vật đều có xu hướng bảo toàn vận tốc về cả hướng và độ lớn khi có lực tác dụng (người ngã về trước khi xe phanh gấp).\n" +
        "- Ma sát gồm: ma sát trượt, ma sát lăn (nhỏ hơn trượt), ma sát nghỉ (giữ vật đứng yên).",
    },
    {
      keys: ["áp suất", "chất lỏng", "khí quyển", "bình thông nhau", "pascals", "pa"],
      reply:
        "💧 **Áp suất (Chất rắn – Chất lỏng – Khí quyển)**:\n" +
        "- Áp suất chất rắn: $p = \\frac{F}{S}$ ($Pa$ hoặc $N/m^2$).\n" +
        "- Áp suất chất lỏng ở độ sâu $h$: $p = d \\cdot h$ ($d$: trọng lượng riêng chất lỏng, $N/m^3$; $h$: độ sâu tính từ mặt thoáng, $m$).\n" +
        "- Bình thông nhau chứa cùng một chất lỏng đứng yên: các mặt thoáng luôn ở cùng một độ cao.",
    },
    {
      keys: ["ác-si-mét", "ác si mét", "lực đẩy", "nổi", "chìm", "lơ lửng"],
      reply:
        "⛵ **Lực đẩy Ác-si-mét & Sự nổi**:\n" +
        "- Công thức: $F_A = d \\cdot V$ ($d$ là trọng lượng riêng của chất lỏng, $V$ là thể tích phần chất lỏng bị vật chiếm chỗ).\n" +
        "- Điều kiện nổi/chìm (so sánh $F_A$ với $P$, hoặc $d_{vật}$ với $d_{lỏng}$):\n" +
        "  • Vật chìm xuống: $P > F_A$ ($d_{vật} > d_{lỏng}$).\n" +
        "  • Vật lơ lửng: $P = F_A$ ($d_{vật} = d_{lỏng}$).\n" +
        "  • Vật nổi lên: $P < F_A$ ($d_{vật} < d_{lỏng}$).",
    },
    {
      keys: ["công", "công suất", "máy cơ đơn giản", "định luật về công", "cơ năng", "động năng", "thế năng"],
      reply:
        "⚡ **Công – Công suất – Cơ năng**:\n" +
        "- Công cơ học: $A = F \\cdot s$ ($1\\,J = 1\\,N \\cdot m$).\n" +
        "- Công suất: $\\mathcal{P} = \\frac{A}{t}$ ($1\\,W = 1\\,J/s$; $1\\,kW = 1000\\,W$).\n" +
        "- Định luật về công: không một máy cơ đơn giản nào cho ta lợi về công; được lợi bao nhiêu lần về lực thì thiệt bấy nhiêu lần về đường đi.\n" +
        "- Cơ năng = Động năng (phụ thuộc khối lượng & vận tốc) + Thế năng (trọng trường & đàn hồi).",
    },
    {
      keys: ["nhiệt", "phân tử", "nguyên tử", "dẫn nhiệt", "đối lưu", "bức xạ", "nhiệt lượng", "cân bằng nhiệt"],
      reply:
        "🔥 **Nhiệt học & Nhiệt lượng (Vật Lý 8)**:\n" +
        "- Các chất cấu tạo từ nguyên tử, phân tử chuyển động hỗn độn không ngừng; nhiệt độ càng cao, chuyển động càng nhanh.\n" +
        "- 3 hình thức truyền nhiệt: **Dẫn nhiệt** (chủ yếu ở chất rắn), **Đối lưu** (chất lỏng & khí), **Bức xạ nhiệt** (truyền qua cả chân không bằng tia nhiệt).\n" +
        "- Nhiệt lượng thu/tỏa: $Q = m \\cdot c \\cdot \\Delta t$ ($J$).\n" +
        "- Phương trình cân bằng nhiệt: $Q_{tỏa} = Q_{thu}$.",
    },
  ];

  const SINH_RULES = [
    {
      keys: ["tế bào", "mô", "cơ quan", "hệ cơ quan", "xương", "cơ", "khớp", "cốt giao", "mỏi cơ", "cột sống"],
      reply:
        "🦴 **Cấu tạo cơ thể & Hệ vận động (Sinh học 8)**:\n" +
        "- 4 cấp độ tổ chức: **Tế bào → Mô → Cơ quan → Hệ cơ quan**.\n" +
        "- 4 loại mô: biểu bì, liên kết (gồm cả máu), cơ, thần kinh.\n" +
        "- Xương gồm **cốt giao** (dẻo dai) + **muối canxi** (cứng chắc); dài ra nhờ *sụn tăng trưởng*, to ra nhờ *màng xương*.\n" +
        "- Cơ hoạt động theo cặp đối kháng (cơ gấp co – cơ duỗi dãn); mỏi cơ do tích tụ **axit lactic** khi thiếu ôxi.",
    },
    {
      keys: ["máu", "tim", "tuần hoàn", "hồng cầu", "bạch cầu", "tiểu cầu", "huyết tương", "động mạch", "tĩnh mạch", "mao mạch"],
      reply:
        "🫀 **Hệ tuần hoàn (Sinh học 8)**:\n" +
        "- Máu = Huyết tương (55%) + Tế bào máu (45%: Hồng cầu chở $\\text{O}_2$, Bạch cầu bảo vệ, Tiểu cầu đông máu).\n" +
        "- Tim 4 ngăn (2 nhĩ, 2 thất) và van tim giúp máu chảy 1 chiều; chu kì tim ~0,8s (~75 nhịp/phút).\n" +
        "- Vòng nhỏ: Tâm thất phải → Phổi nhận $\\text{O}_2$ → Tâm nhĩ trái. Vòng lớn: Tâm thất trái → Tế bào → Tâm nhĩ phải.",
    },
    {
      keys: ["hô hấp", "phổi", "phế nang", "cơ hoành", "dung tích sống", "thở", "trao đổi khí"],
      reply:
        "🫁 **Hệ hô hấp & Trao đổi khí (Sinh học 8)**:\n" +
        "- Đường dẫn khí: Khoang mũi (làm sạch, ẩm, ấm) → Họng → Thanh quản → Khí quản → Phế quản → **Phế nang**.\n" +
        "- Hít vào: cơ liên sườn ngoài co + cơ hoành co hạ xuống → tăng thể tích lồng ngực.\n" +
        "- Trao đổi khí ở phổi và tế bào diễn ra theo cơ chế **khuếch tán** từ nơi nồng độ cao sang thấp.",
    },
    {
      keys: ["tiêu hóa", "dạ dày", "ruột non", "enzim", "amilaza", "pepsin", "dịch mật", "đồng hóa", "dị hóa", "kcal", "vitamin"],
      reply:
        "🥣 **Tiêu hóa & Trao đổi chất (Sinh học 8)**:\n" +
        "- Khoang miệng: *Amilaza* biến tinh bột chín → mantôzơ. Dạ dày: HCl + *Pepsin* phân giải bước đầu prôtêin. Ruột non: hấp thụ chính nhờ nếp gấp & lông ruột.\n" +
        "- **Đồng hóa**: tổng hợp chất + tích năng lượng; **Dị hóa**: phân giải chất + giải phóng năng lượng ($1\\text{g}$ Gluxit $\\approx 4{,}3\\text{ kcal}$, Prôtêin $\\approx 4{,}1\\text{ kcal}$, Lipit $\\approx 9{,}3\\text{ kcal}$).",
    },
    {
      keys: ["thận", "bài tiết", "nước tiểu", "da", "thân nhiệt", "mồ hôi", "melanin"],
      reply:
        "🫘 **Bài tiết & Da (Sinh học 8)**:\n" +
        "- Tạo nước tiểu gồm 3 bước: **Lọc máu** (cầu thận) → **Hấp thụ lại** (ống thận, ~99%) → **Bài tiết tiếp**.\n" +
        "- Da gồm 3 lớp: Biểu bì, Lớp bì (thụ quan, tuyến mồ hôi, mạch máu), Lớp mỡ dưới da. Nóng: dãn mạch + đổ mồ hôi; Lạnh: co mạch + run cơ giữ thân nhiệt $37^\\circ\\text{C}$.",
    },
    {
      keys: ["thần kinh", "nơron", "phản xạ", "não", "tủy sống", "mắt", "cận thị", "tai", "nội tiết", "hoocmôn", "insulin", "sinh sản", "dậy thì"],
      reply:
        "🧠 **Thần kinh, Nội tiết & Sức khỏe sinh sản (Sinh học 8)**:\n" +
        "- Cung phản xạ 5 khâu: Thụ cảm → Hướng tâm → Trung ương (Tủy sống/Não) → Li tâm → Cơ quan phản ứng.\n" +
        "- Cận thị (ảnh trước màng lưới) đeo kính mặt lõm (phân kì); áp dụng quy tắc 20-20-20 bảo vệ mắt.\n" +
        "- Tuyến tụy tiết **Insulin** (hạ đường huyết) và **Glucagon** (tăng đường huyết). Tuổi dậy thì cần giữ vệ sinh sạch sẽ và trang bị kiến thức khoa học.",
    },
  ];

  const DIA_RULES = [
    {
      keys: ["vị trí", "cực bắc", "cực nam", "biển đông", "địa hình", "đồi núi", "đồng bằng", "hoàng liên sơn"],
      reply:
        "🗺️ **Vị trí địa lí & Địa hình Việt Nam (Địa lý 8)**:\n" +
        "- Việt Nam nằm ở rìa đông bán đảo Đông Dương, giáp Biển Đông (~1 triệu km²), bờ biển dài **3.260 km**, múi giờ **UTC+7**.\n" +
        "- 4 điểm cực: Bắc (Lũng Cú – Hà Giang), Nam (Đất Mũi – Cà Mau), Tây (Sín Thầu – Điện Biên), Đông (Mũi Đôi – Khánh Hòa).\n" +
        "- Địa hình: **3/4 đồi núi** (chủ yếu đồi núi thấp <1.000m, hai hướng chính Tây Bắc–Đông Nam và vòng cung) và **1/4 đồng bằng** (ĐBSH ~15.000 km², ĐBSCL ~40.000 km²).",
    },
    {
      keys: ["khí hậu", "gió mùa", "nhiệt độ", "lượng mưa", "phân hóa", "đai cao", "phơn", "bạch mã"],
      reply:
        "🌦️ **Khí hậu Việt Nam**:\n" +
        "- Nhiệt đới ẩm gió mùa: nhiệt độ TB năm >20°C (21–27°C), mưa 1.500–2.000 mm/năm.\n" +
        "- **Gió mùa Đông Bắc** (T11–T4) gây lạnh ở miền Bắc (chặn tại dãy Bạch Mã). **Gió mùa Tây Nam** (T5–T10) gây mưa lớn toàn quốc và hiệu ứng phơn khô nóng ở Trung Bộ đầu hạ.\n" +
        "- Quy luật đai cao: cứ lên cao $100\\text{ m}$ nhiệt độ giảm khoảng $0{,}6^\\circ\\text{C}$.",
    },
    {
      keys: ["sông", "thủy văn", "mùa lũ", "mùa cạn", "phù sa", "sông hồng", "cửu long", "đất", "feralit", "sinh vật"],
      reply:
        "🌊 **Thủy văn, Đất & Sinh vật**:\n" +
        "- Sông ngòi dày đặc (2.360 sông >10 km), mùa lũ chiếm **70–80%** lượng nước năm. Sông Hồng lũ lên nhanh; Sông Cửu Long điều hòa hơn nhờ Biển Hồ.\n" +
        "- 3 nhóm đất chính: **Feralit** (~65%, đồi núi, cây công nghiệp), **Phù sa** (~24%, đồng bằng, lúa nước), **Mùn núi cao** (~11%).",
    },
    {
      keys: ["dân cư", "mật độ dân số", "tháp dân số", "kinh tế", "gdp", "cơ cấu", "biểu đồ", "atlat"],
      reply:
        "📊 **Dân cư, Kinh tế & Kỹ năng Địa lí**:\n" +
        "- Mật độ dân số = Dân số (người) / Diện tích (km²). Việt Nam ~100 triệu dân, 54 dân tộc, phân bố tập trung ở đồng bằng.\n" +
        "- Cơ cấu GDP chuyển dịch theo hướng giảm Nông nghiệp (~12%), tăng Công nghiệp (~38%) và Dịch vụ (~50%).\n" +
        "- Chọn biểu đồ: **Tròn** (cơ cấu 1–3 năm), **Miền** (cơ cấu >=4 năm), **Cột** (so sánh sản lượng), **Đường** (tốc độ tăng trưởng).",
    },
  ];

  const SU_RULES = [
    {
      keys: ["cách mạng tư sản", "ba-xti", "crôm-oen", "oa-sinh-tơn", "rô-be-spie", "công nghiệp", "giêm oát"],
      reply:
        "⚖️ **Cách mạng tư sản & Cách mạng công nghiệp (Lịch sử 8)**:\n" +
        "- **Anh (1642–1688)**: Ô. Crôm-oen lãnh đạo, thiết lập chế độ **Quân chủ lập hiến** (1689).\n" +
        "- **Bắc Mỹ (1775–1783)**: G. Oa-sinh-tơn chỉ huy, Tuyên ngôn Độc lập **4/7/1776**, lập Hợp chúng quốc Hoa Kỳ.\n" +
        "- **Pháp (1789)**: Phá ngục Ba-xti **14/7/1789**, đỉnh cao Gia-cô-banh, xóa bỏ tận gốc phong kiến.\n" +
        "- **CM Công nghiệp**: Máy hơi nước Giêm Oát (1784) chuyển sản xuất thủ công sang đại công nghiệp cơ khí.",
    },
    {
      keys: ["đông nam á", "ra-ma", "xiêm", "tây sơn", "quang trung", "ngọc hồi", "rạch gầm", "trịnh", "nguyễn", "đàng trong", "chữ quốc ngữ"],
      reply:
        "🇻🇳 **Đông Nam Á & Việt Nam thế kỉ XVI–XVIII**:\n" +
        "- **Đông Nam Á**: Hầu hết bị thực dân phương Tây xâm chiếm; riêng **Xiêm** giữ được độc lập nhờ cải cách của vua Ra-ma V.\n" +
        "- **Việt Nam XVI–XVIII**: Xung đột Trịnh–Nguyễn lấy sông Gianh làm ranh giới; lập phủ Gia Định (1698); chữ Quốc ngữ hình thành từ thế kỉ XVII.\n" +
        "- **Phong trào Tây Sơn (1771–1789)**: Quang Trung đại thắng **Rạch Gầm – Xoài Mút (1785)** và **Ngọc Hồi – Đống Đa (1789)**.",
    },
    {
      keys: ["triều nguyễn", "gia long", "minh mạng", "bế quan tỏa cảng", "vĩnh tế", "tư liệu", "sự thật", "quan điểm"],
      reply:
        "🏯 **Triều Nguyễn (1802–1858) & Kỹ năng tư liệu**:\n" +
        "- Năm 1802, Nguyễn Ánh lập triều Nguyễn ở Phú Xuân (Huế); vua Minh Mạng (1831–1832) chia cả nước thành **30 tỉnh và 1 phủ Thừa Thiên**; đào kênh Vĩnh Tế.\n" +
        "- Hạn chế: Chính sách **'bế quan tỏa cảng'** làm đất nước tụt hậu trước thực dân phương Tây.\n" +
        "- Đọc tư liệu: luôn kiểm tra nguồn và tách bạch **Sự thật lịch sử** (mốc thời gian, văn bản gốc) khỏi **Quan điểm chủ quan**.",
    },
    {
      keys: ["đế quốc", "công xã pa-ri", "thế chiến", "chiến tranh thế giới", "tháng mười nga", "lê-nin", "đác-uyn", "huy-gô"],
      reply:
        "🌍 **Thế giới cuối XIX–đầu XX & Khoa học – Văn hóa**:\n" +
        "- **Công xã Pa-ri (1871)**: Nhà nước kiểu mới đầu tiên của giai cấp công nhân (tồn tại 72 ngày).\n" +
        "- **Thế chiến I (1914–1918)**: Phe Liên minh vs Phe Hiệp ước; gây tổn thất lớn và tác động nặng nề đến Việt Nam (bắt lính, tăng thuế).\n" +
        "- **CM tháng Mười Nga (1917)**: V.I. Lê-nin lãnh đạo thắng lợi, mở ra con đường giải phóng dân tộc mới.\n" +
        "- **KHKT & Văn hóa**: Thuyết tiến hóa Đác-uyn (1859), Pa-xtơ, Ê-đi-xơn, V. Huy-gô (*Những người khốn khổ*).",
    },
  ];

  const ENG_RULES = [
    {
      keys: ["bị động", "passive", "điều kiện", "conditional", "tường thuật", "reported", "mệnh đề quan hệ", "relative"],
      reply:
        "📐 **Ngữ pháp trọng tâm Tiếng Anh 8**:\n" +
        "- **Passive Voice**: $S + be + V_3/ed + (by\\ O)$ (Hiện tại: am/is/are; Quá khứ: was/were; Tương lai: will be).\n" +
        "- **Conditionals**: Loại 1 ($If + HTĐ, S + will + V$); Loại 2 ($If + V_2/were, S + would + V$).\n" +
        "- **Relative Clauses**: *who* (người), *which* (vật), *whose* (sở hữu + N); không dùng *that* sau dấu phẩy!\n" +
        "- **Reported Speech**: Lùi 1 thì + đổi đại từ + đổi trạng từ (*now → then, tomorrow → the next day*).",
    },
    {
      keys: ["trọng âm", "stress", "phát âm", "pronunciation", "ngữ âm", "linking"],
      reply:
        "🗣️ **Quy tắc Trọng âm & Phát âm Tiếng Anh 8**:\n" +
        "- Danh từ/Tính từ 2 âm tiết thường nhấn âm 1 (*PEACEful, HARvest*); Động từ 2 âm tiết nhấn âm 2 (*enJOY, preFER*).\n" +
        "- Đuôi **-tion/-sion, -ic** nhấn ngay trước nó (*communiCAtion, ecoNOMic*; ngoại lệ: *POLitics*).\n" +
        "- Đuôi **-ee, -eer, -ese** nhấn chính âm cuối (*volunTEER, engiNEER, VietnamESE*).",
    },
    {
      keys: ["đảo ngữ", "inversion", "collocation", "word form", "hsg", "giả định", "nâng cao"],
      reply:
        "🏆 **Cấu trúc Nâng cao & Luyện thi HSG (Cấp 1–5)**:\n" +
        "- **Đảo ngữ**: *Hardly + had + S + V3 + when + S + V2*; *No sooner + had + S + V3 + than + S + V2*; *Not until ... + did + S + V*.\n" +
        "- **Giả định**: *It's high time + S + V2/ed*; *I would rather you didn't...*; *Wish + S + had + V3* (ước quá khứ).\n" +
        "- **Collocations hay thi**: *make an effort, take measures, raise awareness, pay attention to, pass with flying colours*.",
    },
    {
      keys: ["viết đoạn", "writing", "từ nối", "linking", "sửa lỗi", "email"],
      reply:
        "✍️ **Gợi ý Viết & Sửa lỗi Tiếng Anh 8**:\n" +
        "- Bố cục đoạn văn chuẩn: **Topic Sentence** (ý chính) → **2 Supporting Ideas** (*First, Moreover/In addition*) → **Conclusion** (*Therefore / In conclusion*).\n" +
        "- Lỗi hay gặp: quên chia số ít với *The number of + N + V(ít)*; dùng *will* trong mệnh đề *If / until*; nhầm *suggest + V-ing*.",
    },
  ];

  const CN_RULES = [
    {
      keys: ["hình chiếu", "bản vẽ", "khổ giấy", "a4", "nét đứt", "bản vẽ lắp", "bản vẽ nhà"],
      reply:
        "📐 **Vẽ kĩ thuật (Công nghệ 8 KNTT)**:\n" +
        "- Khổ A4 ($210 \\times 297\\text{ mm}$); $A0 = 2A1 = 4A2 = 8A3 = 16A4$.\n" +
        "- **3 Hình chiếu vuông góc**: Đứng (từ trước), Bằng (từ trên, đặt dưới Đứng), Cạnh (từ trái, đặt phải Đứng).\n" +
        "- **Bản vẽ lắp** có thêm *Bảng kê* chi tiết; **Bản vẽ nhà** gồm mặt bằng, mặt đứng, mặt cắt.",
    },
    {
      keys: ["cơ khí", "thép", "gang", "kim loại màu", "tỉ số truyền", "bánh răng", "truyền động", "tay quay"],
      reply:
        "⚙️ **Cơ khí & Truyền động (Công nghệ 8 KNTT)**:\n" +
        "- Kim loại đen: Thép ($C \\le 2{,}14\\%$, dẻo dai) và Gang ($C > 2{,}14\\%$, giòn). Kim loại màu: Đồng, Nhôm.\n" +
        "- **Tỉ số truyền**: $i = \\frac{n_2}{n_1} = \\frac{D_1}{D_2} = \\frac{Z_1}{Z_2}$. Nếu $Z_1 > Z_2$ thì bánh bị dẫn quay nhanh hơn.\n" +
        "- Cơ cấu *tay quay – con trượt* biến quay tròn thành tịnh tiến.",
    },
    {
      keys: ["an toàn điện", "điện giật", "cảm biến", "mạch điều khiển", "thiết kế kĩ thuật"],
      reply:
        "⚡ **Kĩ thuật điện & Thiết kế kĩ thuật**:\n" +
        "- Cứu người bị điện giật: ngắt ngay cầu dao/aptomat hoặc dùng sào gỗ khô tách dây điện (tuyệt đối không chạm tay trần), sau đó gọi 115.\n" +
        "- Mạch điều khiển: Nguồn → Cảm biến (ánh sáng, nhiệt độ, độ ẩm) → Xử lí → Phụ tải.\n" +
        "- 5 bước thiết kế kĩ thuật: Vấn đề → Giải pháp → Bản vẽ → Chế tạo mẫu → Thử nghiệm & hoàn thiện.",
    },
  ];

  function generatePracticeQuestion(query) {
    const subj = window.Math8State.get().activeSubject;
    /* Môn được tải theo nhu cầu: chỉ tạo câu hỏi cho môn đã mở; nếu hỏi môn chưa mở thì nhắc chọn môn. */
    const avail = (k) => !window.StudyLoader || window.StudyLoader.isLoaded(k);
    const SUBJ_HINT = [["congnghe", /công nghệ|hình chiếu|tỉ số truyền|cảm biến|bản vẽ|kim loại đen/i, "Công nghệ 8"], ["ngoaingu", /tiếng anh|english|grammar|ngữ pháp|trọng âm|từ vựng|hsg|passive|conditional/i, "Tiếng Anh 8"], ["lichsu", /lịch sử|cách mạng|tây sơn|quang trung|triều nguyễn|công xã pa-ri|thế chiến|tư liệu/i, "Lịch sử 8"], ["dialy", /địa lý|địa lí|bản đồ|khí hậu|sông ngòi|mật độ dân số|biểu đồ|feralit/i, "Địa lý 8"], ["sinhhoc", /sinh học|tế bào|xương|tim|phổi|tiêu hóa|thận|phản xạ|hoocmôn|cận thị/i, "Sinh học 8"], ["vatly", /vật lý|vận tốc|áp suất|ác-si-mét|công suất|nhiệt lượng|quán tính|đối lưu/i, "Vật lý 8"], ["hoahoc", /hóa|nguyên tử|mol|nồng độ|axit|bazơ|phương trình hóa học|cân bằng/i, "Hóa học 8"], ["gdcd", /gdcd|công dân|lẽ phải|tài sản|bạo lực|tín ngưỡng|pháp luật|kỹ năng sống/i, "GDCD 8"], ["tinhoc", /tin học|thuật toán|bảng tính|cpu|ram|mật khẩu|lập trình/i, "Tin học 8"], ["van", /văn|thơ|truyện|tác phẩm|tượng hình|câu ghép|dàn ý/i, "Ngữ văn 8"]];
    const notOpen = SUBJ_HINT.find(([k, re]) => !avail(k) && subj !== k && re.test(query));
    if (notOpen) return "📚 Em hãy chọn môn **" + notOpen[2] + "** ở danh sách môn học, rồi hỏi lại để trợ lý tạo câu hỏi cho môn đó.";
    const isCn = avail("congnghe") && (subj === "congnghe" || /công nghệ|hình chiếu|tỉ số truyền|cảm biến|bản vẽ|kim loại đen/i.test(query));
    const isEng = avail("ngoaingu") && (subj === "ngoaingu" || /tiếng anh|english|grammar|ngữ pháp|trọng âm|từ vựng|hsg|passive|conditional/i.test(query));
    const isSu = avail("lichsu") && (subj === "lichsu" || /lịch sử|cách mạng|tây sơn|quang trung|triều nguyễn|công xã pa-ri|thế chiến|tư liệu/i.test(query));
    const isDia = avail("dialy") && (subj === "dialy" || /địa lý|địa lí|bản đồ|khí hậu|sông ngòi|mật độ dân số|biểu đồ|feralit/i.test(query));
    const isSinh = avail("sinhhoc") && (subj === "sinhhoc" || /sinh học|tế bào|xương|tim|phổi|tiêu hóa|thận|phản xạ|hoocmôn|cận thị/i.test(query));
    const isLy = avail("vatly") && (subj === "vatly" || /vật lý|vận tốc|áp suất|ác-si-mét|công suất|nhiệt lượng|quán tính|đối lưu/i.test(query));
    const isHoa = avail("hoahoc") && (subj === "hoahoc" || /hóa|nguyên tử|mol|nồng độ|axit|bazơ|phương trình hóa học|cân bằng/i.test(query));
    if (isCn) {
      const pool = window.Math8State.getCnContent().exercises;
      const item = pool[Math.floor(Math.random() * pool.length)];
      return (
        `🛠️ **Câu hỏi Công nghệ 8 (KNTT – ${item.level})**:\n\n` +
        `${item.question}\n\n` +
        `💡 *Gợi ý*: ${item.hints && item.hints[0] ? item.hints[0] : "Xác định chủ đề và quy chuẩn kĩ thuật."}\n` +
        `✅ *Đáp án / Lời giải*: ${item.solution}`
      );
    }
    if (isEng) {
      const ec = window.Math8State.getEngContent();
      const useHsg = /nâng cao|hsg|khó|cấp/i.test(query);
      const pool = useHsg ? ec.advanced.exercises : ec.exercises;
      const item = pool[Math.floor(Math.random() * pool.length)];
      return (
        `🇬🇧 **Câu hỏi Tiếng Anh 8 ${useHsg ? "(Nâng cao HSG)" : ""}**:\n\n` +
        `${item.question}\n\n` +
        `💡 *Gợi ý*: ${item.hints && item.hints[0] ? item.hints[0] : (item.techNote || "Xác định cấu trúc ngữ pháp và ngữ cảnh câu.")}\n` +
        `✅ *Đáp án / Lời giải*: ${item.solution}`
      );
    }
    if (isSu) {
      const pool = window.Math8State.getSuContent().exercises;
      const item = pool[Math.floor(Math.random() * pool.length)];
      return (
        `🏺 **Câu hỏi Lịch sử 8 gợi ý (${item.level} – ${item.type})**:\n\n` +
        `${item.question}\n\n` +
        `💡 *Gợi ý*: ${item.hints && item.hints[0] ? item.hints[0] : "Xác định mốc thời gian, sự kiện và mối liên hệ nhân – quả."}\n` +
        `✅ *Đáp án / Lời giải*: ${item.solution}`
      );
    }
    if (isDia) {
      const pool = window.Math8State.getDiaContent().exercises;
      const item = pool[Math.floor(Math.random() * pool.length)];
      return (
        `🗺️ **Câu hỏi Địa lý 8 gợi ý (${item.level} – ${item.type})**:\n\n` +
        `${item.question}\n\n` +
        `💡 *Gợi ý*: ${item.hints && item.hints[0] ? item.hints[0] : "Xác định yêu cầu, đọc bản đồ/số liệu và liên hệ tự nhiên – kinh tế."}\n` +
        `✅ *Đáp án / Lời giải*: ${item.solution}`
      );
    }
    if (isSinh) {
      const pool = window.Math8State.getSinhContent().exercises;
      const item = pool[Math.floor(Math.random() * pool.length)];
      return (
        `🧬 **Câu hỏi Sinh học 8 gợi ý (${item.level} – ${item.type})**:\n\n` +
        `${item.question}\n\n` +
        `💡 *Gợi ý*: ${item.hints && item.hints[0] ? item.hints[0] : "Xác định cơ quan, nhớ chức năng và mối liên hệ giữa các hệ cơ quan."}\n` +
        `✅ *Đáp án / Lời giải*: ${item.solution}`
      );
    }
    if (isLy) {
      const pool = window.Math8State.getLyContent().exercises;
      const item = pool[Math.floor(Math.random() * pool.length)];
      return (
        `🧲 **Câu hỏi Vật Lý 8 gợi ý (${item.level})**:\n\n` +
        `${item.question}\n\n` +
        `💡 *Gợi ý*: ${item.hints && item.hints[0] ? item.hints[0] : "Xác định các đại lượng đã cho, đổi về đơn vị chuẩn (m, s, kg, N, Pa, J) rồi áp dụng công thức vật lý."}\n` +
        `✅ *Đáp án*: **${item.answer}**`
      );
    }
    if (isHoa) {
      const hc = window.Math8State.getHoaContent();
      const ex = hc.exercises[Math.floor(Math.random() * hc.exercises.length)];
      return `<strong>⚗️ Câu hỏi Hóa học 8 (${ex.level} – ${ex.type}):</strong><br/>
      ${ex.question}<br/><br/>
      💡 <em>Gợi ý bước 1:</em> ${ex.hints[0]}`;
    }

    const isGdcd = avail("gdcd") && (subj === "gdcd" || /gdcd|công dân|lẽ phải|tài sản|bạo lực|tín ngưỡng|pháp luật|kỹ năng sống/i.test(query));
    if (isGdcd) {
      const gc = window.Math8State.getGdcdContent();
      const ex = gc.exercises[Math.floor(Math.random() * gc.exercises.length)];
      return `<strong>⚖️ Câu hỏi GDCD 8 (${ex.level} – ${ex.type}):</strong><br/>
      ${ex.question}<br/><br/>
      💡 <em>Gợi ý bước 1:</em> ${ex.hints[0]}`;
    }

    const isTin = avail("tinhoc") && (subj === "tinhoc" || /tin học|thuật toán|bảng tính|cpu|ram|mật khẩu|lập trình/i.test(query));
    if (isTin) {
      const tc = window.Math8State.getTinContent();
      const ex = tc.exercises[Math.floor(Math.random() * tc.exercises.length)];
      return `<strong>💻 Câu hỏi Tin học 8 (${ex.level} – ${ex.type}):</strong><br/>
      ${ex.question}<br/><br/>
      💡 <em>Gợi ý bước 1:</em> ${ex.hints[0]}`;
    }

    const isVan = avail("van") && (subj === "van" || /văn|thơ|truyện|tác phẩm|tượng hình|câu ghép|dàn ý/i.test(query));

    if (isVan) {
      const vc = window.Math8State.getVanContent();
      const ex = vc.exercises[Math.floor(Math.random() * vc.exercises.length)];
      return `<strong>📖 Câu hỏi Ngữ văn 8 (${ex.level} – ${ex.type}):</strong><br/>
      ${ex.question}<br/><br/>
      💡 <em>Gợi ý bước 1:</em> ${ex.hints[0]}`;
    }

    const content = window.Math8State.getContent();
    if (/nâng cao|hsg|khó|giỏi/i.test(query)) {
      const probs = content.advanced.problems;
      const p = probs[Math.floor(Math.random() * probs.length)];
      return `<strong>🎯 Câu hỏi Toán nâng cao (Cấp ${p.level}):</strong><br/>
      ${p.question}<br/><br/>
      💡 <em>Gợi ý hướng làm:</em> ${p.hint}`;
    }
    const exs = content.exercises;
    const ex = exs[Math.floor(Math.random() * exs.length)];
    return `<strong>✍️ Câu hỏi Toán 8 (${ex.level}):</strong><br/>
    ${ex.question}<br/><br/>
    💡 <em>Gợi ý bước 1:</em> ${ex.hints[0]}`;
  }

  function getReply(userText) {
    const q = userText.trim().toLowerCase();
    if (!q) return "Bạn hãy nhập câu hỏi hoặc từ khóa Toán 8 / Ngữ văn 8 nhé!";

    if (/tạo|câu hỏi|bài tập|luyện thêm/i.test(q)) {
      return generatePracticeQuestion(q);
    }

    for (const rule of [...CN_RULES, ...ENG_RULES, ...SU_RULES, ...DIA_RULES, ...SINH_RULES, ...LY_RULES, ...HOA_RULES, ...GDCD_RULES, ...TIN_RULES, ...VAN_RULES, ...MATH_RULES]) {
      if (rule.keys.some((k) => q.includes(k))) {
        return rule.reply;
      }
    }

    return `Mình đã nhận câu hỏi: <em>"${window.Math8Utils.escapeHtml(userText)}"</em>.<br/>
    Bạn có thể hỏi mình về:<br/>
    • <strong>Ngữ văn 8:</strong> phân tích nhân vật (Lão Hạc, Chị Dậu, Bé Hồng), từ tượng hình/tượng thanh, nói quá/nói giảm, cách lập dàn ý, sửa lỗi câu.<br/>
    • <strong>Toán 8:</strong> 7 hằng đẳng thức, phân thức, Ta-lét, điểm rơi Cauchy, PT nghiệm nguyên.<br/>
    • Hoặc gõ <em>"Tạo câu hỏi luyện tập"</em> để mình ra đề theo môn đang học!`;
  }

  function updateQuickPrompts(subject) {
    const box = document.getElementById("assistant-quick-prompts");
    if (!box) return;
    const prompts = subject === "congnghe"
      ? [
          ["3 Hình chiếu vuông góc", "Giải thích vị trí hình chiếu đứng, bằng, cạnh"],
          ["Tỉ số truyền cơ khí", "Công thức tính tỉ số truyền i và tốc độ bánh bị dẫn"],
          ["An toàn điện & Cảm biến", "Cách sơ cứu điện giật và sơ đồ mạch điều khiển cảm biến"],
          ["5 bước thiết kế KT", "Nêu 5 bước trong quy trình thiết kế kĩ thuật"],
          ["Tạo câu hỏi Công nghệ", "Cho tôi một câu hỏi luyện tập Công nghệ 8"],
        ]
      : subject === "ngoaingu"
      ? [
          ["Bị động & Điều kiện", "Giải thích câu bị động, điều kiện loại 1–2 và mệnh đề quan hệ"],
          ["Quy tắc trọng âm", "Tổng hợp quy tắc trọng âm Tiếng Anh 8 (-tion, -ic, -eer)"],
          ["Cấu trúc HSG nâng cao", "Tổng hợp đảo ngữ, giả định và collocations thi HSG"],
          ["Gợi ý viết & sửa lỗi", "Cách viết đoạn văn tiếng Anh và lỗi hay gặp"],
          ["Tạo câu hỏi Tiếng Anh", "Cho tôi một câu hỏi luyện tập Tiếng Anh 8 nâng cao HSG"],
        ]
      : subject === "lichsu"
      ? [
          ["CM tư sản Anh & Pháp", "So sánh Cách mạng tư sản Anh 1642 và Pháp 1789"],
          ["Phong trào Tây Sơn", "Nêu các chiến công lớn của Quang Trung – Tây Sơn"],
          ["Triều Nguyễn 1802–1858", "Đánh giá mặt tích cực và hạn chế của triều Nguyễn"],
          ["Đọc tư liệu lịch sử", "Cách phân biệt sự thật lịch sử và quan điểm cá nhân"],
          ["Tạo câu hỏi Lịch sử", "Cho tôi một câu hỏi luyện tập Lịch sử 8"],
        ]
      : subject === "dialy"
      ? [
          ["Vị trí & Địa hình", "Nêu 4 điểm cực và đặc điểm địa hình Việt Nam"],
          ["Khí hậu & Gió mùa", "Phân biệt gió mùa Đông Bắc và gió mùa Tây Nam"],
          ["Chọn biểu đồ chuẩn", "Khi nào dùng biểu đồ tròn, cột, đường, miền?"],
          ["Tính mật độ dân số", "Công thức tính mật độ dân số và chuyển dịch cơ cấu GDP"],
          ["Tạo câu hỏi Địa lý", "Cho tôi một câu hỏi luyện tập Địa lý 8"],
        ]
      : subject === "sinhhoc"
      ? [
          ["Tế bào & Vận động", "Giải thích 4 cấp độ tổ chức cơ thể và nguyên nhân mỏi cơ"],
          ["Tim & Tuần hoàn", "Phân biệt vòng tuần hoàn nhỏ và vòng tuần hoàn lớn"],
          ["Hô hấp & Tiêu hóa", "Trình bày cơ chế trao đổi khí ở phổi và hấp thụ ở ruột non"],
          ["Thần kinh & Nội tiết", "Giải thích cung phản xạ 5 khâu và vai trò Insulin"],
          ["Tạo câu hỏi Sinh học", "Cho tôi một câu hỏi luyện tập Sinh học 8"],
        ]
      : subject === "vatly"
      ? [
          ["Vận tốc & Quán tính", "Giải thích công thức vận tốc trung bình và quán tính"],
          ["Áp suất & Ác-si-mét", "Phân biệt áp suất chất lỏng và lực đẩy Ác-si-mét"],
          ["Công & Công suất", "Công thức tính công cơ học, công suất và định luật về công"],
          ["Nhiệt lượng & Truyền nhiệt", "Phân biệt dẫn nhiệt, đối lưu, bức xạ nhiệt và công thức Q = m.c.Δt"],
          ["Tạo câu hỏi Vật lý", "Cho tôi một câu hỏi luyện tập Vật lý 8"],
        ]
      : subject === "hoahoc"
      ? [
          ["Quy tắc hóa trị", "Giải thích quy tắc hóa trị và cách lập CTHH"],
          ["Cân bằng PTHH", "Hướng dẫn cách cân bằng phương trình hóa học nhanh"],
          ["Mol & Nồng độ", "Tổng hợp công thức tính mol, C% và CM"],
          ["Axit, Bazơ & pH", "Phân biệt axit, bazơ, muối và màu quỳ tím"],
          ["Tạo câu hỏi Hóa", "Tạo cho em 1 câu hỏi luyện tập Hóa học 8"]
        ]
      : subject === "gdcd"
      ? [
          ["Quyền sở hữu tài sản", "Giải thích 3 quyền trong quyền sở hữu tài sản"],
          ["Phòng chống bạo lực", "Cách ứng phó khi gặp bạo lực học đường và số 111"],
          ["Pháp luật & Kỷ luật", "Phân biệt pháp luật và kỷ luật"],
          ["Giải quyết xung đột", "Các bước giải quyết xung đột hòa bình với bạn bè"],
          ["Tạo câu hỏi GDCD", "Tạo cho em 1 câu hỏi tình huống GDCD"]
        ]
      : subject === "tinhoc"
      ? [
          ["CPU & RAM", "Phân biệt CPU, RAM và ổ cứng SSD"],
          ["Thuật toán", "Giải thích 3 cấu trúc điều khiển và cách sửa lỗi vòng lặp"],
          ["Bảng tính", "Hướng dẫn dùng hàm SUM, AVERAGE và chọn biểu đồ"],
          ["An toàn số", "Cách đặt mật khẩu mạnh và nhận diện lừa đảo"],
          ["Tạo câu hỏi Tin", "Tạo cho em 1 câu hỏi luyện tập Tin học"]
        ]
      : subject === "van"
      ? [
          ["Phân tích nhân vật", "Hướng dẫn cách phân tích nhân vật Lão Hạc"],
          ["Từ tượng hình/thanh", "Giải thích từ tượng hình và từ tượng thanh"],
          ["Lập dàn ý", "Gợi ý cách lập dàn ý bài văn nghị luận"],
          ["Sửa lỗi câu", "Cách sửa lỗi câu thiếu chủ ngữ"],
          ["Tạo câu hỏi Văn", "Tạo cho em 1 câu hỏi luyện tập Ngữ văn"]
        ]
      : [
          ["7 hằng đẳng thức", "Giải thích 7 hằng đẳng thức đáng nhớ"],
          ["Định lí Ta-lét", "Định lí Ta-lét là gì và điều kiện áp dụng?"],
          ["Điểm rơi Cauchy", "Gợi ý kỹ thuật chọn điểm rơi BĐT Cauchy"],
          ["PT nghiệm nguyên", "Cách giải phương trình nghiệm nguyên"],
          ["Tạo câu hỏi Toán", "Tạo cho em 1 câu hỏi luyện tập nâng cao"]
        ];
    box.innerHTML = prompts.map(([label, full]) => `<button class="prompt-chip" data-prompt="${full}">${label}</button>`).join("");
    box.querySelectorAll(".prompt-chip").forEach((chip) => {
      chip.onclick = () => window.Math8Assistant.ask(chip.dataset.prompt);
    });
  }

  let appendFn = null;

  function initAssistant() {
    const drawer = document.getElementById("assistant-drawer");
    const toggleBtn = document.getElementById("assistant-toggle-btn");
    const closeBtn = document.getElementById("assistant-close-btn");
    const form = document.getElementById("assistant-form");
    const input = document.getElementById("assistant-input");
    const messages = document.getElementById("assistant-messages");

    /* Câu trả lời dùng **đậm** và xuống dòng "\n" kiểu Markdown → chuyển sang HTML để hiển thị đúng. */
    function formatReply(text) {
      return String(text == null ? "" : text)
        .replace(/\*\*([^*\n]+)\*\*/g, "<strong>$1</strong>")
        .replace(/\n/g, "<br>");
    }

    function appendMsg(html, isUser) {
      const div = document.createElement("div");
      div.className = `msg-bubble ${isUser ? "msg-user" : "msg-bot"}`;
      div.innerHTML = html;
      messages.appendChild(div);
      messages.scrollTop = messages.scrollHeight;
      if (!isUser) window.Math8Utils.renderMath(div);
    }

    appendFn = function (text) {
      if (!text.trim()) return;
      appendMsg(window.Math8Utils.escapeHtml(text), true);
      const reply = getReply(text);
      setTimeout(() => appendMsg(formatReply(reply), false), 140);
    };

    appendMsg("Xin chào! Mình là <strong>Trợ lý Học tập Lớp 8</strong>. Mình hỗ trợ cả <strong>Toán 8</strong> và <strong>Ngữ văn 8</strong> (giải thích khái niệm, gợi ý dàn ý, sửa lỗi câu, ra câu hỏi thêm)!", false);

    toggleBtn.onclick = () => {
      drawer.classList.toggle("open");
      drawer.setAttribute("aria-hidden", String(!drawer.classList.contains("open")));
    };
    closeBtn.onclick = () => {
      drawer.classList.remove("open");
      drawer.setAttribute("aria-hidden", "true");
    };
    form.onsubmit = (e) => {
      e.preventDefault();
      appendFn(input.value);
      input.value = "";
    };

    updateQuickPrompts(window.Math8State.get().activeSubject || "toan");
  }

  window.Math8Assistant = {
    init: initAssistant,
    updateQuickPrompts,
    ask: (t) => appendFn && appendFn(t)
  };
})();
