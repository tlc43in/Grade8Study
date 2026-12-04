window.LY8_DATA = window.LY8_DATA || {};

window.LY8_DATA.curriculum = [
  {
    id: "l-ch1",
    week: "Tuần 1 – 7",
    title: "Chương 1: Cơ học – Chuyển động, Vận tốc, Lực & Quán tính",
    topicKey: "co-hoc",
    description: "Chuyển động cơ học, tính tương đối, vận tốc, biểu diễn lực bằng vectơ, quán tính và lực ma sát.",
    lessons: [
      {
        id: "l-ch1-b1",
        title: "Bài 1: Chuyển động cơ học & Vận tốc",
        objectives: [
          "Nhận biết chuyển động cơ học có tính tương đối (phụ thuộc vật làm mốc).",
          "Nắm vững công thức tính vận tốc $v = \\frac{s}{t}$, đổi đơn vị giữa $\\text{m/s}$ và $\\text{km/h}$."
        ],
        coreKnowledge: [
          "<strong>Chuyển động cơ học:</strong> sự thay đổi vị trí của một vật theo thời gian so với vật khác (gọi là vật mốc).",
          "<strong>Vận tốc</strong> cho biết mức độ nhanh hay chậm của chuyển động, được xác định bằng quãng đường đi được trong một đơn vị thời gian.",
          "<strong>Vận tốc trung bình:</strong> $v_{\\text{tb}} = \\frac{s_1 + s_2 + \\dots}{t_1 + t_2 + \\dots}$ (KHÔNG lấy trung bình cộng hai vận tốc!)."
        ],
        svgDiagram: `<svg viewBox="0 0 380 95" width="360" height="90" xmlns="http://www.w3.org/2000/svg">
          <line x1="25" y1="65" x2="355" y2="65" stroke="#475569" stroke-width="2.5"/>
          <rect x="65" y="38" width="60" height="24" rx="5" fill="#4f46e5"/>
          <circle cx="80" cy="64" r="6" fill="#0f172a"/><circle cx="110" cy="64" r="6" fill="#0f172a"/>
          <path d="M135 50 L215 50" stroke="#dc2626" stroke-width="3"/>
          <polygon points="215,50 205,45 205,55" fill="#dc2626"/>
          <text x="175" y="40" text-anchor="middle" font-size="12" font-weight="bold" fill="#dc2626">v = s / t</text>
          <text x="295" y="54" text-anchor="middle" font-size="12" font-weight="bold" fill="#334155">1 m/s = 3.6 km/h</text>
        </svg>`,
        formulas: [
          "Vận tốc: $v = \\frac{s}{t} \\Rightarrow s = v \\cdot t; \\quad t = \\frac{s}{v}$ ($s$: quãng đường [m hoặc km], $t$: thời gian [s hoặc h], $v$: vận tốc [m/s hoặc km/h]).",
          "Đổi đơn vị: $1\\text{ m/s} = 3.6\\text{ km/h}$; muốn đổi $\\text{km/h} \\rightarrow \\text{m/s}$ ta chia cho $3.6$."
        ],
        realLife: "Đồng hồ tốc độ (tốc kế) trên xe máy, ô tô chỉ vận tốc tức thời theo đơn vị km/h; khi chạy xe qua khu dân cư phải tuân thủ biển báo giới hạn tốc độ.",
        safetyNote: "Vận tốc càng lớn thì quãng đường phanh càng dài; khi đi xe đạp/xe điện không đi quá nhanh và giữ khoảng cách an toàn.",
        simpleExplain: "Đứng trên tàu hỏa đang chạy, bạn ngồi yên so với toa tàu nhưng lại đang lao đi rất nhanh so với hàng cây bên đường — đó gọi là tính tương đối của chuyển động!",
        advancedAnalysis: "Trên đồ thị quãng đường – thời gian ($s-t$), độ dốc của đường thẳng biểu diễn độ lớn của vận tốc: đường càng dốc thì vật đi càng nhanh.",
        quickCheck: {
          question: "Một người đi xe đạp quãng đường $18\\text{ km}$ trong $1.5\\text{ giờ}$. Vận tốc của người đó là:",
          options: ["$12\\text{ km/h}$", "$27\\text{ km/h}$", "$12\\text{ m/s}$", "$9\\text{ km/h}$"],
          answerIndex: 0,
          explain: "$v = \\frac{s}{t} = \\frac{18}{1.5} = 12\\text{ km/h}$."
        }
      },
      {
        id: "l-ch1-b2",
        title: "Bài 2: Biểu diễn Lực, Hai lực cân bằng, Quán tính & Lực ma sát",
        objectives: [
          "Biết biểu diễn lực bằng một mũi tên (vectơ) với 4 yếu tố: gốc, phương, chiều và độ lớn.",
          "Hiểu tác dụng của hai lực cân bằng, quán tính và các loại lực ma sát (trượt, lăn, nghỉ)."
        ],
        coreKnowledge: [
          "<strong>Biểu diễn lực $\\vec{F}$:</strong> Gốc tại điểm đặt lực; phương và chiều trùng với phương chiều của lực; độ dài biểu thị cường độ theo tỉ xích (đơn vị Niutơn, ký hiệu $\\text{N}$).",
          "<strong>Quán tính:</strong> Mọi vật đều có xu hướng bảo toàn vận tốc (cả về hướng và độ lớn) nên không thể thay đổi vận tốc đột ngột.",
          "<strong>Lực ma sát:</strong> Ma sát trượt (phanh xe), Ma sát lăn (bánh xe lăn), Ma sát nghỉ (giữ vật đứng yên trên mặt nghiêng)."
        ],
        svgDiagram: `<svg viewBox="0 0 380 95" width="360" height="90" xmlns="http://www.w3.org/2000/svg">
          <rect x="60" y="30" width="60" height="40" fill="#dbeafe" stroke="#2563eb" stroke-width="2"/>
          <circle cx="90" cy="50" r="4" fill="#dc2626"/>
          <line x1="90" y1="50" x2="220" y2="50" stroke="#dc2626" stroke-width="3"/>
          <polygon points="220,50 208,44 208,56" fill="#dc2626"/>
          <text x="165" y="38" text-anchor="middle" font-size="13" font-weight="bold" fill="#dc2626">F = 30 N</text>
          <text x="295" y="54" text-anchor="middle" font-size="12" fill="#334155">Tỉ xích: 1 cm = 10 N</text>
        </svg>`,
        formulas: [
          "Trọng lượng của vật: $P = 10 \\cdot m$ ($m$: khối lượng [kg], $P$: trọng lượng [N]).",
          "Hai lực cân bằng: cùng đặt lên 1 vật, cùng độ lớn, cùng phương nhưng NGƯỢC CHIỀU → vật đang đứng yên sẽ tiếp tục đứng yên, đang chuyển động sẽ chuyển động thẳng đều."
        ],
        realLife: "Khi xe buýt phanh gấp, hành khách bị chúi người về phía trước do quán tính; đế giày và lốp xe có khía rãnh để tăng ma sát nghỉ/trượt chống trơn trượt.",
        safetyNote: "Luôn thắt dây an toàn khi ngồi ô tô để tránh chấn thương do quán tính khi phanh gấp; không chạy nhanh trên sàn ướt (ma sát giảm mạnh).",
        simpleExplain: "Quán tính giống như 'tính lười thay đổi': xe đang đứng yên mà phóng vụt đi thì bạn ngã ngửa ra sau; xe đang chạy mà phanh kít thì bạn lao về phía trước!",
        advancedAnalysis: "Lực ma sát vừa có hại (mài mòn ổ trục → dùng vòng bi biến ma sát trượt thành ma sát lăn để giảm lực cản) vừa có lợi (giúp người đi bộ, xe lăn bánh không bị trượt).",
        quickCheck: {
          question: "Khi ô tô đang chạy thẳng đều bỗng rẽ ngoặt sang phải, người ngồi trên xe có xu hướng nghiêng về phía nào do quán tính?",
          options: ["Nghiêng sang bên trái", "Nghiêng sang bên phải", "Không nghiêng", "Ngã về phía trước"],
          answerIndex: 0,
          explain: "Theo quán tính, người vẫn giữ hướng chuyển động thẳng cũ nên bị nghiêng sang bên trái so với xe rẽ phải."
        }
      }
    ]
  },
  {
    id: "l-ch2",
    week: "Tuần 8 – 15",
    title: "Chương 2: Áp suất & Lực đẩy Ác-si-mét",
    topicKey: "ap-suat",
    description: "Áp suất chất rắn, áp suất chất lỏng, bình thông nhau, áp suất khí quyển, lực đẩy Ác-si-mét và sự nổi.",
    lessons: [
      {
        id: "l-ch2-b1",
        title: "Bài 3: Áp suất chất rắn, Chất lỏng & Áp suất khí quyển",
        objectives: [
          "Phân biệt áp lực và áp suất; tính được áp suất chất rắn $p = \\frac{F}{S}$ và áp suất chất lỏng $p = d \\cdot h$.",
          "Giải thích nguyên tắc bình thông nhau và hiện tượng áp suất khí quyển."
        ],
        coreKnowledge: [
          "<strong>Áp suất chất rắn:</strong> $p = \\frac{F}{S}$ (đơn vị $\\text{N/m}^2$ hay Pascal, ký hiệu $\\text{Pa}$). Muốn tăng áp suất thì tăng áp lực $F$ hoặc giảm diện tích bị ép $S$.",
          "<strong>Áp suất chất lỏng:</strong> Tác dụng lên mọi phương (đáy bình, thành bình và các vật trong lòng chất lỏng). Tại cùng một độ sâu $h$ trong cùng một chất lỏng đứng yên, áp suất đều bằng nhau.",
          "<strong>Bình thông nhau:</strong> Trong bình thông nhau chứa cùng một chất lỏng đứng yên, các mặt thoáng luôn ở cùng một độ cao."
        ],
        svgDiagram: `<svg viewBox="0 0 360 115" width="340" height="110" xmlns="http://www.w3.org/2000/svg">
          <rect x="40" y="20" width="90" height="80" fill="#dbeafe" stroke="#2563eb" stroke-width="2"/>
          <path d="M130 45 Q155 48 165 65" fill="none" stroke="#0284c7" stroke-width="2"/>
          <path d="M130 85 Q185 88 205 100" fill="none" stroke="#0284c7" stroke-width="3"/>
          <text x="265" y="55" text-anchor="middle" font-size="13" font-weight="bold" fill="#1e3a8a">p = d · h</text>
          <text x="265" y="78" text-anchor="middle" font-size="11" fill="#334155">Càng sâu, tia nước càng mạnh!</text>
        </svg>`,
        formulas: [
          "Áp suất chất rắn: $p = \\frac{F}{S}$ ($F$: áp lực [N], $S$: diện tích bị ép [$\\text{m}^2$], $p$: áp suất [Pa]).",
          "Áp suất chất lỏng: $p = d \\cdot h$ ($d$: trọng lượng riêng [$\\text{N/m}^3$], $h$: độ sâu tính từ mặt thoáng [m]). Với nước $d_{\\text{nước}} \\approx 10\\,000\\text{ N/m}^3$."
        ],
        realLife: "Lưỡi dao được mài sắc (giảm $S$) để tăng áp suất cắt dễ; quai cặp sách làm bản to (tăng $S$) để giảm áp suất lên vai; người thợ lặn phải mặc đồ chịu áp suất cao khi xuống sâu.",
        safetyNote: "Thay đổi áp suất đột ngột khi lặn sâu hoặc lên núi cao có thể gây ù tai, nguy hiểm sức khỏe nếu không thích nghi đúng cách.",
        simpleExplain: "Cầm mũi bút chì ấn vào tay thấy đau hơn cầm đầu tẩy ấn cùng một lực — vì diện tích tiếp xúc $S$ nhỏ hơn nên áp suất $p$ lớn hơn rất nhiều!",
        advancedAnalysis: "Áp suất khí quyển ở mặt biển xấp xỉ $760\\text{ mmHg} \\approx 101\\,300\\text{ Pa}$ (tương đương cột nước cao hơn $10\\text{ m}$).",
        quickCheck: {
          question: "Một thùng cao $1.2\\text{ m}$ đựng đầy nước ($d = 10\\,000\\text{ N/m}^3$). Áp suất nước tác dụng lên đáy thùng là:",
          options: ["$12\\,000\\text{ Pa}$", "$1\\,200\\text{ Pa}$", "$120\\,000\\text{ Pa}$", "$8\\,333\\text{ Pa}$"],
          answerIndex: 0,
          explain: "$p = d \\cdot h = 10\\,000 \\cdot 1.2 = 12\\,000\\text{ Pa}$."
        }
      },
      {
        id: "l-ch2-b2",
        title: "Bài 4: Lực đẩy Ác-si-mét & Điều kiện vật nổi, vật chìm",
        objectives: [
          "Hiểu bản chất và công thức tính lực đẩy Ác-si-mét $F_A = d \\cdot V$.",
          "Xác định được điều kiện vật nổi, vật chìm, vật lơ lửng khi nhúng vào chất lỏng."
        ],
        coreKnowledge: [
          "<strong>Lực đẩy Ác-si-mét:</strong> Mọi vật nhúng vào chất lỏng (hoặc khí) đều bị đẩy thẳng đứng từ dưới lên với lực có độ lớn bằng trọng lượng phần chất lỏng bị vật chiếm chỗ.",
          "<strong>Điều kiện nổi – chìm</strong> (so sánh trọng lượng vật $P$ và lực đẩy $F_A$, hoặc trọng lượng riêng $d_{\\text{vật}}$ và $d_{\\text{lỏng}}$):<br/>• $P > F_A$ ($d_{\\text{vật}} > d_{\\text{lỏng}}$): Vật <strong>chìm xuống</strong>.<br/>• $P = F_A$ ($d_{\\text{vật}} = d_{\\text{lỏng}}$): Vật <strong>lơ lửng</strong>.<br/>• $P < F_A$ ($d_{\\text{vật}} < d_{\\text{lỏng}}$): Vật <strong>nổi lên</strong>."
        ],
        svgDiagram: `<svg viewBox="0 0 360 115" width="340" height="110" xmlns="http://www.w3.org/2000/svg">
          <rect x="40" y="25" width="120" height="80" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/>
          <rect x="80" y="45" width="40" height="30" fill="#f59e0b" stroke="#b45309" stroke-width="2"/>
          <line x1="100" y1="45" x2="100" y2="15" stroke="#16a34a" stroke-width="3"/>
          <text x="115" y="22" font-size="11" font-weight="bold" fill="#16a34a">F_A</text>
          <line x1="100" y1="75" x2="100" y2="100" stroke="#dc2626" stroke-width="3"/>
          <text x="115" y="96" font-size="11" font-weight="bold" fill="#dc2626">P</text>
          <text x="255" y="62" text-anchor="middle" font-size="13" font-weight="bold" fill="#0f172a">F_A = d · V</text>
        </svg>`,
        formulas: [
          "Lực đẩy Ác-si-mét: $F_A = d \\cdot V$ ($d$: trọng lượng riêng của CHẤT LỎNG [$\\text{N/m}^3$], $V$: thể tích phần chất lỏng bị vật chiếm chỗ [$\\text{m}^3$])."
        ],
        realLife: "Tàu thủy làm bằng thép (nặng hơn nước) nhưng vẫn nổi vì được thiết kế rỗng bên trong để có thể tích chiếm chỗ lớn, tạo lực đẩy $F_A$ đủ thắng trọng lượng tàu.",
        safetyNote: "Khi bơi ở hồ bơi hay sông nước, áo phao làm tăng thể tích chiếm nước mà khối lượng nhẹ nên giúp người nổi an toàn.",
        simpleExplain: "Cầm hòn đá dưới nước thấy nhẹ hơn trên cạn vì nước đang dùng lực đẩy Ác-si-mét nâng đỡ giúp bạn từ dưới lên!",
        advancedAnalysis: "Khi vật nổi cân bằng trên mặt thoáng chất lỏng thì $F_A = P_{\\text{vật}}$, với $F_A = d_{\\text{lỏng}} \\cdot V_{\\text{chìm}}$ (lưu ý $V_{\\text{chìm}} < V_{\\text{vật}}$).",
        quickCheck: {
          question: "Một khối sắt có thể tích $0.002\\text{ m}^3$ nhúng chìm hoàn toàn trong nước ($d = 10\\,000\\text{ N/m}^3$). Lực đẩy Ác-si-mét tác dụng lên khối sắt là:",
          options: ["$20\\text{ N}$", "$200\\text{ N}$", "$2\\text{ N}$", "$5000\\text{ N}$"],
          answerIndex: 0,
          explain: "$F_A = d \\cdot V = 10\\,000 \\cdot 0.002 = 20\\text{ N}$."
        }
      }
    ]
  },
  {
    id: "l-ch3",
    week: "Tuần 16 – 22",
    title: "Chương 3: Công cơ học, Công suất & Cơ năng",
    topicKey: "cong-co-nang",
    description: "Công cơ học, định luật về công (máy cơ đơn giản), công suất, động năng, thế năng và sự chuyển hóa cơ năng.",
    lessons: [
      {
        id: "l-ch3-b1",
        title: "Bài 5: Công cơ học, Định luật về Công & Công suất",
        objectives: [
          "Hiểu khi nào có công cơ học và tính được công $A = F \\cdot s$.",
          "Vận dụng Định luật về công và tính công suất $\\mathcal{P} = \\frac{A}{t}$."
        ],
        coreKnowledge: [
          "<strong>Công cơ học:</strong> Chỉ có công cơ học khi có lực tác dụng vào vật VÀ làm cho vật chuyển dời theo phương không vuông góc với phương của lực.",
          "<strong>Định luật về công:</strong> Không một máy cơ đơn giản nào cho ta lợi về công; được lợi bao nhiêu lần về lực thì thiệt bấy nhiêu lần về đường đi.",
          "<strong>Công suất:</strong> Công thực hiện được trong một đơn vị thời gian (đo bằng Oát, ký hiệu $\\text{W}$)."
        ],
        svgDiagram: `<svg viewBox="0 0 360 95" width="340" height="90" xmlns="http://www.w3.org/2000/svg">
          <polygon points="40,75 210,75 210,25" fill="#e0e7ff" stroke="#4f46e5" stroke-width="2"/>
          <text x="140" y="65" font-size="11" font-weight="bold" fill="#3730a3">Mặt phẳng nghiêng</text>
          <text x="285" y="45" text-anchor="middle" font-size="13" font-weight="bold" fill="#1e3a8a">A = F · s (J)</text>
          <text x="285" y="68" text-anchor="middle" font-size="13" font-weight="bold" fill="#dc2626">P = A / t (W)</text>
        </svg>`,
        formulas: [
          "Công cơ học: $A = F \\cdot s$ ($F$: lực [N], $s$: quãng đường dịch chuyển theo hướng lực [m], $A$: công [Jun, J]).",
          "Công suất: $\\mathcal{P} = \\frac{A}{t}$ ($t$: thời gian [s], $\\mathcal{P}$: công suất [W], $1\\text{ kW} = 1000\\text{ W}$)."
        ],
        realLife: "Đẩy xe hàng lên dốc thoai thoải (mặt phẳng nghiêng) cần lực nhỏ hơn nhấc thẳng đứng nhưng quãng đường đi dài hơn, nên tổng công vẫn như nhau.",
        safetyNote: "Khi nâng vật nặng, sử dụng ròng rọc hoặc mặt phẳng nghiêng đúng kỹ thuật để tránh chấn thương cột sống do quá sức.",
        simpleExplain: "Nếu bạn đẩy bức tường bê tông suốt 1 tiếng mà tường không nhúc nhích ($s = 0$), thì dù rất mệt nhưng công cơ học $A = F \\cdot 0 = 0\\text{ J}$! Còn công suất giống như tốc độ làm việc nhanh hay chậm.",
        advancedAnalysis: "Công suất còn có thể tính nhanh theo công thức $\\mathcal{P} = \\frac{F \\cdot s}{t} = F \\cdot v$ khi vật chuyển động đều với vận tốc $v$.",
        quickCheck: {
          question: "Một cần cẩu thực hiện một công $60\\,000\\text{ J}$ để nâng kiện hàng lên cao trong $20\\text{ giây}$. Công suất của cần cẩu là:",
          options: ["$3\\,000\\text{ W}$ ($3\\text{ kW}$)", "$1\\,200\\,000\\text{ W}$", "$300\\text{ W}$", "$6\\,000\\text{ W}$"],
          answerIndex: 0,
          explain: "$\\mathcal{P} = \\frac{A}{t} = \\frac{60\\,000}{20} = 3\\,000\\text{ W} = 3\\text{ kW}$."
        }
      },
      {
        id: "l-ch3-b2",
        title: "Bài 6: Cơ năng (Động năng, Thế năng) & Chuyển hóa năng lượng",
        objectives: [
          "Phân biệt thế năng trọng trường, thế năng đàn hồi và động năng.",
          "Giải thích được sự chuyển hóa qua lại giữa động năng và thế năng trong các hiện tượng thực tế."
        ],
        coreKnowledge: [
          "<strong>Thế năng trọng trường:</strong> phụ thuộc vào khối lượng $m$ và độ cao $h$ của vật so với mốc chọn.",
          "<strong>Thế năng đàn hồi:</strong> phụ thuộc vào độ biến dạng đàn hồi (lò xo bị nén/giãn, dây cung kéo căng).",
          "<strong>Động năng:</strong> cơ năng có được do vật đang chuyển động, phụ thuộc vào khối lượng $m$ và vận tốc $v$.",
          "<strong>Bảo toàn cơ năng:</strong> Động năng và thế năng có thể chuyển hóa qua lại cho nhau."
        ],
        svgDiagram: `<svg viewBox="0 0 360 100" width="340" height="95" xmlns="http://www.w3.org/2000/svg">
          <path d="M50 25 Q180 110 310 25" fill="none" stroke="#4f46e5" stroke-width="2.5"/>
          <circle cx="50" cy="25" r="8" fill="#dc2626"/>
          <circle cx="180" cy="68" r="8" fill="#16a34a"/>
          <text x="65" y="20" font-size="11" font-weight="bold" fill="#dc2626">Thế năng max</text>
          <text x="180" y="90" text-anchor="middle" font-size="11" font-weight="bold" fill="#16a34a">Động năng max</text>
        </svg>`,
        formulas: [
          "Tổng cơ năng: $W = W_{\\text{đ}} + W_{\\text{t}}$ (trong điều kiện bỏ qua ma sát, cơ năng được bảo toàn)."
        ],
        realLife: "Thủy điện tích nước trên đập cao (thế năng) cho chảy xuống làm quay tua-bin (động năng) rồi phát ra điện năng.",
        safetyNote: "Không đứng dưới vật nặng treo trên cao vì vật có thế năng lớn, nếu rơi xuống sẽ chuyển hóa thành động năng gây nguy hiểm.",
        simpleExplain: "Quả bóng ở trên cao có 'năng lượng dự trữ' (thế năng). Khi thả rơi xuống, độ cao giảm nhưng tốc độ tăng — thế năng đã biến thành động năng!",
        advancedAnalysis: "Khi có lực ma sát, một phần cơ năng chuyển hóa thành nhiệt năng làm vật nóng lên.",
        quickCheck: {
          question: "Khi một quả bóng được ném thẳng đứng lên cao (trong giai đoạn đang bay lên), năng lượng chuyển hóa như thế nào?",
          options: [
            "Động năng giảm dần, Thế năng trọng trường tăng dần",
            "Động năng tăng dần, Thế năng giảm dần",
            "Cả hai cùng tăng",
            "Không có sự chuyển hóa"
          ],
          answerIndex: 0,
          explain: "Khi bay lên cao, vận tốc giảm (động năng giảm) và độ cao tăng (thế năng tăng)."
        }
      }
    ]
  },
  {
    id: "l-ch4",
    week: "Tuần 23 – 35",
    title: "Chương 4: Nhiệt học & Kỹ năng Thực hành đo đạc",
    topicKey: "nhiet-hoc",
    description: "Cấu tạo chất, chuyển động phân tử, nhiệt năng, 3 hình thức truyền nhiệt, công thức tính nhiệt lượng, cân bằng nhiệt và thực hành.",
    lessons: [
      {
        id: "l-ch4-b1",
        title: "Bài 7: Cấu tạo chất, Nhiệt năng & Dẫn nhiệt – Đối lưu – Bức xạ nhiệt",
        objectives: [
          "Giải thích hiện tượng khuếch tán dựa vào chuyển động hỗn độn của nguyên tử, phân tử.",
          "Phân biệt 3 hình thức truyền nhiệt: Dẫn nhiệt, Đối lưu và Bức xạ nhiệt."
        ],
        coreKnowledge: [
          "Các chất được cấu tạo từ các hạt riêng biệt (nguyên tử, phân tử) luôn chuyển động hỗn độn không ngừng; nhiệt độ càng cao thì chuyển động càng nhanh.",
          "<strong>Nhiệt năng</strong> là tổng động năng của các phân tử cấu tạo nên vật. Có 2 cách làm thay đổi nhiệt năng: <em>Thực hiện công</em> và <em>Truyền nhiệt</em>.",
          "<strong>3 hình thức truyền nhiệt:</strong><br/>• <em>Dẫn nhiệt:</em> chủ yếu ở chất rắn (kim loại dẫn nhiệt tốt nhất).<br/>• <em>Đối lưu:</em> hình thức truyền nhiệt chủ yếu ở chất lỏng và chất khí.<br/>• <em>Bức xạ nhiệt:</em> truyền nhiệt bằng tia nhiệt đi thẳng (truyền được cả trong chân không)."
        ],
        svgDiagram: `<svg viewBox="0 0 380 95" width="360" height="90" xmlns="http://www.w3.org/2000/svg">
          <rect x="15" y="20" width="105" height="55" rx="8" fill="#fee2e2" stroke="#dc2626"/>
          <text x="67" y="52" text-anchor="middle" font-size="11" font-weight="bold">Dẫn nhiệt (Rắn)</text>
          <rect x="137" y="20" width="105" height="55" rx="8" fill="#dbeafe" stroke="#2563eb"/>
          <text x="189" y="52" text-anchor="middle" font-size="11" font-weight="bold">Đối lưu (Lỏng/Khí)</text>
          <rect x="259" y="20" width="105" height="55" rx="8" fill="#fef3c7" stroke="#d97706"/>
          <text x="311" y="52" text-anchor="middle" font-size="11" font-weight="bold">Bức xạ (Chân không)</text>
        </svg>`,
        formulas: [
          "Nhiệt độ tăng $\\Rightarrow$ phân tử chuyển động nhanh hơn $\\Rightarrow$ nhiệt năng tăng."
        ],
        realLife: "Nồi nấu làm bằng kim loại (dẫn nhiệt tốt), quai nồi bọc nhựa/gỗ (cách nhiệt); máy điều hòa lắp trên cao để tạo dòng đối lưu khí lạnh đi xuống.",
        safetyNote: "Không chạm tay trần vào vật kim loại đang đun nóng; dùng găng tay cách nhiệt khi cầm xoong nồi.",
        simpleExplain: "Nắng Mặt Trời truyền xuống Trái Đất qua khoảng không vũ trụ bằng Bức xạ nhiệt; đun nước trong ấm nóng đều nhờ Đối lưu; còn thìa inox để trong bát canh nóng lên nhờ Dẫn nhiệt!",
        advancedAnalysis: "Vật có bề mặt xù xì, màu sẫm hấp thụ tia nhiệt tốt hơn vật có bề mặt nhẵn, sáng màu.",
        quickCheck: {
          question: "Hình thức truyền nhiệt nào có thể xảy ra được trong môi trường chân không?",
          options: ["Bức xạ nhiệt", "Dẫn nhiệt", "Đối lưu", "Cả dẫn nhiệt và đối lưu"],
          answerIndex: 0,
          explain: "Bức xạ nhiệt truyền bằng các tia nhiệt đi thẳng nên không cần môi trường vật chất."
        }
      },
      {
        id: "l-ch4-b2",
        title: "Bài 8: Công thức Nhiệt lượng, Cân bằng nhiệt & Thực hành đo đạc",
        objectives: [
          "Vận dụng công thức $Q = m \\cdot c \\cdot \\Delta t$ và phương trình cân bằng nhiệt $Q_{\\text{tỏa}} = Q_{\\text{thu}}$.",
          "Biết cách đo lực, đo vận tốc, đo nhiệt độ và đánh giá sai số trong thực hành."
        ],
        coreKnowledge: [
          "<strong>Nhiệt lượng vật thu vào để nóng lên:</strong> $Q = m \\cdot c \\cdot \\Delta t = m \\cdot c \\cdot (t_2 - t_1)$.",
          "<strong>Phương trình cân bằng nhiệt:</strong> Khi hai vật trao đổi nhiệt với nhau trong hệ cô lập: $Q_{\\text{tỏa ra}} = Q_{\\text{thu vào}}$.",
          "<strong>Kỹ năng thực hành:</strong> Đo nhiều lần (3–5 lần) rồi tính giá trị trung bình $\\bar{x} = \\frac{x_1+x_2+\\dots+x_n}{n}$ để giảm sai số ngẫu nhiên; đọc kết quả vuông góc với vạch chia."
        ],
        svgDiagram: `<svg viewBox="0 0 380 95" width="360" height="90" xmlns="http://www.w3.org/2000/svg">
          <rect x="25" y="20" width="150" height="55" rx="8" fill="#fef3c7" stroke="#d97706"/>
          <text x="100" y="52" text-anchor="middle" font-size="13" font-weight="bold">Q = m · c · Δt (J)</text>
          <rect x="200" y="20" width="155" height="55" rx="8" fill="#dcfce7" stroke="#16a34a"/>
          <text x="277" y="52" text-anchor="middle" font-size="13" font-weight="bold">Q_tỏa = Q_thu</text>
        </svg>`,
        formulas: [
          "Nhiệt lượng: $Q = m \\cdot c \\cdot \\Delta t$ ($m$: khối lượng [kg], $c$: nhiệt dung riêng [J/kg.K], $\\Delta t$: độ tăng/giảm nhiệt độ [$^\\circ\\text{C}$ hoặc K]). Với nước: $c_{\\text{nước}} = 4200\\text{ J/kg.K}$.",
          "Năng suất tỏa nhiệt nhiên liệu: $Q = q \\cdot m$ ($q$: năng suất tỏa nhiệt [J/kg])."
        ],
        realLife: "Pha nước ấm để tắm: trộn nước nóng và nước lạnh, nước nóng tỏa nhiệt, nước lạnh thu nhiệt cho đến khi đạt nhiệt độ cân bằng dễ chịu.",
        safetyNote: "Không dùng nhiệt kế thủy ngân làm vỡ; khi đo nhiệt độ nước sôi, cẩn thận tránh bỏng hơi nước.",
        simpleExplain: "Nhiệt dung riêng $c$ giống như 'độ lì' trước nhiệt độ: nước có $c = 4200$ rất lớn nên nóng lên chậm và nguội đi cũng chậm, giúp điều hòa khí hậu Trái Đất!",
        advancedAnalysis: "Trong thực tế, một phần nhiệt lượng tỏa ra bị thất thoát ra môi trường nên hiệu suất đun nóng $H = \\frac{Q_{\\text{ích}}}{Q_{\\text{toàn phần}}} \\cdot 100\\% < 100\\%$.",
        quickCheck: {
          question: "Nhiệt lượng cần thiết để đun nóng $2\\text{ kg}$ nước ($c = 4200\\text{ J/kg.K}$) từ $20^\\circ\\text{C}$ lên $70^\\circ\\text{C}$ là:",
          options: ["$420\\,000\\text{ J}$ ($420\\text{ kJ}$)", "$42\\,000\\text{ J}$", "$588\\,000\\text{ J}$", "$168\\,000\\text{ J}$"],
          answerIndex: 0,
          explain: "$Q = m \\cdot c \\cdot \\Delta t = 2 \\cdot 4200 \\cdot (70 - 20) = 420\\,000\\text{ J} = 420\\text{ kJ}$."
        }
      }
    ]
  },
  {
    id: "l-ch5",
    week: "Tuần 27 – 35",
    title: "Chương 5: Khối lượng riêng, Moment lực & Điện học (KHTN 8 KNTT)",
    topicKey: "dien-hoc",
    description: "Khối lượng riêng, tác dụng làm quay của lực (moment lực, đòn bẩy), hiện tượng nhiễm điện, dòng điện và mạch điện đơn giản.",
    lessons: [
      {
        id: "l-ch5-b1",
        title: "Bài 9: Khối lượng riêng & Tác dụng làm quay của lực (Moment lực, Đòn bẩy)",
        objectives: [
          "Nắm được công thức tính khối lượng riêng $D = \\frac{m}{V}$ và đơn vị $\\text{kg/m}^3$, $\\text{g/cm}^3$.",
          "Hiểu khái niệm moment lực, điều kiện cân bằng và ứng dụng của đòn bẩy trong đời sống."
        ],
        coreKnowledge: [
          "<strong>Khối lượng riêng ($D$):</strong> là khối lượng của một đơn vị thể tích chất đó: $D = \\frac{m}{V}$ (đơn vị chuẩn $\\text{kg/m}^3$; $1\\text{ g/cm}^3 = 1000\\text{ kg/m}^3$).",
          "<strong>Moment lực:</strong> Tác dụng làm quay của lực lên một vật quanh một trục hay một điểm cố định gọi là <strong>moment lực</strong>. Lực càng lớn và giá của lực càng xa trục quay (cánh tay đòn càng lớn) thì moment lực càng lớn.",
          "<strong>Đòn bẩy:</strong> Dùng đòn bẩy giúp thay đổi hướng hoặc độ lớn của lực tác dụng (kìm, kéo, búa nhổ đinh, xà beng)."
        ],
        formulas: [
          { name: "Khối lượng riêng", expr: "$$D = \\frac{m}{V} \\Rightarrow m = D \\cdot V$$", cond: "$m$: kg, $V$: $\\text{m}^3$, $D$: $\\text{kg/m}^3$" },
          { name: "Quy đổi đơn vị", expr: "$$1\\text{ g/cm}^3 = 1000\\text{ kg/m}^3$$", cond: "Nước: $D = 1000\\text{ kg/m}^3 = 1\\text{ g/cm}^3$" }
        ],
        example: {
          problem: "Một khối nhôm có thể tích $200\\text{ cm}^3$ và khối lượng $540\\text{ g}$. Tính khối lượng riêng của nhôm theo $\\text{g/cm}^3$ và $\\text{kg/m}^3$.",
          steps: [
            "Áp dụng công thức: $D = \\frac{m}{V} = \\frac{540}{200} = 2{,}7\\text{ g/cm}^3$.",
            "Đổi đơn vị: $2{,}7\\text{ g/cm}^3 = 2700\\text{ kg/m}^3$."
          ]
        },
        realLife: "Tay nắm cửa luôn gắn ở mép xa bản lề để tăng cánh tay đòn, giúp mở cửa nhẹ nhàng hơn; kiểm tra độ tinh khiết của kim loại bằng khối lượng riêng.",
        safetyNote: "Khi sử dụng đòn bẩy nâng vật nặng, cần đặt điểm tựa vững chắc và đứng ở vị trí an toàn tránh vật trượt rơi.",
        simpleExplain: "Khối lượng riêng cho biết 'độ đặc' của chất ($1\\text{ cm}^3$ nặng bao nhiêu gam). Còn moment lực giải thích vì sao mở cửa ở tay nắm dễ hơn nhiều so với đẩy sát bản lề!",
        advancedAnalysis: "Quy tắc cân bằng đòn bẩy: $F_1 \\cdot d_1 = F_2 \\cdot d_2$, trong đó $d_1, d_2$ là khoảng cách từ trục quay tới giá của các lực.",
        quickCheck: {
          question: "Một vật có khối lượng $780\\text{ g}$ và thể tích $100\\text{ cm}^3$. Khối lượng riêng của vật là:",
          options: ["$7{,}8\\text{ g/cm}^3$ ($7800\\text{ kg/m}^3$)", "$78\\text{ g/cm}^3$", "$0{,}78\\text{ g/cm}^3$", "$780\\text{ kg/m}^3$"],
          answerIndex: 0,
          explain: "$D = \\frac{m}{V} = \\frac{780}{100} = 7{,}8\\text{ g/cm}^3 = 7800\\text{ kg/m}^3$."
        }
      },
      {
        id: "l-ch5-b2",
        title: "Bài 10: Hiện tượng nhiễm điện, Dòng điện & Mạch điện đơn giản",
        objectives: [
          "Giải thích được hiện tượng nhiễm điện do cọ xát và phân biệt vật dẫn điện – vật cách điện.",
          "Nắm được khái niệm dòng điện, chiều quy ước của dòng điện, các tác dụng của dòng điện và cách đo cường độ dòng điện (ampe kế), hiệu điện thế (vôn kế)."
        ],
        coreKnowledge: [
          "<strong>Nhiễm điện do cọ xát:</strong> Vật sau khi cọ xát có khả năng hút các vật nhẹ (như mẩu giấy vụn). Có hai loại điện tích: dương (+) và âm (-); cùng dấu đẩy nhau, khác dấu hút nhau.",
          "<strong>Dòng điện</strong> là dòng chuyển dời có hướng của các hạt mang điện. Chiều quy ước: từ cực dương (+) qua dây dẫn và các thiết bị điện tới cực âm (-) của nguồn điện.",
          "<strong>Tác dụng của dòng điện:</strong> tác dụng nhiệt (bàn là, bếp điện), phát sáng (đèn LED), hóa học (mạ điện), sinh lí (châm cứu điện, điện giật).",
          "<strong>Đo lường điện:</strong> Ampe kế mắc <strong>nối tiếp</strong> để đo cường độ dòng điện ($I$, đơn vị Ampe – A); Vôn kế mắc <strong>song song</strong> để đo hiệu điện thế ($U$, đơn vị Vôn – V)."
        ],
        formulas: [
          { name: "Đổi đơn vị cường độ dòng điện", expr: "$$1\\text{ A} = 1000\\text{ mA}$$", cond: "Đo bằng Ampe kế (mắc nối tiếp)" },
          { name: "Đổi đơn vị hiệu điện thế", expr: "$$1\\text{ kV} = 1000\\text{ V}; \\quad 1\\text{ V} = 1000\\text{ mV}$$", cond: "Đo bằng Vôn kế (mắc song song)" }
        ],
        example: {
          problem: "Đổi đơn vị: $0{,}25\\text{ A} = ?\\text{ mA}$ và $1500\\text{ mV} = ?\\text{ V}$.",
          steps: [
            "$0{,}25\\text{ A} = 0{,}25 \\cdot 1000 = 250\\text{ mA}$.",
            "$1500\\text{ mV} = 1500 : 1000 = 1{,}5\\text{ V}$."
          ]
        },
        realLife: "Cầu chì hoặc aptomat tự ngắt mạch khi quá tải để phòng cháy nổ; lớp vỏ nhựa của dây điện là chất cách điện bảo vệ người dùng.",
        safetyNote: "Tuyệt đối không chạm tay ướt vào ổ điện, không tự ý sửa chữa thiết bị đang cắm điện lưới $220\\text{ V}$.",
        simpleExplain: "Dòng điện giống như dòng nước chảy trong ống: nguồn điện (pin/ắc quy) là máy bơm tạo hiệu điện thế (V), còn cường độ dòng điện (A) là lượng nước chảy qua mỗi giây.",
        advancedAnalysis: "Trong kim loại, dòng điện là dòng chuyển dời có hướng của các electron tự do (mang điện tích âm) đi từ cực âm sang cực dương, ngược với chiều quy ước của dòng điện.",
        quickCheck: {
          question: "Để đo cường độ dòng điện chạy qua một bóng đèn, ta mắc Ampe kế như thế nào vào mạch điện?",
          options: [
            "Mắc nối tiếp với bóng đèn (chốt + hướng về cực dương nguồn điện)",
            "Mắc song song trực tiếp hai đầu nguồn điện",
            "Không cần nối vào mạch điện",
            "Mắc ngược cực dương và cực âm"
          ],
          answerIndex: 0,
          explain: "Ampe kế luôn mắc nối tiếp với thiết bị cần đo, chốt (+) hướng về cực dương nguồn điện."
        }
      }
    ]
  }
];
