window.HOA8_DATA = window.HOA8_DATA || {};

window.HOA8_DATA.curriculum = [
  {
    id: "h-ch1",
    week: "Tuần 1 – 7",
    title: "Chương 1: Chất, Nguyên tử, Công thức hóa học & Hóa trị",
    topicKey: "nguyen-tu",
    description: "Chất, nguyên tử, phân tử, nguyên tố hóa học, bảng tuần hoàn, công thức hóa học và quy tắc hóa trị.",
    lessons: [
      {
        id: "h-ch1-b1",
        title: "Bài 1: Chất, Nguyên tử, Phân tử & Bảng tuần hoàn",
        objectives: [
          "Phân biệt được vật thể và chất, đơn chất và hợp chất.",
          "Nắm vững cấu tạo nguyên tử (hạt nhân gồm proton, neutron; vỏ gồm electron) và ý nghĩa bảng tuần hoàn."
        ],
        coreKnowledge: [
          "<strong>Nguyên tử</strong> là hạt vô cùng nhỏ, trung hòa về điện (số proton $p$ = số electron $e$). Hạt nhân mang điện dương ($p$ và $n$); vỏ tạo bởi các electron mang điện âm.",
          "<strong>Đơn chất</strong> tạo nên từ 1 nguyên tố hóa học (vd: Fe, O₂); <strong>Hợp chất</strong> tạo nên từ 2 nguyên tố trở lên (vd: H₂O, NaCl).",
          "<strong>Nguyên tố hóa học:</strong> tập hợp những nguyên tử cùng loại có cùng số proton trong hạt nhân."
        ],
        svgDiagram: `<svg viewBox="0 0 360 140" width="340" height="135" xmlns="http://www.w3.org/2000/svg">
          <circle cx="110" cy="70" r="52" fill="none" stroke="#059669" stroke-width="1.5" stroke-dasharray="4"/>
          <circle cx="110" cy="70" r="30" fill="none" stroke="#0d9488" stroke-width="1.5"/>
          <circle cx="110" cy="70" r="13" fill="#dc2626"/>
          <text x="110" y="74" text-anchor="middle" font-size="10" fill="#fff" font-weight="bold">p + n</text>
          <circle cx="140" cy="70" r="5" fill="#2563eb"/>
          <circle cx="80" cy="70" r="5" fill="#2563eb"/>
          <circle cx="110" cy="18" r="5" fill="#2563eb"/>
          <text x="255" y="58" text-anchor="middle" font-size="13" font-weight="bold" fill="#047857">Cấu tạo Nguyên tử</text>
          <text x="255" y="80" text-anchor="middle" font-size="12" fill="#334155">Số p = Số e (Trung hòa điện)</text>
        </svg>`,
        formulas: [
          "Nguyên tử khối (NTK) tính bằng đơn vị amu (đvC): H = 1, C = 12, N = 14, O = 16, Na = 23, Mg = 24, Al = 27, S = 32, Cl = 35.5, Ca = 40, Fe = 56, Cu = 64, Zn = 65.",
          "Phân tử khối (PTK) = Tổng NTK các nguyên tử trong phân tử. Ví dụ: $\\text{PTK}(\\text{H}_2\\text{O}) = 2\\cdot 1 + 16 = 18\\text{ amu}$."
        ],
        realLife: "Nước tinh khiết (H₂O) là chất tinh khiết; nước khoáng hay nước biển chứa thêm muối khoáng hòa tan nên là hỗn hợp.",
        safetyNote: "Khi quan sát hóa chất mẫu trong phòng thí nghiệm, không nếm, không ngửi trực tiếp bằng cách dí sát mũi vào miệng lọ.",
        simpleExplain: "Nguyên tử giống như hệ Mặt Trời thu nhỏ: ở giữa là hạt nhân (mặt trời) mang điện dương, xung quanh là các electron (hành tinh) mang điện âm quay đều!",
        advancedAnalysis: "Khối lượng nguyên tử tập trung hầu hết ở hạt nhân vì khối lượng electron nhỏ hơn proton và neutron gần 1840 lần.",
        quickCheck: {
          question: "Trong một nguyên tử trung hòa về điện, khẳng định nào luôn đúng?",
          options: ["Số proton bằng số electron ($p = e$)", "Số proton bằng số neutron", "Số electron bằng số neutron", "Hạt nhân mang điện âm"],
          answerIndex: 0,
          explain: "Vì proton mang điện (+1) và electron mang điện (-1) nên nguyên tử trung hòa điện luôn có $p = e$."
        }
      },
      {
        id: "h-ch1-b2",
        title: "Bài 2: Công thức hóa học & Quy tắc hóa trị",
        objectives: [
          "Đọc và hiểu ý nghĩa của công thức hóa học (biết nguyên tố tạo thành, số nguyên tử mỗi nguyên tố và phân tử khối).",
          "Vận dụng quy tắc hóa trị để lập công thức hóa học của hợp chất 2 nguyên tố."
        ],
        coreKnowledge: [
          "<strong>Công thức hóa học:</strong> đơn chất kim loại viết $A$ (Fe, Cu); phi kim thường có chỉ số $A_x$ (O₂, H₂, N₂); hợp chất $A_xB_y$ (H₂O, CO₂).",
          "<strong>Quy tắc hóa trị:</strong> Trong công thức $A_x^a B_y^b$, tích chỉ số và hóa trị của nguyên tố này bằng tích chỉ số và hóa trị của nguyên tố kia: $x \\cdot a = y \\cdot b$."
        ],
        svgDiagram: `<svg viewBox="0 0 360 100" width="340" height="95" xmlns="http://www.w3.org/2000/svg">
          <rect x="25" y="20" width="130" height="60" rx="8" fill="#dcfce7" stroke="#16a34a" stroke-width="2"/>
          <text x="90" y="55" text-anchor="middle" font-size="16" font-weight="bold" fill="#14532d">Al₂O₃</text>
          <rect x="195" y="20" width="140" height="60" rx="8" fill="#dbeafe" stroke="#2563eb" stroke-width="2"/>
          <text x="265" y="47" text-anchor="middle" font-size="12" font-weight="bold">2 · III = 3 · II</text>
          <text x="265" y="67" text-anchor="middle" font-size="12">(6 = 6 ✓)</text>
        </svg>`,
        formulas: [
          "Quy tắc hóa trị: $x \\cdot a = y \\cdot b \\Rightarrow \\frac{x}{y} = \\frac{b}{a}$ (rút gọn tối giản).",
          "Ví dụ lập CTHH của Al (hóa trị III) và O (hóa trị II): $\\frac{x}{y} = \\frac{2}{3} \\Rightarrow \\text{Al}_2\\text{O}_3$."
        ],
        realLife: "Trên nhãn chai nước muối sinh lý ghi NaCl 0.9%, còn trên bình chữa cháy khí ghi CO₂ — đó chính là các công thức hóa học quen thuộc.",
        safetyNote: "Không bao giờ tự ý pha trộn các chất tẩy rửa gia dụng (như nước Javel và axit tẩy bồn cầu) vì có thể sinh ra khí Clo (Cl₂) rất độc!",
        simpleExplain: "Muốn lập công thức hóa học của 2 nguyên tố, bạn chỉ cần viết hóa trị lên đầu rồi 'bắt chéo' xuống làm chỉ số (nhớ rút gọn nếu cả hai cùng chia hết)!",
        advancedAnalysis: "Quy tắc hóa trị cũng áp dụng cho nhóm nguyên tử như $\\text{OH}$ (I), $\\text{NO}_3$ (I), $\\text{SO}_4$ (II), $\\text{CO}_3$ (II), $\\text{PO}_4$ (III).",
        quickCheck: {
          question: "Công thức hóa học đúng của hợp chất tạo bởi Fe (hóa trị III) và O (hóa trị II) là:",
          options: ["Fe₂O₃", "FeO", "Fe₃O₂", "Fe₂O"],
          answerIndex: 0,
          explain: "Theo quy tắc hóa trị: $x \\cdot III = y \\cdot II \\Rightarrow x = 2, y = 3 \\Rightarrow \\text{Fe}_2\\text{O}_3$."
        }
      }
    ]
  },
  {
    id: "h-ch2",
    week: "Tuần 8 – 13",
    title: "Chương 2: Phản ứng hóa học & Bảo toàn khối lượng",
    topicKey: "phan-ung",
    description: "Hiện tượng vật lí – hóa học, diễn biến phản ứng, định luật bảo toàn khối lượng và cân bằng phương trình hóa học.",
    lessons: [
      {
        id: "h-ch2-b1",
        title: "Bài 3: Sự biến đổi chất & Phản ứng hóa học",
        objectives: [
          "Phân biệt được hiện tượng vật lí (không tạo chất mới) và hiện tượng hóa học (tạo ra chất mới).",
          "Hiểu bản chất phản ứng hóa học là sự thay đổi liên kết giữa các nguyên tử (số nguyên tử mỗi nguyên tố giữ nguyên)."
        ],
        coreKnowledge: [
          "<strong>Hiện tượng vật lí:</strong> chất biến đổi trạng thái, hình dạng nhưng vẫn giữ nguyên chất ban đầu (nước đóng băng, hòa tan đường).",
          "<strong>Hiện tượng hóa học:</strong> có chất mới sinh ra (đốt cháy than, sắt bị gỉ, lên men rượu).",
          "<strong>Dấu hiệu nhận biết phản ứng:</strong> đổi màu, xuất hiện chất khí (sủi bọt), xuất hiện kết tủa, tỏa nhiệt/phát sáng."
        ],
        svgDiagram: `<svg viewBox="0 0 380 95" width="360" height="90" xmlns="http://www.w3.org/2000/svg">
          <rect x="20" y="20" width="130" height="55" rx="8" fill="#dbeafe" stroke="#2563eb"/>
          <text x="85" y="52" text-anchor="middle" font-size="13" font-weight="bold">2H₂ + O₂</text>
          <text x="175" y="52" text-anchor="middle" font-size="16" font-weight="bold">→</text>
          <rect x="205" y="20" width="150" height="55" rx="8" fill="#dcfce7" stroke="#16a34a"/>
          <text x="280" y="52" text-anchor="middle" font-size="13" font-weight="bold">2H₂O (Chất mới)</text>
        </svg>`,
        formulas: [
          "Phương trình chữ: $\\text{Chất tham gia (Chất phản ứng)} \\xrightarrow{\\text{điều kiện}} \\text{Sản phẩm}$."
        ],
        realLife: "Đốt nến: sáp nến nóng chảy là hiện tượng vật lí, còn sáp cháy tạo khí CO₂ và hơi nước là hiện tượng hóa học.",
        safetyNote: "Khi đun nóng hóa chất trong ống nghiệm, luôn hướng miệng ống nghiệm về phía không có người và kẹp ống nghiệm bằng kẹp gỗ.",
        simpleExplain: "Phản ứng hóa học giống như tháo bộ xếp hình Lego cũ ra và lắp thành mô hình mới — số viên gạch (nguyên tử) vẫn y nguyên, chỉ có cách nối thay đổi!",
        advancedAnalysis: "Một số phản ứng cần năng lượng hoạt hóa ban đầu như đun nóng ($t^\\circ$) hoặc chất xúc tác để phá vỡ liên kết cũ.",
        quickCheck: {
          question: "Quá trình nào sau đây là hiện tượng hóa học?",
          options: [
            "Đinh sắt để lâu ngoài không khí ẩm bị gỉ sét màu nâu đỏ",
            "Nước lỏng bay hơi thành hơi nước",
            "Cắt tờ giấy thành nhiều mảnh nhỏ",
            "Hòa tan muối ăn vào nước"
          ],
          answerIndex: 0,
          explain: "Sắt tác dụng với oxi và hơi nước tạo ra gỉ sắt (chất mới) → hiện tượng hóa học."
        }
      },
      {
        id: "h-ch2-b2",
        title: "Bài 4: Định luật Bảo toàn khối lượng & Phương trình hóa học",
        objectives: [
          "Phát biểu và vận dụng Định luật bảo toàn khối lượng để tính khối lượng chất chưa biết.",
          "Lập và cân bằng thành thạo phương trình hóa học (PTHH)."
        ],
        coreKnowledge: [
          "<strong>Định luật bảo toàn khối lượng (ĐLBTKL):</strong> Trong một phản ứng hóa học, tổng khối lượng của các sản phẩm bằng tổng khối lượng của các chất tham gia phản ứng.",
          "<strong>3 bước lập PTHH:</strong> (1) Viết sơ đồ phản ứng; (2) Cân bằng số nguyên tử mỗi nguyên tố bằng cách thêm hệ số trước CTHH; (3) Viết thành PTHH (đổi $\\rightarrow$ nét liền và ghi điều kiện nếu có)."
        ],
        svgDiagram: `<svg viewBox="0 0 380 95" width="360" height="90" xmlns="http://www.w3.org/2000/svg">
          <rect x="25" y="25" width="140" height="45" rx="8" fill="#fef3c7" stroke="#d97706"/>
          <text x="95" y="52" text-anchor="middle" font-size="13" font-weight="bold">m(A) + m(B)</text>
          <text x="190" y="54" text-anchor="middle" font-size="18" font-weight="bold">=</text>
          <rect x="215" y="25" width="140" height="45" rx="8" fill="#dcfce7" stroke="#16a34a"/>
          <text x="285" y="52" text-anchor="middle" font-size="13" font-weight="bold">m(C) + m(D)</text>
        </svg>`,
        formulas: [
          "Công thức khối lượng: $A + B \\rightarrow C + D \\Rightarrow m_A + m_B = m_C + m_D$.",
          "Ví dụ cân bằng: $4\\text{Al} + 3\\text{O}_2 \\xrightarrow{t^\\circ} 2\\text{Al}_2\\text{O}_3$."
        ],
        realLife: "Khi nung đá vôi ($\\text{CaCO}_3$) sinh ra vôi sống ($\\text{CaO}$) và khí $\\text{CO}_2$ bay lên, khối lượng rắn còn lại nhẹ hơn ban đầu đúng bằng khối lượng khí $\\text{CO}_2$ thoát ra.",
        safetyNote: "CẤM tuyệt đối thay đổi chỉ số nhỏ trong công thức hóa học khi cân bằng (ví dụ không được sửa $\\text{H}_2\\text{O}$ thành $\\text{H}_2\\text{O}_2$!).",
        simpleExplain: "Định luật bảo toàn khối lượng giống như chiếc cân đĩa: bên trái có 100g nguyên liệu tham gia thì bên phải thu được tổng cộng đúng 100g sản phẩm!",
        advancedAnalysis: "Khi cân bằng PTHH phức tạp có nhóm nguyên tử ($\\text{SO}_4, \\text{NO}_3$) giữ nguyên sau phản ứng, ta coi cả nhóm như một đơn vị để cân bằng cho nhanh.",
        quickCheck: {
          question: "Cho 5.6g sắt (Fe) tác dụng hết với 3.2g lưu huỳnh (S) tạo thành sắt(II) sunfua (FeS). Khối lượng FeS thu được là:",
          options: ["8.8 g", "2.4 g", "17.6 g", "5.6 g"],
          answerIndex: 0,
          explain: "Theo ĐLBTKL: $m_{\\text{FeS}} = m_{\\text{Fe}} + m_{\\text{S}} = 5.6 + 3.2 = 8.8\\text{ g}$."
        }
      }
    ]
  },
  {
    id: "h-ch3",
    week: "Tuần 14 – 21",
    title: "Chương 3: Mol & Tính toán Hóa học",
    topicKey: "mol",
    description: "Khái niệm Mol, khối lượng mol, thể tích mol chất khí, tỉ khối chất khí và tính theo CTHH, PTHH.",
    lessons: [
      {
        id: "h-ch3-b1",
        title: "Bài 5: Mol, Khối lượng mol, Thể tích mol & Tỉ khối chất khí",
        objectives: [
          "Nắm vững định nghĩa Mol ($6.022 \\times 10^{23}$ hạt) và các công thức chuyển đổi giữa số mol ($n$), khối lượng ($m$), thể tích khí ($V$).",
          "Tính được tỉ khối của chất khí A đối với khí B và đối với không khí ($M_{\\text{kk}} \\approx 29$)."
        ],
        coreKnowledge: [
          "<strong>Mol</strong> là lượng chất chứa $N_A \\approx 6.022 \\times 10^{23}$ nguyên tử hoặc phân tử chất đó.",
          "<strong>Thể tích mol chất khí:</strong> ở điều kiện chuẩn ($25^\\circ\\text{C}, 1\\text{ bar}$), 1 mol bất kỳ chất khí nào đều chiếm thể tích $24.79\\text{ lít}$ (ở đktc $0^\\circ\\text{C}, 1\\text{ atm}$ là $22.4\\text{ lít}$).",
          "<strong>Tỉ khối chất khí:</strong> $d_{A/B} = \\frac{M_A}{M_B}$; đối với không khí: $d_{A/\\text{kk}} = \\frac{M_A}{29}$."
        ],
        svgDiagram: `<svg viewBox="0 0 360 110" width="340" height="105" xmlns="http://www.w3.org/2000/svg">
          <rect x="130" y="35" width="100" height="40" rx="8" fill="#059669"/>
          <text x="180" y="60" text-anchor="middle" font-size="14" font-weight="bold" fill="#fff">Số mol (n)</text>
          <text x="55" y="60" text-anchor="middle" font-size="13" font-weight="bold" fill="#1e3a8a">m = n · M</text>
          <text x="300" y="60" text-anchor="middle" font-size="13" font-weight="bold" fill="#b45309">V = n · 24.79</text>
          <line x1="100" y1="55" x2="130" y2="55" stroke="#334155" stroke-width="2"/>
          <line x1="230" y1="55" x2="255" y2="55" stroke="#334155" stroke-width="2"/>
        </svg>`,
        formulas: [
          "Chuyển đổi khối lượng: $n = \\frac{m}{M} \\Rightarrow m = n \\cdot M$ (trong đó $M$ có trị số bằng PTK/NTK, đơn vị g/mol).",
          "Chuyển đổi thể tích khí (đkc 25°C, 1 bar): $n = \\frac{V}{24.79} \\Rightarrow V = n \\cdot 24.79\\text{ (lít)}$ (hoặc đktc cũ: $22.4$).",
          "Tỉ khối: $d_{A/\\text{kk}} = \\frac{M_A}{29}$ ($>1$: nặng hơn không khí, $<1$: nhẹ hơn không khí)."
        ],
        realLife: "Khí $\\text{CO}_2$ ($M=44$) nặng hơn không khí ($M=29$) nên hay tích tụ dưới đáy giếng sâu hoặc hang kín; còn khí Heli ($M=4$) nhẹ hơn không khí nên dùng bơm bóng bay.",
        safetyNote: "Không xuống giếng sâu hay hầm kín chưa thông gió vì khí $\\text{CO}_2$ nặng hơn không khí tích tụ phía dưới có thể gây ngạt thở.",
        simpleExplain: "Mol giống như đơn vị 'tá' (12 cái) hay 'chục' (10 cái), nhưng 1 mol là một bó siêu khổng lồ gồm $6.022 \\times 10^{23}$ hạt! Nhờ mol, ta quy đổi dễ dàng giữa gam và lít khí.",
        advancedAnalysis: "Chú ý phân biệt điều kiện chuẩn mới theo chương trình GDPT 2018 ($25^\\circ\\text{C}, 1\\text{ bar} \\Rightarrow 24.79\\text{ L/mol}$) với điều kiện tiêu chuẩn cũ ($22.4\\text{ L/mol}$).",
        quickCheck: {
          question: "Khí nào dưới đây NHẸ hơn không khí ($M_{\\text{kk}} \\approx 29$)?",
          options: ["Khí Metan ($\\text{CH}_4, M=16$)", "Khí Cacbon đioxit ($\\text{CO}_2, M=44$)", "Khí Oxi ($\\text{O}_2, M=32$)", "Khí Clo ($\\text{Cl}_2, M=71$)"],
          answerIndex: 0,
          explain: "$M_{\\text{CH}_4} = 16 < 29 \\Rightarrow d_{\\text{CH}_4/\\text{kk}} < 1$ nên nhẹ hơn không khí."
        }
      },
      {
        id: "h-ch3-b2",
        title: "Bài 6: Tính theo Công thức hóa học & Phương trình hóa học",
        objectives: [
          "Tính thành phần phần trăm khối lượng các nguyên tố trong hợp chất và tìm CTHH.",
          "Giải bài toán tính lượng chất tham gia hoặc sản phẩm theo PTHH (kể cả bài toán chất dư)."
        ],
        coreKnowledge: [
          "<strong>Tính theo CTHH $A_xB_y$:</strong> $\\%m_A = \\frac{x \\cdot M_A}{M_{A_xB_y}} \\cdot 100\\%$.",
          "<strong>4 bước tính theo PTHH:</strong> (1) Đổi dữ kiện ra số mol $n$; (2) Viết và cân bằng PTHH; (3) Đặt số mol lên PTHH suy ra số mol chất cần tìm theo tỉ lệ hệ số; (4) Đổi ra khối lượng $m$ hoặc thể tích $V$."
        ],
        svgDiagram: `<svg viewBox="0 0 400 90" width="380" height="85" xmlns="http://www.w3.org/2000/svg">
          <rect x="10" y="20" width="85" height="45" rx="6" fill="#dbeafe" stroke="#2563eb"/>
          <text x="52" y="47" text-anchor="middle" font-size="11" font-weight="bold">1. Tính n</text>
          <rect x="108" y="20" width="85" height="45" rx="6" fill="#fef3c7" stroke="#d97706"/>
          <text x="150" y="47" text-anchor="middle" font-size="11" font-weight="bold">2. Viết PTHH</text>
          <rect x="206" y="20" width="85" height="45" rx="6" fill="#ede9fe" stroke="#7c3aed"/>
          <text x="248" y="47" text-anchor="middle" font-size="11" font-weight="bold">3. Tỉ lệ mol</text>
          <rect x="304" y="20" width="85" height="45" rx="6" fill="#dcfce7" stroke="#16a34a"/>
          <text x="346" y="47" text-anchor="middle" font-size="11" font-weight="bold">4. Tính m, V</text>
        </svg>`,
        formulas: [
          "Bài toán chất hết – chất dư: So sánh tỉ số $\\frac{n_A}{a}$ và $\\frac{n_B}{b}$ (với $a, b$ là hệ số trên PTHH); tính sản phẩm theo chất có tỉ số NHỎ HƠN (chất hết)."
        ],
        realLife: "Tính lượng phân đạm Ure $\\text{CO(NH}_2\\text{)}_2$ cần bón để cung cấp đủ lượng nguyên tố Nitơ (N) cho cây trồng.",
        safetyNote: "Trong sản xuất công nghiệp hay phòng thí nghiệm, tính đúng lượng chất theo PTHH giúp tránh lãng phí và ngăn phản ứng tỏa nhiệt quá mức.",
        simpleExplain: "Tính theo PTHH giống như làm bánh theo công thức: '2 quả trứng + 1 bát bột → 4 cái bánh'. Biết có bao nhiêu quả trứng (số mol), ta nhân chéo chia ngang là ra ngay số bánh!",
        advancedAnalysis: "Khi phản ứng có hiệu suất $H < 100\\%$: lượng sản phẩm thực tế thu được nhân thêm $\\frac{H}{100}$; lượng chất tham gia cần dùng thực tế chia cho $\\frac{H}{100}$.",
        quickCheck: {
          question: "Thành phần phần trăm khối lượng của nguyên tố Oxi (O) trong phân tử nước ($\\text{H}_2\\text{O}, M=18$) xấp xỉ bằng:",
          options: ["$88.9\\%$", "$11.1\\%$", "$50\\%$", "$16\\%$"],
          answerIndex: 0,
          explain: "$\\%m_{\\text{O}} = \\frac{16}{18} \\cdot 100\\% \\approx 88.89\\%$."
        }
      }
    ]
  },
  {
    id: "h-ch4",
    week: "Tuần 22 – 28",
    title: "Chương 4: Dung dịch, Độ tan & Nồng độ",
    topicKey: "dung-dich",
    description: "Dung dịch, chất tan, dung môi, độ tan, nồng độ phần trăm (C%) và nồng độ mol (CM).",
    lessons: [
      {
        id: "h-ch4-b1",
        title: "Bài 7: Dung dịch, Độ tan & Nồng độ phần trăm (C%)",
        objectives: [
          "Phân biệt dung môi, chất tan, dung dịch bão hòa và chưa bão hòa.",
          "Tính được độ tan $S$ và nồng độ phần trăm $C\\%$ của dung dịch."
        ],
        coreKnowledge: [
          "<strong>Dung dịch</strong> là hỗn hợp đồng nhất của chất tan và dung môi.",
          "<strong>Độ tan ($S$):</strong> số gam chất đó tan được trong $100\\text{ g}$ nước để tạo dung dịch bão hòa ở nhiệt độ xác định.",
          "<strong>Nồng độ phần trăm ($C\\%$):</strong> số gam chất tan có trong $100\\text{ g}$ dung dịch."
        ],
        svgDiagram: `<svg viewBox="0 0 360 100" width="340" height="95" xmlns="http://www.w3.org/2000/svg">
          <rect x="30" y="20" width="130" height="55" rx="8" fill="#dbeafe" stroke="#2563eb"/>
          <text x="95" y="52" text-anchor="middle" font-size="13" font-weight="bold">m_dd = m_ct + m_dm</text>
          <rect x="195" y="20" width="140" height="55" rx="8" fill="#dcfce7" stroke="#16a34a"/>
          <text x="265" y="52" text-anchor="middle" font-size="13" font-weight="bold">C% = (m_ct / m_dd)·100%</text>
        </svg>`,
        formulas: [
          "$m_{\\text{dd}} = m_{\\text{ct}} + m_{\\text{dm}}$",
          "$C\\% = \\frac{m_{\\text{ct}}}{m_{\\text{dd}}} \\cdot 100\\% \\Rightarrow m_{\\text{ct}} = \\frac{C\\% \\cdot m_{\\text{dd}}}{100\\%}$"
        ],
        realLife: "Pha $9\\text{ g}$ muối ăn vào $991\\text{ g}$ nước cất thu được $1000\\text{ g}$ dung dịch nước muối sinh lý $0.9\\%$ dùng để súc miệng, rửa vết thương.",
        safetyNote: "Khi pha loãng axit đặc (đặc biệt là $\\text{H}_2\\text{SO}_4$ đặc), PHẢI đổ từ từ axit vào nước và khuấy nhẹ, TUYỆT ĐỐI KHÔNG đổ nước vào axit vì gây sôi bắn axit rất nguy hiểm!",
        simpleExplain: "Nồng độ phần trăm cho biết độ 'đậm đặc' theo khối lượng: dung dịch đường 20% nghĩa là cứ 100g nước đường thì có 20g đường và 80g nước.",
        advancedAnalysis: "Độ tan của hầu hết chất rắn tăng khi nhiệt độ tăng, nhưng độ tan của chất khí lại giảm khi nhiệt độ tăng và tăng khi áp suất tăng.",
        quickCheck: {
          question: "Hòa tan $20\\text{ g}$ muối ăn vào $80\\text{ g}$ nước. Nồng độ phần trăm ($C\\%$) của dung dịch thu được là:",
          options: ["$20\\%$", "$25\\%$", "$80\\%$", "$10\\%$"],
          answerIndex: 0,
          explain: "$m_{\\text{dd}} = 20 + 80 = 100\\text{ g} \\Rightarrow C\\% = \\frac{20}{100}\\cdot 100\\% = 20\\%$."
        }
      },
      {
        id: "h-ch4-b2",
        title: "Bài 8: Nồng độ Mol ($C_M$) & Pha chế dung dịch",
        objectives: [
          "Nắm vững công thức nồng độ mol $C_M = \\frac{n}{V}$ (đơn vị mol/L hay M).",
          "Tính được lượng chất tan và thể tích dung môi cần pha chế dung dịch theo nồng độ cho trước."
        ],
        coreKnowledge: [
          "<strong>Nồng độ mol ($C_M$):</strong> số mol chất tan có trong $1\\text{ lít}$ dung dịch.",
          "Chú ý đổi thể tích từ mililit ($\\text{mL}$) sang lít ($\\text{L}$): $V(\\text{L}) = \\frac{V(\\text{mL})}{1000}$."
        ],
        svgDiagram: `<svg viewBox="0 0 360 95" width="340" height="90" xmlns="http://www.w3.org/2000/svg">
          <rect x="40" y="20" width="130" height="55" rx="8" fill="#fef3c7" stroke="#d97706"/>
          <text x="105" y="52" text-anchor="middle" font-size="14" font-weight="bold">C_M = n / V (M)</text>
          <rect x="195" y="20" width="130" height="55" rx="8" fill="#e0f2fe" stroke="#0284c7"/>
          <text x="260" y="52" text-anchor="middle" font-size="14" font-weight="bold">n = C_M · V</text>
        </svg>`,
        formulas: [
          "$C_M = \\frac{n}{V} \\Rightarrow n = C_M \\cdot V$ ($V$ tính bằng lít).",
          "Liên hệ với khối lượng: $m_{\\text{ct}} = n \\cdot M = C_M \\cdot V \\cdot M$."
        ],
        realLife: "Các lọ hóa chất trong phòng thí nghiệm đều ghi nhãn nồng độ mol như $\\text{HCl } 1\\text{M}$, $\\text{NaOH } 0.5\\text{M}$ để học sinh tính toán chính xác khi làm thí nghiệm.",
        safetyNote: "Đọc kỹ nhãn chai hóa chất 2 lần trước khi lấy để tránh nhầm nồng độ hoặc nhầm chất.",
        simpleExplain: "Nếu $C\\%$ đếm số gam trong 100g dung dịch, thì $C_M$ đếm số mol chất tan trong 1 lít dung dịch. Nhớ luôn đổi mL sang Lít trước khi tính!",
        advancedAnalysis: "Khi pha loãng dung dịch bằng cách thêm nước, số mol chất tan $n$ không đổi: $C_{M1} \\cdot V_1 = C_{M2} \\cdot V_2$.",
        quickCheck: {
          question: "Trong $500\\text{ mL}$ ($0.5\\text{ L}$) dung dịch $\\text{NaCl } 2\\text{M}$ có chứa bao nhiêu mol $\\text{NaCl}$?",
          options: ["$1\\text{ mol}$", "$4\\text{ mol}$", "$0.25\\text{ mol}$", "$2\\text{ mol}$"],
          answerIndex: 0,
          explain: "$n = C_M \\cdot V = 2 \\cdot 0.5 = 1\\text{ mol}$."
        }
      }
    ]
  },
  {
    id: "h-ch5",
    week: "Tuần 29 – 35",
    title: "Chương 5: Oxit, Axit, Bazơ, Muối & An toàn Thí nghiệm",
    topicKey: "hop-chat",
    description: "Phân loại, gọi tên và tính chất cơ bản của Oxit, Axit, Bazơ, Muối; thang pH và an toàn phòng thí nghiệm.",
    lessons: [
      {
        id: "h-ch5-b1",
        title: "Bài 9: Oxit, Axit, Bazơ, Muối & Thang đo pH",
        objectives: [
          "Nhận biết và phân loại được 4 loại hợp chất vô cơ: Oxit, Axit, Bazơ, Muối.",
          "Hiểu ý nghĩa thang pH (pH < 7: axit, pH = 7: trung tính, pH > 7: kiềm/bazơ) và cách dùng chất chỉ thị."
        ],
        coreKnowledge: [
          "<strong>Oxit:</strong> hợp chất của 2 nguyên tố, trong đó có 1 nguyên tố là Oxi (vd: $\\text{CaO}$, $\\text{CO}_2$, $\\text{Fe}_2\\text{O}_3$).",
          "<strong>Axit:</strong> phân tử gồm 1 hay nhiều nguyên tử H liên kết với gốc axit (vd: $\\text{HCl}$, $\\text{H}_2\\text{SO}_4$). Làm quỳ tím hóa <strong>ĐỎ</strong> ($\\text{pH} < 7$).",
          "<strong>Bazơ:</strong> phân tử gồm 1 nguyên tử kim loại liên kết với 1 hay nhiều nhóm hiđroxit $\\text{OH}$ (vd: $\\text{NaOH}$, $\\text{Ca(OH)}_2$). Kiềm làm quỳ tím hóa <strong>XANH</strong>, phenolphtalein hóa <strong>HỒNG</strong> ($\\text{pH} > 7$).",
          "<strong>Muối:</strong> phân tử gồm kim loại liên kết với gốc axit (vd: $\\text{NaCl}$, $\\text{CuSO}_4$, $\\text{CaCO}_3$)."
        ],
        svgDiagram: `<svg viewBox="0 0 380 90" width="360" height="85" xmlns="http://www.w3.org/2000/svg">
          <rect x="20" y="25" width="110" height="40" fill="#ef4444" rx="6"/>
          <text x="75" y="50" text-anchor="middle" fill="#fff" font-size="12" font-weight="bold">pH &lt; 7 (Axit)</text>
          <rect x="135" y="25" width="110" height="40" fill="#22c55e" rx="6"/>
          <text x="190" y="50" text-anchor="middle" fill="#fff" font-size="12" font-weight="bold">pH = 7 (Trung tính)</text>
          <rect x="250" y="25" width="110" height="40" fill="#3b82f6" rx="6"/>
          <text x="305" y="50" text-anchor="middle" fill="#fff" font-size="12" font-weight="bold">pH &gt; 7 (Bazơ)</text>
        </svg>`,
        formulas: [
          "Phản ứng trung hòa: $\\text{Axit} + \\text{Bazơ} \\rightarrow \\text{Muối} + \\text{Nước}$ (vd: $\\text{HCl} + \\text{NaOH} \\rightarrow \\text{NaCl} + \\text{H}_2\\text{O}$)."
        ],
        realLife: "Đất trồng bị chua ($\\text{pH} < 7$) thường được bón vôi bột ($\\text{CaO}$ hoặc $\\text{Ca(OH)}_2$) để trung hòa axit, giúp cây phát triển tốt.",
        safetyNote: "Axit mạnh ($\\text{H}_2\\text{SO}_4, \\text{HCl}$) và bazơ kiềm mạnh ($\\text{NaOH}$) gây bỏng hóa chất nếu dính vào da; khi làm thí nghiệm phải đeo kính bảo hộ và găng tay.",
        simpleExplain: "Nhận diện siêu nhanh: Có đuôi O là Oxit; đứng đầu là H (trừ H₂O) là Axit; có đuôi OH là Bazơ; còn lại Kim loại + Gốc axit là Muối!",
        advancedAnalysis: "Oxit được chia thành oxit bazơ (tác dụng với axit tạo muối + nước) và oxit axit (tác dụng với bazơ tạo muối + nước).",
        quickCheck: {
          question: "Chất nào sau đây làm giấy quỳ tím chuyển sang màu xanh?",
          options: ["Dung dịch $\\text{NaOH}$ (Bazơ)", "Dung dịch $\\text{HCl}$ (Axit)", "Nước cất ($\\text{H}_2\\text{O}$)", "Dung dịch muối ăn ($\\text{NaCl}$)"],
          answerIndex: 0,
          explain: "Dung dịch kiềm (bazơ tan như NaOH) làm quỳ tím hóa xanh; axit làm quỳ hóa đỏ."
        }
      },
      {
        id: "h-ch5-b2",
        title: "Bài 10: Thực hành An toàn Phòng thí nghiệm & Hóa học Đời sống",
        objectives: [
          "Tuân thủ đầy đủ nội quy an toàn phòng thí nghiệm Hóa học.",
          "Vận dụng kiến thức hóa học giải thích các hiện tượng đời sống và bảo vệ môi trường."
        ],
        coreKnowledge: [
          "<strong>Quy tắc an toàn:</strong> Đeo kính, mặc áo blouse/găng tay khi dùng axit/kiềm; không ăn uống trong phòng thí nghiệm; không đổ hóa chất thừa tùy tiện vào bồn rửa nếu chưa xử lý.",
          "<strong>Sơ cứu nhanh:</strong> Nếu axit hoặc bazơ bắn vào da/mắt, lập tức rửa dưới vòi nước sạch chảy liên tục ít nhất 15 phút và báo giáo viên/y tế."
        ],
        svgDiagram: `<svg viewBox="0 0 380 95" width="360" height="90" xmlns="http://www.w3.org/2000/svg">
          <rect x="20" y="20" width="105" height="55" rx="8" fill="#fef3c7" stroke="#d97706"/>
          <text x="72" y="52" text-anchor="middle" font-size="11" font-weight="bold">Kính &amp; Găng tay</text>
          <rect x="137" y="20" width="105" height="55" rx="8" fill="#fee2e2" stroke="#dc2626"/>
          <text x="189" y="52" text-anchor="middle" font-size="11" font-weight="bold">Đọc nhãn lọ</text>
          <rect x="254" y="20" width="105" height="55" rx="8" fill="#dcfce7" stroke="#16a34a"/>
          <text x="306" y="52" text-anchor="middle" font-size="11" font-weight="bold">Rửa nước ngay</text>
        </svg>`,
        formulas: [
          "Xử lý cặn vôi ($\\text{CaCO}_3$) bám ở ấm đun nước bằng giấm ăn ($\\text{CH}_3\\text{COOH}$): tạo khí $\\text{CO}_2$ sủi bọt giúp làm sạch an toàn."
        ],
        realLife: "Dùng bột nở baking soda ($\\text{NaHCO}_3$) để làm bánh xốp hoặc khử mùi, làm sạch vết bẩn nhẹ trong gia đình.",
        safetyNote: "Không bao giờ tự ý làm thí nghiệm cháy nổ tại nhà theo các video trên mạng.",
        simpleExplain: "Phòng thí nghiệm hóa học rất thú vị nhưng cần '3 KHÔNG': Không tự ý trộn hóa chất lạ, Không nếm ngửi trực tiếp, Không đùa nghịch khi cầm ống nghiệm!",
        advancedAnalysis: "Hiểu rõ tính chất hóa học giúp xử lý chất thải thí nghiệm đúng quy trình, trung hòa axit/kiềm trước khi thải bỏ để bảo vệ nguồn nước.",
        quickCheck: {
          question: "Nếu không may bị giọt dung dịch axit loãng bắn vào tay trong phòng thí nghiệm, việc đầu tiên cần làm ngay là:",
          options: [
            "Rửa tay ngay dưới vòi nước sạch chảy liên tục nhiều phút và báo giáo viên",
            "Lấy giẻ khô lau qua rồi làm tiếp",
            "Đổ thêm dung dịch bazơ đặc lên tay",
            "Bôi kem đánh răng ngay lập tức"
          ],
          answerIndex: 0,
          explain: "Xả dưới vòi nước sạch chảy liên tục là bước sơ cứu chuẩn để pha loãng và rửa trôi hóa chất ngay lập tức."
        }
      }
    ]
  }
];
