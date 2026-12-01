window.TIN8_DATA = window.TIN8_DATA || {};

window.TIN8_DATA.curriculum = [
  {
    id: "t-ch1",
    week: "Tuần 1 – 4",
    title: "Chương 1: Máy tính, Mạng & Lưu trữ thông tin",
    topicKey: "may-tinh",
    description: "Phần cứng, phần mềm, hệ điều hành, mạng máy tính, Internet và cách tổ chức lưu trữ, đánh giá thông tin.",
    lessons: [
      {
        id: "t-ch1-b1",
        title: "Bài 1: Phần cứng, Phần mềm & Hệ điều hành",
        objectives: [
          "Phân biệt được thiết bị phần cứng (CPU, RAM, ổ cứng, thiết bị vào/ra) và phần mềm (hệ thống, ứng dụng).",
          "Hiểu vai trò của Hệ điều hành trong việc điều phối tài nguyên và giao tiếp giữa người dùng với máy tính."
        ],
        coreKnowledge: [
          "<strong>Phần cứng:</strong> Các bộ phận vật lý nhìn thấy được: CPU (bộ xử lý trung tâm), RAM (bộ nhớ trong tạm thời, mất dữ liệu khi tắt máy), SSD/HDD (bộ nhớ ngoài lưu lâu dài), thiết bị vào (bàn phím, chuột) và ra (màn hình, loa).",
          "<strong>Phần mềm hệ thống:</strong> Hệ điều hành (Windows, macOS, Linux, Android, iOS) quản lý phần cứng và chạy các phần mềm khác.",
          "<strong>Phần mềm ứng dụng:</strong> Phục vụ công việc cụ thể (soạn thảo Word, bảng tính Excel, trình duyệt web)."
        ],
        svgDiagram: `<svg viewBox="0 0 420 130" width="400" height="125" xmlns="http://www.w3.org/2000/svg">
          <rect x="15" y="35" width="90" height="60" rx="8" fill="#cffafe" stroke="#0891b2" stroke-width="2"/>
          <text x="60" y="69" text-anchor="middle" font-size="12" font-weight="bold">Thiết bị vào</text>
          <rect x="145" y="20" width="130" height="90" rx="10" fill="#dbeafe" stroke="#2563eb" stroke-width="2"/>
          <text x="210" y="55" text-anchor="middle" font-size="13" font-weight="bold">CPU &amp; RAM</text>
          <text x="210" y="78" text-anchor="middle" font-size="11" fill="#1e3a8a">(Xử lý thông tin)</text>
          <rect x="315" y="35" width="90" height="60" rx="8" fill="#dcfce7" stroke="#16a34a" stroke-width="2"/>
          <text x="360" y="69" text-anchor="middle" font-size="12" font-weight="bold">Thiết bị ra</text>
          <line x1="105" y1="65" x2="145" y2="65" stroke="#334155" stroke-width="2"/>
          <line x1="275" y1="65" x2="315" y2="65" stroke="#334155" stroke-width="2"/>
        </svg>`,
        realLifeSteps: [
          "Ví dụ: Khi bạn mở bài tập trên trình duyệt, CPU đọc dữ liệu từ ổ cứng SSD đưa lên RAM để xử lý nhanh, rồi hiển thị kết quả lên màn hình.",
          "Thao tác mẫu kiểm tra cấu hình máy (Windows): Nhấn tổ hợp Ctrl + Shift + Esc mở Task Manager → chọn thẻ Performance để xem CPU, Memory (RAM), Disk."
        ],
        safetyNote: "Không tự ý tháo lắp linh kiện khi máy đang cắm điện; không tải phần mềm bẻ khóa (crack) vì dễ chứa mã độc làm hỏng hệ điều hành.",
        simpleExplain: "Hãy tưởng tượng máy tính như một đầu bếp: CPU là bộ não đầu bếp, RAM là mặt bàn bếp đang bày nguyên liệu làm ngay, còn Ổ cứng là tủ lạnh cất đồ dùng lâu dài!",
        advancedAnalysis: "Tốc độ máy tính phụ thuộc đồng bộ vào xung nhịp CPU, dung lượng/tốc độ RAM và băng thông đọc ghi của ổ SSD (chuẩn NVMe nhanh hơn HDD cơ học nhiều lần).",
        quickCheck: {
          question: "Bộ phận nào mất hết dữ liệu đang làm việc nếu đột ngột bị mất điện (khi chưa kịp lưu)?",
          options: ["RAM (Bộ nhớ trong)", "Ổ cứng SSD/HDD", "USB", "Thẻ nhớ"],
          answerIndex: 0,
          explain: "RAM là bộ nhớ khả biến, chỉ lưu dữ liệu tạm thời khi có điện; ổ cứng SSD/HDD, USB lưu trữ lâu dài."
        }
      },
      {
        id: "t-ch1-b2",
        title: "Bài 2: Mạng máy tính, Internet & Tổ chức lưu trữ, đánh giá thông tin",
        objectives: [
          "Hiểu khái niệm mạng máy tính (LAN, WAN, Internet), vai trò của Router, Switch và gói tin.",
          "Biết cách tổ chức cây thư mục khoa học, tìm kiếm nâng cao và đánh giá độ tin cậy của nguồn tin."
        ],
        coreKnowledge: [
          "<strong>Mạng máy tính:</strong> Tập hợp các máy tính và thiết bị kết nối với nhau để chia sẻ dữ liệu và tài nguyên (máy in, Internet).",
          "<strong>Internet:</strong> Mạng toàn cầu kết nối hàng tỷ thiết bị, truyền dữ liệu bằng cách chia nhỏ thành các <em>gói tin (packet)</em>.",
          "<strong>Đánh giá thông tin:</strong> Kiểm tra nguồn gốc (trang chính thống .gov, .edu, báo uy tín), ngày đăng, tác giả và đối chiếu nhiều nguồn."
        ],
        svgDiagram: `<svg viewBox="0 0 420 115" width="400" height="110" xmlns="http://www.w3.org/2000/svg">
          <rect x="20" y="30" width="80" height="50" rx="8" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/>
          <text x="60" y="59" text-anchor="middle" font-size="12" font-weight="bold">Máy gửi</text>
          <circle cx="210" cy="55" r="26" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>
          <text x="210" y="59" text-anchor="middle" font-size="11" font-weight="bold">Router</text>
          <rect x="320" y="30" width="80" height="50" rx="8" fill="#dcfce7" stroke="#16a34a" stroke-width="2"/>
          <text x="360" y="59" text-anchor="middle" font-size="12" font-weight="bold">Máy nhận</text>
          <line x1="100" y1="55" x2="184" y2="55" stroke="#0891b2" stroke-width="2" stroke-dasharray="5"/>
          <line x1="236" y1="55" x2="320" y2="55" stroke="#0891b2" stroke-width="2" stroke-dasharray="5"/>
        </svg>`,
        realLifeSteps: [
          "Tìm kiếm chính xác trên Google: Đặt cụm từ cần tìm trong dấu ngoặc kép (vd: \"định lí Ta-lét lớp 8\") hoặc dùng site:edu.vn để lọc trang giáo dục.",
          "Tổ chức thư mục: Tạo cấu trúc Lop8 → Toan / NguVan / TinHoc → BaiTap / DeThi để tìm lại trong 3 giây."
        ],
        safetyNote: "Không kết nối Wi-Fi công cộng không mật khẩu để đăng nhập tài khoản ngân hàng hoặc tài khoản quan trọng; luôn kiểm tra giao thức HTTPS (ổ khóa).",
        simpleExplain: "Gửi tin nhắn qua Internet giống như gửi bưu phẩm: tin nhắn được chia thành nhiều gói nhỏ, Router là người chỉ đường giúp gói tin đi đúng địa chỉ nhà người nhận.",
        advancedAnalysis: "Trong mô hình TCP/IP, mỗi thiết bị có địa chỉ IP riêng để định danh và định tuyến gói tin qua nhiều nút mạng trung gian.",
        quickCheck: {
          question: "Khi tìm kiếm trên Google, để tìm chính xác một cụm từ nguyên văn, ta đặt cụm từ đó trong dấu nào?",
          options: ["Dấu ngoặc kép \"...\"", "Dấu ngoặc đơn (...)", "Dấu chấm than !", "Dấu hoa thị *"],
          answerIndex: 0,
          explain: "Dấu ngoặc kép \"...\" buộc công cụ tìm kiếm chỉ trả về kết quả chứa đúng nguyên văn cụm từ đó."
        }
      }
    ]
  },
  {
    id: "t-ch2",
    week: "Tuần 5 – 9",
    title: "Chương 2: Đạo đức, Pháp luật & An toàn Kỹ năng số",
    topicKey: "an-toan",
    description: "Đạo đức số, bản quyền, bảo mật tài khoản, phòng chống lừa đảo, sao lưu dữ liệu và sử dụng AI có trách nhiệm.",
    lessons: [
      {
        id: "t-ch2-b1",
        title: "Bài 3: Đạo đức số, Bản quyền & Sử dụng AI có trách nhiệm",
        objectives: [
          "Hiểu quy tắc ứng xử văn minh trên mạng, tôn trọng bản quyền tác giả và quyền riêng tư.",
          "Biết cách sử dụng công cụ AI hỗ trợ học tập một cách trung thực, có kiểm chứng."
        ],
        coreKnowledge: [
          "<strong>Văn hóa số:</strong> Không bắt nạt qua mạng (cyberbullying), không phát tán tin giả, tôn trọng sự khác biệt.",
          "<strong>Bản quyền:</strong> Khi trích dẫn bài viết, hình ảnh, nhạc của người khác phải ghi rõ nguồn hoặc xin phép.",
          "<strong>AI có trách nhiệm:</strong> Dùng AI để gợi ý, giải thích kiến thức, kiểm tra lỗi; KHÔNG chép nguyên văn bài làm của AI để nộp thành bài của mình và luôn kiểm chứng thông tin AI tạo ra."
        ],
        svgDiagram: `<svg viewBox="0 0 400 100" width="380" height="95" xmlns="http://www.w3.org/2000/svg">
          <rect x="20" y="20" width="110" height="55" rx="8" fill="#dbeafe" stroke="#2563eb"/>
          <text x="75" y="52" text-anchor="middle" font-size="12" font-weight="bold">Tôn trọng</text>
          <rect x="145" y="20" width="110" height="55" rx="8" fill="#dcfce7" stroke="#16a34a"/>
          <text x="200" y="52" text-anchor="middle" font-size="12" font-weight="bold">Trung thực</text>
          <rect x="270" y="20" width="110" height="55" rx="8" fill="#fef3c7" stroke="#d97706"/>
          <text x="325" y="52" text-anchor="middle" font-size="12" font-weight="bold">Kiểm chứng</text>
        </svg>`,
        realLifeSteps: [
          "Khi làm bài thuyết trình: Tìm ảnh miễn phí bản quyền (hoặc ghi rõ 'Nguồn ảnh: ...' dưới chân trang slide).",
          "Khi dùng AI giải bài: Yêu cầu AI giải thích từng bước rồi tự trình bày lại theo hiểu biết của mình."
        ],
        safetyNote: "Tuyệt đối không chia sẻ thông tin cá nhân nhạy cảm (số CCCD, địa chỉ nhà, mật khẩu, ảnh riêng tư) lên mạng xã hội hoặc công cụ AI công cộng.",
        simpleExplain: "Trên mạng cũng như ngoài đời: lịch sự, không lấy đồ của người khác mà không xin phép (bản quyền), và nhờ AI làm gia sư chứ không nhờ làm bài hộ!",
        advancedAnalysis: "AI tạo sinh có thể gặp hiện tượng 'ảo giác' (tạo thông tin sai nhưng nghe rất thuyết phục), vì vậy kỹ năng đối chiếu nguồn chính thống là bắt buộc.",
        quickCheck: {
          question: "Hành vi nào sau đây thể hiện việc sử dụng AI có trách nhiệm trong học tập?",
          options: [
            "Nhờ AI giải thích khái niệm khó hiểu, kiểm chứng lại kiến thức rồi tự viết bài",
            "Nhờ AI viết hộ toàn bộ bài văn rồi nộp nguyên văn",
            "Nhập mật khẩu tài khoản cá nhân vào khung chat AI",
            "Dùng AI tạo tin đồn sai sự thật về bạn cùng lớp"
          ],
          answerIndex: 0,
          explain: "Dùng AI như công cụ hỗ trợ tư duy và luôn kiểm chứng là cách sử dụng AI đúng đắn."
        }
      },
      {
        id: "t-ch2-b2",
        title: "Bài 4: Bảo mật tài khoản, Chống lừa đảo & Sao lưu dữ liệu",
        objectives: [
          "Biết tạo mật khẩu mạnh, bật xác thực 2 yếu tố (2FA) và nhận diện chiêu trò lừa đảo (phishing).",
          "Thực hiện sao lưu dữ liệu theo nguyên tắc an toàn (3-2-1 hoặc lưu đám mây + ổ cứng)."
        ],
        coreKnowledge: [
          "<strong>Mật khẩu mạnh:</strong> Dài ít nhất 8–12 ký tự, kết hợp chữ hoa, chữ thường, số và ký tự đặc biệt; không dùng ngày sinh hay '123456'.",
          "<strong>Nhận diện lừa đảo (Phishing):</strong> Đường link lạ giả mạo tên miền (vd: <em>faceb00k-login.com</em>), tin nhắn trúng thưởng, yêu cầu cung cấp mã OTP.",
          "<strong>Sao lưu (Backup):</strong> Lưu dự phòng tài liệu quan trọng lên ổ đĩa khác hoặc dịch vụ đám mây (Google Drive, OneDrive)."
        ],
        svgDiagram: `<svg viewBox="0 0 380 100" width="360" height="95" xmlns="http://www.w3.org/2000/svg">
          <rect x="30" y="20" width="140" height="55" rx="8" fill="#fee2e2" stroke="#dc2626"/>
          <text x="100" y="52" text-anchor="middle" font-size="12" font-weight="bold">Link lạ / Xin OTP ⚠️</text>
          <rect x="210" y="20" width="140" height="55" rx="8" fill="#dcfce7" stroke="#16a34a"/>
          <text x="280" y="52" text-anchor="middle" font-size="12" font-weight="bold">Mật khẩu mạnh + 2FA 🔒</text>
        </svg>`,
        realLifeSteps: [
          "Đặt mật khẩu theo câu ghi nhớ: Ví dụ 'ToiThichHocTin8!' vừa dễ nhớ vừa có đủ hoa, thường, số, ký tự đặc biệt.",
          "Mỗi tuần đồng bộ thư mục bài tập lên Google Drive hoặc copy ra USB dự phòng."
        ],
        safetyNote: "Mã OTP là khóa riêng tư tuyệt đối — ngân hàng, nhà trường hay công an KHÔNG BAO GIỜ gọi điện hỏi mã OTP hoặc mật khẩu của bạn.",
        simpleExplain: "Mật khẩu yếu giống như khóa cửa bằng dây chun; còn bật xác thực 2 bước (2FA) giống như có thêm ổ khóa vân tay, kẻ xấu biết mật khẩu cũng không vào được!",
        advancedAnalysis: "Kỹ thuật Social Engineering (tấn công phi kỹ thuật) lợi dụng tâm lý sợ hãi hoặc ham lợi của nạn nhân để dụ bấm vào link giả mạo.",
        quickCheck: {
          question: "Mật khẩu nào dưới đây an toàn nhất?",
          options: ["HocTin8@2026!", "12345678", "nguyenvanan", "01012012"],
          answerIndex: 0,
          explain: "'HocTin8@2026!' có độ dài tốt, kết hợp chữ hoa, chữ thường, chữ số và ký tự đặc biệt."
        }
      }
    ]
  },
  {
    id: "t-ch3",
    week: "Tuần 10 – 18",
    title: "Chương 3: Ứng dụng Tin học (Soạn thảo, Bảng tính, Trình chiếu & Đồ họa)",
    topicKey: "ung-dung",
    description: "Soạn thảo văn bản nâng cao, sử dụng công thức & hàm trong Bảng tính, tạo biểu đồ, trình chiếu và đồ họa đa phương tiện.",
    lessons: [
      {
        id: "t-ch3-b1",
        title: "Bài 5: Bảng tính điện tử – Công thức, Hàm & Biểu đồ",
        objectives: [
          "Sử dụng thành thạo địa chỉ ô, địa chỉ tuyệt đối (<code>$A$1</code>) và các hàm SUM, AVERAGE, MAX, MIN, IF.",
          "Biết chọn loại biểu đồ phù hợp (cột, đường, tròn) để trực quan hóa dữ liệu."
        ],
        coreKnowledge: [
          "Mọi công thức/hàm trong bảng tính đều bắt đầu bằng dấu bằng <strong>=</strong>.",
          "<strong>Các hàm cơ bản:</strong> <code>=SUM(A1:A5)</code> (tổng), <code>=AVERAGE(A1:A5)</code> (trung bình), <code>=MAX(...)</code> (lớn nhất), <code>=MIN(...)</code> (nhỏ nhất), <code>=IF(điều_kiện, đúng, sai)</code>.",
          "<strong>Chọn biểu đồ:</strong> Biểu đồ cột (so sánh độ lớn), biểu đồ đường (xu hướng theo thời gian), biểu đồ tròn (tỉ lệ phần trăm)."
        ],
        svgDiagram: `<svg viewBox="0 0 380 110" width="360" height="105" xmlns="http://www.w3.org/2000/svg">
          <rect x="20" y="15" width="160" height="80" fill="#f8fafc" stroke="#64748b"/>
          <line x1="20" y1="40" x2="180" y2="40" stroke="#64748b"/>
          <line x1="90" y1="15" x2="90" y2="95" stroke="#64748b"/>
          <text x="55" y="32" text-anchor="middle" font-size="11" font-weight="bold">Môn</text>
          <text x="135" y="32" text-anchor="middle" font-size="11" font-weight="bold">Điểm</text>
          <text x="55" y="60" text-anchor="middle" font-size="11">Toán</text>
          <text x="135" y="60" text-anchor="middle" font-size="11">9.0</text>
          <text x="55" y="84" text-anchor="middle" font-size="11">Tin</text>
          <text x="135" y="84" text-anchor="middle" font-size="11">9.5</text>
          <rect x="220" y="45" width="30" height="50" fill="#0891b2"/>
          <rect x="270" y="30" width="30" height="65" fill="#2563eb"/>
          <line x1="205" y1="95" x2="340" y2="95" stroke="#334155" stroke-width="2"/>
        </svg>`,
        realLifeSteps: [
          "Tính điểm trung bình học kỳ: Nhập <code>=AVERAGE(B2:B6)</code> thay vì cộng tay từng ô.",
          "Xếp loại tự động: <code>=IF(C2>=8, \"Giỏi\", \"Khá/Đạt\")</code>."
        ],
        safetyNote: "Khi chia sẻ file bảng tính chứa điểm số hoặc danh sách lớp, cần đặt quyền 'Chỉ xem' (View only) để tránh người khác sửa nhầm công thức.",
        simpleExplain: "Bảng tính giống như máy tính bỏ túi siêu thông minh: chỉ cần gõ dấu '=' rồi viết tên hàm như SUM hay AVERAGE, bảng tính sẽ tự tính lại mỗi khi bạn sửa số!",
        advancedAnalysis: "Phân biệt địa chỉ tương đối (A1 – thay đổi khi sao chép công thức) và địa chỉ tuyệt đối (<code>$A$1</code> – cố định dòng và cột khi sao chép).",
        quickCheck: {
          question: "Công thức nào tính giá trị trung bình các ô từ B2 đến B6 trong bảng tính?",
          options: ["=AVERAGE(B2:B6)", "=SUM(B2:B6)", "AVERAGE(B2:B6)", "=MAX(B2:B6)"],
          answerIndex: 0,
          explain: "Công thức bắt đầu bằng dấu '=' và dùng hàm AVERAGE."
        }
      },
      {
        id: "t-ch3-b2",
        title: "Bài 6: Soạn thảo văn bản, Trình chiếu & Đồ họa đa phương tiện",
        objectives: [
          "Biết định dạng văn bản chuẩn, chèn bảng biểu, hình ảnh và đánh số trang.",
          "Nắm nguyên tắc thiết kế slide trình chiếu và chỉnh sửa hình ảnh/đồ họa cơ bản."
        ],
        coreKnowledge: [
          "<strong>Soạn thảo văn bản:</strong> Căn lề đều (Justify) cho đoạn văn, dùng bảng (Table) để trình bày dữ liệu có hàng/cột, chèn ảnh với chế độ Wrap Text phù hợp.",
          "<strong>Trình chiếu (PowerPoint/Slides):</strong> Quy tắc 6x6 (tối đa ~6 dòng/slide, ngắn gọn từ khóa), cỡ chữ đủ lớn (≥ 24pt), tương phản màu chữ – nền rõ ràng.",
          "<strong>Đồ họa & Đa phương tiện:</strong> Phân biệt ảnh bitmap/raster (ảnh chụp, vỡ khi phóng quá to) và ảnh vector (vẽ bằng đường nét toán học, phóng to không vỡ)."
        ],
        svgDiagram: `<svg viewBox="0 0 380 100" width="360" height="95" xmlns="http://www.w3.org/2000/svg">
          <rect x="20" y="15" width="150" height="70" rx="8" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/>
          <text x="95" y="45" text-anchor="middle" font-size="12" font-weight="bold">Văn bản &amp; Bảng</text>
          <text x="95" y="65" text-anchor="middle" font-size="11">Rõ ràng, chuẩn lề</text>
          <rect x="210" y="15" width="150" height="70" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>
          <text x="285" y="45" text-anchor="middle" font-size="12" font-weight="bold">Slide &amp; Đồ họa</text>
          <text x="285" y="65" text-anchor="middle" font-size="11">Ít chữ, nhiều hình</text>
        </svg>`,
        realLifeSteps: [
          "Thao tác nhanh soạn thảo: Ctrl+B (Đậm), Ctrl+I (Nghiêng), Ctrl+U (Gạch chân), Ctrl+S (Lưu bài).",
          "Thiết kế slide: Dùng nền sáng chữ đậm (hoặc nền tối chữ sáng), không nhồi cả trang chữ vào 1 slide."
        ],
        safetyNote: "Luôn lưu bài định kỳ (Ctrl+S) và chỉ sử dụng hình ảnh, âm thanh có nguồn gốc rõ ràng, không vi phạm bản quyền.",
        simpleExplain: "Văn bản để đọc kỹ nên trình bày ngay ngắn; còn Slide trình chiếu là để người xem nhìn lướt nhanh khi bạn đang nói, nên chỉ ghi ý chính thật to và đẹp!",
        advancedAnalysis: "Ảnh vector (SVG) lưu trữ bằng tọa độ hình học nên giữ nguyên độ sắc nét ở mọi kích thước màn hình.",
        quickCheck: {
          question: "Nguyên tắc nào giúp bài trình chiếu (Slide) chuyên nghiệp và dễ theo dõi nhất?",
          options: [
            "Mỗi slide chỉ nêu ý chính ngắn gọn, chữ to rõ ràng, kết hợp hình ảnh minh họa",
            "Chép toàn bộ văn bản dài 20 dòng lên 1 slide",
            "Dùng 10 phông chữ và màu sắc chói lóa trên cùng 1 trang",
            "Dùng hiệu ứng bay nhảy liên tục cho mọi chữ cái"
          ],
          answerIndex: 0,
          explain: "Slide cần ngắn gọn, tương phản tốt, chữ to và có hình minh họa trực quan."
        }
      }
    ]
  },
  {
    id: "t-ch4",
    week: "Tuần 19 – 35",
    title: "Chương 4: Thuật toán & Lập trình trực quan",
    topicKey: "lap-trinh",
    description: "Biểu diễn thuật toán, biến, kiểu dữ liệu, cấu trúc tuần tự, rẽ nhánh, lặp, sắp xếp – tìm kiếm cơ bản.",
    lessons: [
      {
        id: "t-ch4-b1",
        title: "Bài 7: Thuật toán, Biến, Kiểu dữ liệu & Ba cấu trúc điều khiển",
        objectives: [
          "Biết mô tả thuật toán bằng liệt kê các bước hoặc sơ đồ khối.",
          "Phân biệt biến, hằng, kiểu dữ liệu (số, xâu ký tự, logic) và cấu trúc tuần tự, rẽ nhánh, lặp."
        ],
        coreKnowledge: [
          "<strong>Thuật toán:</strong> Dãy hữu hạn các bước rõ ràng để giải quyết một bài toán từ Đầu vào (Input) → Đầu ra (Output).",
          "<strong>Biến:</strong> Vùng nhớ được đặt tên dùng để lưu trữ dữ liệu có thể thay đổi khi chương trình chạy.",
          "<strong>3 Cấu trúc điều khiển:</strong> (1) <em>Tuần tự</em> (làm từ trên xuống); (2) <em>Rẽ nhánh</em> (Nếu... thì... / Nếu... thì... không thì...); (3) <em>Lặp</em> (lặp với số lần biết trước hoặc lặp theo điều kiện)."
        ],
        svgDiagram: `<svg viewBox="0 0 400 120" width="380" height="115" xmlns="http://www.w3.org/2000/svg">
          <rect x="20" y="25" width="100" height="65" rx="8" fill="#dbeafe" stroke="#2563eb" stroke-width="2"/>
          <text x="70" y="62" text-anchor="middle" font-size="12" font-weight="bold">Tuần tự</text>
          <polygon points="200,15 255,57 200,100 145,57" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>
          <text x="200" y="61" text-anchor="middle" font-size="11" font-weight="bold">Rẽ nhánh</text>
          <circle cx="330" cy="57" r="36" fill="#dcfce7" stroke="#16a34a" stroke-width="2"/>
          <text x="330" y="61" text-anchor="middle" font-size="12" font-weight="bold">Vòng lặp</text>
        </svg>`,
        realLifeSteps: [
          "Ví dụ rẽ nhánh: 'Nếu trời mưa thì mang áo mưa, không thì đội mũ'.",
          "Ví dụ vòng lặp: Tính tổng các số từ 1 đến 10: đặt <code>tong = 0</code>, lặp <code>i</code> từ 1 đến 10: <code>tong = tong + i</code>."
        ],
        safetyNote: "Khi viết vòng lặp có điều kiện (while), luôn đảm bảo điều kiện dừng có thể xảy ra để tránh 'vòng lặp vô tận' làm treo trình duyệt/chương trình.",
        simpleExplain: "Biến giống như chiếc hộp có dán nhãn tên để đựng số hoặc chữ. Còn 3 cấu trúc lập trình giống như đi đường: đi thẳng (tuần tự), gặp ngã ba (rẽ nhánh), và chạy quanh sân trường 5 vòng (vòng lặp)!",
        advancedAnalysis: "Trong sơ đồ khối: hình thoi biểu diễn điều kiện rẽ nhánh, hình chữ nhật biểu diễn thao tác xử lý, hình bình hành biểu diễn nhập/xuất dữ liệu.",
        quickCheck: {
          question: "Trong sơ đồ khối thuật toán, hình thoi dùng để biểu diễn thao tác nào?",
          options: ["Kiểm tra điều kiện (Rẽ nhánh)", "Nhập / Xuất dữ liệu", "Phép gán tính toán", "Bắt đầu / Kết thúc"],
          answerIndex: 0,
          explain: "Hình thoi biểu diễn điều kiện (Đúng/Sai) để rẽ nhánh luồng thực hiện."
        }
      },
      {
        id: "t-ch4-b2",
        title: "Bài 8: Thuật toán Tìm kiếm, Sắp xếp & Sửa lỗi chương trình (Debug)",
        objectives: [
          "Hiểu nguyên lý thuật toán tìm kiếm tuần tự, tìm kiếm nhị phân và sắp xếp nổi bọt (Bubble Sort).",
          "Biết đọc vết chương trình và phát hiện lỗi cú pháp / lỗi logic đơn giản."
        ],
        coreKnowledge: [
          "<strong>Tìm kiếm tuần tự:</strong> Kiểm tra lần lượt từ phần tử đầu đến cuối danh sách.",
          "<strong>Tìm kiếm nhị phân:</strong> Chỉ áp dụng khi danh sách ĐÃ SẮP XẾP; mỗi bước so sánh với phần tử giữa để bỏ đi một nửa danh sách.",
          "<strong>Sắp xếp nổi bọt (Bubble Sort):</strong> So sánh từng cặp phần tử kề nhau, nếu sai thứ tự thì hoán đổi."
        ],
        svgDiagram: `<svg viewBox="0 0 380 95" width="360" height="90" xmlns="http://www.w3.org/2000/svg">
          <rect x="25" y="25" width="45" height="45" rx="6" fill="#e0f2fe" stroke="#0284c7"/><text x="47" y="52" text-anchor="middle" font-weight="bold">3</text>
          <rect x="85" y="25" width="45" height="45" rx="6" fill="#fef3c7" stroke="#d97706"/><text x="107" y="52" text-anchor="middle" font-weight="bold">8</text>
          <rect x="145" y="25" width="45" height="45" rx="6" fill="#fef3c7" stroke="#d97706"/><text x="167" y="52" text-anchor="middle" font-weight="bold">5</text>
          <rect x="205" y="25" width="45" height="45" rx="6" fill="#dcfce7" stroke="#16a34a"/><text x="227" y="52" text-anchor="middle" font-weight="bold">12</text>
          <text x="295" y="52" font-size="12" font-weight="bold" fill="#0e7490">So sánh &amp; Đổi chỗ</text>
        </svg>`,
        realLifeSteps: [
          "Tìm tên bạn trong danh sách lớp chưa sắp xếp → Tìm kiếm tuần tự. Tra từ điển tiếng Anh (đã xếp A–Z) → Tìm kiếm nhị phân!",
          "Kiểm tra lỗi (Debug): Chạy thử với bộ dữ liệu nhỏ (ví dụ mảng 3 phần tử) để xem giá trị từng biến sau mỗi bước."
        ],
        safetyNote: "Luôn sao lưu phiên bản chạy ổn định trước khi sửa đổi lớn trên mã nguồn.",
        simpleExplain: "Tìm kiếm nhị phân giống như trò đoán số từ 1 đến 100: lần đầu đoán ngay số 50 ở giữa để loại bỏ một nửa số lượng ngay lập tức!",
        advancedAnalysis: "Tìm kiếm nhị phân có độ phức tạp $O(\\log_2 n)$ nhanh hơn rất nhiều so với $O(n)$ của tìm kiếm tuần tự trên dữ liệu lớn.",
        quickCheck: {
          question: "Điều kiện bắt buộc để áp dụng thuật toán tìm kiếm nhị phân là gì?",
          options: [
            "Danh sách phải được sắp xếp theo thứ tự (tăng dần hoặc giảm dần)",
            "Danh sách chỉ được có tối đa 5 phần tử",
            "Tất cả phần tử phải là số chẵn",
            "Không cần điều kiện gì"
          ],
          answerIndex: 0,
          explain: "Tìm kiếm nhị phân chỉ hoạt động đúng khi danh sách đã được sắp xếp có thứ tự."
        }
      }
    ]
  }
];
