window.TIN8_DATA = window.TIN8_DATA || {};

window.TIN8_DATA.exercises = [
  // === 1. MÁY TÍNH & MẠNG (12 bài) ===
  {
    id: "tex-01", topicKey: "may-tinh", chapter: "Chương 1: Máy tính & Mạng",
    level: "Nhận biết", type: "Trắc nghiệm",
    question: "Bộ phận nào được ví như 'bộ não' thực hiện các phép tính và điều khiển hoạt động của máy tính?",
    options: ["CPU (Bộ xử lý trung tâm)", "RAM", "Ổ cứng SSD", "Màn hình"],
    answer: 0,
    hints: [
      "Xác định yêu cầu: Tìm bộ phận xử lý trung tâm.",
      "Chọn khái niệm: Central Processing Unit.",
      "Thực hiện: Đối chiếu chức năng từng linh kiện.",
      "Kiểm tra: RAM là bộ nhớ tạm, SSD lưu trữ lâu dài.",
      "Kết luận: CPU."
    ],
    solution: "CPU (Central Processing Unit) thực hiện giải mã lệnh và xử lý tính toán."
  },
  {
    id: "tex-02", topicKey: "may-tinh", chapter: "Chương 1: Máy tính & Mạng",
    level: "Nhận biết", type: "Đúng/sai",
    question: "Hệ điều hành (như Windows, macOS, Linux) là một phần mềm ứng dụng, không phải phần mềm hệ thống. Đúng hay sai?",
    options: ["Đúng", "Sai"],
    answer: 1,
    hints: [
      "Xác định yêu cầu: Phân loại phần mềm hệ thống và phần mềm ứng dụng.",
      "Chọn khái niệm: Hệ điều hành quản lý phần cứng và làm nền cho ứng dụng chạy.",
      "Thực hiện: Hệ điều hành thuộc nhóm phần mềm hệ thống.",
      "Kiểm tra: Word, Excel mới là phần mềm ứng dụng.",
      "Kết luận: Sai."
    ],
    solution: "Sai. Hệ điều hành là phần mềm hệ thống quan trọng nhất."
  },
  {
    id: "tex-03", topicKey: "may-tinh", chapter: "Chương 1: Máy tính & Mạng",
    level: "Nhận biết", type: "Nối khái niệm – chức năng – ví dụ",
    question: "Ghép đúng cặp Linh kiện – Chức năng: Bộ nhớ RAM có chức năng chính là:",
    options: [
      "Lưu trữ dữ liệu và chương trình đang chạy tạm thời (mất khi tắt máy)",
      "Lưu trữ tệp tin lâu dài ngay cả khi mất điện",
      "Hiển thị hình ảnh ra cho người dùng",
      "Cấp nguồn điện cho bo mạch chủ"
    ],
    answer: 0,
    hints: [
      "Xác định yêu cầu: Chức năng của RAM.",
      "Chọn khái niệm: Random Access Memory – bộ nhớ trong.",
      "Thực hiện: Chứa dữ liệu đang xử lý của CPU.",
      "Kiểm tra: Mất dữ liệu khi ngắt điện.",
      "Kết luận: Lưu tạm thời khi đang chạy."
    ],
    solution: "RAM lưu trữ tạm thời các chương trình và dữ liệu đang được CPU xử lý."
  },
  {
    id: "tex-04", topicKey: "may-tinh", chapter: "Chương 1: Máy tính & Mạng",
    level: "Thông hiểu", type: "Trắc nghiệm",
    question: "Thiết bị nào sau đây KHÔNG phải là thiết bị vào (Input)?",
    options: ["Máy in", "Bàn phím", "Chuột máy tính", "Micro"],
    answer: 0,
    hints: [
      "Xác định yêu cầu: Tìm thiết bị xuất dữ liệu (Output).",
      "Chọn khái niệm: Thiết bị vào đưa thông tin vào máy; thiết bị ra đưa thông tin ra ngoài.",
      "Thực hiện: Máy in đưa văn bản từ máy ra giấy.",
      "Kiểm tra: Bàn phím, chuột, micro đều đưa dữ liệu vào.",
      "Kết luận: Máy in."
    ],
    solution: "Máy in là thiết bị ra (Output), không phải thiết bị vào."
  },
  {
    id: "tex-05", topicKey: "mang", chapter: "Chương 1: Máy tính & Mạng",
    level: "Nhận biết", type: "Trắc nghiệm",
    question: "Mạng cục bộ kết nối các máy tính trong phạm vi hẹp như phòng học, tòa nhà được gọi là gì?",
    options: ["LAN", "WAN", "Internet", "Bluetooth"],
    answer: 0,
    hints: [
      "Xác định yêu cầu: Tên viết tắt của Local Area Network.",
      "Chọn khái niệm: Mạng cục bộ = LAN.",
      "Thực hiện: WAN là mạng diện rộng.",
      "Kiểm tra: Đúng chuẩn thuật ngữ mạng.",
      "Kết luận: LAN."
    ],
    solution: "LAN (Local Area Network) là mạng cục bộ trong phạm vi nhỏ."
  },
  {
    id: "tex-06", topicKey: "mang", chapter: "Chương 1: Máy tính & Mạng",
    level: "Thông hiểu", type: "Điền vào chỗ trống",
    question: "Khi truyền qua mạng Internet, dữ liệu lớn được chia nhỏ thành nhiều ____ (tiếng Anh: packet) để gửi đi rồi ghép lại ở máy nhận.",
    answerText: "gói tin",
    accepts: ["gói tin", "packet"],
    hints: [
      "Xác định yêu cầu: Tên đơn vị dữ liệu truyền trên mạng.",
      "Chọn khái niệm: Packet = gói tin.",
      "Thực hiện: Điền 'gói tin'.",
      "Kiểm tra: Khớp với gợi ý tiếng Anh 'packet'.",
      "Kết luận: gói tin."
    ],
    solution: "Dữ liệu được chia nhỏ thành các <strong>gói tin</strong> (packet)."
  },
  {
    id: "tex-07", topicKey: "mang", chapter: "Chương 1: Máy tính & Mạng",
    level: "Vận dụng", type: "Bài tập thực tiễn",
    question: "Khi tìm tài liệu học tập trên Internet, dấu hiệu nào cho thấy một trang web có độ tin cậy cao hơn?",
    options: [
      "Tên miền chính thống (.gov.vn, .edu.vn), có tác giả rõ ràng, ngày cập nhật mới và trích dẫn nguồn",
      "Tiêu đề giật gân, nhiều quảng cáo nhấp nháy trúng thưởng",
      "Không có tên tác giả và không có ngày đăng",
      "Yêu cầu nhập mật khẩu Facebook mới cho xem bài"
    ],
    answer: 0,
    hints: [
      "Xác định yêu cầu: Đánh giá độ tin cậy thông tin số.",
      "Chọn tiêu chí: Nguồn gốc, tác giả, thời gian, tính khách quan.",
      "Thực hiện: Trang .edu.vn/.gov.vn có kiểm duyệt nội dung.",
      "Kiểm tra: Các dấu hiệu còn lại mang tính lừa đảo hoặc thiếu kiểm chứng.",
      "Kết luận: Đáp án 1."
    ],
    solution: "Nguồn chính thống (.gov.vn, .edu.vn), có tác giả và ngày cập nhật rõ ràng giúp đảm bảo độ tin cậy."
  },
  {
    id: "tex-08", topicKey: "mang", chapter: "Chương 1: Máy tính & Mạng",
    level: "Thông hiểu", type: "Trắc nghiệm",
    question: "Thiết bị nào làm nhiệm vụ định tuyến, chỉ đường cho các gói tin đi giữa các mạng khác nhau (ví dụ từ mạng nhà bạn ra Internet)?",
    options: ["Router (Bộ định tuyến)", "Ổ cứng", "Bàn phím", "Máy chiếu"],
    answer: 0,
    hints: [
      "Xác định yêu cầu: Thiết bị định tuyến mạng.",
      "Chọn khái niệm: Route = đường đi → Router.",
      "Thực hiện: Router kết nối LAN với Internet.",
      "Kiểm tra: Chính xác.",
      "Kết luận: Router."
    ],
    solution: "Router (Bộ định tuyến) chịu trách nhiệm định tuyến gói tin giữa các mạng."
  },
  {
    id: "tex-09", topicKey: "may-tinh", chapter: "Chương 1: Máy tính & Mạng",
    level: "Vận dụng", type: "Trắc nghiệm",
    question: "Cách đặt tên tệp và tổ chức thư mục nào sau đây khoa học nhất cho học sinh lớp 8?",
    options: [
      "Thư mục Lop8 → Toan / NguVan / TinHoc → BaiTap_Tuan5.docx",
      "Lưu tất cả file ngoài Desktop với tên 'moi1.docx', 'khongbiet.docx'",
      "Lưu hết vào thùng rác Recycle Bin",
      "Đặt tên file bằng các ký tự đặc biệt ?, *, /"
    ],
    answer: 0,
    hints: [
      "Xác định yêu cầu: Nguyên tắc tổ chức cây thư mục.",
      "Chọn quy tắc: Phân cấp theo môn học, đặt tên gợi nhớ không dấu hoặc rõ nghĩa.",
      "Thực hiện: Cấu trúc Lop8 → Môn → Tên bài.",
      "Kiểm tra: Hệ điều hành cũng cấm ký tự ?, *, / trong tên file.",
      "Kết luận: Đáp án 1."
    ],
    solution: "Phân cấp thư mục theo môn học và đặt tên tệp rõ ràng giúp tìm kiếm nhanh chóng."
  },
  {
    id: "tex-10", topicKey: "mang", chapter: "Chương 1: Máy tính & Mạng",
    level: "Vận dụng", type: "Trắc nghiệm",
    question: "Khi tìm kiếm tài liệu trên Google chỉ trong các trang giáo dục Việt Nam, ta thêm từ khóa lọc nào?",
    options: ["site:edu.vn", "type:edu", "only:vietnam", "link:school"],
    answer: 0,
    hints: [
      "Xác định yêu cầu: Toán tử tìm kiếm theo tên miền trên Google.",
      "Chọn cú pháp: site:tên_miền.",
      "Thực hiện: site:edu.vn.",
      "Kiểm tra: Đúng cú pháp chuẩn Google Search.",
      "Kết luận: site:edu.vn."
    ],
    solution: "Toán tử <code>site:edu.vn</code> giới hạn kết quả trong các trang web có đuôi edu.vn."
  },
  {
    id: "tex-11", topicKey: "may-tinh", chapter: "Chương 1: Máy tính & Mạng",
    level: "Vận dụng cao", type: "Trắc nghiệm",
    question: "Một máy tính mở nhiều tab trình duyệt cùng lúc bị giật lag, bộ phận nào thường bị quá tải dung lượng trước tiên?",
    options: ["RAM", "Nguồn PSU", "Vỏ máy", "Chuột"],
    answer: 0,
    hints: [
      "Xác định yêu cầu: Thành phần lưu các tab đang mở.",
      "Chọn khái niệm: Mỗi tab trình duyệt chiếm dung lượng trên RAM.",
      "Thực hiện: Khi RAM đầy, máy phải dùng ổ cứng làm bộ nhớ ảo nên chậm đi.",
      "Kiểm tra: Chính xác.",
      "Kết luận: RAM."
    ],
    solution: "Mỗi tab trình duyệt đang chạy được nạp trên RAM; khi RAM đầy máy sẽ chậm rõ rệt."
  },
  {
    id: "tex-12", topicKey: "mang", chapter: "Chương 1: Máy tính & Mạng",
    level: "Đúng/sai", type: "Đúng/sai",
    question: "Biểu tượng ổ khóa (HTTPS) trên thanh địa chỉ trình duyệt có nghĩa là kết nối giữa máy bạn và trang web được mã hóa, an toàn hơn HTTP thường. Đúng hay sai?",
    options: ["Đúng", "Sai"],
    answer: 0,
    hints: [
      "Xác định yêu cầu: Ý nghĩa giao thức HTTPS.",
      "Chọn khái niệm: S = Secure (bảo mật, mã hóa đường truyền).",
      "Thực hiện: Đúng.",
      "Kiểm tra: Tuy nhiên vẫn cần kiểm tra đúng tên miền để tránh web giả mạo dùng HTTPS.",
      "Kết luận: Đúng."
    ],
    solution: "Đúng. HTTPS mã hóa dữ liệu truyền đi giữa trình duyệt và máy chủ."
  },

  // === 2. AN TOÀN THÔNG TIN & ĐẠO ĐỨC SỐ (11 bài) ===
  {
    id: "tex-13", topicKey: "an-toan", chapter: "Chương 2: An toàn & Đạo đức số",
    level: "Nhận biết", type: "Trắc nghiệm",
    question: "Hành vi nào sau đây vi phạm bản quyền trong môi trường số?",
    options: [
      "Tải phần mềm trả phí đã bị bẻ khóa (crack) hoặc sao chép bài viết của người khác không ghi nguồn",
      "Trích dẫn một đoạn thơ kèm tên tác giả",
      "Sử dụng ảnh miễn phí bản quyền có ghi nguồn",
      "Tự vẽ sơ đồ tư duy bằng công cụ trực tuyến"
    ],
    answer: 0,
    hints: [
      "Xác định yêu cầu: Nhận diện hành vi vi phạm bản quyền.",
      "Chọn khái niệm: Sử dụng trái phép sản phẩm trí tuệ không xin phép/không ghi nguồn.",
      "Thực hiện: Dùng phần mềm crack và đạo văn là vi phạm bản quyền.",
      "Kiểm tra: Đáp án 1.",
      "Kết luận: Đáp án 1."
    ],
    solution: "Dùng phần mềm bẻ khóa và sao chép không ghi nguồn là vi phạm bản quyền và tiềm ẩn mã độc."
  },
  {
    id: "tex-14", topicKey: "an-toan", chapter: "Chương 2: An toàn & Đạo đức số",
    level: "Thông hiểu", type: "Bài tập thực tiễn",
    question: "Bạn nhận được tin nhắn: 'Chúc mừng bạn trúng xe máy, bấm vào link http://qua-tang-vip99.xyz và nhập mật khẩu để nhận quà'. Bạn nên làm gì?",
    options: [
      "Xóa ngay, không bấm vào link và báo cho người lớn/thầy cô biết nếu cần",
      "Bấm vào link thử xem sao",
      "Nhập mật khẩu phụ để kiểm tra",
      "Chia sẻ link đó cho bạn bè cùng lớp"
    ],
    answer: 0,
    hints: [
      "Xác định yêu cầu: Xử lý tin nhắn lừa đảo (Phishing).",
      "Chọn quy tắc: Không bấm link lạ, không nhập mật khẩu vào trang không rõ nguồn gốc.",
      "Thực hiện: Xóa bỏ và không chia sẻ.",
      "Kiểm tra: An toàn tuyệt đối.",
      "Kết luận: Đáp án 1."
    ],
    solution: "Đây là chiêu trò lừa đảo đánh cắp tài khoản (Phishing). Tuyệt đối không bấm vào link lạ."
  },
  {
    id: "tex-15", topicKey: "an-toan", chapter: "Chương 2: An toàn & Đạo đức số",
    level: "Nhận biết", type: "Điền vào chỗ trống",
    question: "Phương pháp bảo mật yêu cầu ngoài mật khẩu còn cần thêm một mã xác nhận gửi về điện thoại hoặc ứng dụng gọi là xác thực ____ yếu tố (viết số hoặc chữ).",
    answerText: "2",
    accepts: ["2", "hai", "2fa"],
    hints: [
      "Xác định yêu cầu: Tên gọi của 2FA (Two-Factor Authentication).",
      "Chọn khái niệm: Xác thực 2 yếu tố.",
      "Thực hiện: Điền '2' hoặc 'hai'.",
      "Kiểm tra: Chính xác.",
      "Kết luận: 2."
    ],
    solution: "Đó là <strong>xác thực 2 yếu tố (2FA)</strong>."
  },
  {
    id: "tex-16", topicKey: "an-toan", chapter: "Chương 2: An toàn & Đạo đức số",
    level: "Thông hiểu", type: "Trắc nghiệm",
    question: "Vì sao không nên đặt cùng một mật khẩu cho tất cả các tài khoản (Email, Mạng xã hội, Học trực tuyến)?",
    options: [
      "Vì nếu lộ một tài khoản, kẻ xấu có thể chiếm đoạt toàn bộ các tài khoản còn lại",
      "Vì máy tính không cho phép đặt giống nhau",
      "Vì mật khẩu giống nhau làm mạng chạy chậm",
      "Vì bàn phím sẽ bị kẹt"
    ],
    answer: 0,
    hints: [
      "Xác định yêu cầu: Hiểu rủi ro dùng chung mật khẩu.",
      "Chọn khái niệm: Hiệu ứng domino khi lộ dữ liệu.",
      "Thực hiện: Lộ 1 nơi → mất tất cả.",
      "Kiểm tra: Hợp lý và chính xác.",
      "Kết luận: Đáp án 1."
    ],
    solution: "Dùng chung mật khẩu khiến mọi tài khoản đều gặp nguy hiểm nếu một dịch vụ bị rò rỉ dữ liệu."
  },
  {
    id: "tex-17", topicKey: "an-toan", chapter: "Chương 2: An toàn & Đạo đức số",
    level: "Vận dụng", type: "Bài tập thực tiễn",
    question: "Khi làm bài tập nhóm trực tuyến trên Google Docs / Slides, cách hợp tác nào văn minh và hiệu quả nhất?",
    options: [
      "Phân công rõ phần việc, dùng tính năng Nhận xét (Comment) để góp ý và không xóa bài của bạn khi chưa trao đổi",
      "Tự ý xóa toàn bộ phần bạn khác đã làm",
      "Đổi tên tất cả thành tên của mình",
      "Đợi đến sát giờ nộp mới vào xem"
    ],
    answer: 0,
    hints: [
      "Xác định yêu cầu: Kỹ năng hợp tác trực tuyến an toàn, văn minh.",
      "Chọn quy tắc: Tôn trọng công sức của thành viên khác, dùng Comment để góp ý.",
      "Thực hiện: Đáp án 1.",
      "Kiểm tra: Chính xác.",
      "Kết luận: Đáp án 1."
    ],
    solution: "Phân công rõ ràng và góp ý bằng tính năng Comment giúp làm việc nhóm hiệu quả và tôn trọng lẫn nhau."
  },
  {
    id: "tex-18", topicKey: "an-toan", chapter: "Chương 2: An toàn & Đạo đức số",
    level: "Vận dụng", type: "Bài tập thực tiễn",
    question: "Em vô tình phát hiện một bài viết có nội dung sai sự thật xúc phạm bạn cùng lớp trên mạng xã hội. Em nên làm gì?",
    options: [
      "Không chia sẻ/bình luận công kích, chụp lại bằng chứng nếu cần và báo cho thầy cô/cha mẹ hoặc báo cáo (Report) bài viết",
      "Chia sẻ cho cả trường cùng xem",
      "Vào bình luận chửi mắng lại",
      "Tạo tài khoản giả để trêu chọc thêm"
    ],
    answer: 0,
    hints: [
      "Xác định yêu cầu: Ứng xử trước bắt nạt qua mạng (Cyberbullying).",
      "Chọn quy tắc: Không tiếp tay phát tán, báo cáo và nhờ người lớn hỗ trợ.",
      "Thực hiện: Đáp án 1.",
      "Kiểm tra: Đúng chuẩn đạo đức số.",
      "Kết luận: Đáp án 1."
    ],
    solution: "Không phát tán thêm, lưu bằng chứng và báo cáo với thầy cô/gia đình hoặc nền tảng."
  },
  {
    id: "tex-19", topicKey: "an-toan", chapter: "Chương 2: An toàn & Đạo đức số",
    level: "Thông hiểu", type: "Đúng/sai",
    question: "Công cụ AI luôn trả lời đúng 100% mọi kiến thức lịch sử và khoa học, nên ta không cần kiểm chứng lại. Đúng hay sai?",
    options: ["Đúng", "Sai"],
    answer: 1,
    hints: [
      "Xác định yêu cầu: Nhận thức về giới hạn của AI.",
      "Chọn khái niệm: AI có thể bị 'ảo giác' (tạo thông tin sai).",
      "Thực hiện: Luôn phải kiểm chứng từ SGK hoặc nguồn uy tín.",
      "Kiểm tra: Sai.",
      "Kết luận: Sai."
    ],
    solution: "Sai. AI có thể tạo ra thông tin sai lệch hoặc lỗi thời, cần luôn kiểm chứng lại."
  },
  {
    id: "tex-20", topicKey: "an-toan", chapter: "Chương 2: An toàn & Đạo đức số",
    level: "Vận dụng", type: "Trắc nghiệm",
    question: "Nguyên tắc sao lưu dữ liệu an toàn '3-2-1' khuyên chúng ta nên giữ ít nhất bao nhiêu bản sao của dữ liệu quan trọng?",
    options: ["3 bản (1 bản chính + 2 bản sao trên 2 loại thiết bị/nơi khác nhau)", "1 bản duy nhất trên Desktop", "Chỉ 1 bản trên USB cũ", "Không cần sao lưu"],
    answer: 0,
    hints: [
      "Xác định yêu cầu: Hiểu quy tắc backup 3-2-1.",
      "Chọn khái niệm: 3 bản sao, 2 loại phương tiện lưu trữ, 1 bản lưu ngoài (như đám mây).",
      "Thực hiện: Đáp án 1.",
      "Kiểm tra: Chính xác.",
      "Kết luận: Đáp án 1."
    ],
    solution: "Quy tắc 3-2-1: 3 bản sao, trên 2 loại phương tiện khác nhau, có 1 bản lưu ở nơi khác (đám mây)."
  },
  {
    id: "tex-21", topicKey: "an-toan", chapter: "Chương 2: An toàn & Đạo đức số",
    level: "Nhận biết", type: "Trắc nghiệm",
    question: "Tên miền nào dưới đây có dấu hiệu giả mạo trang web chính thức 'facebook.com'?",
    options: ["faceb00k-security-login.com", "facebook.com", "m.facebook.com", "vi-vn.facebook.com"],
    answer: 0,
    hints: [
      "Xác định yêu cầu: Nhận diện tên miền giả mạo (typosquatting).",
      "Chọn dấu hiệu: Thay chữ 'o' bằng số '0' (faceb00k) và thêm đuôi lạ.",
      "Thực hiện: faceb00k-security-login.com là giả mạo.",
      "Kiểm tra: 3 tên miền kia đều thuộc gốc facebook.com.",
      "Kết luận: Đáp án 1."
    ],
    solution: "Kẻ gian thường thay chữ 'o' thành số '0' hoặc thêm từ khóa như '-security-login' để đánh lừa."
  },
  {
    id: "tex-22", topicKey: "an-toan", chapter: "Chương 2: An toàn & Đạo đức số",
    level: "Vận dụng cao", type: "Bài tập thực tiễn",
    question: "Khi sử dụng máy tính công cộng ở phòng Tin học hoặc thư viện, thao tác bắt buộc trước khi rời đi là gì?",
    options: [
      "Đăng xuất (Log out) khỏi mọi tài khoản và xóa các tệp cá nhân đã tải về",
      "Chỉ bấm nút tắt màn hình",
      "Lưu mật khẩu trên trình duyệt cho lần sau đỡ phải gõ",
      "Để nguyên cửa sổ tài khoản cho bạn sau dùng"
    ],
    answer: 0,
    hints: [
      "Xác định yêu cầu: Bảo mật trên máy tính dùng chung.",
      "Chọn thao tác: Đăng xuất hoàn toàn và không lưu mật khẩu.",
      "Thực hiện: Đáp án 1.",
      "Kiểm tra: An toàn.",
      "Kết luận: Đáp án 1."
    ],
    solution: "Luôn đăng xuất hoàn toàn và không chọn 'Lưu mật khẩu' trên máy tính công cộng."
  },
  {
    id: "tex-23", topicKey: "an-toan", chapter: "Chương 2: An toàn & Đạo đức số",
    level: "Thông hiểu", type: "Trắc nghiệm",
    question: "Mã OTP gửi qua tin nhắn điện thoại dùng để làm gì?",
    options: [
      "Xác nhận giao dịch/đăng nhập một lần duy nhất, tuyệt đối không chia sẻ cho bất kỳ ai",
      "Chia sẻ công khai lên nhóm lớp",
      "Dùng làm mật khẩu cố định trọn đời",
      "Gửi cho người lạ gọi điện tự xưng nhân viên hỗ trợ"
    ],
    answer: 0,
    hints: [
      "Xác định yêu cầu: Hiểu bản chất One-Time Password (OTP).",
      "Chọn quy tắc: Chỉ dùng 1 lần và giữ bí mật tuyệt đối.",
      "Thực hiện: Đáp án 1.",
      "Kiểm tra: Chính xác.",
      "Kết luận: Đáp án 1."
    ],
    solution: "OTP là mật khẩu dùng một lần để xác thực, tuyệt đối không tiết lộ cho người khác."
  },

  // === 3. ỨNG DỤNG TIN HỌC: BẢNG TÍNH, SOẠN THẢO, TRÌNH CHIẾU, ĐỒ HỌA (15 bài) ===
  {
    id: "tex-24", topicKey: "ung-dung", chapter: "Chương 3: Ứng dụng Tin học",
    level: "Nhận biết", type: "Điền vào chỗ trống",
    question: "Trong phần mềm bảng tính (Excel/Google Sheets), mọi công thức hoặc hàm đều phải bắt đầu bằng ký tự ____.",
    answerText: "=",
    accepts: ["=", "dấu bằng", "bằng"],
    hints: [
      "Xác định yêu cầu: Ký tự mở đầu công thức bảng tính.",
      "Chọn cú pháp: Ví dụ =SUM(A1:A5).",
      "Thực hiện: Điền dấu '='.",
      "Kiểm tra: Nếu thiếu dấu '=', bảng tính coi đó là văn bản thường.",
      "Kết luận: =."
    ],
    solution: "Mọi công thức trong bảng tính đều bắt đầu bằng dấu <strong>=</strong>."
  },
  {
    id: "tex-25", topicKey: "ung-dung", chapter: "Chương 3: Ứng dụng Tin học",
    level: "Thông hiểu", type: "Bài tập bảng tính",
    question: "Cho các ô A1 = 10, A2 = 20, A3 = 30. Kết quả của công thức <code>=AVERAGE(A1:A3)</code> là ____.",
    answerText: "20",
    accepts: ["20"],
    hints: [
      "Xác định yêu cầu: Tính trung bình cộng vùng A1:A3.",
      "Chọn công thức: (10 + 20 + 30) / 3.",
      "Thực hiện: 60 / 3 = 20.",
      "Kiểm tra: Chính xác.",
      "Kết luận: 20."
    ],
    solution: "<code>=AVERAGE(A1:A3)</code> = (10 + 20 + 30) / 3 = <strong>20</strong>."
  },
  {
    id: "tex-26", topicKey: "ung-dung", chapter: "Chương 3: Ứng dụng Tin học",
    level: "Thông hiểu", type: "Bài tập bảng tính",
    question: "Cho B1=5, B2=12, B3=8, B4=15. Công thức <code>=MAX(B1:B4) - MIN(B1:B4)</code> cho kết quả là ____.",
    answerText: "10",
    accepts: ["10"],
    hints: [
      "Xác định yêu cầu: Tìm hiệu giữa giá trị lớn nhất và nhỏ nhất.",
      "Chọn hàm: MAX = 15, MIN = 5.",
      "Thực hiện: 15 - 5 = 10.",
      "Kiểm tra: Đúng.",
      "Kết luận: 10."
    ],
    solution: "MAX(B1:B4) = 15, MIN(B1:B4) = 5 → Hiệu = 15 - 5 = <strong>10</strong>."
  },
  {
    id: "tex-27", topicKey: "ung-dung", chapter: "Chương 3: Ứng dụng Tin học",
    level: "Vận dụng", type: "Bài tập bảng tính",
    question: "Ô C2 chứa điểm trung bình là 8.5. Công thức <code>=IF(C2>=8, \"Giỏi\", \"Khá\")</code> trả về kết quả nào?",
    options: ["Giỏi", "Khá", "8.5", "Lỗi #VALUE!"],
    answer: 0,
    hints: [
      "Xác định yêu cầu: Đọc kết quả hàm điều kiện IF.",
      "Chọn logic: Kiểm tra 8.5 >= 8 là ĐÚNG.",
      "Thực hiện: Trả về nhánh đúng là \"Giỏi\".",
      "Kiểm tra: Chính xác.",
      "Kết luận: Giỏi."
    ],
    solution: "Vì 8.5 ≥ 8 (điều kiện đúng), hàm IF trả về giá trị thứ nhất là <strong>Giỏi</strong>."
  },
  {
    id: "tex-28", topicKey: "ung-dung", chapter: "Chương 3: Ứng dụng Tin học",
    level: "Vận dụng", type: "Bài tập bảng tính",
    question: "Để biểu diễn tỉ lệ phần trăm học sinh đạt loại Giỏi, Khá, Đạt của một lớp, loại biểu đồ nào trực quan nhất?",
    options: ["Biểu đồ hình tròn (Pie Chart)", "Biểu đồ đường (Line Chart)", "Biểu đồ phân tán", "Không cần biểu đồ"],
    answer: 0,
    hints: [
      "Xác định yêu cầu: Chọn biểu đồ thể hiện cơ cấu/tỉ lệ phần trăm.",
      "Chọn kiến thức: Tròn = cơ cấu %; Cột = so sánh; Đường = xu hướng thời gian.",
      "Thực hiện: Biểu đồ hình tròn.",
      "Kiểm tra: Chính xác.",
      "Kết luận: Biểu đồ hình tròn."
    ],
    solution: "Biểu đồ hình tròn là lựa chọn chuẩn xác nhất để thể hiện tỉ lệ phần trăm của tổng thể."
  },
  {
    id: "tex-29", topicKey: "ung-dung", chapter: "Chương 3: Ứng dụng Tin học",
    level: "Vận dụng", type: "Trắc nghiệm",
    question: "Trong bảng tính, địa chỉ ô nào là <strong>địa chỉ tuyệt đối</strong> (không thay đổi khi sao chép công thức)?",
    options: ["<code>$A$1</code>", "<code>A1</code>", "<code>A$1</code>", "<code>$A1</code>"],
    answer: 0,
    hints: [
      "Xác định yêu cầu: Nhận diện địa chỉ tuyệt đối cả cột và dòng.",
      "Chọn ký hiệu: Có dấu <code>$</code> trước cả tên cột và số dòng.",
      "Thực hiện: <code>$A$1</code>.",
      "Kiểm tra: <code>A$1</code> và <code>$A1</code> là địa chỉ hỗn hợp.",
      "Kết luận: <code>$A$1</code>."
    ],
    solution: "<code>$A$1</code> cố định cả cột A và hàng 1 khi sao chép công thức."
  },
  {
    id: "tex-30", topicKey: "ung-dung", chapter: "Chương 3: Ứng dụng Tin học",
    level: "Nhận biết", type: "Trắc nghiệm",
    question: "Trong phần mềm soạn thảo văn bản, tổ hợp phím nào dùng để <strong>In đậm</strong> chữ đang chọn?",
    options: ["Ctrl + B", "Ctrl + I", "Ctrl + U", "Ctrl + S"],
    answer: 0,
    hints: [
      "Xác định yêu cầu: Phím tắt Bold (In đậm).",
      "Chọn phím: B = Bold, I = Italic, U = Underline, S = Save.",
      "Thực hiện: Ctrl + B.",
      "Kiểm tra: Chính xác.",
      "Kết luận: Ctrl + B."
    ],
    solution: "Ctrl + B (Bold) dùng để bật/tắt in đậm."
  },
  {
    id: "tex-31", topicKey: "ung-dung", chapter: "Chương 3: Ứng dụng Tin học",
    level: "Thông hiểu", type: "Nối khái niệm – chức năng – ví dụ",
    question: "Ghép đúng Khái niệm – Chức năng trong soạn thảo văn bản: Kiểu căn lề <strong>Justify</strong> dùng để:",
    options: [
      "Căn thẳng đều cả hai bên lề trái và lề phải của đoạn văn",
      "Chỉ căn thẳng lề trái",
      "Căn giữa tiêu đề",
      "Chỉ căn thẳng lề phải"
    ],
    answer: 0,
    hints: [
      "Xác định yêu cầu: Chức năng căn lề Justify.",
      "Chọn khái niệm: Left (trái), Center (giữa), Right (phải), Justify (đều 2 bên).",
      "Thực hiện: Căn đều hai bên.",
      "Kiểm tra: Thường dùng cho nội dung văn bản hành chính/bài báo.",
      "Kết luận: Đáp án 1."
    ],
    solution: "Justify căn thẳng đều cả hai lề trái và phải giúp văn bản ngay ngắn, đẹp mắt."
  },
  {
    id: "tex-32", topicKey: "ung-dung", chapter: "Chương 3: Ứng dụng Tin học",
    level: "Thông hiểu", type: "Trắc nghiệm",
    question: "Khi thiết kế bài trình chiếu (PowerPoint), điều nào sau đây NÊN tránh?",
    options: [
      "Dùng cỡ chữ quá nhỏ (10pt) và chép cả đoạn văn dài kín màn hình",
      "Dùng tiêu đề ngắn gọn, rõ ràng",
      "Chèn biểu đồ hoặc hình ảnh minh họa liên quan",
      "Chọn màu chữ tương phản với màu nền"
    ],
    answer: 0,
    hints: [
      "Xác định yêu cầu: Lỗi thiết kế slide thường gặp.",
      "Chọn nguyên tắc: Slide cần chữ to (≥24pt) và súc tích.",
      "Thực hiện: Chữ 10pt và quá nhiều chữ làm khán giả không đọc được.",
      "Kiểm tra: Chính xác.",
      "Kết luận: Đáp án 1."
    ],
    solution: "Cỡ chữ nhỏ và quá nhiều chữ trên slide khiến người xem khó theo dõi."
  },
  {
    id: "tex-33", topicKey: "ung-dung", chapter: "Chương 3: Ứng dụng Tin học",
    level: "Thông hiểu", type: "Đúng/sai",
    question: "Ảnh đồ họa Vector (như định dạng SVG) khi phóng to lên nhiều lần vẫn giữ được nét mịn, không bị vỡ ô vuông như ảnh chụp thông thường. Đúng hay sai?",
    options: ["Đúng", "Sai"],
    answer: 0,
    hints: [
      "Xác định yêu cầu: So sánh ảnh Vector và ảnh Bitmap (Raster).",
      "Chọn khái niệm: Vector lưu bằng phương trình toán học nên không vỡ hình khi phóng to.",
      "Thực hiện: Đúng.",
      "Kiểm tra: Chính xác.",
      "Kết luận: Đúng."
    ],
    solution: "Đúng. Ảnh vector được định nghĩa bằng đường nét toán học nên phóng to thu nhỏ không bị răng cưa."
  },
  {
    id: "tex-34", topicKey: "ung-dung", chapter: "Chương 3: Ứng dụng Tin học",
    level: "Vận dụng", type: "Bài tập bảng tính",
    question: "Tại ô D1 có công thức <code>=A1+$B$1</code>. Khi sao chép công thức này xuống ô D2, công thức tại D2 sẽ là:",
    options: ["<code>=A2+$B$1</code>", "<code>=A2+$B$2</code>", "<code>=A1+$B$1</code>", "<code>=A2+B2</code>"],
    answer: 0,
    hints: [
      "Xác định yêu cầu: Quy tắc sao chép địa chỉ tương đối và tuyệt đối.",
      "Chọn quy tắc: A1 (tương đối) đổi thành A2; <code>$B$1</code> (tuyệt đối) giữ nguyên.",
      "Thực hiện: <code>=A2+$B$1</code>.",
      "Kiểm tra: Chính xác.",
      "Kết luận: <code>=A2+$B$1</code>."
    ],
    solution: "A1 là địa chỉ tương đối nên tăng thành A2, còn <code>$B$1</code> là địa chỉ tuyệt đối nên giữ nguyên."
  },
  {
    id: "tex-35", topicKey: "ung-dung", chapter: "Chương 3: Ứng dụng Tin học",
    level: "Vận dụng cao", type: "Bài tập bảng tính",
    question: "Cho bảng tính có C1=4, C2=8, C3=6. Công thức <code>=SUM(C1:C3)/3</code> có giá trị bằng công thức nào dưới đây?",
    options: ["=AVERAGE(C1:C3)", "=MAX(C1:C3)", "=COUNT(C1:C3)", "=MIN(C1:C3)"],
    answer: 0,
    hints: [
      "Xác định yêu cầu: Ý nghĩa của tổng chia cho số lượng phần tử.",
      "Chọn công thức: (4+8+6)/3 = 6 = trung bình cộng.",
      "Thực hiện: Tương đương hàm AVERAGE(C1:C3).",
      "Kiểm tra: Chính xác.",
      "Kết luận: =AVERAGE(C1:C3)."
    ],
    solution: "Tổng của 3 ô chia 3 chính là giá trị trung bình cộng <code>=AVERAGE(C1:C3)</code>."
  },
  {
    id: "tex-36", topicKey: "ung-dung", chapter: "Chương 3: Ứng dụng Tin học",
    level: "Thực hành và giải quyết vấn đề", type: "Trắc nghiệm",
    question: "Khi muốn chèn một bảng (Table) gồm 4 cột và 5 hàng vào văn bản Word/Writer, ta vào thẻ nào?",
    options: ["Insert → Table", "Home → Font", "View → Zoom", "Review → Spelling"],
    answer: 0,
    hints: [
      "Xác định yêu cầu: Thao tác chèn đối tượng vào văn bản.",
      "Chọn menu: Insert (Chèn) → Table (Bảng).",
      "Thực hiện: Đáp án 1.",
      "Kiểm tra: Chính xác.",
      "Kết luận: Insert → Table."
    ],
    solution: "Chọn thẻ <strong>Insert → Table</strong> rồi kéo chọn kích thước 4×5."
  },
  {
    id: "tex-37", topicKey: "ung-dung", chapter: "Chương 3: Ứng dụng Tin học",
    level: "Nhận biết", type: "Trắc nghiệm",
    question: "Trong phần mềm bảng tính, giao của một hàng và một cột được gọi là gì?",
    options: ["Ô tính (Cell)", "Trang tính (Sheet)", "Sổ tính (Workbook)", "Thanh công thức"],
    answer: 0,
    hints: [
      "Xác định yêu cầu: Khái niệm cơ bản của bảng tính.",
      "Chọn khái niệm: Giao của hàng và cột là Ô (Cell).",
      "Thực hiện: Ô tính.",
      "Kiểm tra: Chính xác.",
      "Kết luận: Ô tính."
    ],
    solution: "Giao của một cột và một hàng là một <strong>Ô tính (Cell)</strong>, có địa chỉ dạng CộtHàng (vd: B3)."
  },
  {
    id: "tex-38", topicKey: "ung-dung", chapter: "Chương 3: Ứng dụng Tin học",
    level: "Thông hiểu", type: "Trắc nghiệm",
    question: "Biểu đồ nào phù hợp nhất để theo dõi sự thay đổi nhiệt độ trung bình qua 12 tháng trong năm?",
    options: ["Biểu đồ đường (Line Chart)", "Biểu đồ hình tròn", "Bảng kê văn bản", "Sơ đồ tổ chức"],
    answer: 0,
    hints: [
      "Xác định yêu cầu: Biểu diễn xu hướng biến đổi theo thời gian.",
      "Chọn loại biểu đồ: Biểu đồ đường.",
      "Thực hiện: Nhìn rõ xu hướng tăng/giảm qua từng tháng.",
      "Kiểm tra: Chính xác.",
      "Kết luận: Biểu đồ đường."
    ],
    solution: "Biểu đồ đường (Line Chart) thể hiện tốt nhất sự biến thiên liên tục theo thời gian."
  },

  // === 4. THUẬT TOÁN & LẬP TRÌNH (16 bài) ===
  {
    id: "tex-39", topicKey: "lap-trinh", chapter: "Chương 4: Thuật toán & Lập trình",
    level: "Nhận biết", type: "Trắc nghiệm",
    question: "Ba cấu trúc điều khiển cơ bản trong mọi ngôn ngữ lập trình là gì?",
    options: [
      "Tuần tự, Rẽ nhánh, Lặp",
      "Đọc, Viết, Xóa",
      "Nhân, Chia, Cộng",
      "Mở file, Lưu file, Đóng file"
    ],
    answer: 0,
    hints: [
      "Xác định yêu cầu: 3 cấu trúc điều khiển nền tảng.",
      "Chọn kiến thức: Sequence (Tuần tự), Branching (Rẽ nhánh), Loop (Lặp).",
      "Thực hiện: Đáp án 1.",
      "Kiểm tra: Chính xác.",
      "Kết luận: Tuần tự, Rẽ nhánh, Lặp."
    ],
    solution: "Mọi thuật toán đều xây dựng từ 3 cấu trúc: Tuần tự, Rẽ nhánh và Lặp."
  },
  {
    id: "tex-40", topicKey: "lap-trinh", chapter: "Chương 4: Thuật toán & Lập trình",
    level: "Nhận biết", type: "Điền vào chỗ trống",
    question: "Trong lập trình, vùng nhớ được đặt tên để lưu trữ giá trị có thể thay đổi trong quá trình thực hiện chương trình gọi là ____.",
    answerText: "biến",
    accepts: ["biến", "biến nhớ", "variable"],
    hints: [
      "Xác định yêu cầu: Khái niệm đối lập với 'hằng'.",
      "Chọn từ khóa: Biến (Variable).",
      "Thực hiện: Điền 'biến'.",
      "Kiểm tra: Chính xác.",
      "Kết luận: biến."
    ],
    solution: "Đó là <strong>biến</strong> (Variable)."
  },
  {
    id: "tex-41", topicKey: "lap-trinh", chapter: "Chương 4: Thuật toán & Lập trình",
    level: "Thông hiểu", type: "Sắp xếp các bước thuật toán",
    question: "Sắp xếp các bước thuật toán giải phương trình $ax + b = 0$ ($a \\neq 0$): (1) Xuất nghiệm $x$; (2) Nhập hai số $a, b$; (3) Tính $x = -b / a$; (4) Bắt đầu.",
    options: ["(4) → (2) → (3) → (1)", "(2) → (4) → (3) → (1)", "(4) → (3) → (2) → (1)", "(1) → (2) → (3) → (4)"],
    answer: 0,
    hints: [
      "Xác định yêu cầu: Thứ tự Input → Process → Output.",
      "Chọn bước: Bắt đầu (4) → Nhập a, b (2) → Tính x (3) → Xuất x (1).",
      "Thực hiện: (4) → (2) → (3) → (1).",
      "Kiểm tra: Logic tuần tự chuẩn.",
      "Kết luận: Đáp án 1."
    ],
    solution: "Trình tự đúng: (4) Bắt đầu → (2) Nhập $a, b$ → (3) Tính $x = -b/a$ → (1) Xuất nghiệm $x$."
  },
  {
    id: "tex-42", topicKey: "lap-trinh", chapter: "Chương 4: Thuật toán & Lập trình",
    level: "Thông hiểu", type: "Đọc và sửa lỗi chương trình đơn giản",
    question: "Đoạn mã giả sau: <code>x = 5; Nếu x > 3 thì xuất \"A\" không thì xuất \"B\"</code>. Chương trình sẽ in ra chữ gì?",
    options: ["A", "B", "AB", "Không in gì"],
    answer: 0,
    hints: [
      "Xác định yêu cầu: Chạy tay câu lệnh rẽ nhánh.",
      "Chọn nhánh: Với x = 5, kiểm tra 5 > 3 là Đúng.",
      "Thực hiện: Thực hiện nhánh 'thì' → xuất 'A'.",
      "Kiểm tra: Không chạy nhánh 'không thì'.",
      "Kết luận: A."
    ],
    solution: "Vì $5 > 3$ là đúng nên chương trình thực hiện nhánh đầu và in ra <strong>A</strong>."
  },
  {
    id: "tex-43", topicKey: "lap-trinh", chapter: "Chương 4: Thuật toán & Lập trình",
    level: "Vận dụng", type: "Đọc và sửa lỗi chương trình đơn giản",
    question: "Đoạn lệnh tính tổng từ 1 đến 4 bị viết sai: <code>tong = 1; Lặp i từ 1 đến 4: tong = tong + i</code>. Kết quả hiện tại bị dư thành 11 thay vì 10. Cần sửa dòng nào?",
    options: [
      "Sửa khởi tạo <code>tong = 1</code> thành <code>tong = 0</code>",
      "Sửa <code>tong + i</code> thành <code>tong * i</code>",
      "Sửa vòng lặp đến 5",
      "Không cần sửa gì"
    ],
    answer: 0,
    hints: [
      "Xác định yêu cầu: Tìm lỗi logic (Bug) trong khởi tạo biến tổng.",
      "Chọn nguyên nhân: Tổng ban đầu phải bằng 0 trước khi cộng dồn 1+2+3+4.",
      "Thực hiện: Đổi tong = 1 thành tong = 0.",
      "Kiểm tra: 0 + 1 + 2 + 3 + 4 = 10 (đúng).",
      "Kết luận: Đáp án 1."
    ],
    solution: "Biến tích lũy tổng phải được khởi tạo bằng <strong>0</strong> (<code>tong = 0</code>)."
  },
  {
    id: "tex-44", topicKey: "lap-trinh", chapter: "Chương 4: Thuật toán & Lập trình",
    level: "Vận dụng", type: "Điền vào chỗ trống",
    question: "Cho đoạn lệnh: <code>s = 0; Lặp i từ 1 đến 5: s = s + 2</code>. Sau khi kết thúc vòng lặp, giá trị của <code>s</code> là ____.",
    answerText: "10",
    accepts: ["10"],
    hints: [
      "Xác định yêu cầu: Tính giá trị biến s sau 5 lần lặp.",
      "Chọn phép tính: Mỗi lần lặp s tăng thêm 2.",
      "Thực hiện: 5 lần × 2 = 10.",
      "Kiểm tra: 0 → 2 → 4 → 6 → 8 → 10.",
      "Kết luận: 10."
    ],
    solution: "Vòng lặp chạy 5 lần, mỗi lần cộng 2 vào <code>s</code> (ban đầu 0) → <code>s = 10</code>."
  },
  {
    id: "tex-45", topicKey: "lap-trinh", chapter: "Chương 4: Thuật toán & Lập trình",
    level: "Vận dụng", type: "Trắc nghiệm",
    question: "Áp dụng thuật toán tìm kiếm nhị phân để tìm số <strong>25</strong> trong danh sách đã sắp xếp: <code>[5, 10, 15, 20, 25, 30, 35]</code>. Phần tử đầu tiên được đem ra so sánh (ở chính giữa) là số nào?",
    options: ["20", "5", "25", "35"],
    answer: 0,
    hints: [
      "Xác định yêu cầu: Tìm phần tử đứng giữa danh sách 7 số.",
      "Chọn công thức: Vị trí giữa của 7 phần tử (chỉ số 0..6) là vị trí thứ 4 (chỉ số 3).",
      "Thực hiện: Phần tử ở giữa là 20.",
      "Kiểm tra: Bên trái có 3 số (5,10,15), bên phải có 3 số (25,30,35).",
      "Kết luận: 20."
    ],
    solution: "Phần tử nằm chính giữa danh sách 7 phần tử là <strong>20</strong>."
  },
  {
    id: "tex-46", topicKey: "lap-trinh", chapter: "Chương 4: Thuật toán & Lập trình",
    level: "Vận dụng", type: "Sắp xếp các bước thuật toán",
    question: "Trong thuật toán Sắp xếp nổi bọt (Bubble Sort) tăng dần cho mảng <code>[7, 3, 9]</code>, sau lượt so sánh đầu tiên giữa 7 và 3, mảng trở thành:",
    options: ["[3, 7, 9]", "[7, 9, 3]", "[9, 7, 3]", "[3, 9, 7]"],
    answer: 0,
    hints: [
      "Xác định yêu cầu: Mô phỏng bước 1 của Bubble Sort.",
      "Chọn thao tác: So sánh 7 > 3 → Hoán đổi vị trí 7 và 3.",
      "Thực hiện: [3, 7, 9].",
      "Kiểm tra: Mảng đã tăng dần.",
      "Kết luận: [3, 7, 9]."
    ],
    solution: "Vì 7 > 3, thuật toán đổi chỗ hai phần tử đầu được <code>[3, 7, 9]</code>."
  },
  {
    id: "tex-47", topicKey: "lap-trinh", chapter: "Chương 4: Thuật toán & Lập trình",
    level: "Vận dụng cao", type: "Đọc và sửa lỗi chương trình đơn giản",
    question: "Đoạn lệnh sau bị lỗi vòng lặp vô tận: <code>i = 1; Lặp khi i <= 5: Xuất i</code>. Thiếu câu lệnh nào trong thân vòng lặp?",
    options: ["Thiếu lệnh tăng biến đếm <code>i = i + 1</code>", "Thiếu lệnh <code>i = 0</code>", "Thiếu lệnh xuất 'Hello'", "Không bị lỗi gì"],
    answer: 0,
    hints: [
      "Xác định yêu cầu: Tìm nguyên nhân vòng lặp chạy mãi không dừng.",
      "Chọn nguyên nhân: Biến i luôn bằng 1 nên điều kiện i <= 5 luôn đúng mãi mãi.",
      "Thực hiện: Cần thêm lệnh tăng i = i + 1 sau mỗi lượt.",
      "Kiểm tra: Khi i lên 6, điều kiện sai và vòng lặp dừng.",
      "Kết luận: Thiếu i = i + 1."
    ],
    solution: "Cần thêm <code>i = i + 1</code> để tiến tới điều kiện dừng, tránh treo chương trình."
  },
  {
    id: "tex-48", topicKey: "lap-trinh", chapter: "Chương 4: Thuật toán & Lập trình",
    level: "Nhận biết", type: "Trắc nghiệm",
    question: "Kiểu dữ liệu nào phù hợp để lưu họ tên của một học sinh (ví dụ: 'Nguyễn Minh Anh')?",
    options: ["Xâu ký tự (String)", "Số nguyên (Integer)", "Kiểu logic (Boolean)", "Số thực (Float)"],
    answer: 0,
    hints: [
      "Xác định yêu cầu: Chọn kiểu dữ liệu văn bản.",
      "Chọn khái niệm: Chuỗi chữ cái = Xâu ký tự (String).",
      "Thực hiện: String.",
      "Kiểm tra: Chính xác.",
      "Kết luận: Xâu ký tự."
    ],
    solution: "Họ tên là văn bản nên lưu bằng kiểu <strong>Xâu ký tự (String)</strong>."
  },
  {
    id: "tex-49", topicKey: "lap-trinh", chapter: "Chương 4: Thuật toán & Lập trình",
    level: "Thông hiểu", type: "Đúng/sai",
    question: "Biểu thức điều kiện <code>(8 > 5) VÀ (3 > 10)</code> trả về giá trị Đúng (True). Đúng hay sai?",
    options: ["Đúng", "Sai"],
    answer: 1,
    hints: [
      "Xác định yêu cầu: Tính giá trị phép toán logic VÀ (AND).",
      "Chọn quy tắc: Phép VÀ chỉ đúng khi CẢ HAI vế đều đúng.",
      "Thực hiện: 8 > 5 (Đúng), 3 > 10 (Sai) → Kết quả Sai.",
      "Kiểm tra: Đúng AND Sai = Sai.",
      "Kết luận: Sai."
    ],
    solution: "Sai. Phép VÀ (AND) cho kết quả Sai vì vế <code>3 > 10</code> là Sai."
  },
  {
    id: "tex-50", topicKey: "lap-trinh", chapter: "Chương 4: Thuật toán & Lập trình",
    level: "Vận dụng cao", type: "Điền vào chỗ trống",
    question: "Cho đoạn lệnh: <code>a = 10; b = 3; Nếu a chia lấy dư b == 1 thì kq = a + b không thì kq = a - b</code>. Giá trị của <code>kq</code> là ____.",
    answerText: "13",
    accepts: ["13"],
    hints: [
      "Xác định yêu cầu: Tính phép chia lấy dư (10 mod 3) rồi rẽ nhánh.",
      "Chọn phép toán: 10 chia 3 được 3 dư 1 → điều kiện ĐÚNG.",
      "Thực hiện: kq = 10 + 3 = 13.",
      "Kiểm tra: Chính xác.",
      "Kết luận: 13."
    ],
    solution: "10 chia 3 dư 1 (điều kiện đúng), nên <code>kq = 10 + 3 = 13</code>."
  },
  {
    id: "tex-51", topicKey: "lap-trinh", chapter: "Chương 4: Thuật toán & Lập trình",
    level: "Thực hành và giải quyết vấn đề", type: "Trắc nghiệm",
    question: "Để tính chu vi hình tròn khi biết bán kính $R$, bước nào là Đầu vào (Input) và Đầu ra (Output)?",
    options: [
      "Input: Bán kính R; Output: Chu vi C = 2 × 3.14 × R",
      "Input: Chu vi C; Output: Số 3.14",
      "Input: Diện tích; Output: Bán kính",
      "Không có đầu vào"
    ],
    answer: 0,
    hints: [
      "Xác định yêu cầu: Xác định Input và Output của bài toán.",
      "Chọn dữ kiện: Đề cho biết bán kính R (Input), cần tìm chu vi C (Output).",
      "Thực hiện: Đáp án 1.",
      "Kiểm tra: Chính xác.",
      "Kết luận: Đáp án 1."
    ],
    solution: "Input là dữ liệu đã biết (bán kính $R$), Output là kết quả cần tìm (chu vi $C$)."
  },
  {
    id: "tex-52", topicKey: "lap-trinh", chapter: "Chương 4: Thuật toán & Lập trình",
    level: "Vận dụng", type: "Trắc nghiệm",
    question: "Trong ngôn ngữ lập trình khối (như Scratch), nhóm lệnh nào dùng để tạo các khối điều khiển <code>Nếu... thì</code> và <code>Lặp lại... lần</code>?",
    options: ["Điều khiển (Control)", "Chuyển động (Motion)", "Hiển thị (Looks)", "Âm thanh (Sound)"],
    answer: 0,
    hints: [
      "Xác định yêu cầu: Nhóm khối lệnh rẽ nhánh và lặp trong Scratch.",
      "Chọn nhóm: Control (Điều khiển, màu cam).",
      "Thực hiện: Điều khiển (Control).",
      "Kiểm tra: Chính xác.",
      "Kết luận: Điều khiển (Control)."
    ],
    solution: "Nhóm lệnh <strong>Điều khiển (Control)</strong> chứa các khối rẽ nhánh và vòng lặp."
  },
  {
    id: "tex-53", topicKey: "lap-trinh", chapter: "Chương 4: Thuật toán & Lập trình",
    level: "Vận dụng", type: "Trắc nghiệm",
    question: "Để hoán đổi giá trị của hai biến <code>a</code> và <code>b</code> bằng biến trung gian <code>tam</code>, thứ tự đúng là:",
    options: [
      "tam = a; a = b; b = tam",
      "a = b; b = a",
      "tam = a; b = a; a = tam",
      "a = tam; b = a"
    ],
    answer: 0,
    hints: [
      "Xác định yêu cầu: Thuật toán hoán đổi giá trị 2 biến.",
      "Chọn cách làm: Cất a vào cốc tạm (tam = a) → đổ b sang a (a = b) → đổ tạm sang b (b = tam).",
      "Thực hiện: tam = a; a = b; b = tam.",
      "Kiểm tra: Nếu làm a=b; b=a thì mất giá trị ban đầu của a.",
      "Kết luận: Đáp án 1."
    ],
    solution: "Cần biến trung gian <code>tam</code> giữ giá trị của <code>a</code> trước khi ghi đè <code>a = b</code>."
  },
  {
    id: "tex-54", topicKey: "lap-trinh", chapter: "Chương 4: Thuật toán & Lập trình",
    level: "Thực hành và giải quyết vấn đề", type: "Trắc nghiệm",
    question: "Khi kiểm thử một chương trình kiểm tra số chẵn/lẻ, bộ dữ liệu thử (Test case) nào đầy đủ nhất?",
    options: [
      "Thử cả số chẵn (vd: 4), số lẻ (vd: 7), số 0 và số âm (vd: -2)",
      "Chỉ thử đúng một số 2",
      "Không cần chạy thử",
      "Chỉ nhập chữ cái vào"
    ],
    answer: 0,
    hints: [
      "Xác định yêu cầu: Kỹ năng kiểm thử (Testing) chương trình.",
      "Chọn chiến lược: Thử nhiều trường hợp đại diện và trường hợp biên (0, số âm).",
      "Thực hiện: Đáp án 1.",
      "Kiểm tra: Giúp phát hiện lỗi logic tiềm ẩn.",
      "Kết luận: Đáp án 1."
    ],
    solution: "Kiểm thử tốt cần bao gồm số chẵn, số lẻ, số 0 và số âm để đảm bảo thuật toán đúng mọi trường hợp."
  }
];
