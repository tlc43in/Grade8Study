window.HOA8_DATA = window.HOA8_DATA || {};

window.HOA8_DATA.exams = {
  coreExams: [
    {
      id: "hoa-15p",
      title: "Kiểm tra 15 phút – Nguyên tử, Phân tử & Phản ứng hóa học",
      mode: "15p",
      durationMin: 15,
      level: "Trung bình",
      description: "Đề kiểm tra nhanh 15 phút gồm trắc nghiệm và tính phân tử khối, lập công thức hóa học.",
      questions: [
        {
          id: "h15-1", type: "mcq", topicKey: "nguyen-tu", points: 2,
          question: "Trong nguyên tử, loại hạt mang điện tích dương (+) nằm ở hạt nhân là:",
          options: ["Proton", "Electron", "Neutron", "Phân tử"],
          answer: 0,
          solution: "Hạt nhân chứa proton (+) và neutron (không mang điện)."
        },
        {
          id: "h15-2", type: "mcq", topicKey: "nguyen-tu", points: 2,
          question: "Chất nào sau đây là <strong>hợp chất</strong>?",
          options: ["$\\text{CaCO}_3$", "$\\text{O}_2$", "$\\text{Fe}$", "$\\text{H}_2$"],
          answer: 0,
          solution: "$\\text{CaCO}_3$ cấu tạo từ 3 nguyên tố (Ca, C, O) nên là hợp chất."
        },
        {
          id: "h15-3", type: "mcq", topicKey: "phan-ung", points: 2,
          question: "Quá trình nào sau đây là <strong>biến đổi hóa học</strong>?",
          options: [
            "Đinh sắt để lâu ngoài không khí ẩm bị gỉ sét",
            "Hòa tan đường vào nước",
            "Uốn cong dây đồng",
            "Nước đá tan chảy thành nước lỏng"
          ],
          answer: 0,
          solution: "Sắt tác dụng với oxi và hơi nước tạo thành chất mới (gỉ sắt) nên là biến đổi hóa học."
        },
        {
          id: "h15-4", type: "fill", topicKey: "nguyen-tu", points: 2,
          question: "Phân tử khối của $\\text{CaO}$ (biết Ca = 40, O = 16) là ____ amu.",
          accepts: ["56", "56 amu"],
          solution: "40 + 16 = 56 amu."
        },
        {
          id: "h15-5", type: "fill", topicKey: "nguyen-tu", points: 2,
          question: "Nguyên tử Cacbon có 6 proton. Số electron ở lớp vỏ là ____.",
          accepts: ["6"],
          solution: "Số e = số p = 6."
        }
      ]
    },
    {
      id: "hoa-45p",
      title: "Kiểm tra 45 phút – Phản ứng hóa học, PTHH & Mol",
      mode: "45p",
      durationMin: 45,
      level: "Trung bình - Khá",
      description: "Đề kiểm tra 1 tiết kết hợp cân bằng PTHH, bảo toàn khối lượng và tính toán theo mol.",
      questions: [
        {
          id: "h45-1", type: "mcq", topicKey: "phan-ung", points: 1.5,
          question: "Hệ số cân bằng của PTHH $a\\text{H}_2 + b\\text{O}_2 \\xrightarrow{t^\\circ} c\\text{H}_2\\text{O}$ lần lượt là:",
          options: ["$2, 1, 2$", "$1, 1, 1$", "$2, 2, 2$", "$1, 2, 2$"],
          answer: 0,
          solution: "$2\\text{H}_2 + \\text{O}_2 \\xrightarrow{t^\\circ} 2\\text{H}_2\\text{O}$."
        },
        {
          id: "h45-2", type: "mcq", topicKey: "mol", points: 1.5,
          question: "Khối lượng của $0.25\\text{ mol}$ khí $\\text{CO}_2$ (M = 44) là:",
          options: ["$11\\text{ g}$", "$22\\text{ g}$", "$44\\text{ g}$", "$5.5\\text{ g}$"],
          answer: 0,
          solution: "$m = 0.25 \\cdot 44 = 11\\text{ g}$."
        },
        {
          id: "h45-3", type: "mcq", topicKey: "mol", points: 1.5,
          question: "Khí nào dưới đây nặng hơn không khí ($M_{\\text{kk}}=29$)?",
          options: ["$\\text{O}_2$ (M = 32)", "$\\text{N}_2$ (M = 28)", "$\\text{H}_2$ (M = 2)", "$\\text{CH}_4$ (M = 16)"],
          answer: 0,
          solution: "$M_{\\text{O}_2} = 32 > 29$."
        },
        {
          id: "h45-4", type: "fill", topicKey: "phan-ung", points: 2,
          question: "Đốt $6.4\\text{ g}$ Đồng (Cu) thu được $8.0\\text{ g}$ Đồng(II) oxit ($\\text{CuO}$). Khối lượng khí $\\text{O}_2$ đã phản ứng là ____ g.",
          accepts: ["1.6", "1,6", "1.6g"],
          solution: "Theo ĐLBTKL: $8.0 - 6.4 = 1.6\\text{ g}$."
        },
        {
          id: "h45-5", type: "essay", topicKey: "mol", points: 3.5,
          question: "Tự luận tính toán: Cho $2.4\\text{ g}$ Magie (Mg = 24) tác dụng hoàn toàn với dung dịch $\\text{HCl}$ dư theo PTHH: $\\text{Mg} + 2\\text{HCl} \\rightarrow \\text{MgCl}_2 + \\text{H}_2\\uparrow$. Tính số mol và thể tích khí $\\text{H}_2$ thu được ở điều kiện chuẩn ($V_m = 24.79\\text{ L/mol}$).",
          rubric: [
            "Tính đúng số mol Mg: $n_{\\text{Mg}} = 2.4 : 24 = 0.1\\text{ mol}$ (1 điểm).",
            "Suy ra đúng theo PTHH: $n_{\\text{H}_2} = n_{\\text{Mg}} = 0.1\\text{ mol}$ (1.5 điểm).",
            "Tính đúng thể tích khí $\\text{H}_2$: $V = 0.1 \\cdot 24.79 = 2.479\\text{ lít}$ (1 điểm)."
          ],
          solution: "$n_{\\text{Mg}} = 0.1\\text{ mol} \\Rightarrow n_{\\text{H}_2} = 0.1\\text{ mol} \\Rightarrow V_{\\text{H}_2} = 0.1 \\cdot 24.79 = 2.479\\text{ lít}$."
        }
      ]
    },
    {
      id: "hoa-chuong",
      title: "Đề ôn tập Chương 4 & 5 – Dung dịch, pH & Hợp chất vô cơ",
      mode: "chapter",
      durationMin: 30,
      level: "Khá",
      description: "Ôn tập trọng tâm nồng độ phần trăm, nồng độ mol, Oxit, Axit, Bazơ, Muối và thang pH.",
      questions: [
        {
          id: "hc-1", type: "mcq", topicKey: "dung-dich", points: 2,
          question: "Hòa tan $10\\text{ g}$ muối vào $90\\text{ g}$ nước thu được dung dịch có nồng độ $C\\%$ là:",
          options: ["$10\\%$", "$11.1\\%$", "$90\\%$", "$9\\%$"],
          answer: 0,
          solution: "$C\\% = \\frac{10}{10+90}\\cdot 100\\% = 10\\%$."
        },
        {
          id: "hc-2", type: "mcq", topicKey: "hop-chat", points: 2,
          question: "Chất nào sau đây thuộc loại <strong>Axit</strong>?",
          options: ["$\\text{HCl}$", "$\\text{NaOH}$", "$\\text{CaO}$", "$\\text{NaCl}$"],
          answer: 0,
          solution: "$\\text{HCl}$ gồm H liên kết với gốc axit Cl."
        },
        {
          id: "hc-3", type: "mcq", topicKey: "hop-chat", points: 2,
          question: "Dung dịch có $\\text{pH} = 11$ làm giấy quỳ tím chuyển màu gì?",
          options: ["Màu xanh", "Màu đỏ", "Không đổi màu", "Màu vàng"],
          answer: 0,
          solution: "$\\text{pH} > 7$ là môi trường kiềm/bazơ, làm quỳ tím hóa xanh."
        },
        {
          id: "hc-4", type: "essay", topicKey: "dung-dich", points: 4,
          question: "Tự luận: Tính khối lượng $\\text{NaOH}$ ($M = 40$) cần dùng để pha chế $250\\text{ mL}$ dung dịch $\\text{NaOH } 0.4\\text{M}$.",
          rubric: [
            "Đổi thể tích $250\\text{ mL} = 0.25\\text{ L}$ (1 điểm).",
            "Tính số mol $n = C_M \\cdot V = 0.4 \\cdot 0.25 = 0.1\\text{ mol}$ (1.5 điểm).",
            "Tính khối lượng $m = 0.1 \\cdot 40 = 4\\text{ g}$ (1.5 điểm)."
          ],
          solution: "$V = 0.25\\text{ L} \\Rightarrow n_{\\text{NaOH}} = 0.4 \\cdot 0.25 = 0.1\\text{ mol} \\Rightarrow m_{\\text{NaOH}} = 0.1 \\cdot 40 = 4\\text{ g}$."
        }
      ]
    },
    {
      id: "hoa-final",
      title: "Đề Ôn Thi Tổng Hợp Hết Môn Hóa Học Lớp 8 (60 phút)",
      mode: "final",
      durationMin: 60,
      level: "Tổng hợp chuẩn",
      description: "Đề thi tổng hợp hết môn bao phủ Nguyên tử, Phản ứng, Mol, Dung dịch, Hợp chất vô cơ và An toàn thí nghiệm.",
      questions: [
        {
          id: "hf-1", type: "mcq", topicKey: "nguyen-tu", points: 1.5,
          question: "Phân tử khối của Canxi hiđroxit $\\text{Ca(OH)}_2$ (biết $\\text{Ca} = 40, \\text{O} = 16, \\text{H} = 1$) là:",
          options: ["$74\\text{ amu}$", "$57\\text{ amu}$", "$58\\text{ amu}$", "$114\\text{ amu}$"],
          answer: 0,
          solution: "$\\text{PTK}(\\text{Ca(OH)}_2) = 40 + 2 \\cdot (16 + 1) = 74\\text{ amu}$."
        },
        {
          id: "hf-2", type: "mcq", topicKey: "phan-ung", points: 1.5,
          question: "Hiện tượng nào sau đây là hiện tượng hóa học?",
          options: ["Đốt cháy khí hiđro tạo thành nước", "Thủy tinh nóng chảy thổi thành bình cầu", "Muối ăn tan trong nước", "Cồn bay hơi"],
          answer: 0,
          solution: "Đốt hiđro tạo chất mới ($\\text{H}_2\\text{O}$) là hiện tượng hóa học."
        },
        {
          id: "hf-3", type: "mcq", topicKey: "mol", points: 1.5,
          question: "Số mol của $3.2\\text{ g}$ Đồng (Cu = 64) là:",
          options: ["$0.05\\text{ mol}$", "$0.5\\text{ mol}$", "$0.1\\text{ mol}$", "$0.2\\text{ mol}$"],
          answer: 0,
          solution: "$n = 3.2 : 64 = 0.05\\text{ mol}$."
        },
        {
          id: "hf-4", type: "mcq", topicKey: "hop-chat", points: 1.5,
          question: "Để phân biệt 2 lọ mất nhãn đựng dung dịch $\\text{HCl}$ và dung dịch $\\text{NaOH}$, ta dùng chất chỉ thị nào nhanh nhất?",
          options: ["Giấy quỳ tím", "Nước cất", "Muối ăn", "Cát sạch"],
          answer: 0,
          solution: "Quỳ tím hóa đỏ với $\\text{HCl}$ và hóa xanh với $\\text{NaOH}$."
        },
        {
          id: "hf-5", type: "fill", topicKey: "dung-dich", points: 1.5,
          question: "Hòa tan $25\\text{ g}$ chất tan vào $75\\text{ g}$ nước được dung dịch có $C\\% =$ ____ %.",
          accepts: ["25", "25%"],
          solution: "$25 / (25+75) \\cdot 100\\% = 25\\%$."
        },
        {
          id: "hf-6", type: "essay", topicKey: "mol", points: 2.5,
          question: "Tự luận: Cho $5.6\\text{ g}$ Sắt (Fe = 56) tác dụng hết với dung dịch $\\text{H}_2\\text{SO}_4$ loãng theo PTHH: $\\text{Fe} + \\text{H}_2\\text{SO}_4 \\rightarrow \\text{FeSO}_4 + \\text{H}_2\\uparrow$. Tính khối lượng muối $\\text{FeSO}_4$ (M = 152) thu được.",
          rubric: [
            "Tính đúng $n_{\\text{Fe}} = 5.6 : 56 = 0.1\\text{ mol}$ (0.75 điểm).",
            "Suy ra $n_{\\text{FeSO}_4} = 0.1\\text{ mol}$ (0.75 điểm).",
            "Tính đúng $m_{\\text{FeSO}_4} = 0.1 \\cdot 152 = 15.2\\text{ g}$ (1 điểm)."
          ],
          solution: "$n_{\\text{Fe}} = 0.1\\text{ mol} \\Rightarrow n_{\\text{FeSO}_4} = 0.1\\text{ mol} \\Rightarrow m_{\\text{FeSO}_4} = 0.1 \\cdot 152 = 15.2\\text{ g}$."
        }
      ]
    }
  ]
};
