window.LY8_DATA = window.LY8_DATA || {};

window.LY8_DATA.exercises = [
  // === CHƯƠNG 1: CƠ HỌC (16 bài) ===
  {
    id: "lex-01", topicKey: "co-hoc", chapter: "Chương 1: Cơ học",
    level: "Nhận biết", type: "Trắc nghiệm",
    question: "Hành khách ngồi trên toa tàu đang chạy thẳng đều sẽ chuyển động so với vật mốc nào dưới đây?",
    options: ["Cột đèn bên đường ray", "Ghế ngồi trên toa tàu", "Người lái tàu", "Vali đặt trên giá hành lý"],
    answer: 0,
    hints: [
      "Xác định dữ kiện: Hành khách ngồi yên trên toa tàu.",
      "Chọn khái niệm: Chuyển động là sự thay đổi vị trí theo thời gian so với vật mốc.",
      "Lập luận: Vị trí hành khách thay đổi so với cột đèn bên đường.",
      "Kiểm tra: So với ghế, người lái tàu, vali thì vị trí không đổi.",
      "Kết luận: Cột đèn bên đường ray."
    ],
    solution: "Hành khách thay đổi vị trí theo thời gian so với cột đèn bên đường ray."
  },
  {
    id: "lex-02", topicKey: "co-hoc", chapter: "Chương 1: Cơ học",
    level: "Thông hiểu", type: "Tính toán vật lý",
    question: "Đổi đơn vị vận tốc: $36\\text{ km/h}$ bằng bao nhiêu $\\text{m/s}$?",
    answerText: "10",
    accepts: ["10", "10m/s", "10 m/s"],
    hints: [
      "Xác định dữ kiện: $v = 36\\text{ km/h}$.",
      "Chọn công thức: Muốn đổi km/h sang m/s ta chia cho $3.6$.",
      "Thay số: $36 : 3.6 = 10$.",
      "Kiểm tra đơn vị: m/s.",
      "Kết luận: 10 m/s."
    ],
    solution: "$36\\text{ km/h} = \\frac{36\\,000\\text{ m}}{3600\\text{ s}} = 10\\text{ m/s}$."
  },
  {
    id: "lex-03", topicKey: "co-hoc", chapter: "Chương 1: Cơ học",
    level: "Thông hiểu", type: "Tính toán vật lý",
    question: "Một ô tô chạy với vận tốc $54\\text{ km/h}$ trong thời gian $20\\text{ phút}$. Quãng đường ô tô đi được là ____ km.",
    answerText: "18",
    accepts: ["18", "18km", "18 km"],
    hints: [
      "Xác định dữ kiện: $v = 54\\text{ km/h}$, $t = 20\\text{ phút} = \\frac{1}{3}\\text{ giờ}$.",
      "Chọn công thức: $s = v \\cdot t$.",
      "Thay số: $s = 54 \\cdot \\frac{1}{3} = 18$.",
      "Kiểm tra đơn vị: km (nhớ đổi phút sang giờ!).",
      "Kết luận: 18 km."
    ],
    solution: "Đổi $t = 20\\text{ phút} = \\frac{1}{3}\\text{ h} \\Rightarrow s = 54 \\cdot \\frac{1}{3} = 18\\text{ km}$."
  },
  {
    id: "lex-04", topicKey: "co-hoc", chapter: "Chương 1: Cơ học",
    level: "Vận dụng", type: "Tính toán vật lý",
    question: "Một người đi xe máy nửa quãng đường đầu ($30\\text{ km}$) với vận tốc $30\\text{ km/h}$, nửa quãng đường sau ($30\\text{ km}$) với vận tốc $60\\text{ km/h}$. Vận tốc trung bình trên cả quãng đường là ____ km/h.",
    answerText: "40",
    accepts: ["40", "40km/h"],
    hints: [
      "Xác định dữ kiện: $s_1 = 30\\text{ km}, v_1 = 30\\text{ km/h} \\Rightarrow t_1 = 1\\text{ h}$; $s_2 = 30\\text{ km}, v_2 = 60\\text{ km/h} \\Rightarrow t_2 = 0.5\\text{ h}$.",
      "Chọn công thức: $v_{\\text{tb}} = \\frac{s_1 + s_2}{t_1 + t_2}$.",
      "Thay số: $\\frac{30 + 30}{1 + 0.5} = \\frac{60}{1.5} = 40$.",
      "Kiểm tra: KHÔNG lấy $(30+60)/2 = 45$!",
      "Kết luận: 40 km/h."
    ],
    solution: "$t_1 = 1\\text{ h}, t_2 = 0.5\\text{ h} \\Rightarrow v_{\\text{tb}} = \\frac{60}{1.5} = 40\\text{ km/h}$."
  },
  {
    id: "lex-05", topicKey: "co-hoc", chapter: "Chương 1: Cơ học",
    level: "Nhận biết", type: "Nối đại lượng – công thức – đơn vị",
    question: "Ghép đúng Đại lượng – Đơn vị đo chuẩn (SI): Đơn vị đo của Lực là:",
    options: ["Niutơn (N)", "Jun (J)", "Oát (W)", "Paxcan (Pa)"],
    answer: 0,
    hints: [
      "Xác định dữ kiện: Đơn vị của lực.",
      "Chọn kiến thức: Lực (N), Công (J), Công suất (W), Áp suất (Pa).",
      "Kiểm tra: Chính xác.",
      "Kết luận: Niutơn (N)."
    ],
    solution: "Đơn vị đo lực là <strong>Niutơn (N)</strong>."
  },
  {
    id: "lex-06", topicKey: "co-hoc", chapter: "Chương 1: Cơ học",
    level: "Nhận biết", type: "Đúng/sai",
    question: "Lực là một đại lượng vectơ vì nó vừa có độ lớn, vừa có phương và chiều xác định. Đúng hay sai?",
    options: ["Đúng", "Sai"],
    answer: 0,
    hints: [
      "Xác định dữ kiện: Đặc trưng của lực.",
      "Chọn kiến thức: Lực có 4 yếu tố: điểm đặt, phương, chiều, độ lớn.",
      "Kiểm tra: Đúng.",
      "Kết luận: Đúng."
    ],
    solution: "Đúng. Lực là đại lượng vectơ."
  },
  {
    id: "lex-07", topicKey: "co-hoc", chapter: "Chương 1: Cơ học",
    level: "Thông hiểu", type: "Trắc nghiệm",
    question: "Một quyển sách nằm yên trên mặt bàn nằm ngang chịu tác dụng của hai lực cân bằng là:",
    options: [
      "Trọng lực hướng xuống và lực nâng (phản lực) của mặt bàn hướng lên",
      "Trọng lực và lực ma sát",
      "Lực kéo và lực đẩy",
      "Không chịu lực nào"
    ],
    answer: 0,
    hints: [
      "Xác định dữ kiện: Vật nằm yên trên mặt bàn ngang.",
      "Chọn kiến thức: Hai lực cân bằng cùng phương, ngược chiều, cùng độ lớn.",
      "Lập luận: Trọng lực kéo xuống, mặt bàn nâng lên.",
      "Kiểm tra: Đáp án 1.",
      "Kết luận: Đáp án 1."
    ],
    solution: "Quyển sách đứng yên dưới tác dụng của trọng lực và lực nâng của mặt bàn."
  },
  {
    id: "lex-08", topicKey: "co-hoc", chapter: "Chương 1: Cơ học",
    level: "Thông hiểu", type: "Bài tập thực tiễn",
    question: "Khi vẩy mạnh chiếc bút máy, giọt mực bị văng ra khỏi ngòi bút là do hiện tượng nào?",
    options: ["Quán tính", "Lực đẩy Ác-si-mét", "Áp suất khí quyển", "Dẫn nhiệt"],
    answer: 0,
    hints: [
      "Xác định dữ kiện: Bút dừng lại đột ngột, mực tiếp tục chuyển động.",
      "Chọn khái niệm: Quán tính giữ nguyên vận tốc chuyển động.",
      "Kiểm tra: Đáp án 1.",
      "Kết luận: Quán tính."
    ],
    solution: "Khi tay và bút dừng đột ngột, giọt mực theo quán tính tiếp tục chuyển động nên văng ra ngoài."
  },
  {
    id: "lex-09", topicKey: "co-hoc", chapter: "Chương 1: Cơ học",
    level: "Thông hiểu", type: "Trắc nghiệm",
    question: "Trong các trường hợp sau, trường hợp nào lực ma sát là <strong>có ích</strong>?",
    options: [
      "Ma sát giữa đế giày và mặt đường giúp ta bước đi không bị trượt ngã",
      "Ma sát làm mòn lốp xe và xích xe đạp",
      "Ma sát làm nóng trục quay động cơ",
      "Ma sát cản trở chuyển động của tàu hỏa"
    ],
    answer: 0,
    hints: [
      "Xác định dữ kiện: Tìm ma sát có lợi cho đời sống.",
      "Lập luận: Không có ma sát với mặt đường, ta sẽ bị trượt ngã ngay.",
      "Kiểm tra: Đáp án 1.",
      "Kết luận: Đáp án 1."
    ],
    solution: "Ma sát giữa đế giày và mặt đường giúp bám đường và bước đi an toàn."
  },
  {
    id: "lex-10", topicKey: "co-hoc", chapter: "Chương 1: Cơ học",
    level: "Vận dụng", type: "Đọc đồ thị và bảng số liệu",
    question: "Bảng số liệu ghi chuyển động của một xe: lúc $t=0\\text{ s}$ ở $s=0\\text{ m}$; $t=2\\text{ s}$ ở $s=10\\text{ m}$; $t=4\\text{ s}$ ở $s=20\\text{ m}$; $t=6\\text{ s}$ ở $s=30\\text{ m}$. Vận tốc của xe là ____ m/s.",
    answerText: "5",
    accepts: ["5", "5m/s", "5 m/s"],
    hints: [
      "Xác định dữ kiện: Sau mỗi $2\\text{ s}$ xe đi được $10\\text{ m}$.",
      "Chọn công thức: $v = \\frac{s}{t}$.",
      "Thay số: $v = \\frac{10}{2} = 5$.",
      "Kiểm tra đơn vị: m/s.",
      "Kết luận: 5 m/s."
    ],
    solution: "Xe chuyển động đều với $v = \\frac{30}{6} = 5\\text{ m/s}$."
  },
  {
    id: "lex-11", topicKey: "co-hoc", chapter: "Chương 1: Cơ học",
    level: "Vận dụng", type: "Điền vào chỗ trống",
    question: "Một vật có khối lượng $4.5\\text{ kg}$. Trọng lượng của vật đó (lấy $g = 10$) là ____ N.",
    answerText: "45",
    accepts: ["45", "45N", "45 N"],
    hints: [
      "Xác định dữ kiện: $m = 4.5\\text{ kg}$.",
      "Chọn công thức: $P = 10 \\cdot m$.",
      "Thay số: $10 \\cdot 4.5 = 45$.",
      "Kiểm tra đơn vị: Niutơn (N).",
      "Kết luận: 45 N."
    ],
    solution: "$P = 10 \\cdot 4.5 = 45\\text{ N}$."
  },
  {
    id: "lex-12", topicKey: "co-hoc", chapter: "Chương 1: Cơ học",
    level: "Vận dụng cao", type: "Tính toán vật lý",
    question: "Hai người xuất phát cùng lúc từ hai điểm A và B cách nhau $60\\text{ km}$, đi ngược chiều nhau với vận tốc lần lượt là $12\\text{ km/h}$ và $18\\text{ km/h}$. Sau bao lâu hai người gặp nhau?",
    answerText: "2",
    accepts: ["2", "2h", "2 giờ"],
    hints: [
      "Xác định dữ kiện: $s = 60\\text{ km}, v_1 = 12, v_2 = 18$, đi ngược chiều.",
      "Chọn công thức: Tổng vận tốc $v = v_1 + v_2 = 30\\text{ km/h}$; $t = \\frac{s}{v_1 + v_2}$.",
      "Thay số: $t = \\frac{60}{12 + 18} = 2$.",
      "Kiểm tra đơn vị: giờ.",
      "Kết luận: 2 giờ."
    ],
    solution: "$t = \\frac{60}{12 + 18} = 2\\text{ giờ}$."
  },
  {
    id: "lex-13", topicKey: "co-hoc", chapter: "Chương 1: Cơ học",
    level: "Nhận biết", type: "Trắc nghiệm",
    question: "Dụng cụ nào dùng để đo cường độ của lực trong phòng thí nghiệm?",
    options: ["Lực kế", "Nhiệt kế", "Tốc kế", "Ampe kế"],
    answer: 0,
    hints: [
      "Xác định dữ kiện: Dụng cụ đo lực.",
      "Chọn kiến thức: Lực kế lò xo.",
      "Kiểm tra: Nhiệt kế đo nhiệt độ, tốc kế đo tốc độ.",
      "Kết luận: Lực kế."
    ],
    solution: "Lực kế dùng để đo độ lớn của lực."
  },
  {
    id: "lex-14", topicKey: "co-hoc", chapter: "Chương 1: Cơ học",
    level: "Thông hiểu", type: "Trắc nghiệm",
    question: "Để giảm ma sát ở các trục quay xe đạp, người ta thường lắp ổ bi nhằm mục đích:",
    options: [
      "Thay thế ma sát trượt bằng ma sát lăn (nhỏ hơn nhiều)",
      "Tăng ma sát nghỉ",
      "Tăng trọng lượng xe",
      "Làm đẹp bánh xe"
    ],
    answer: 0,
    hints: [
      "Xác định dữ kiện: Vai trò của vòng bi.",
      "Chọn kiến thức: Ma sát lăn nhỏ hơn ma sát trượt rất nhiều.",
      "Kiểm tra: Đáp án 1.",
      "Kết luận: Đáp án 1."
    ],
    solution: "Ổ bi giúp chuyển ma sát trượt thành ma sát lăn, giảm lực cản đáng kể."
  },
  {
    id: "lex-15", topicKey: "co-hoc", chapter: "Chương 1: Cơ học",
    level: "Vận dụng", type: "Đọc đồ thị và bảng số liệu",
    question: "Trong một thí nghiệm đo thời gian xe lăn đi quãng đường $1\\text{ m}$ qua 3 lần đo được kết quả: $2.1\\text{ s}; 1.9\\text{ s}; 2.0\\text{ s}$. Giá trị trung bình thời gian và vận tốc trung bình là:",
    options: ["$2.0\\text{ s}$ và $0.5\\text{ m/s}$", "$2.0\\text{ s}$ và $2.0\\text{ m/s}$", "$6.0\\text{ s}$ và $0.16\\text{ m/s}$", "$1.9\\text{ s}$ và $0.52\\text{ m/s}$"],
    answer: 0,
    hints: [
      "Xác định dữ kiện: 3 lần đo $2.1, 1.9, 2.0$, $s = 1\\text{ m}$.",
      "Chọn công thức: $\\bar{t} = (2.1+1.9+2.0)/3 = 2.0\\text{ s}$; $v = s/\\bar{t}$.",
      "Thay số: $v = 1 / 2.0 = 0.5\\text{ m/s}$.",
      "Kiểm tra đơn vị: s và m/s.",
      "Kết luận: 2.0 s và 0.5 m/s."
    ],
    solution: "$\\bar{t} = 2.0\\text{ s} \\Rightarrow v = \\frac{1}{2.0} = 0.5\\text{ m/s}$."
  },
  {
    id: "lex-16", topicKey: "co-hoc", chapter: "Chương 1: Cơ học",
    level: "Vận dụng cao", type: "Tính toán vật lý",
    question: "Một vectơ lực $\\vec{F}$ biểu diễn theo tỉ xích $1\\text{ cm}$ ứng với $15\\text{ N}$ có độ dài $4\\text{ cm}$. Độ lớn của lực $F$ là ____ N.",
    answerText: "60",
    accepts: ["60", "60N", "60 N"],
    hints: [
      "Xác định dữ kiện: 1 cm = 15 N, dài 4 cm.",
      "Chọn phép tính: $F = 4 \\cdot 15$.",
      "Thay số: $60\\text{ N}$.",
      "Kiểm tra đơn vị: N.",
      "Kết luận: 60 N."
    ],
    solution: "$F = 4 \\cdot 15 = 60\\text{ N}$."
  },

  // === CHƯƠNG 2: ÁP SUẤT & LỰC ĐẨY ÁC-SI-MÉT (15 bài) ===
  {
    id: "lex-17", topicKey: "ap-suat", chapter: "Chương 2: Áp suất & Ác-si-mét",
    level: "Nhận biết", type: "Nối đại lượng – công thức – đơn vị",
    question: "Công thức tính áp suất chất rắn và đơn vị chuẩn của áp suất là:",
    options: ["$p = \\frac{F}{S}$ (đơn vị Pa hoặc $\\text{N/m}^2$)", "$p = F \\cdot S$ (đơn vị J)", "$p = \\frac{S}{F}$ (đơn vị N)", "$p = d \\cdot V$ (đơn vị W)"],
    answer: 0,
    hints: [
      "Xác định dữ kiện: Công thức áp suất chất rắn.",
      "Chọn kiến thức: Áp suất = Áp lực / Diện tích bị ép.",
      "Kiểm tra đơn vị: N / m² = Pa.",
      "Kết luận: $p = F / S$ (Pa)."
    ],
    solution: "$p = \\frac{F}{S}$, đơn vị chuẩn là Pascal (Pa) = $\\text{N/m}^2$."
  },
  {
    id: "lex-18", topicKey: "ap-suat", chapter: "Chương 2: Áp suất & Ác-si-mét",
    level: "Thông hiểu", type: "Tính toán vật lý",
    question: "Một người nặng $50\\text{ kg}$ ($P = 500\\text{ N}$) đứng trên mặt đất với tổng diện tích tiếp xúc hai bàn chân là $0.025\\text{ m}^2$. Áp suất người đó tác dụng lên mặt đất là ____ Pa.",
    answerText: "20000",
    accepts: ["20000", "20.000", "20000pa"],
    hints: [
      "Xác định dữ kiện: $F = 500\\text{ N}$, $S = 0.025\\text{ m}^2$.",
      "Chọn công thức: $p = \\frac{F}{S}$.",
      "Thay số: $p = \\frac{500}{0.025} = 20\\,000$.",
      "Kiểm tra đơn vị: Pa.",
      "Kết luận: 20000 Pa."
    ],
    solution: "$p = \\frac{500}{0.025} = 20\\,000\\text{ Pa}$."
  },
  {
    id: "lex-19", topicKey: "ap-suat", chapter: "Chương 2: Áp suất & Ác-si-mét",
    level: "Thông hiểu", type: "Bài tập thực tiễn",
    question: "Tại sao xe tăng nặng hàng chục tấn lại chạy được trên đất bùn mà ô tô con nhẹ hơn lại dễ bị lún?",
    options: [
      "Vì xe tăng có bản xích rộng làm tăng diện tích tiếp xúc $S$, nên áp suất lên mặt đất nhỏ hơn",
      "Vì xe tăng không chịu trọng lực",
      "Vì xe tăng đi nhanh hơn",
      "Vì bánh xe tăng nhỏ hơn bánh ô tô"
    ],
    answer: 0,
    hints: [
      "Xác định dữ kiện: So sánh diện tích tiếp xúc $S$ của xích xe tăng và lốp ô tô.",
      "Chọn công thức: $p = \\frac{F}{S}$ (S càng lớn thì p càng nhỏ).",
      "Lập luận: Dải xích rộng dàn đều trọng lượng ra diện tích lớn.",
      "Kiểm tra: Đáp án 1.",
      "Kết luận: Tăng $S$ để giảm áp suất $p$."
    ],
    solution: "Dải xích rộng làm tăng diện tích bị ép $S$, giúp giảm áp suất $p$ lên nền đất mềm."
  },
  {
    id: "lex-20", topicKey: "ap-suat", chapter: "Chương 2: Áp suất & Ác-si-mét",
    level: "Thông hiểu", type: "Tính toán vật lý",
    question: "Một tàu ngầm lặn ở độ sâu $30\\text{ m}$ dưới mặt biển ($d_{\\text{nước biển}} = 10\\,300\\text{ N/m}^3$). Áp suất của nước biển tác dụng lên vỏ tàu ở độ sâu này là ____ Pa.",
    answerText: "309000",
    accepts: ["309000", "309.000"],
    hints: [
      "Xác định dữ kiện: $h = 30\\text{ m}$, $d = 10\\,300\\text{ N/m}^3$.",
      "Chọn công thức: $p = d \\cdot h$.",
      "Thay số: $10\\,300 \\cdot 30 = 309\\,000$.",
      "Kiểm tra đơn vị: Pa.",
      "Kết luận: 309000 Pa."
    ],
    solution: "$p = 10\\,300 \\cdot 30 = 309\\,000\\text{ Pa}$."
  },
  {
    id: "lex-21", topicKey: "ap-suat", chapter: "Chương 2: Áp suất & Ác-si-mét",
    level: "Nhận biết", type: "Đúng/sai",
    question: "Trong bình thông nhau chứa cùng một chất lỏng đứng yên, nhánh to hơn sẽ có mực chất lỏng thấp hơn nhánh nhỏ. Đúng hay sai?",
    options: ["Đúng", "Sai"],
    answer: 1,
    hints: [
      "Xác định dữ kiện: Quy tắc bình thông nhau.",
      "Chọn kiến thức: Các mặt thoáng ở cùng một độ cao không phụ thuộc tiết diện nhánh.",
      "Kiểm tra: Sai.",
      "Kết luận: Sai."
    ],
    solution: "Sai. Các mặt thoáng của cùng một chất lỏng đứng yên trong bình thông nhau luôn ở cùng độ cao."
  },
  {
    id: "lex-22", topicKey: "ap-suat", chapter: "Chương 2: Áp suất & Ác-si-mét",
    level: "Vận dụng", type: "Bài tập thực tiễn",
    question: "Hiện tượng nào dưới đây chứng tỏ sự tồn tại của <strong>áp suất khí quyển</strong>?",
    options: [
      "Úp cốc nước đầy có tờ giấy đậy miệng rồi dốc ngược xuống, nước không chảy ra ngoài",
      "Thả hòn đá xuống nước thì chìm",
      "Đun nước trong ấm nóng lên",
      "Đẩy xe hàng lên dốc"
    ],
    answer: 0,
    hints: [
      "Xác định dữ kiện: Tìm hiện tượng do áp suất không khí gây ra.",
      "Lập luận: Áp suất khí quyển ép tờ giấy từ dưới lên giữ khối nước.",
      "Kiểm tra: Đáp án 1.",
      "Kết luận: Đáp án 1."
    ],
    solution: "Áp suất khí quyển bên ngoài tác dụng từ dưới lên giữ cho tờ giấy và cột nước không rơi xuống."
  },
  {
    id: "lex-23", topicKey: "ap-suat", chapter: "Chương 2: Áp suất & Ác-si-mét",
    level: "Thông hiểu", type: "Tính toán vật lý",
    question: "Một vật có thể tích $0.005\\text{ m}^3$ nhúng chìm hoàn toàn trong dầu ($d = 8000\\text{ N/m}^3$). Lực đẩy Ác-si-mét tác dụng lên vật là ____ N.",
    answerText: "40",
    accepts: ["40", "40N", "40 N"],
    hints: [
      "Xác định dữ kiện: $V = 0.005\\text{ m}^3, d = 8000\\text{ N/m}^3$.",
      "Chọn công thức: $F_A = d \\cdot V$.",
      "Thay số: $8000 \\cdot 0.005 = 40$.",
      "Kiểm tra đơn vị: N.",
      "Kết luận: 40 N."
    ],
    solution: "$F_A = 8000 \\cdot 0.005 = 40\\text{ N}$."
  },
  {
    id: "lex-24", topicKey: "ap-suat", chapter: "Chương 2: Áp suất & Ác-si-mét",
    level: "Vận dụng", type: "Tính toán vật lý",
    question: "Treo một vật nặng vào lực kế ngoài không khí chỉ $15\\text{ N}$. Khi nhúng chìm hoàn toàn vật đó vào nước, lực kế chỉ $9\\text{ N}$. Lực đẩy Ác-si-mét của nước tác dụng lên vật là ____ N.",
    answerText: "6",
    accepts: ["6", "6N", "6 N"],
    hints: [
      "Xác định dữ kiện: $P = 15\\text{ N}$, số chỉ trong nước $F = 9\\text{ N}$.",
      "Chọn công thức: $F_A = P - F$.",
      "Thay số: $15 - 9 = 6$.",
      "Kiểm tra đơn vị: N.",
      "Kết luận: 6 N."
    ],
    solution: "$F_A = P - F = 15 - 9 = 6\\text{ N}$."
  },
  {
    id: "lex-25", topicKey: "ap-suat", chapter: "Chương 2: Áp suất & Ác-si-mét",
    level: "Nhận biết", type: "Trắc nghiệm",
    question: "Khi thả một khối gỗ ($d_{\\text{gỗ}} = 7000\\text{ N/m}^3$) vào trong nước ($d_{\\text{nước}} = 10\\,000\\text{ N/m}^3$), khối gỗ sẽ:",
    options: ["Nổi lên mặt thoáng", "Chìm xuống đáy", "Lơ lửng giữa lòng nước", "Tan hết"],
    answer: 0,
    hints: [
      "Xác định dữ kiện: $d_{\\text{gỗ}} = 7000 < d_{\\text{nước}} = 10\\,000$.",
      "Chọn điều kiện: Vật có trọng lượng riêng nhỏ hơn chất lỏng sẽ nổi.",
      "Kiểm tra: Thực tế gỗ nổi trên mặt nước.",
      "Kết luận: Nổi lên mặt thoáng."
    ],
    solution: "Vì $d_{\\text{gỗ}} < d_{\\text{nước}}$ nên khối gỗ nổi lên mặt thoáng."
  },
  {
    id: "lex-26", topicKey: "ap-suat", chapter: "Chương 2: Áp suất & Ác-si-mét",
    level: "Vận dụng cao", type: "Tính toán vật lý",
    question: "Từ bài tập trên (khối vật bằng đá có $F_A = 6\\text{ N}$ trong nước $d = 10\\,000\\text{ N/m}^3$), thể tích của khối vật đó bằng bao nhiêu $\\text{cm}^3$? (Biết $1\\text{ m}^3 = 1\\,000\\,000\\text{ cm}^3$)",
    answerText: "600",
    accepts: ["600", "600cm3"],
    hints: [
      "Xác định dữ kiện: $F_A = 6\\text{ N}, d = 10\\,000\\text{ N/m}^3$.",
      "Chọn công thức: $V = \\frac{F_A}{d}$.",
      "Thay số: $V = \\frac{6}{10\\,000} = 0.0006\\text{ m}^3 = 600\\text{ cm}^3$.",
      "Kiểm tra đơn vị: $\\text{cm}^3$.",
      "Kết luận: 600 cm³."
    ],
    solution: "$V = \\frac{6}{10\\,000} = 0.0006\\text{ m}^3 = 600\\text{ cm}^3$."
  },
  {
    id: "lex-27", topicKey: "ap-suat", chapter: "Chương 2: Áp suất & Ác-si-mét",
    level: "Thông hiểu", type: "Trắc nghiệm",
    question: "Lực đẩy Ác-si-mét phụ thuộc vào những yếu tố nào?",
    options: [
      "Trọng lượng riêng của chất lỏng ($d$) và thể tích phần chất lỏng bị vật chiếm chỗ ($V$)",
      "Trọng lượng của vật và độ sâu của vật",
      "Hình dạng của vật và màu sắc chất lỏng",
      "Chỉ phụ thuộc khối lượng riêng của vật"
    ],
    answer: 0,
    hints: [
      "Xác định dữ kiện: Công thức $F_A = d \\cdot V$.",
      "Lập luận: Không phụ thuộc độ sâu hay chất liệu làm vật khi cùng thể tích chìm.",
      "Kiểm tra: Đáp án 1.",
      "Kết luận: $d_{\\text{lỏng}}$ và $V_{\\text{chiếm chỗ}}$."
    ],
    solution: "Theo $F_A = d \\cdot V$, lực đẩy chỉ phụ thuộc vào $d$ của chất lỏng và $V$ phần chất lỏng bị chiếm chỗ."
  },
  {
    id: "lex-28", topicKey: "ap-suat", chapter: "Chương 2: Áp suất & Ác-si-mét",
    level: "Vận dụng", type: "Bài tập thực tiễn",
    question: "Khi lên núi cao hoặc đi máy bay cất cánh, ta thường có cảm giác ù tai vì sao?",
    options: [
      "Áp suất khí quyển bên ngoài giảm nhanh tạo sự chênh lệch áp suất với bên trong màng nhĩ",
      "Do nhiệt độ tăng quá cao",
      "Do lực đẩy Ác-si-mét tăng mạnh",
      "Do hết trọng lực"
    ],
    answer: 0,
    hints: [
      "Xác định dữ kiện: Càng lên cao, không khí càng loãng.",
      "Lập luận: Áp suất khí quyển giảm theo độ cao.",
      "Kiểm tra: Đáp án 1.",
      "Kết luận: Chênh lệch áp suất khí quyển."
    ],
    solution: "Càng lên cao áp suất khí quyển càng giảm, gây chênh lệch áp suất hai bên màng nhĩ."
  },
  {
    id: "lex-29", topicKey: "ap-suat", chapter: "Chương 2: Áp suất & Ác-si-mét",
    level: "Vận dụng cao", type: "Tính toán vật lý",
    question: "Một khối hộp hình lập phương cạnh $0.2\\text{ m}$ ($S = 0.04\\text{ m}^2$) nặng $80\\text{ N}$ đặt trên mặt bàn. Áp suất của khối hộp lên mặt bàn là ____ Pa.",
    answerText: "2000",
    accepts: ["2000", "2.000"],
    hints: [
      "Xác định dữ kiện: $F = 80\\text{ N}, S = 0.04\\text{ m}^2$.",
      "Chọn công thức: $p = \\frac{F}{S}$.",
      "Thay số: $80 : 0.04 = 2000$.",
      "Kiểm tra đơn vị: Pa.",
      "Kết luận: 2000 Pa."
    ],
    solution: "$p = \\frac{80}{0.04} = 2000\\text{ Pa}$."
  },
  {
    id: "lex-30", topicKey: "ap-suat", chapter: "Chương 2: Áp suất & Ác-si-mét",
    level: "Nhận biết", type: "Điền vào chỗ trống",
    question: "Ở điều kiện chuẩn tại mặt nước biển, áp suất khí quyển có giá trị xấp xỉ ____ mmHg.",
    answerText: "760",
    accepts: ["760", "760mmhg"],
    hints: [
      "Xác định dữ kiện: Thí nghiệm Tô-ri-xe-li đo áp suất khí quyển.",
      "Chọn số liệu: Cột thủy ngân cao $760\\text{ mm}$ ($76\\text{ cm}$).",
      "Kiểm tra: 760 mmHg.",
      "Kết luận: 760."
    ],
    solution: "Áp suất khí quyển chuẩn bằng áp suất của cột thủy ngân cao <strong>760 mmHg</strong>."
  },
  {
    id: "lex-31", topicKey: "ap-suat", chapter: "Chương 2: Áp suất & Ác-si-mét",
    level: "Thông hiểu", type: "Trắc nghiệm",
    question: "Muốn <strong>tăng</strong> áp suất tác dụng lên một bề mặt, ta có thể thực hiện cách nào?",
    options: [
      "Tăng áp lực $F$ hoặc giảm diện tích bị ép $S$",
      "Giảm áp lực $F$ và tăng diện tích $S$",
      "Giữ nguyên $F$ và tăng gấp đôi $S$",
      "Giảm cả $F$ và tăng $S$"
    ],
    answer: 0,
    hints: [
      "Xác định dữ kiện: $p = \\frac{F}{S}$.",
      "Lập luận: $p$ tỉ lệ thuận với $F$ và tỉ lệ nghịch với $S$.",
      "Kiểm tra: Đáp án 1.",
      "Kết luận: Tăng $F$ hoặc giảm $S$."
    ],
    solution: "Tăng áp lực $F$ hoặc giảm diện tích tiếp xúc $S$ đều làm tăng áp suất $p$."
  },

  // === CHƯƠNG 3: CÔNG, CÔNG SUẤT & CƠ NĂNG (14 bài) ===
  {
    id: "lex-32", topicKey: "cong-co-nang", chapter: "Chương 3: Công & Cơ năng",
    level: "Nhận biết", type: "Trắc nghiệm",
    question: "Trường hợp nào sau đây có <strong>công cơ học</strong> được thực hiện?",
    options: [
      "Đầu tàu hỏa đang kéo các toa tàu chuyển động trên đường ray",
      "Một người đứng yên giữ chặt chiếc vali nặng trên tay",
      "Học sinh đang ngồi yên suy nghĩ giải bài toán",
      "Quả cầu nằm yên trên mặt sàn"
    ],
    answer: 0,
    hints: [
      "Xác định dữ kiện: Điều kiện có công cơ học là có lực VÀ vật dịch chuyển.",
      "Lập luận: Đầu tàu tác dụng lực kéo làm toa tàu dịch chuyển.",
      "Kiểm tra: Các trường hợp kia quãng đường $s = 0$.",
      "Kết luận: Đáp án 1."
    ],
    solution: "Có lực kéo tác dụng và làm toa tàu chuyển dời nên có công cơ học."
  },
  {
    id: "lex-33", topicKey: "cong-co-nang", chapter: "Chương 3: Công & Cơ năng",
    level: "Thông hiểu", type: "Tính toán vật lý",
    question: "Một con ngựa kéo xe đi được quãng đường $500\\text{ m}$ với lực kéo không đổi $200\\text{ N}$. Công của lực kéo là ____ J (hoặc kJ).",
    answerText: "100000",
    accepts: ["100000", "100.000", "100kj", "100 kj"],
    hints: [
      "Xác định dữ kiện: $F = 200\\text{ N}, s = 500\\text{ m}$.",
      "Chọn công thức: $A = F \\cdot s$.",
      "Thay số: $200 \\cdot 500 = 100\\,000\\text{ J} = 100\\text{ kJ}$.",
      "Kiểm tra đơn vị: Jun (J).",
      "Kết luận: 100000 J (100 kJ)."
    ],
    solution: "$A = 200 \\cdot 500 = 100\\,000\\text{ J} = 100\\text{ kJ}$."
  },
  {
    id: "lex-34", topicKey: "cong-co-nang", chapter: "Chương 3: Công & Cơ năng",
    level: "Thông hiểu", type: "Tính toán vật lý",
    question: "Một máy bơm thực hiện công $36\\,000\\text{ J}$ trong thời gian $1\\text{ phút}$ ($60\\text{ s}$). Công suất của máy bơm là ____ W.",
    answerText: "600",
    accepts: ["600", "600w", "600 w"],
    hints: [
      "Xác định dữ kiện: $A = 36\\,000\\text{ J}, t = 60\\text{ s}$.",
      "Chọn công thức: $\\mathcal{P} = \\frac{A}{t}$.",
      "Thay số: $36\\,000 : 60 = 600$.",
      "Kiểm tra đơn vị: Đừng quên đổi 1 phút = 60 giây!",
      "Kết luận: 600 W."
    ],
    solution: "Đổi $t = 60\\text{ s} \\Rightarrow \\mathcal{P} = \\frac{36\\,000}{60} = 600\\text{ W}$."
  },
  {
    id: "lex-35", topicKey: "cong-co-nang", chapter: "Chương 3: Công & Cơ năng",
    level: "Nhận biết", type: "Đúng/sai",
    question: "Sử dụng ròng rọc động giúp ta được lợi 2 lần về lực, nhưng đồng thời cũng lợi 2 lần về công. Đúng hay sai?",
    options: ["Đúng", "Sai"],
    answer: 1,
    hints: [
      "Xác định dữ kiện: Định luật về công.",
      "Chọn kiến thức: Không một máy cơ đơn giản nào cho lợi về công; lợi 2 lần về lực thì thiệt 2 lần về đường đi.",
      "Kiểm tra: Sai.",
      "Kết luận: Sai."
    ],
    solution: "Sai! Lợi 2 lần về lực thì phải kéo dây dài gấp 2 lần, công vẫn không đổi."
  },
  {
    id: "lex-36", topicKey: "cong-co-nang", chapter: "Chương 3: Công & Cơ năng",
    level: "Vận dụng", type: "Tính toán vật lý",
    question: "Dùng mặt phẳng nghiêng dài $4\\text{ m}$ để kéo một vật nặng $400\\text{ N}$ lên cao $1\\text{ m}$ (bỏ qua ma sát). Lực kéo cần thiết là ____ N.",
    answerText: "100",
    accepts: ["100", "100N", "100 N"],
    hints: [
      "Xác định dữ kiện: $P = 400\\text{ N}, h = 1\\text{ m}, l = 4\\text{ m}$.",
      "Chọn công thức: Định luật về công $F \\cdot l = P \\cdot h$.",
      "Thay số: $F \\cdot 4 = 400 \\cdot 1 \\Rightarrow F = 100$.",
      "Kiểm tra đơn vị: N.",
      "Kết luận: 100 N."
    ],
    solution: "Theo định luật về công: $F = \\frac{P \\cdot h}{l} = \\frac{400 \\cdot 1}{4} = 100\\text{ N}$."
  },
  {
    id: "lex-37", topicKey: "cong-co-nang", chapter: "Chương 3: Công & Cơ năng",
    level: "Nhận biết", type: "Nối đại lượng – công thức – đơn vị",
    question: "Đơn vị nào sau đây là đơn vị của <strong>Công suất</strong>?",
    options: ["Oát (W) hoặc kW", "Jun (J)", "Niutơn (N)", "Paxcan (Pa)"],
    answer: 0,
    hints: [
      "Xác định dữ kiện: Đơn vị công suất.",
      "Chọn kiến thức: $1\\text{ W} = 1\\text{ J/s}$.",
      "Kiểm tra: Jun là đơn vị công/nhiệt lượng.",
      "Kết luận: Oát (W)."
    ],
    solution: "Đơn vị của công suất là <strong>Oát (W)</strong>."
  },
  {
    id: "lex-38", topicKey: "cong-co-nang", chapter: "Chương 3: Công & Cơ năng",
    level: "Thông hiểu", type: "Trắc nghiệm",
    question: "Vật nào sau đây chỉ có <strong>thế năng đàn hồi</strong>?",
    options: [
      "Chiếc lò xo đang bị nén chặt trên mặt đất",
      "Dòng nước chảy từ thác cao xuống",
      "Ô tô đang chạy trên đường thẳng",
      "Quả táo ở trên cành cây cao"
    ],
    answer: 0,
    hints: [
      "Xác định dữ kiện: Thế năng đàn hồi xuất hiện khi vật bị biến dạng đàn hồi.",
      "Lập luận: Lò xo bị nén có thế năng đàn hồi.",
      "Kiểm tra: Dòng nước/ô tô có động năng; quả táo trên cao có thế năng trọng trường.",
      "Kết luận: Lò xo bị nén."
    ],
    solution: "Lò xo bị nén có khả năng sinh công nhờ biến dạng đàn hồi → Thế năng đàn hồi."
  },
  {
    id: "lex-39", topicKey: "cong-co-nang", chapter: "Chương 3: Công & Cơ năng",
    level: "Thông hiểu", type: "Trắc nghiệm",
    question: "Khi con lắc đơn chuyển động từ vị trí cao nhất xuống vị trí thấp nhất (cân bằng), cơ năng chuyển hóa như thế nào?",
    options: [
      "Thế năng chuyển hóa thành Động năng",
      "Động năng chuyển hóa thành Thế năng",
      "Động năng và Thế năng đều bằng 0",
      "Chỉ có nhiệt năng"
    ],
    answer: 0,
    hints: [
      "Xác định dữ kiện: Độ cao giảm, tốc độ tăng dần khi đi xuống.",
      "Lập luận: Thế năng giảm, động năng tăng.",
      "Kiểm tra: Đáp án 1.",
      "Kết luận: Thế năng → Động năng."
    ],
    solution: "Khi đi xuống vị trí thấp nhất, thế năng giảm dần và chuyển hóa thành động năng."
  },
  {
    id: "lex-40", topicKey: "cong-co-nang", chapter: "Chương 3: Công & Cơ năng",
    level: "Vận dụng", type: "Tính toán vật lý",
    question: "Một thang máy nâng tổng khối lượng $600\\text{ kg}$ ($P = 6000\\text{ N}$) lên độ cao $15\\text{ m}$ trong thời gian $30\\text{ giây}$. Công suất của động cơ thang máy là ____ W.",
    answerText: "3000",
    accepts: ["3000", "3.000", "3kw", "3 kw"],
    hints: [
      "Xác định dữ kiện: $F = P = 6000\\text{ N}, s = 15\\text{ m}, t = 30\\text{ s}$.",
      "Chọn công thức: $A = F \\cdot s = 90\\,000\\text{ J}$; $\\mathcal{P} = \\frac{A}{t}$.",
      "Thay số: $90\\,000 : 30 = 3000$.",
      "Kiểm tra đơn vị: W (hoặc 3 kW).",
      "Kết luận: 3000 W."
    ],
    solution: "$A = 6000 \\cdot 15 = 90\\,000\\text{ J} \\Rightarrow \\mathcal{P} = \\frac{90\\,000}{30} = 3000\\text{ W}$."
  },
  {
    id: "lex-41", topicKey: "cong-co-nang", chapter: "Chương 3: Công & Cơ năng",
    level: "Vận dụng cao", type: "Tính toán vật lý",
    question: "Một ô tô chuyển động đều với vận tốc $10\\text{ m/s}$ dưới lực kéo của động cơ là $1500\\text{ N}$. Công suất của động cơ ô tô là ____ kW.",
    answerText: "15",
    accepts: ["15", "15kw", "15 kw"],
    hints: [
      "Xác định dữ kiện: $F = 1500\\text{ N}, v = 10\\text{ m/s}$.",
      "Chọn công thức: $\\mathcal{P} = F \\cdot v$.",
      "Thay số: $1500 \\cdot 10 = 15\\,000\\text{ W} = 15\\text{ kW}$.",
      "Kiểm tra đơn vị: Đề hỏi kW!",
      "Kết luận: 15 kW."
    ],
    solution: "$\\mathcal{P} = F \\cdot v = 1500 \\cdot 10 = 15\\,000\\text{ W} = 15\\text{ kW}$."
  },
  {
    id: "lex-42", topicKey: "cong-co-nang", chapter: "Chương 3: Công & Cơ năng",
    level: "Thông hiểu", type: "Trắc nghiệm",
    question: "Chiếc máy bay đang bay trên bầu trời ở độ cao $10\\,000\\text{ m}$ với vận tốc $800\\text{ km/h}$ có dạng cơ năng nào?",
    options: ["Cả Động năng và Thế năng trọng trường", "Chỉ có Động năng", "Chỉ có Thế năng", "Không có cơ năng"],
    answer: 0,
    hints: [
      "Xác định dữ kiện: Máy bay vừa có độ cao vừa đang chuyển động.",
      "Lập luận: Có độ cao → Thế năng; Đang bay → Động năng.",
      "Kiểm tra: Đáp án 1.",
      "Kết luận: Cả Động năng và Thế năng."
    ],
    solution: "Máy bay vừa ở trên cao vừa chuyển động nên có cả thế năng và động năng."
  },
  {
    id: "lex-43", topicKey: "cong-co-nang", chapter: "Chương 3: Công & Cơ năng",
    level: "Vận dụng", type: "Bài tập thực tiễn",
    question: "Con số '1500 W' ghi trên một chiếc máy hút bụi có ý nghĩa gì?",
    options: [
      "Công suất định mức của máy là $1500\\text{ W}$ (mỗi giây tiêu thụ/thực hiện công $1500\\text{ J}$)",
      "Máy nặng 1500 g",
      "Máy chạy được tối đa 1500 giây",
      "Áp suất hút của máy"
    ],
    answer: 0,
    hints: [
      "Xác định dữ kiện: Đơn vị W (Oát) là công suất.",
      "Lập luận: $1\\text{ W} = 1\\text{ J/s}$.",
      "Kiểm tra: Đáp án 1.",
      "Kết luận: Đáp án 1."
    ],
    solution: "1500 W là công suất của máy (1500 Jun mỗi giây)."
  },
  {
    id: "lex-44", topicKey: "cong-co-nang", chapter: "Chương 3: Công & Cơ năng",
    level: "Nhận biết", type: "Điền vào chỗ trống",
    question: "Khi dùng ròng rọc cố định, ta chỉ thay đổi được ____ của lực kéo chứ không được lợi về độ lớn của lực.",
    answerText: "hướng",
    accepts: ["hướng", "chiều", "phương và chiều"],
    hints: [
      "Xác định dữ kiện: Tác dụng của ròng rọc cố định.",
      "Chọn kiến thức: Kéo dây xuống dưới dễ hơn nhấc thẳng lên trên.",
      "Kiểm tra: Thay đổi hướng lực.",
      "Kết luận: hướng."
    ],
    solution: "Ròng rọc cố định chỉ giúp thay đổi <strong>hướng</strong> của lực kéo cho thuận tiện."
  },
  {
    id: "lex-45", topicKey: "cong-co-nang", chapter: "Chương 3: Công & Cơ năng",
    level: "Vận dụng cao", type: "Tính toán vật lý",
    question: "Một máy kéo có công suất $5\\text{ kW}$ ($5000\\text{ W}$) hoạt động liên tục trong $1\\text{ phút}$ ($60\\text{ s}$). Công mà máy kéo thực hiện được là ____ kJ.",
    answerText: "300",
    accepts: ["300", "300kj"],
    hints: [
      "Xác định dữ kiện: $\\mathcal{P} = 5000\\text{ W}, t = 60\\text{ s}$.",
      "Chọn công thức: $A = \\mathcal{P} \\cdot t$.",
      "Thay số: $5000 \\cdot 60 = 300\\,000\\text{ J} = 300\\text{ kJ}$.",
      "Kiểm tra đơn vị: kJ.",
      "Kết luận: 300 kJ."
    ],
    solution: "$A = 5000 \\cdot 60 = 300\\,000\\text{ J} = 300\\text{ kJ}$."
  },

  // === CHƯƠNG 4: NHIỆT HỌC & THỰC HÀNH (17 bài) ===
  {
    id: "lex-46", topicKey: "nhiet-hoc", chapter: "Chương 4: Nhiệt học",
    level: "Nhận biết", type: "Trắc nghiệm",
    question: "Khi đổ $50\\text{ cm}^3$ rượu vào $50\\text{ cm}^3$ nước, thể tích hỗn hợp thu được nhỏ hơn $100\\text{ cm}^3$ vì sao?",
    options: [
      "Vì giữa các phân tử nước và phân tử rượu đều có khoảng cách, chúng xen vào khoảng cách của nhau",
      "Vì rượu bị bay hơi hết ngay lập tức",
      "Vì nước làm co các phân tử rượu lại",
      "Vì cân bị sai"
    ],
    answer: 0,
    hints: [
      "Xác định dữ kiện: Hiện tượng hao hụt thể tích khi trộn 2 chất lỏng.",
      "Chọn kiến thức: Cấu tạo hạt và khoảng cách giữa các phân tử.",
      "Kiểm tra: Đáp án 1.",
      "Kết luận: Do giữa các phân tử có khoảng cách."
    ],
    solution: "Các phân tử rượu và nước xen vào khoảng trống giữa nhau làm tổng thể tích nhỏ hơn $100\\text{ cm}^3$."
  },
  {
    id: "lex-47", topicKey: "nhiet-hoc", chapter: "Chương 4: Nhiệt học",
    level: "Thông hiểu", type: "Bài tập thực tiễn",
    question: "Tại sao khi pha đường vào nước nóng, đường lại tan nhanh hơn nhiều so với nước lạnh?",
    options: [
      "Vì ở nhiệt độ cao, các phân tử chuyển động hỗn độn nhanh hơn làm quá trình khuếch tán diễn ra nhanh hơn",
      "Vì nước nóng nặng hơn nước lạnh",
      "Vì đường chỉ tan ở 100°C",
      "Vì nước nóng có áp suất khí quyển lớn hơn"
    ],
    answer: 0,
    hints: [
      "Xác định dữ kiện: Nhiệt độ tăng làm hòa tan nhanh.",
      "Chọn kiến thức: Nhiệt độ càng cao, chuyển động phân tử càng nhanh.",
      "Kiểm tra: Đáp án 1.",
      "Kết luận: Chuyển động nhiệt nhanh hơn."
    ],
    solution: "Nhiệt độ cao làm các phân tử nước và đường chuyển động nhanh hơn, hòa trộn nhanh hơn."
  },
  {
    id: "lex-48", topicKey: "nhiet-hoc", chapter: "Chương 4: Nhiệt học",
    level: "Nhận biết", type: "Trắc nghiệm",
    question: "Xoa hai bàn tay vào nhau thấy ấm lên là làm thay đổi nhiệt năng bằng cách nào?",
    options: ["Thực hiện công", "Truyền nhiệt", "Bức xạ nhiệt", "Đối lưu"],
    answer: 0,
    hints: [
      "Xác định dữ kiện: Dùng lực ma sát cọ xát hai bàn tay.",
      "Chọn kiến thức: Có 2 cách đổi nhiệt năng: Thực hiện công và Truyền nhiệt.",
      "Lập luận: Cọ xát là thực hiện công.",
      "Kiểm tra: Đáp án 1.",
      "Kết luận: Thực hiện công."
    ],
    solution: "Xoa tay (hay cưa gỗ, đóng đinh) là làm tăng nhiệt năng bằng cách <strong>thực hiện công</strong>."
  },
  {
    id: "lex-49", topicKey: "nhiet-hoc", chapter: "Chương 4: Nhiệt học",
    level: "Nhận biết", type: "Nối đại lượng – công thức – đơn vị",
    question: "Hình thức truyền nhiệt chủ yếu trong chất lỏng và chất khí là:",
    options: ["Đối lưu", "Dẫn nhiệt", "Bức xạ nhiệt", "Khuếch tán"],
    answer: 0,
    hints: [
      "Xác định dữ kiện: Truyền nhiệt trong chất lỏng và khí.",
      "Chọn kiến thức: Rắn (Dẫn nhiệt), Lỏng/Khí (Đối lưu), Chân không (Bức xạ).",
      "Kiểm tra: Đối lưu.",
      "Kết luận: Đối lưu."
    ],
    solution: "<strong>Đối lưu</strong> là hình thức truyền nhiệt chủ yếu của chất lỏng và chất khí."
  },
  {
    id: "lex-50", topicKey: "nhiet-hoc", chapter: "Chương 4: Nhiệt học",
    level: "Thông hiểu", type: "Bài tập thực tiễn",
    question: "Mùa hè mặc áo màu trắng thấy mát hơn áo màu đen khi đi ngoài nắng vì sao?",
    options: [
      "Vật có màu sáng (trắng) hấp thụ bức xạ nhiệt kém hơn vật màu tối (đen)",
      "Áo màu trắng dẫn nhiệt tốt hơn",
      "Áo màu đen nặng hơn",
      "Áo màu trắng tạo ra gió"
    ],
    answer: 0,
    hints: [
      "Xác định dữ kiện: Nắng truyền nhiệt bằng bức xạ nhiệt.",
      "Chọn kiến thức: Bề mặt sáng màu phản xạ tia nhiệt tốt, hấp thụ kém.",
      "Kiểm tra: Đáp án 1.",
      "Kết luận: Hấp thụ bức xạ nhiệt kém hơn."
    ],
    solution: "Bề mặt sáng màu hấp thụ các tia nhiệt kém hơn bề mặt sẫm màu."
  },
  {
    id: "lex-51", topicKey: "nhiet-hoc", chapter: "Chương 4: Nhiệt học",
    level: "Thông hiểu", type: "Tính toán vật lý",
    question: "Tính nhiệt lượng cần thiết để đun $3\\text{ kg}$ nước ($c = 4200\\text{ J/kg.K}$) tăng thêm $20^\\circ\\text{C}$: $Q =$ ____ kJ.",
    answerText: "252",
    accepts: ["252", "252kj", "252000"],
    hints: [
      "Xác định dữ kiện: $m = 3\\text{ kg}, c = 4200, \\Delta t = 20^\\circ\\text{C}$.",
      "Chọn công thức: $Q = m \\cdot c \\cdot \\Delta t$.",
      "Thay số: $3 \\cdot 4200 \\cdot 20 = 252\\,000\\text{ J} = 252\\text{ kJ}$.",
      "Kiểm tra đơn vị: kJ.",
      "Kết luận: 252 kJ."
    ],
    solution: "$Q = 3 \\cdot 4200 \\cdot 20 = 252\\,000\\text{ J} = 252\\text{ kJ}$."
  },
  {
    id: "lex-52", topicKey: "nhiet-hoc", chapter: "Chương 4: Nhiệt học",
    level: "Vận dụng", type: "Tính toán vật lý",
    question: "Một ấm đồng khối lượng $0.5\\text{ kg}$ ($c_{\\text{đồng}} = 380\\text{ J/kg.K}$) nóng lên từ $25^\\circ\\text{C}$ đến $100^\\circ\\text{C}$. Nhiệt lượng ấm đồng thu vào là ____ J.",
    answerText: "14250",
    accepts: ["14250", "14.250"],
    hints: [
      "Xác định dữ kiện: $m = 0.5\\text{ kg}, c = 380, \\Delta t = 100 - 25 = 75^\\circ\\text{C}$.",
      "Chọn công thức: $Q = m \\cdot c \\cdot \\Delta t$.",
      "Thay số: $0.5 \\cdot 380 \\cdot 75 = 190 \\cdot 75 = 14\\,250$.",
      "Kiểm tra đơn vị: Jun (J).",
      "Kết luận: 14250 J."
    ],
    solution: "$Q = 0.5 \\cdot 380 \\cdot (100 - 25) = 14\\,250\\text{ J}$."
  },
  {
    id: "lex-53", topicKey: "nhiet-hoc", chapter: "Chương 4: Nhiệt học",
    level: "Vận dụng", type: "Tính toán vật lý",
    question: "Trộn $1\\text{ kg}$ nước ở $80^\\circ\\text{C}$ với $1\\text{ kg}$ nước ở $20^\\circ\\text{C}$ (bỏ qua mất mát nhiệt). Nhiệt độ khi cân bằng nhiệt là ____ °C.",
    answerText: "50",
    accepts: ["50", "50°c", "50 độ"],
    hints: [
      "Xác định dữ kiện: $m_1 = m_2 = 1\\text{ kg}$, $t_1 = 80, t_2 = 20$.",
      "Chọn công thức: $Q_{\\text{tỏa}} = Q_{\\text{thu}} \\Rightarrow 1\\cdot c\\cdot (80 - t) = 1\\cdot c\\cdot (t - 20)$.",
      "Thay số: $80 - t = t - 20 \\Rightarrow 2t = 100 \\Rightarrow t = 50$.",
      "Kiểm tra đơn vị: °C.",
      "Kết luận: 50°C."
    ],
    solution: "$80 - t = t - 20 \\Rightarrow t = 50^\\circ\\text{C}$."
  },
  {
    id: "lex-54", topicKey: "nhiet-hoc", chapter: "Chương 4: Nhiệt học",
    level: "Vận dụng", type: "Tính toán vật lý",
    question: "Trộn $2\\text{ kg}$ nước ở $70^\\circ\\text{C}$ với $1\\text{ kg}$ nước ở $10^\\circ\\text{C}$ (bỏ qua nhiệt lượng trao đổi với bình và môi trường). Nhiệt độ của hỗn hợp khi cân bằng nhiệt là ____ °C.",
    answerText: "50",
    accepts: ["50"],
    hints: [
      "Xác định dữ kiện: $m_1 = 2\\text{ kg}, t_1 = 70$; $m_2 = 1\\text{ kg}, t_2 = 10$.",
      "Chọn công thức: $2 \\cdot c \\cdot (70 - t) = 1 \\cdot c \\cdot (t - 10)$.",
      "Thay số: $140 - 2t = t - 10 \\Rightarrow 3t = 150 \\Rightarrow t = 50$.",
      "Kiểm tra: $Q_{\\text{tỏa}} = 2c\\cdot 20 = 40c$; $Q_{\\text{thu}} = 1c\\cdot 40 = 40c$.",
      "Kết luận: 50°C."
    ],
    solution: "$2(70 - t) = 1(t - 10) \\Rightarrow 140 - 2t = t - 10 \\Rightarrow t = 50^\\circ\\text{C}$."
  },
  {
    id: "lex-55", topicKey: "nhiet-hoc", chapter: "Chương 4: Nhiệt học",
    level: "Vận dụng", type: "Tính toán vật lý",
    question: "Năng suất tỏa nhiệt của than đá là $q = 27 \\times 10^6\\text{ J/kg}$. Đốt cháy hoàn toàn $2\\text{ kg}$ than đá tỏa ra nhiệt lượng là ____ triệu Jun ($10^6\\text{ J}$).",
    answerText: "54",
    accepts: ["54", "54000000"],
    hints: [
      "Xác định dữ kiện: $q = 27 \\cdot 10^6\\text{ J/kg}, m = 2\\text{ kg}$.",
      "Chọn công thức: $Q = q \\cdot m$.",
      "Thay số: $27 \\cdot 2 = 54$ triệu Jun.",
      "Kiểm tra đơn vị: triệu Jun.",
      "Kết luận: 54 triệu Jun."
    ],
    solution: "$Q = 27 \\times 10^6 \\cdot 2 = 54 \\times 10^6\\text{ J}$ (54 triệu Jun)."
  },
  {
    id: "lex-56", topicKey: "nhiet-hoc", chapter: "Chương 4: Nhiệt học",
    level: "Nhận biết", type: "Đúng/sai",
    question: "Trong các chất rắn, kim loại dẫn nhiệt tốt hơn gỗ, nhựa và không khí. Đúng hay sai?",
    options: ["Đúng", "Sai"],
    answer: 0,
    hints: [
      "Xác định dữ kiện: Tính dẫn nhiệt của các chất.",
      "Chọn kiến thức: Kim loại dẫn nhiệt tốt nhất; chất lỏng và khí dẫn nhiệt kém.",
      "Kiểm tra: Đúng.",
      "Kết luận: Đúng."
    ],
    solution: "Đúng. Kim loại (bạc, đồng, nhôm, sắt) dẫn nhiệt rất tốt; gỗ, nhựa, không khí dẫn nhiệt kém."
  },
  {
    id: "lex-57", topicKey: "nhiet-hoc", chapter: "Chương 4: Nhiệt học",
    level: "Thông hiểu", type: "Trắc nghiệm",
    question: "Trong thực hành đo nhiệt độ bằng nhiệt kế, thao tác nào là <strong>ĐÚNG</strong> để giảm sai số?",
    options: [
      "Đặt mắt nhìn vuông góc với vạch chia độ của nhiệt kế khi bầu nhiệt kế vẫn đang ngập trong chất lỏng",
      "Nhấc nhiệt kế ra khỏi nước rồi mới đọc kết quả",
      "Đặt mắt nhìn xiên từ trên xuống",
      "Dùng nhiệt kế y tế (tối đa 42°C) để đo nước đang sôi (100°C)"
    ],
    answer: 0,
    hints: [
      "Xác định dữ kiện: Kỹ năng đo nhiệt độ chính xác và an toàn.",
      "Lập luận: Nhìn vuông góc tránh sai số thị sai; không dùng nhiệt kế y tế đo nước sôi vì sẽ vỡ.",
      "Kiểm tra: Đáp án 1.",
      "Kết luận: Đáp án 1."
    ],
    solution: "Đọc giá trị khi mắt nhìn vuông góc với thang chia và bầu nhiệt kế vẫn tiếp xúc với vật cần đo."
  },
  {
    id: "lex-58", topicKey: "nhiet-hoc", chapter: "Chương 4: Nhiệt học",
    level: "Nhận biết", type: "Điền vào chỗ trống",
    question: "Đơn vị đo của nhiệt dung riêng $c$ trong hệ SI là ____ (viết: J/kg.K).",
    answerText: "j/kg.k",
    accepts: ["j/kg.k", "j/kgk"],
    hints: [
      "Xác định dữ kiện: Từ công thức $Q = m \\cdot c \\cdot \\Delta t \\Rightarrow c = \\frac{Q}{m \\cdot \\Delta t}$.",
      "Chọn đơn vị: Q (J), m (kg), Δt (K).",
      "Kiểm tra: J/kg.K.",
      "Kết luận: J/kg.K."
    ],
    solution: "Đơn vị của nhiệt dung riêng là <strong>J/kg.K</strong>."
  },
  {
    id: "lex-59", topicKey: "nhiet-hoc", chapter: "Chương 4: Nhiệt học",
    level: "Vận dụng", type: "Bài tập thực tiễn",
    question: "Tại sao ngăn đá của tủ lạnh thường được đặt ở phía trên cùng của tủ?",
    options: [
      "Để tạo dòng đối lưu: không khí lạnh nặng hơn đi xuống làm mát toàn bộ tủ, không khí nóng nhẹ hơn đi lên",
      "Vì ngăn đá nhẹ nên đặt ở trên",
      "Để dễ mở cửa",
      "Vì bức xạ nhiệt chỉ đi xuống"
    ],
    answer: 0,
    hints: [
      "Xác định dữ kiện: Truyền nhiệt bằng đối lưu trong chất khí.",
      "Lập luận: Khí lạnh co lại, nặng hơn nên chìm xuống dưới.",
      "Kiểm tra: Đáp án 1.",
      "Kết luận: Tạo dòng đối lưu làm lạnh đều."
    ],
    solution: "Khí lạnh ở trên nặng hơn đi xuống dưới, đẩy khí ấm nhẹ hơn lên trên tạo thành vòng đối lưu."
  },
  {
    id: "lex-60", topicKey: "nhiet-hoc", chapter: "Chương 4: Nhiệt học",
    level: "Vận dụng cao", type: "Tính toán vật lý",
    question: "Một ấm điện có công suất $1000\\text{ W}$ đun $1\\text{ kg}$ nước từ $20^\\circ\\text{C}$ lên $100^\\circ\\text{C}$ ($c = 4200\\text{ J/kg.K}$). Bỏ qua hao phí, thời gian đun sôi nước là ____ giây.",
    answerText: "336",
    accepts: ["336", "336s", "336 giây"],
    hints: [
      "Xác định dữ kiện: $Q = 1 \\cdot 4200 \\cdot (100 - 20) = 336\\,000\\text{ J}$; $\\mathcal{P} = 1000\\text{ W}$.",
      "Chọn công thức: $t = \\frac{Q}{\\mathcal{P}}$.",
      "Thay số: $336\\,000 : 1000 = 336$.",
      "Kiểm tra đơn vị: giây (s).",
      "Kết luận: 336 giây."
    ],
    solution: "$Q = 4200 \\cdot 80 = 336\\,000\\text{ J} \\Rightarrow t = \\frac{336\\,000}{1000} = 336\\text{ s}$."
  },
  {
    id: "lex-61", topicKey: "nhiet-hoc", chapter: "Chương 4: Nhiệt học",
    level: "Thông hiểu", type: "Trắc nghiệm",
    question: "Nhiệt năng của một miếng đồng sẽ thay đổi thế nào khi ta nung nóng nó trên bếp lửa?",
    options: ["Nhiệt năng tăng lên", "Nhiệt năng giảm đi", "Nhiệt năng không đổi", "Biến mất hoàn toàn"],
    answer: 0,
    hints: [
      "Xác định dữ kiện: Nung nóng làm nhiệt độ tăng.",
      "Lập luận: Nhiệt độ tăng → phân tử chuyển động nhanh hơn → tổng động năng (nhiệt năng) tăng.",
      "Kiểm tra: Đáp án 1.",
      "Kết luận: Nhiệt năng tăng lên."
    ],
    solution: "Nhiệt độ tăng làm động năng các phân tử tăng, do đó nhiệt năng tăng lên."
  },
  {
    id: "lex-62", topicKey: "nhiet-hoc", chapter: "Chương 4: Nhiệt học",
    level: "Vận dụng", type: "Đọc đồ thị và bảng số liệu",
    question: "Trong bảng số liệu nhiệt dung riêng: Nước ($4200\\text{ J/kg.K}$), Rượu ($2500$), Sắt ($460$), Đồng ($380$). Nếu cung cấp cùng một nhiệt lượng cho $1\\text{ kg}$ mỗi chất trên, chất nào tăng nhiệt độ <strong>nhiều nhất</strong>?",
    options: ["Đồng ($c = 380$ nhỏ nhất)", "Nước ($c = 4200$)", "Rượu ($c = 2500$)", "Tất cả tăng như nhau"],
    answer: 0,
    hints: [
      "Xác định dữ kiện: Cùng $Q$, cùng $m = 1\\text{ kg}$.",
      "Chọn công thức: $\\Delta t = \\frac{Q}{m \\cdot c}$.",
      "Lập luận: $c$ càng nhỏ thì $\\Delta t$ càng lớn.",
      "Kiểm tra: Đồng có $c = 380$ nhỏ nhất.",
      "Kết luận: Đồng."
    ],
    solution: "Vì $\\Delta t = \\frac{Q}{m\\cdot c}$, chất có nhiệt dung riêng $c$ nhỏ nhất (Đồng) sẽ tăng nhiệt độ nhiều nhất."
  },
  {
    id: "lex-63", topicKey: "dien-hoc", chapter: "Chương 5: Khối lượng riêng, Moment lực & Điện học",
    level: "Thông hiểu", type: "Tính toán vật lý",
    question: "Một khối đồng có thể tích $50\\text{ cm}^3$ và khối lượng $445\\text{ g}$. Khối lượng riêng của đồng là bao nhiêu $\\text{g/cm}^3$?",
    answerText: "8.9",
    accepts: ["8.9", "8,9", "8.9 g/cm3", "8,9 g/cm3"],
    hints: [
      "Xác định dữ kiện: $m = 445\\text{ g}, V = 50\\text{ cm}^3$.",
      "Chọn công thức: $D = \\frac{m}{V}$.",
      "Thay số: $D = 445 : 50 = 8{,}9$.",
      "Kiểm tra đơn vị: $\\text{g/cm}^3$.",
      "Kết luận: $8{,}9\\text{ g/cm}^3$."
    ],
    solution: "$D = \\frac{m}{V} = \\frac{445}{50} = 8{,}9\\text{ g/cm}^3$ ($8900\\text{ kg/m}^3$)."
  },
  {
    id: "lex-64", topicKey: "dien-hoc", chapter: "Chương 5: Khối lượng riêng, Moment lực & Điện học",
    level: "Thông hiểu", type: "Trắc nghiệm",
    question: "Khi dùng tay mở cánh cửa phòng học, tại sao ta thường đặt tay ở tay nắm phía xa bản lề thay vì đẩy vào vị trí sát bản lề?",
    options: [
      "Vì khoảng cách từ giá của lực đến trục quay (bản lề) lớn nhất giúp tạo moment lực lớn nhất với lực đẩy nhỏ nhất",
      "Vì đẩy sát bản lề làm cánh cửa nặng hơn",
      "Vì tay nắm có lực từ trường hút tay người",
      "Vì gần bản lề không có ma sát"
    ],
    answer: 0,
    hints: [
      "Xác định hiện tượng: Tác dụng làm quay của lực (moment lực).",
      "Lập luận: Cánh tay đòn càng lớn thì moment lực càng lớn.",
      "Kiểm tra: Đáp án 1.",
      "Kết luận: Tăng khoảng cách tới trục quay giúp mở cửa nhẹ nhàng."
    ],
    solution: "Đặt lực xa trục quay (bản lề) làm tăng moment lực, giúp mở cửa dễ dàng hơn nhiều."
  },
  {
    id: "lex-65", topicKey: "dien-hoc", chapter: "Chương 5: Khối lượng riêng, Moment lực & Điện học",
    level: "Nhận biết", type: "Trắc nghiệm",
    question: "Vật nào sau đây là <strong>vật dẫn điện</strong> ở điều kiện bình thường?",
    options: ["Lõi dây đồng", "Ống nhựa PVC", "Thước gỗ khô", "Mảnh thủy tinh khô"],
    answer: 0,
    hints: [
      "Xác định dữ kiện: Phân biệt vật dẫn điện và vật cách điện.",
      "Lập luận: Kim loại (đồng, nhôm, sắt...) dẫn điện tốt; nhựa, gỗ khô, thủy tinh cách điện.",
      "Kiểm tra: Lõi dây đồng.",
      "Kết luận: Đáp án 1."
    ],
    solution: "Đồng là kim loại có nhiều electron tự do nên dẫn điện rất tốt; nhựa, gỗ khô và thủy tinh là chất cách điện."
  },
  {
    id: "lex-66", topicKey: "dien-hoc", chapter: "Chương 5: Khối lượng riêng, Moment lực & Điện học",
    level: "Thông hiểu", type: "Trắc nghiệm",
    question: "Theo quy ước quốc tế, chiều dòng điện trong mạch điện kín đi từ đâu đến đâu?",
    options: [
      "Từ cực dương (+) qua dây dẫn và các thiết bị điện tới cực âm (-) của nguồn điện",
      "Từ cực âm (-) qua dây dẫn tới cực dương (+)",
      "Chỉ chạy qua bóng đèn rồi dừng lại",
      "Chạy luân phiên đổi chiều ngẫu nhiên trong pin"
    ],
    answer: 0,
    hints: [
      "Xác định dữ kiện: Quy ước chiều dòng điện.",
      "Lập luận: Chiều quy ước từ cực (+) → dây dẫn → thiết bị → cực (-).",
      "Kiểm tra: Đáp án 1.",
      "Kết luận: Cực dương sang cực âm."
    ],
    solution: "Quy ước chiều dòng điện đi từ cực dương qua dây dẫn và các dụng cụ điện tới cực âm của nguồn điện."
  },
  {
    id: "lex-67", topicKey: "dien-hoc", chapter: "Chương 5: Khối lượng riêng, Moment lực & Điện học",
    level: "Vận dụng", type: "Điền vào chỗ trống",
    question: "Một ampe kế chỉ giá trị cường độ dòng điện là $0{,}45\\text{ A}$. Đổi sang đơn vị miliampe (mA), giá trị này bằng ____ mA.",
    answerText: "450",
    accepts: ["450", "450 mA"],
    hints: [
      "Xác định dữ kiện: $I = 0{,}45\\text{ A}$.",
      "Chọn hệ số đổi: $1\\text{ A} = 1000\\text{ mA}$.",
      "Thay số: $0{,}45 \\cdot 1000 = 450$.",
      "Kiểm tra đơn vị: mA.",
      "Kết luận: 450 mA."
    ],
    solution: "$0{,}45\\text{ A} = 0{,}45 \\cdot 1000 = 450\\text{ mA}$."
  },
  {
    id: "lex-68", topicKey: "dien-hoc", chapter: "Chương 5: Khối lượng riêng, Moment lực & Điện học",
    level: "Thông hiểu", type: "Trắc nghiệm",
    question: "Để đo hiệu điện thế giữa hai đầu một bóng đèn đang sáng, ta phải mắc Vôn kế như thế nào?",
    options: [
      "Mắc song song với hai đầu bóng đèn",
      "Mắc nối tiếp với bóng đèn",
      "Chỉ chạm một đầu dây vào cực âm",
      "Nối tắt hai cực của pin bằng dây đồng"
    ],
    answer: 0,
    hints: [
      "Xác định dụng cụ: Vôn kế đo hiệu điện thế.",
      "Lập luận: Vôn kế mắc song song với đoạn mạch cần đo (chốt + về phía cực dương nguồn).",
      "Kiểm tra: Đáp án 1.",
      "Kết luận: Mắc song song."
    ],
    solution: "Vôn kế được mắc song song vào hai điểm cần đo hiệu điện thế (chốt + nối về phía cực dương nguồn điện)."
  }
];
