window.LY8_DATA = window.LY8_DATA || {};

window.LY8_DATA.exams = {
  coreExams: [
    {
      id: "ly-15p",
      title: "Kiểm tra 15 phút – Chuyển động, Vận tốc & Lực",
      mode: "15p",
      durationMin: 15,
      level: "Trung bình",
      description: "Đề kiểm tra nhanh 15 phút gồm trắc nghiệm và tính toán cơ học cơ bản.",
      questions: [
        {
          id: "l15-1", type: "mcq", topicKey: "co-hoc", points: 2,
          question: "Công thức tính vận tốc là:",
          options: ["$v = \\frac{s}{t}$", "$v = s \\cdot t$", "$v = \\frac{t}{s}$", "$v = F \\cdot s$"],
          answer: 0,
          solution: "$v = \\frac{s}{t}$."
        },
        {
          id: "l15-2", type: "mcq", topicKey: "co-hoc", points: 2,
          question: "Khi xe buýt đột ngột tăng tốc (phóng nhanh về trước), hành khách đang đứng sẽ bị ngả người về phía nào do quán tính?",
          options: ["Ngả về phía sau", "Chúi về phía trước", "Nghiêng sang phải", "Đứng im hoàn toàn"],
          answer: 0,
          solution: "Chân theo xe tiến tới trước, thân trên theo quán tính giữ nguyên trạng thái đứng yên nên ngả ra sau."
        },
        {
          id: "l15-3", type: "mcq", topicKey: "co-hoc", points: 2,
          question: "Đơn vị chuẩn (SI) của lực là:",
          options: ["Niutơn (N)", "Jun (J)", "Oát (W)", "Paxcan (Pa)"],
          answer: 0,
          solution: "Đơn vị của lực là Niutơn (N)."
        },
        {
          id: "l15-4", type: "fill", topicKey: "co-hoc", points: 2,
          question: "Đổi đơn vị: $72\\text{ km/h} =$ ____ m/s.",
          accepts: ["20", "20m/s"],
          solution: "$72 : 3.6 = 20\\text{ m/s}$."
        },
        {
          id: "l15-5", type: "fill", topicKey: "co-hoc", points: 2,
          question: "Một xe đạp đi $300\\text{ m}$ trong $60\\text{ s}$. Vận tốc của xe là ____ m/s.",
          accepts: ["5", "5m/s"],
          solution: "$300 : 60 = 5\\text{ m/s}$."
        }
      ]
    },
    {
      id: "ly-45p",
      title: "Kiểm tra 45 phút – Áp suất, Lực đẩy Ác-si-mét & Công",
      mode: "45p",
      durationMin: 45,
      level: "Trung bình - Khá",
      description: "Đề kiểm tra 1 tiết kết hợp trắc nghiệm và bài toán tính áp suất, lực đẩy Ác-si-mét, công suất.",
      questions: [
        {
          id: "l45-1", type: "mcq", topicKey: "ap-suat", points: 1.5,
          question: "Công thức tính áp suất chất lỏng ở độ sâu $h$ là:",
          options: ["$p = d \\cdot h$", "$p = \\frac{F}{S}$", "$p = d \\cdot V$", "$p = F \\cdot s$"],
          answer: 0,
          solution: "$p = d \\cdot h$."
        },
        {
          id: "l45-2", type: "mcq", topicKey: "ap-suat", points: 1.5,
          question: "Điều kiện để một vật <strong>nổi lên</strong> trên mặt thoáng chất lỏng là:",
          options: ["$P < F_A$ (hay $d_{\\text{vật}} < d_{\\text{lỏng}}$)", "$P > F_A$", "$P = F_A$", "$F_A = 0$"],
          answer: 0,
          solution: "Khi $F_A > P$ (trọng lượng riêng vật nhỏ hơn chất lỏng), vật nổi lên."
        },
        {
          id: "l45-3", type: "mcq", topicKey: "cong-co-nang", points: 1.5,
          question: "Công suất được xác định bằng:",
          options: ["Công thực hiện được trong một đơn vị thời gian ($\\mathcal{P} = \\frac{A}{t}$)", "Tích của lực và quãng đường", "Thương của quãng đường và thời gian", "Tích của khối lượng và độ cao"],
          answer: 0,
          solution: "$\\mathcal{P} = \\frac{A}{t}$."
        },
        {
          id: "l45-4", type: "fill", topicKey: "ap-suat", points: 2,
          question: "Một vật có thể tích $0.004\\text{ m}^3$ chìm hoàn toàn trong nước ($d = 10\\,000\\text{ N/m}^3$). Lực đẩy Ác-si-mét tác dụng lên vật là ____ N.",
          accepts: ["40", "40N"],
          solution: "$F_A = 10\\,000 \\cdot 0.004 = 40\\text{ N}$."
        },
        {
          id: "l45-5", type: "essay", topicKey: "cong-co-nang", points: 3.5,
          question: "Tự luận tính toán: Một cần cẩu nâng một thùng hàng nặng $2000\\text{ N}$ lên độ cao $6\\text{ m}$ trong thời gian $24\\text{ giây}$. Tính công thực hiện và công suất của cần cẩu.",
          rubric: [
            "Tính đúng công cơ học: $A = F \\cdot s = 2000 \\cdot 6 = 12\\,000\\text{ J}$ (1.5 điểm).",
            "Tính đúng công suất: $\\mathcal{P} = \\frac{A}{t} = \\frac{12\\,000}{24} = 500\\text{ W}$ (1.5 điểm).",
            "Ghi đúng đơn vị J và W (0.5 điểm)."
          ],
          solution: "$A = 2000 \\cdot 6 = 12\\,000\\text{ J}$; $\\mathcal{P} = \\frac{12\\,000}{24} = 500\\text{ W}$."
        }
      ]
    },
    {
      id: "ly-chuong",
      title: "Đề ôn tập Chương 4 – Nhiệt học & Thực hành",
      mode: "chapter",
      durationMin: 30,
      level: "Khá",
      description: "Ôn tập trọng tâm cấu tạo chất, 3 hình thức truyền nhiệt, nhiệt lượng và phương trình cân bằng nhiệt.",
      questions: [
        {
          id: "lc-1", type: "mcq", topicKey: "nhiet-hoc", points: 2,
          question: "Hình thức truyền nhiệt chủ yếu của chất rắn (như thanh đồng, thìa inox) là:",
          options: ["Dẫn nhiệt", "Đối lưu", "Bức xạ nhiệt", "Bay hơi"],
          answer: 0,
          solution: "Dẫn nhiệt là hình thức truyền nhiệt chủ yếu ở chất rắn."
        },
        {
          id: "lc-2", type: "mcq", topicKey: "nhiet-hoc", points: 2,
          question: "Ánh nắng Mặt Trời truyền xuống Trái Đất qua khoảng chân không bằng hình thức nào?",
          options: ["Bức xạ nhiệt", "Dẫn nhiệt", "Đối lưu", "Thực hiện công"],
          answer: 0,
          solution: "Bức xạ nhiệt truyền được qua chân không."
        },
        {
          id: "lc-3", type: "fill", topicKey: "nhiet-hoc", points: 2,
          question: "Nhiệt lượng cần để đun $1\\text{ kg}$ nước ($c = 4200\\text{ J/kg.K}$) tăng từ $30^\\circ\\text{C}$ lên $80^\\circ\\text{C}$ là ____ kJ.",
          accepts: ["210", "210kj", "210000"],
          solution: "$Q = 1 \\cdot 4200 \\cdot 50 = 210\\,000\\text{ J} = 210\\text{ kJ}$."
        },
        {
          id: "lc-4", type: "essay", topicKey: "nhiet-hoc", points: 4,
          question: "Tự luận: Trộn $2\\text{ kg}$ nước ở $60^\\circ\\text{C}$ với $2\\text{ kg}$ nước ở $20^\\circ\\text{C}$ (bỏ qua hao phí). Tính nhiệt độ khi có cân bằng nhiệt.",
          rubric: [
            "Viết phương trình cân bằng nhiệt $Q_{\\text{tỏa}} = Q_{\\text{thu}}$ (1.5 điểm).",
            "Thay số đúng: $2\\cdot c\\cdot (60 - t) = 2\\cdot c\\cdot (t - 20)$ (1.5 điểm).",
            "Giải đúng $t = 40^\\circ\\text{C}$ (1 điểm)."
          ],
          solution: "$60 - t = t - 20 \\Rightarrow 2t = 80 \\Rightarrow t = 40^\\circ\\text{C}$."
        }
      ]
    },
    {
      id: "ly-final",
      title: "Đề Ôn Thi Tổng Hợp Hết Môn Vật Lý Lớp 8 (60 phút)",
      mode: "final",
      durationMin: 60,
      level: "Tổng hợp chuẩn",
      description: "Đề thi tổng hợp hết môn bao phủ Cơ học, Áp suất, Công – Công suất, Cơ năng và Nhiệt học.",
      questions: [
        {
          id: "lf-1", type: "mcq", topicKey: "co-hoc", points: 1.5,
          question: "Một người đi bộ đều với vận tốc $1.5\\text{ m/s}$ trong $100\\text{ s}$ đi được quãng đường là:",
          options: ["$150\\text{ m}$", "$15\\text{ m}$", "$1500\\text{ m}$", "$66.7\\text{ m}$"],
          answer: 0,
          solution: "$s = v \\cdot t = 1.5 \\cdot 100 = 150\\text{ m}$."
        },
        {
          id: "lf-2", type: "mcq", topicKey: "ap-suat", points: 1.5,
          question: "Một cái xẻng có đầu lưỡi vát mỏng, nhọn để làm gì?",
          options: ["Giảm diện tích tiếp xúc $S$ nhằm tăng áp suất $p$ giúp xắn đất dễ hơn", "Tăng diện tích $S$ để giảm áp suất", "Giảm khối lượng xẻng", "Tạo ma sát nghỉ"],
          answer: 0,
          solution: "Giảm $S$ giúp tăng áp suất $p = \\frac{F}{S}$."
        },
        {
          id: "lf-3", type: "mcq", topicKey: "cong-co-nang", points: 1.5,
          question: "Khi thả một hòn bi lăn từ đỉnh dốc xuống chân dốc (bỏ qua ma sát), năng lượng chuyển hóa như thế nào?",
          options: ["Thế năng chuyển hóa thành Động năng", "Động năng chuyển hóa thành Thế năng", "Cả hai cùng giảm", "Không có sự chuyển hóa"],
          answer: 0,
          solution: "Độ cao giảm (thế năng giảm), tốc độ tăng (động năng tăng)."
        },
        {
          id: "lf-4", type: "mcq", topicKey: "nhiet-hoc", points: 1.5,
          question: "Hiện tượng khuếch tán xảy ra nhanh hơn khi nhiệt độ tăng chứng tỏ điều gì?",
          options: [
            "Nhiệt độ càng cao thì các nguyên tử, phân tử chuyển động hỗn độn càng nhanh",
            "Các phân tử đứng yên khi lạnh",
            "Phân tử nước nở to ra",
            "Áp suất chất lỏng bằng 0"
          ],
          answer: 0,
          solution: "Chuyển động nhiệt của phân tử tỉ lệ thuận với nhiệt độ."
        },
        {
          id: "lf-5", type: "fill", topicKey: "cong-co-nang", points: 1.5,
          question: "Một động cơ có công suất $2\\text{ kW}$ ($2000\\text{ W}$) hoạt động trong $10\\text{ s}$ sinh ra công là ____ J.",
          accepts: ["20000", "20.000", "20kj"],
          solution: "$A = \\mathcal{P} \\cdot t = 2000 \\cdot 10 = 20\\,000\\text{ J}$."
        },
        {
          id: "lf-6", type: "essay", topicKey: "nhiet-hoc", points: 2.5,
          question: "Tự luận: Tính nhiệt lượng cần thiết để đun sôi $1.5\\text{ kg}$ nước ($c = 4200\\text{ J/kg.K}$) từ $20^\\circ\\text{C}$ lên $100^\\circ\\text{C}$.",
          rubric: [
            "Xác định đúng $\\Delta t = 100 - 20 = 80^\\circ\\text{C}$ (0.5 điểm).",
            "Viết đúng công thức $Q = m \\cdot c \\cdot \\Delta t$ (0.5 điểm).",
            "Tính đúng $Q = 1.5 \\cdot 4200 \\cdot 80 = 504\\,000\\text{ J}$ ($504\\text{ kJ}$) (1.5 điểm)."
          ],
          solution: "$Q = 1.5 \\cdot 4200 \\cdot (100 - 20) = 504\\,000\\text{ J} = 504\\text{ kJ}$."
        },
        {
          id: "lf-7", type: "mcq", topicKey: "dien-hoc", points: 1,
          question: "Một khối đá có thể tích $2\\text{ m}^3$ và khối lượng $5200\\text{ kg}$. Khối lượng riêng của đá là:",
          options: ["$2600\\text{ kg/m}^3$", "$10400\\text{ kg/m}^3$", "$260\\text{ kg/m}^3$", "$5200\\text{ kg/m}^3$"],
          answer: 0,
          solution: "$D = \\frac{m}{V} = \\frac{5200}{2} = 2600\\text{ kg/m}^3$."
        },
        {
          id: "lf-8", type: "mcq", topicKey: "dien-hoc", points: 1,
          question: "Thiết bị nào sau đây hoạt động dựa trên <strong>tác dụng nhiệt</strong> của dòng điện?",
          options: ["Bàn là điện và ấm siêu tốc", "Chuông điện kêu vang", "Nam châm điện nâng sắt", "Đèn LED báo hiệu không tỏa nhiệt đáng kể"],
          answer: 0,
          solution: "Bàn là điện và ấm siêu tốc biến đổi điện năng chủ yếu thành nhiệt năng nhờ tác dụng nhiệt của dòng điện."
        }
      ]
    }
  ]
};
