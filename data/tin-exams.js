window.TIN8_DATA = window.TIN8_DATA || {};

window.TIN8_DATA.exams = {
  coreExams: [
    {
      id: "tin-15p",
      title: "Kiểm tra 15 phút – Phần cứng, Mạng & An toàn thông tin",
      mode: "15p",
      durationMin: 15,
      level: "Trung bình",
      description: "Đề kiểm tra nhanh 15 phút gồm trắc nghiệm và điền đáp số về máy tính, mạng và bảo mật tài khoản.",
      questions: [
        {
          id: "t15-1", type: "mcq", topicKey: "may-tinh", points: 2,
          question: "Linh kiện nào dùng để lưu trữ tạm thời các chương trình đang chạy (mất dữ liệu khi mất điện)?",
          options: ["RAM", "Ổ cứng SSD", "CPU", "Bàn phím"],
          answer: 0,
          solution: "RAM là bộ nhớ khả biến, lưu dữ liệu tạm thời khi máy hoạt động."
        },
        {
          id: "t15-2", type: "mcq", topicKey: "mang", points: 2,
          question: "Mạng cục bộ trong phạm vi một phòng học hoặc tòa nhà gọi là:",
          options: ["LAN", "WAN", "Internet", "GPS"],
          answer: 0,
          solution: "LAN (Local Area Network) là mạng cục bộ."
        },
        {
          id: "t15-3", type: "mcq", topicKey: "an-toan", points: 2,
          question: "Mật khẩu nào dưới đây đạt chuẩn an toàn cao nhất?",
          options: ["Lop8Tin@2026#", "12345678", "password", "20122012"],
          answer: 0,
          solution: "'Lop8Tin@2026#' dài và có đủ chữ hoa, chữ thường, số, ký tự đặc biệt."
        },
        {
          id: "t15-4", type: "mcq", topicKey: "an-toan", points: 2,
          question: "Khi sử dụng AI hỗ trợ học tập, nguyên tắc quan trọng nhất là:",
          options: [
            "Dùng AI để tham khảo, giải thích và luôn kiểm chứng thông tin từ nguồn chính thống",
            "Tin tưởng tuyệt đối 100% mọi câu trả lời của AI",
            "Nhập mật khẩu tài khoản của mình cho AI nhớ hộ",
            "Nộp nguyên văn bài của AI mà không đọc lại"
          ],
          answer: 0,
          solution: "Luôn dùng AI trung thực và kiểm chứng lại thông tin."
        },
        {
          id: "t15-5", type: "fill", topicKey: "mang", points: 2,
          question: "Trên Google, để tìm kiếm chính xác nguyên văn một cụm từ, ta đặt cụm từ đó trong cặp dấu ____ (viết tên dấu).",
          accepts: ["ngoặc kép", "dấu ngoặc kép", "\"\""],
          solution: "Dấu ngoặc kép \"...\"."
        }
      ]
    },
    {
      id: "tin-45p",
      title: "Kiểm tra 45 phút – Bảng tính, Soạn thảo & Thuật toán",
      mode: "45p",
      durationMin: 45,
      level: "Trung bình - Khá",
      description: "Đề kiểm tra 1 tiết kết hợp trắc nghiệm, công thức bảng tính và bài tập viết/đọc thuật toán.",
      questions: [
        {
          id: "t45-1", type: "mcq", topicKey: "ung-dung", points: 1.5,
          question: "Trong bảng tính, công thức nào tính tổng giá trị các ô từ A1 đến A10?",
          options: ["=SUM(A1:A10)", "=AVERAGE(A1:A10)", "SUM(A1:A10)", "=MAX(A1:A10)"],
          answer: 0,
          solution: "Hàm tính tổng là SUM và phải bắt đầu bằng dấu '='."
        },
        {
          id: "t45-2", type: "mcq", topicKey: "ung-dung", points: 1.5,
          question: "Địa chỉ ô nào là địa chỉ tuyệt đối?",
          options: ["<code>$C$5</code>", "<code>C5</code>", "<code>$C5</code>", "<code>C$5</code>"],
          answer: 0,
          solution: "<code>$C$5</code> cố định cả cột C và hàng 5."
        },
        {
          id: "t45-3", type: "mcq", topicKey: "lap-trinh", points: 1.5,
          question: "Điều kiện để áp dụng thuật toán tìm kiếm nhị phân là:",
          options: [
            "Danh sách phải được sắp xếp theo thứ tự",
            "Danh sách phải có số lượng chẵn",
            "Danh sách chỉ gồm các số âm",
            "Không cần điều kiện gì"
          ],
          answer: 0,
          solution: "Tìm kiếm nhị phân chỉ chạy đúng trên danh sách đã sắp xếp."
        },
        {
          id: "t45-4", type: "fill", topicKey: "lap-trinh", points: 2,
          question: "Cho đoạn lệnh: <code>tong = 0; Lặp i từ 1 đến 3: tong = tong + i</code>. Giá trị cuối cùng của <code>tong</code> là ____.",
          accepts: ["6"],
          solution: "0 + 1 + 2 + 3 = 6."
        },
        {
          id: "t45-5", type: "essay", topicKey: "lap-trinh", points: 3.5,
          question: "Thực hành / Tự luận: Hãy mô tả các bước thuật toán (hoặc mã giả) nhập vào điểm trung bình $d$ của học sinh và in ra 'Đạt' nếu $d \\ge 5$, ngược lại in ra 'Chưa đạt'.",
          rubric: [
            "Xác định đúng Đầu vào (điểm d) và Đầu ra (thông báo Đạt / Chưa đạt) (1 điểm).",
            "Sử dụng đúng cấu trúc rẽ nhánh Nếu d >= 5 thì ... không thì ... (2 điểm).",
            "Trình bày rõ ràng từng bước Bắt đầu → Nhập → Xử lý → Xuất → Kết thúc (0.5 điểm)."
          ],
          solution: "Bước 1: Bắt đầu. Bước 2: Nhập điểm d. Bước 3: Nếu d >= 5 thì xuất 'Đạt', ngược lại xuất 'Chưa đạt'. Bước 4: Kết thúc."
        }
      ]
    },
    {
      id: "tin-chuong",
      title: "Đề ôn tập Chương 4 – Thuật toán & Lập trình cơ bản",
      mode: "chapter",
      durationMin: 30,
      level: "Khá",
      description: "Ôn tập chuyên sâu về biến, 3 cấu trúc điều khiển, sắp xếp nổi bọt, tìm kiếm và sửa lỗi chương trình.",
      questions: [
        {
          id: "tc-1", type: "mcq", topicKey: "lap-trinh", points: 2,
          question: "Kiểu dữ liệu nào lưu giá trị Đúng/Sai (True/False)?",
          options: ["Kiểu logic (Boolean)", "Xâu ký tự (String)", "Số nguyên", "Số thực"],
          answer: 0,
          solution: "Kiểu logic (Boolean) chỉ có 2 giá trị Đúng hoặc Sai."
        },
        {
          id: "tc-2", type: "mcq", topicKey: "lap-trinh", points: 2,
          question: "Trong sơ đồ khối, hình bình hành thường dùng để biểu diễn bước nào?",
          options: ["Nhập / Xuất dữ liệu (Input / Output)", "Kiểm tra điều kiện", "Phép gán tính toán", "Kết thúc"],
          answer: 0,
          solution: "Hình bình hành dùng cho thao tác Nhập/Xuất dữ liệu."
        },
        {
          id: "tc-3", type: "mcq", topicKey: "lap-trinh", points: 2,
          question: "Khi chạy Sắp xếp nổi bọt tăng dần cho <code>[9, 4, 2]</code>, sau lần đổi chỗ đầu tiên (9 và 4), dãy là:",
          options: ["[4, 9, 2]", "[2, 4, 9]", "[9, 2, 4]", "[4, 2, 9]"],
          answer: 0,
          solution: "So sánh 9 > 4 → đổi chỗ thành [4, 9, 2]."
        },
        {
          id: "tc-4", type: "essay", topicKey: "lap-trinh", points: 4,
          question: "Tự luận: Giải thích lỗi sai trong đoạn lệnh tính tích $1 \\cdot 2 \\cdot 3 \\cdot 4$: <code>tich = 0; Lặp i từ 1 đến 4: tich = tich * i</code> và viết lại cho đúng.",
          rubric: [
            "Chỉ ra lỗi sai: khởi tạo tich = 0 khiến mọi phép nhân đều bằng 0 (2 điểm).",
            "Sửa đúng thành tich = 1 (2 điểm)."
          ],
          solution: "Vì khởi tạo <code>tich = 0</code> nên 0 × i luôn bằng 0. Phải sửa thành <code>tich = 1</code> để kết quả bằng 24."
        }
      ]
    },
    {
      id: "tin-final",
      title: "Đề Ôn Thi Tổng Hợp Hết Môn Tin Học Lớp 8 (60 phút)",
      mode: "final",
      durationMin: 60,
      level: "Tổng hợp chuẩn",
      description: "Đề thi học kỳ tổng hợp bao phủ cả 5 mảng: Máy tính, Mạng, Ứng dụng (Bảng tính/Soạn thảo), Lập trình và An toàn thông tin.",
      questions: [
        {
          id: "tf-1", type: "mcq", topicKey: "may-tinh", points: 1.5,
          question: "Thiết bị nào sau đây là bộ nhớ ngoài lưu trữ dữ liệu lâu dài ngay cả khi tắt máy?",
          options: ["Ổ cứng SSD", "RAM", "CPU", "Thanh ghi"],
          answer: 0,
          solution: "Ổ cứng SSD là bộ nhớ ngoài lưu trữ bền vững."
        },
        {
          id: "tf-2", type: "mcq", topicKey: "mang", points: 1.5,
          question: "Thiết bị nào dùng để định tuyến gói tin kết nối mạng gia đình với Internet?",
          options: ["Router", "Chuột không dây", "Máy in", "Webcam"],
          answer: 0,
          solution: "Router định tuyến gói tin giữa các mạng."
        },
        {
          id: "tf-3", type: "mcq", topicKey: "ung-dung", points: 1.5,
          question: "Để theo dõi xu hướng điểm số qua các tháng trong năm, biểu đồ nào phù hợp nhất?",
          options: ["Biểu đồ đường", "Biểu đồ tròn", "Biểu đồ cột chồng 100%", "Không có biểu đồ"],
          answer: 0,
          solution: "Biểu đồ đường thể hiện rõ xu hướng thay đổi theo thời gian."
        },
        {
          id: "tf-4", type: "mcq", topicKey: "an-toan", points: 1.5,
          question: "Hành động nào giúp bảo vệ tài khoản tốt nhất trước nguy cơ bị đánh cắp mật khẩu?",
          options: [
            "Đặt mật khẩu mạnh riêng biệt và bật xác thực 2 yếu tố (2FA)",
            "Dùng ngày sinh làm mật khẩu cho dễ nhớ",
            "Lưu mật khẩu trên máy tính phòng học",
            "Chia sẻ mã OTP cho bạn thân"
          ],
          answer: 0,
          solution: "Mật khẩu mạnh + 2FA là lớp bảo vệ tiêu chuẩn."
        },
        {
          id: "tf-5", type: "fill", topicKey: "ung-dung", points: 1.5,
          question: "Cho A1=6, A2=8, A3=10. Công thức <code>=MAX(A1:A3)</code> trả về giá trị ____.",
          accepts: ["10"],
          solution: "MAX(6, 8, 10) = 10."
        },
        {
          id: "tf-6", type: "essay", topicKey: "lap-trinh", points: 2.5,
          question: "Tự luận: Nêu các bước thuật toán đếm xem trong 3 số $a, b, c$ nhập vào có bao nhiêu số dương ($> 0$).",
          rubric: [
            "Khởi tạo biến dem = 0 (0.5 điểm).",
            "Kiểm tra lần lượt từng số: Nếu a > 0 thì dem = dem + 1 (tương tự cho b, c) (1.5 điểm).",
            "Xuất giá trị dem và kết thúc (0.5 điểm)."
          ],
          solution: "Đặt <code>dem = 0</code>. Lần lượt kiểm tra: Nếu <code>a > 0</code> thì tăng <code>dem</code> lên 1; làm tương tự với <code>b</code> và <code>c</code>. Cuối cùng xuất <code>dem</code>."
        }
      ]
    }
  ]
};
