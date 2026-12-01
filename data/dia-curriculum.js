window.DIA8_DATA = window.DIA8_DATA || {};

window.DIA8_DATA.curriculum = [
  {
    id: "d-ch1",
    week: "Tuần 1 – 8",
    title: "Chương 1: Vị trí địa lí, Phạm vi lãnh thổ & Địa hình Việt Nam",
    topicKey: "tu-nhien",
    description: "Đặc điểm vị trí địa lí, phạm vi vùng đất – vùng biển – vùng trời; đặc điểm chung của địa hình đồi núi, đồng bằng và bờ biển.",
    lessons: [
      {
        id: "d-ch1-b1",
        title: "Bài 1: Vị trí địa lí, phạm vi lãnh thổ & hình dạng Việt Nam",
        objectives: [
          "Xác định được vị trí địa lí của Việt Nam ở khu vực Đông Nam Á, gắn với lục địa Á – Âu và Biển Đông.",
          "Nắm được 4 điểm cực trên đất liền và diện tích đất liền (~331.212 km²), đường bờ biển hình chữ S dài 3.260 km.",
          "Hiểu ý nghĩa của vị trí địa lí đối với thiên nhiên nhiệt đới ẩm gió mùa và giao thương kinh tế."
        ],
        coreKnowledge: [
          "<strong>Vị trí địa lí:</strong> Việt Nam nằm ở rìa phía đông bán đảo Đông Dương, gần trung tâm khu vực Đông Nam Á, vừa gắn với lục địa Á – Âu vừa tiếp giáp Thái Bình Dương (Biển Đông).",
          "<strong>4 điểm cực trên đất liền:</strong> Cực Bắc (Lũng Cú – Hà Giang, $23^\\circ 23'\\text{B}$), Cực Nam (Đất Mũi – Cà Mau, $8^\\circ 34'\\text{B}$), Cực Tây (Sín Thầu – Điện Biên, $102^\\circ 09'\\text{Đ}$), Cực Đông (Mũi Đôi – Khánh Hòa, $109^\\circ 24'\\text{Đ}$).",
          "<strong>Phạm vi lãnh thổ:</strong> Gồm vùng đất (diện tích đất liền và hải đảo ~331.212 km²), vùng biển (rộng khoảng 1 triệu km² trên Biển Đông với hai quần đảo Hoàng Sa, Trường Sa) và vùng trời.",
          "<strong>Hình dạng chữ S:</strong> Kéo dài theo chiều Bắc – Nam (1.650 km), hẹp ngang (nơi hẹp nhất ở Quảng Bình chưa đầy 50 km), đường bờ biển cong dài 3.260 km."
        ],
        svgDiagram: `<svg viewBox="0 0 380 110" width="360" height="104" xmlns="http://www.w3.org/2000/svg">
          <path d="M120 12 Q155 18 145 38 Q125 58 148 75 Q152 95 125 102 Q115 90 128 74 Q108 55 125 38 Q105 24 120 12 Z" fill="#bbf7d0" stroke="#15803d" stroke-width="2"/>
          <circle cx="122" cy="14" r="3.5" fill="#dc2626"/><text x="68" y="18" font-size="9" font-weight="bold" fill="#991b1b">Cực Bắc (23°23'B)</text>
          <circle cx="126" cy="100" r="3.5" fill="#dc2626"/><text x="62" y="102" font-size="9" font-weight="bold" fill="#991b1b">Cực Nam (8°34'B)</text>
          <circle cx="109" cy="24" r="3.5" fill="#2563eb"/><text x="15" y="34" font-size="9" font-weight="bold" fill="#1e40af">Cực Tây (102°09'Đ)</text>
          <circle cx="150" cy="75" r="3.5" fill="#2563eb"/><text x="162" y="78" font-size="9" font-weight="bold" fill="#1e40af">Cực Đông (109°24'Đ)</text>
          <rect x="255" y="18" width="115" height="72" rx="8" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.8"/>
          <text x="312" y="38" text-anchor="middle" font-size="10" font-weight="bold" fill="#0369a1">Biển Đông (~1 tr km²)</text>
          <text x="312" y="56" text-anchor="middle" font-size="9.5" fill="#075985">Bờ biển: 3.260 km</text>
          <text x="312" y="74" text-anchor="middle" font-size="9.5" fill="#075985">Múi giờ số 7 (UTC+7)</text>
        </svg>`,
        dataTable: "Đất liền: ~331.212 km² • Đường biên giới đất liền: >4.600 km • Đường bờ biển: 3.260 km • Vùng biển: ~1 triệu km² • Múi giờ số 7.",
        relationText: "Vị trí nội chí tuyến + giáp Biển Đông tạo khí hậu nhiệt đới ẩm gió mùa (thay vì khô hạn như Tây Á cùng vĩ độ); nằm ở ngã tư hàng hải quốc tế thuận lợi phát triển cảng biển, giao thương và du lịch.",
        realLife: "Từ Móng Cái (Quảng Ninh) đến Đất Mũi (Cà Mau) dọc Quốc lộ 1A dài hơn 2.300 km; cảng Hải Phòng và cụm cảng Cái Mép – Thị Vải là cửa ngõ xuất nhập khẩu lớn ra Biển Đông.",
        simpleExplain: "Việt Nam giống như một dải lụa hình chữ S vừa tựa lưng vào dãy núi lục địa châu Á, vừa mở mặt ra Biển Đông rộng lớn nên quanh năm đón gió biển mát ẩm và thuận tiện giao thương bằng đường biển lẫn đường bộ.",
        advancedAnalysis: "Lãnh thổ kéo dài 15 vĩ độ làm góc nhập xạ và chế độ nhiệt thay đổi rõ từ Bắc vào Nam; chiều ngang hẹp làm tính chất biển xâm nhập sâu vào đất liền.",
        quickCheck: {
          question: "Điểm cực Bắc trên đất liền của nước ta thuộc tỉnh nào?",
          options: ["Hà Giang (Lũng Cú)", "Cà Mau (Đất Mũi)", "Điện Biên (Sín Thầu)", "Khánh Hòa (Mũi Đôi)"],
          answerIndex: 0,
          explain: "Điểm cực Bắc trên đất liền ở xã Lũng Cú, huyện Đồng Văn, tỉnh Hà Giang ($23^\\circ 23'\\text{B}$)."
        }
      },
      {
        id: "d-ch1-b2",
        title: "Bài 2: Địa hình Việt Nam – Đồi núi, Đồng bằng & Bờ biển",
        objectives: [
          "Nắm được tỉ lệ: Đồi núi chiếm 3/4 diện tích, đồng bằng chiếm 1/4 diện tích đất liền.",
          "Phân biệt 4 khu vực đồi núi (Đông Bắc, Tây Bắc, Trường Sơn Bắc, Trường Sơn Nam) và 2 đồng bằng châu thổ lớn.",
          "Hiểu tác động của địa hình phân bậc và hai hướng chính (Tây Bắc – Đông Nam, vòng cung) đến sông ngòi và kinh tế."
        ],
        coreKnowledge: [
          "<strong>Địa hình đồi núi chiếm ưu thế (3/4 diện tích):</strong> Chủ yếu là đồi núi thấp (dưới 1.000m chiếm ~85%); địa hình cao trên 2.000m chỉ chiếm ~1% (đỉnh Phan-xi-păng 3.147,3m ở dãy Hoàng Liên Sơn).",
          "<strong>Hai hướng núi chính:</strong> Hướng <em>Tây Bắc – Đông Nam</em> (Hoàng Liên Sơn, Trường Sơn Bắc) và hướng <em>vòng cung</em> (4 cánh cung Đông Bắc: Sông Gâm, Ngân Sơn, Bắc Sơn, Đông Triều).",
          "<strong>Đồng bằng (1/4 diện tích):</strong> Đồng bằng sông Hồng (~15.000 km², có đê ngăn lũ), Đồng bằng sông Cửu Long (~40.000 km², địa hình thấp phẳng nhiều kênh rạch) và dải đồng bằng ven biển miền Trung nhỏ hẹp.",
          "<strong>Bờ biển:</strong> Bờ biển bồi tụ (ở hai đồng bằng châu thổ, thuận lợi nuôi trồng thủy sản, rừng ngập mặn) và bờ biển mài mòn (ở miền Trung có nhiều vũng vịnh sâu làm cảng biển, du lịch)."
        ],
        svgDiagram: `<svg viewBox="0 0 380 95" width="360" height="90" xmlns="http://www.w3.org/2000/svg">
          <polygon points="15,80 65,22 115,80" fill="#d97706" opacity="0.85"/>
          <polygon points="80,80 130,36 180,80" fill="#f59e0b" opacity="0.85"/>
          <text x="90" y="18" text-anchor="middle" font-size="10" font-weight="bold" fill="#92400e">Đồi núi (3/4 diện tích)</text>
          <rect x="180" y="64" width="120" height="16" fill="#22c55e" opacity="0.85"/>
          <text x="240" y="56" text-anchor="middle" font-size="10" font-weight="bold" fill="#166534">Đồng bằng (1/4)</text>
          <rect x="300" y="68" width="68" height="12" fill="#0284c7" opacity="0.85"/>
          <text x="334" y="56" text-anchor="middle" font-size="10" font-weight="bold" fill="#0369a1">Biển Đông</text>
        </svg>`,
        dataTable: "Đồi núi: 75% (chủ yếu <1.000m) • Đồng bằng: 25% • ĐB sông Hồng: ~15.000 km² • ĐB sông Cửu Long: ~40.000 km² • Phan-xi-păng: 3.147,3 m.",
        relationText: "Đồi núi có thế mạnh thủy điện, lâm nghiệp, khoáng sản, cây công nghiệp dài ngày nhưng giao thông khó khăn và dễ sạt lở; Đồng bằng thuận lợi trồng lúa nước, tập trung dân cư và công nghiệp.",
        realLife: "Vịnh Cam Ranh, vịnh Hạ Long và đèo Hải Vân là những minh họa tiêu biểu cho sự đa dạng của địa hình ven biển và đồi núi Việt Nam.",
        simpleExplain: "Bản đồ địa hình Việt Nam giống như một bậc thang nghiêng từ Tây Bắc xuống Đông Nam: phía Tây là núi cao, ở giữa là đồi trung du, rồi hạ thấp dần xuống đồng bằng màu mỡ ven Biển Đông.",
        advancedAnalysis: "Dãy Hoàng Liên Sơn cao đồ sộ chắn gió mùa Đông Bắc làm vùng Tây Bắc ấm hơn Đông Bắc vào mùa đông; dãy Trường Sơn tạo hiệu ứng phơn khô nóng cho ven biển miền Trung vào đầu mùa hạ.",
        quickCheck: {
          question: "Tỉ lệ diện tích đồi núi so với tổng diện tích đất liền nước ta là khoảng:",
          options: ["3/4 diện tích (75%)", "1/4 diện tích (25%)", "1/2 diện tích (50%)", "1/10 diện tích (10%)"],
          answerIndex: 0,
          explain: "Địa hình nước ta có 3/4 diện tích là đồi núi và 1/4 diện tích là đồng bằng."
        }
      }
    ]
  },
  {
    id: "d-ch2",
    week: "Tuần 9 – 16",
    title: "Chương 2: Khí hậu & Thủy văn Việt Nam",
    topicKey: "khi-hau-thuy-van",
    description: "Tính chất nhiệt đới ẩm gió mùa, hai mùa gió chính, phân hóa khí hậu; mạng lưới sông ngòi, chế độ nước lũ – cạn và tài nguyên nước.",
    lessons: [
      {
        id: "d-ch2-b3",
        title: "Bài 3: Khí hậu Việt Nam – Gió mùa & Sự phân hóa đa dạng",
        objectives: [
          "Giải thích được 3 tính chất nổi bật của khí hậu Việt Nam: Nhiệt đới – Ẩm – Gió mùa.",
          "Phân biệt gió mùa mùa đông (Đông Bắc) và gió mùa mùa hạ (Tây Nam).",
          "Trình bày sự phân hóa khí hậu theo chiều Bắc – Nam, Đông – Tây và theo đai cao."
        ],
        coreKnowledge: [
          "<strong>Tính chất nhiệt đới ẩm:</strong> Nhiệt độ trung bình năm trên $20^\\circ\\text{C}$ (trừ vùng núi cao), số giờ nắng 1.400–3.000 giờ/năm, lượng mưa lớn (1.500–2.000 mm/năm), độ ẩm không khí >80%.",
          "<strong>Hai mùa gió chính:</strong> <em>Gió mùa Đông Bắc</em> (tháng 11 – tháng 4) mang không khí lạnh khô đầu mùa và lạnh ẩm cuối mùa tới miền Bắc (bị chặn lại ở dãy Bạch Mã). <em>Gió mùa Tây Nam</em> (tháng 5 – tháng 10) mang mưa nhiều cho cả nước và gây gió Tây khô nóng ở Trung Bộ đầu hạ.",
          "<strong>Phân hóa khí hậu:</strong> Miền Bắc có mùa đông lạnh; Miền Nam nóng quanh năm chia 2 mùa mưa – khô; Vùng núi cao (Sa Pa, Đà Lạt) có khí hậu mát mẻ ôn đới núi cao."
        ],
        svgDiagram: `<svg viewBox="0 0 380 95" width="360" height="90" xmlns="http://www.w3.org/2000/svg">
          <rect x="15" y="18" width="165" height="62" rx="8" fill="#dbeafe" stroke="#2563eb" stroke-width="2"/>
          <text x="97" y="40" text-anchor="middle" font-size="10.5" font-weight="bold" fill="#1e40af">Gió mùa Đông Bắc (T11–T4)</text>
          <text x="97" y="58" text-anchor="middle" font-size="9.5" fill="#1d4ed8">Lạnh ở miền Bắc, chặn ở Bạch Mã</text>
          <rect x="200" y="18" width="165" height="62" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>
          <text x="282" y="40" text-anchor="middle" font-size="10.5" font-weight="bold" fill="#92400e">Gió mùa Tây Nam (T5–T10)</text>
          <text x="282" y="58" text-anchor="middle" font-size="9.5" fill="#b45309">Nóng ẩm, mưa nhiều toàn quốc</text>
        </svg>`,
        dataTable: "Nhiệt độ TB năm: 21–27°C • Lượng mưa TB: 1.500–2.000 mm/năm • Độ ẩm: >80% • Miền Bắc: 4 mùa; Miền Nam: 2 mùa (Mưa – Khô).",
        relationText: "Khí hậu nhiệt đới ẩm giúp cây trồng sinh trưởng quanh năm, thâm canh tăng vụ; nhưng thiên tai (bão, lũ lụt, hạn hán, rét đậm) đòi hỏi đầu tư thủy lợi và dự báo thời tiết.",
        realLife: "Đà Lạt (độ cao ~1.500m) và Sa Pa (~1.600m) mát mẻ quanh năm nhờ quy luật cứ lên cao 100m nhiệt độ không khí giảm khoảng $0{,}6^\\circ\\text{C}$.",
        simpleExplain: "Nước ta nóng ẩm quanh năm nhờ gần xích đạo và sát Biển Đông; mỗi năm có hai luồng gió đổi chiều: mùa đông gió từ phương Bắc thổi xuống gây lạnh miền Bắc, mùa hạ gió từ biển thổi vào đem mưa rào.",
        advancedAnalysis: "Dãy núi Bạch Mã (vĩ tuyến 16°B) là ranh giới tự nhiên làm suy yếu rõ rệt gió mùa Đông Bắc, tạo sự đối lập giữa khí hậu miền Bắc (có mùa đông lạnh) và miền Nam (cận xích đạo).",
        quickCheck: {
          question: "Dãy núi nào được xem là ranh giới tự nhiên ngăn cản gió mùa Đông Bắc tràn sâu vào miền Nam?",
          options: ["Dãy Bạch Mã", "Dãy Hoàng Liên Sơn", "Dãy Đông Triều", "Dãy Tam Điệp"],
          answerIndex: 0,
          explain: "Dãy Bạch Mã (nằm ngang giữa Thừa Thiên Huế và Đà Nẵng) chắn hầu hết các đợt gió mùa Đông Bắc yếu và trung bình."
        }
      },
      {
        id: "d-ch2-b4",
        title: "Bài 4: Thủy văn Việt Nam – Sông ngòi, Hồ & Chế độ nước",
        objectives: [
          "Nắm được 4 đặc điểm chung của sông ngòi Việt Nam (dày đặc, chảy theo hướng TB–ĐN và vòng cung, 2 mùa nước lũ–cạn, giàu phù sa).",
          "So sánh đặc điểm hệ thống sông Hồng và hệ thống sông Mê Kông (Cửu Long).",
          "Hiểu vai trò của hồ, nước ngầm và biện pháp phòng chống lũ lụt, hạn hán."
        ],
        coreKnowledge: [
          "<strong>Mạng lưới sông dày đặc:</strong> Cả nước có 2.360 con sông dài trên 10 km; phần lớn là sông nhỏ, ngắn và dốc (trừ sông Hồng và sông Mê Kông).",
          "<strong>Chế độ nước theo mùa:</strong> Phản ánh trực tiếp chế độ mưa gió mùa: <em>mùa lũ</em> (chiếm 70–80% lượng nước cả năm) trùng mùa mưa; <em>mùa cạn</em> trùng mùa khô.",
          "<strong>2 hệ thống sông lớn nhất:</strong> <em>Sông Hồng</em> (Bắc Bộ, lũ lên nhanh rút nhanh, hàm lượng phù sa rất cao) và <em>Sông Cửu Long</em> (hạ lưu Mê Kông ở Nam Bộ, 9 cửa sông, lũ lên chậm rút chậm nhờ điều tiết của Biển Hồ Campuchia).",
          "<strong>Hồ & Nước ngầm:</strong> Hồ tự nhiên (Ba Bể, Hồ Tây) và hồ thủy điện/thủy lợi (Hòa Bình, Sơn La, Trị An, Dầu Tiếng) giúp điều tiết lũ, phát điện và cấp nước tưới."
        ],
        svgDiagram: `<svg viewBox="0 0 380 90" width="360" height="86" xmlns="http://www.w3.org/2000/svg">
          <path d="M25 25 Q95 20 140 50 Q180 75 230 50 Q285 28 355 60" fill="none" stroke="#0284c7" stroke-width="5" stroke-linecap="round"/>
          <text x="95" y="16" text-anchor="middle" font-size="10" font-weight="bold" fill="#0369a1">Thượng nguồn (dốc, thủy điện)</text>
          <text x="295" y="22" text-anchor="middle" font-size="10" font-weight="bold" fill="#0369a1">Hạ lưu (bồi tụ đồng bằng, giao thông)</text>
          <rect x="65" y="64" width="250" height="18" rx="6" fill="#e0f2fe"/>
          <text x="190" y="77" text-anchor="middle" font-size="9.5" font-weight="bold" fill="#075985">Mùa lũ: 70–80% lượng nước năm • Mùa cạn: 20–30%</text>
        </svg>`,
        dataTable: "2.360 sông dài >10 km • Lũ chiếm 70–80% tổng lượng nước năm • Sông Hồng: phù sa ~120 triệu tấn/năm • ĐB sông Cửu Long có hệ thống kênh rạch chằng chịt.",
        relationText: "Sông ngòi bồi tụ phù sa tạo đồng bằng phì nhiêu, cung cấp nước tưới, thủy điện và giao thông thủy; tuy nhiên mùa lũ cần đê điều, hồ chứa và bảo vệ rừng đầu nguồn.",
        realLife: "Hồ thủy điện Hòa Bình trên sông Đà và Sơn La không chỉ phát điện mà còn đóng vai trò cắt lũ bảo vệ vùng đồng bằng sông Hồng vào mùa mưa.",
        simpleExplain: "Sông ngòi Việt Nam giống như mạch máu dẫn nước mưa từ núi ra biển: mùa mưa nước dâng cao gọi là mùa lũ, mùa khô nước rút xuống gọi là mùa cạn.",
        advancedAnalysis: "Ở miền Trung (từ Thanh Hóa đến Bình Thuận), mùa mưa lệch về thu – đông nên mùa lũ trên các sông miền Trung thường rơi vào các tháng 9 – 12.",
        quickCheck: {
          question: "Mùa lũ trên sông ngòi nước ta thường chiếm khoảng bao nhiêu phần trăm tổng lượng nước cả năm?",
          options: ["70% – 80%", "10% – 20%", "30% – 40%", "99%"],
          answerIndex: 0,
          explain: "Do chế độ mưa gió mùa tập trung, mùa lũ chiếm tới 70–80% lượng nước cả năm."
        }
      }
    ]
  },
  {
    id: "d-ch3",
    week: "Tuần 17 – 24",
    title: "Chương 3: Đất, Sinh vật & Kỹ năng Địa lí",
    topicKey: "dat-sinh-vat",
    description: "Các nhóm đất chính, thảm thực vật, bảo vệ tài nguyên thiên nhiên; kỹ năng đọc bản đồ, biểu đồ, bảng số liệu và lát cắt địa hình.",
    lessons: [
      {
        id: "d-ch3-b5",
        title: "Bài 5: Đất, Sinh vật & Bảo vệ tài nguyên thiên nhiên",
        objectives: [
          "Phân biệt 3 nhóm đất chính ở Việt Nam: Đất feralit (đồi núi), Đất phù sa (đồng bằng), Đất mùn núi cao.",
          "Hiểu sự đa dạng sinh học của rừng nhiệt đới, rừng ngập mặn và nguyên nhân suy giảm tài nguyên rừng.",
          "Nắm được các biện pháp bảo vệ đất, chống xói mòn và bảo vệ đa dạng sinh học."
        ],
        coreKnowledge: [
          "<strong>3 nhóm đất chính:</strong> (1) <em>Đất feralit</em> (~65% diện tích tự nhiên, đỏ vàng ở đồi núi, thích hợp cây công nghiệp lâu năm như chè, cà phê, cao su); (2) <em>Đất phù sa</em> (~24%, màu mỡ ở đồng bằng, thích hợp lúa nước, hoa màu); (3) <em>Đất mùn núi cao</em> (~11%, trên 1.600m).",
          "<strong>Sinh vật phong phú:</strong> Kiểu hệ sinh thái phổ biến là rừng rậm nhiệt đới ẩm lá rộng thường xanh; ngoài ra còn có rừng ngập mặn ven biển (Cần Giờ, Cà Mau), rừng khộp Tây Nguyên.",
          "<strong>Bảo vệ tài nguyên:</strong> Trồng rừng đầu nguồn, làm ruộng bậc thang chống rửa trôi đất dốc, bảo vệ các vườn quốc gia (Cúc Phương, Cát Tiên, Phong Nha – Kẻ Bàng)."
        ],
        svgDiagram: `<svg viewBox="0 0 380 90" width="360" height="86" xmlns="http://www.w3.org/2000/svg">
          <rect x="18" y="20" width="115" height="52" rx="8" fill="#fee2e2" stroke="#dc2626" stroke-width="2"/>
          <text x="75" y="42" text-anchor="middle" font-size="10.5" font-weight="bold" fill="#991b1b">Đất Feralit (65%)</text>
          <text x="75" y="58" text-anchor="middle" font-size="9" fill="#b91c1c">Đồi núi • Chè, cà phê</text>
          <rect x="145" y="20" width="110" height="52" rx="8" fill="#dcfce7" stroke="#16a34a" stroke-width="2"/>
          <text x="200" y="42" text-anchor="middle" font-size="10.5" font-weight="bold" fill="#166534">Đất Phù sa (24%)</text>
          <text x="200" y="58" text-anchor="middle" font-size="9" fill="#15803d">Đồng bằng • Lúa nước</text>
          <rect x="267" y="20" width="98" height="52" rx="8" fill="#e0e7ff" stroke="#4f46e5" stroke-width="2"/>
          <text x="316" y="42" text-anchor="middle" font-size="10.5" font-weight="bold" fill="#3730a3">Mùn núi cao (11%)</text>
          <text x="316" y="58" text-anchor="middle" font-size="9" fill="#4338ca">&gt;1.600m • Rừng đầu nguồn</text>
        </svg>`,
        dataTable: "Đất Feralit: ~65% • Đất Phù sa: ~24% • Đất Mùn núi cao: ~11% • Độ che phủ rừng Việt Nam hiện đạt trên 42%.",
        relationText: "Đất bazan màu mỡ ở Tây Nguyên và Đông Nam Bộ là cơ sở hình thành vùng chuyên canh cà phê, hồ tiêu, cao su lớn; rừng ngập mặn ven biển chắn sóng bão và là nơi sinh sản của thủy sản.",
        realLife: "Ruộng bậc thang ở Mù Cang Chải (Yên Bái), Sa Pa (Lào Cai) vừa giúp trồng lúa trên sườn núi dốc, vừa giữ nước chống xói mòn đất.",
        simpleExplain: "Đất vùng núi thường có màu đỏ vàng (Feralit) hợp trồng cây công nghiệp như cà phê, chè; đất đồng bằng là Phù sa tơi xốp hợp trồng lúa; rừng cây như chiếc ô che mưa giữ đất khỏi bị lũ cuốn trôi.",
        advancedAnalysis: "Quá trình feralit hóa mạnh ở khí hậu nhiệt đới ẩm mưa nhiều làm rửa trôi các chất bazơ dễ tan ($Ca^{2+}, Mg^{2+}$) và tích tụ oxit sắt, nhôm tạo màu đỏ vàng đặc trưng.",
        quickCheck: {
          question: "Nhóm đất nào chiếm tỉ lệ diện tích lớn nhất (~65%) ở nước ta, phân bố chủ yếu ở vùng đồi núi?",
          options: ["Đất feralit", "Đất phù sa", "Đất cát biển", "Đất phèn"],
          answerIndex: 0,
          explain: "Đất feralit chiếm khoảng 65% diện tích đất tự nhiên cả nước, hình thành trên vùng đồi núi thấp."
        }
      },
      {
        id: "d-ch3-b6",
        title: "Bài 6: Kỹ năng Địa lí – Bản đồ, Atlat, Biểu đồ & Số liệu",
        objectives: [
          "Biết cách đọc chú giải, tỉ lệ bản đồ, xác định phương hướng và đọc lát cắt địa hình.",
          "Chọn đúng loại biểu đồ theo yêu cầu đề bài: Tròn (cơ cấu %), Cột (so sánh số lượng), Đường (tốc độ tăng trưởng), Kết hợp (nhiệt độ – lượng mưa).",
          "Thành thạo các công thức tính toán địa lí lớp 8: mật độ dân số, tỉ trọng cơ cấu (%), tỉ suất gia tăng tự nhiên."
        ],
        coreKnowledge: [
          "<strong>Đọc bản đồ & Atlat:</strong> Luôn đọc tên bản đồ → bảng chú giải (màu sắc phân tầng độ cao, kí hiệu khoáng sản, đường giao thông) → tỉ lệ bản đồ → phương hướng (trên là Bắc, dưới Nam, trái Tây, phải Đông).",
          "<strong>Chọn biểu đồ chuẩn:</strong> <em>Biểu đồ tròn/miền</em>: thể hiện cơ cấu, tỉ trọng (%). <em>Biểu đồ cột</em>: so sánh quy mô, sản lượng giữa các năm/vùng. <em>Biểu đồ đường</em>: thể hiện tốc độ tăng trưởng (%). <em>Biểu đồ khí hậu</em>: cột (lượng mưa mm) kết hợp đường (nhiệt độ °C).",
          "<strong>Đọc lát cắt địa hình:</strong> Cho biết sự thay đổi độ cao theo một tuyến cắt từ điểm A đến điểm B (ví dụ lát cắt qua dãy Hoàng Liên Sơn)."
        ],
        svgDiagram: `<svg viewBox="0 0 380 90" width="360" height="86" xmlns="http://www.w3.org/2000/svg">
          <rect x="15" y="15" width="110" height="60" rx="8" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.8"/>
          <text x="70" y="36" text-anchor="middle" font-size="10" font-weight="bold" fill="#0369a1">Tròn / Miền</text>
          <text x="70" y="54" text-anchor="middle" font-size="9" fill="#075985">Cơ cấu, tỉ trọng (%)</text>
          <rect x="135" y="15" width="110" height="60" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="1.8"/>
          <text x="190" y="36" text-anchor="middle" font-size="10" font-weight="bold" fill="#92400e">Cột / Đường</text>
          <text x="190" y="54" text-anchor="middle" font-size="9" fill="#b45309">Sản lượng / Tăng trưởng</text>
          <rect x="255" y="15" width="110" height="60" rx="8" fill="#dcfce7" stroke="#16a34a" stroke-width="1.8"/>
          <text x="310" y="36" text-anchor="middle" font-size="10" font-weight="bold" fill="#166534">Mật độ dân số</text>
          <text x="310" y="54" text-anchor="middle" font-size="9" fill="#15803d">Dân số / Diện tích</text>
        </svg>`,
        dataTable: "Mật độ dân số = Dân số (người) / Diện tích (km²) [Đơn vị: người/km²] • Tỉ trọng (%) = (Thành phần / Tổng) × 100%.",
        relationText: "Kỹ năng đọc biểu đồ và tính toán giúp nhận ra xu hướng phát triển kinh tế – xã hội (như tỉ trọng công nghiệp – dịch vụ tăng, nông nghiệp giảm) một cách khách quan.",
        realLife: "Khi xem bản đồ dự báo thời tiết trên TV, đường đẳng áp và hướng mũi tên gió giúp người dân biết hướng di chuyển của bão để phòng tránh.",
        simpleExplain: "Biểu đồ tròn giống như chiếc bánh pizza chia miếng phần trăm; biểu đồ cột giống như xếp hàng so sánh ai cao hơn; biểu đồ đường giống như đường chạy lên dốc hay xuống dốc theo năm.",
        advancedAnalysis: "Khi đọc biểu đồ kết hợp nhiệt độ – lượng mưa: trục tung trái thường biểu diễn lượng mưa (mm) cho các cột, trục tung phải biểu diễn nhiệt độ (°C) cho đường cong.",
        quickCheck: {
          question: "Để thể hiện cơ cấu GDP phân theo khu vực kinh tế của Việt Nam trong 1 năm (tổng bằng 100%), loại biểu đồ nào thích hợp nhất?",
          options: ["Biểu đồ tròn", "Biểu đồ đường", "Biểu đồ cột chồng nhiều đỉnh rời", "Lát cắt địa hình"],
          answerIndex: 0,
          explain: "Biểu đồ tròn là lựa chọn chuẩn nhất để biểu diễn cơ cấu tỉ trọng (%) của một tổng thể tại 1 hoặc 2 mốc thời gian."
        }
      }
    ]
  },
  {
    id: "d-ch4",
    week: "Tuần 25 – 35",
    title: "Chương 4: Dân cư, Xã hội & Kinh tế Việt Nam",
    topicKey: "dan-cu-kinh-te",
    description: "Dân số, phân bố dân cư, lao động, chất lượng cuộc sống; đặc điểm các ngành nông nghiệp, công nghiệp, dịch vụ và các vùng kinh tế.",
    lessons: [
      {
        id: "d-ch4-b7",
        title: "Bài 7: Dân cư, Lao động & Chất lượng cuộc sống Việt Nam",
        objectives: [
          "Nắm được quy mô dân số Việt Nam (~100 triệu người, đứng thứ 3 Đông Nam Á), đặc điểm 54 dân tộc anh em.",
          "Phân tích được sự phân bố dân cư chưa hợp lí giữa đồng bằng – đô thị với trung du – miền núi.",
          "Tính được mật độ dân số (người/km²) và hiểu xu hướng nâng cao chất lượng cuộc sống."
        ],
        coreKnowledge: [
          "<strong>Dân số đông:</strong> Dân số Việt Nam đạt khoảng 100 triệu người (đứng thứ 3 Đông Nam Á sau In-đô-nê-xi-a và Phi-líp-pin), có 54 dân tộc (dân tộc Kinh chiếm ~85%).",
          "<strong>Phân bố dân cư không đều:</strong> Mật độ dân số trung bình cả nước ~300 người/km². Tập trung rất đông ở Đồng bằng sông Hồng (>1.000 người/km²), TP.HCM, Hà Nội; thưa thớt ở miền núi Tây Bắc, Tây Nguyên.",
          "<strong>Lao động & Đô thị hóa:</strong> Nguồn lao động dồi dào, cần cù; tỉ lệ dân thành thị ngày càng tăng (~38%). Chất lượng cuộc sống (thu nhập, giáo dục, y tế, tuổi thọ TB ~74 tuổi) không ngừng cải thiện."
        ],
        svgDiagram: `<svg viewBox="0 0 380 90" width="360" height="86" xmlns="http://www.w3.org/2000/svg">
          <rect x="18" y="18" width="165" height="56" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>
          <text x="100" y="40" text-anchor="middle" font-size="10.5" font-weight="bold" fill="#92400e">Đồng bằng &amp; Đô thị</text>
          <text x="100" y="58" text-anchor="middle" font-size="9.5" fill="#b45309">Đông đúc (&gt;1.000 người/km²)</text>
          <rect x="200" y="18" width="165" height="56" rx="8" fill="#dcfce7" stroke="#16a34a" stroke-width="2"/>
          <text x="282" y="40" text-anchor="middle" font-size="10.5" font-weight="bold" fill="#166534">Trung du &amp; Miền núi</text>
          <text x="282" y="58" text-anchor="middle" font-size="9.5" fill="#15803d">Thưa thớt (~60–100 người/km²)</text>
        </svg>`,
        dataTable: "Dân số: ~100 triệu người • 54 dân tộc • Mật độ TB cả nước: ~300 người/km² • Tỉ lệ gia tăng tự nhiên = Tỉ suất sinh − Tỉ suất tử.",
        relationText: "Dân số đông tạo thị trường tiêu thụ rộng và lực lượng lao động lớn, nhưng phân bố quá đông ở đô thị gây sức ép lên nhà ở, giao thông, việc làm và môi trường.",
        realLife: "Hà Nội và TP. Hồ Chí Minh là hai siêu đô thị thu hút nhiều lao động nhập cư từ các tỉnh nhờ có nhiều trường đại học, khu công nghiệp và dịch vụ.",
        simpleExplain: "Dân số Việt Nam giống như một lớp học đông 100 bạn nhưng phần lớn lại dồn ngồi ở vài bàn đầu (đồng bằng và thành phố), còn các bàn cuối (miền núi) thì thưa người hơn.",
        advancedAnalysis: "Việt Nam đang ở giai đoạn 'cơ cấu dân số vàng' (lực lượng trong độ tuổi lao động chiếm tỉ trọng cao), đồng thời bắt đầu xu hướng già hóa dân số nên cần nâng cao tay nghề lao động.",
        quickCheck: {
          question: "Một tỉnh có dân số là $1.500.000$ người và diện tích là $3.000\\text{ km}^2$. Mật độ dân số của tỉnh đó là bao nhiêu?",
          options: ["500 người/km²", "200 người/km²", "4.500 người/km²", "50 người/km²"],
          answerIndex: 0,
          explain: "Mật độ dân số $= \\frac{1.500.000}{3.000} = 500\\text{ người/km}^2$."
        }
      },
      {
        id: "d-ch4-b8",
        title: "Bài 8: Kinh tế Việt Nam – Nông nghiệp, Công nghiệp, Dịch vụ & Vùng kinh tế",
        objectives: [
          "Nắm được xu hướng chuyển dịch cơ cấu kinh tế: giảm tỉ trọng Nông–Lâm–Ngư nghiệp, tăng tỉ trọng Công nghiệp–Xây dựng và Dịch vụ.",
          "Biết các sản phẩm chủ lực của nông nghiệp (lúa gạo, cà phê, thủy sản), công nghiệp (điện tử, dệt may, năng lượng) và dịch vụ.",
          "Nhận diện được 6 vùng kinh tế – xã hội lớn của Việt Nam và thế mạnh đặc trưng."
        ],
        coreKnowledge: [
          "<strong>Chuyển dịch cơ cấu GDP:</strong> Tỉ trọng Nông – Lâm – Ngư nghiệp giảm xuống còn ~12%, trong khi Công nghiệp – Xây dựng (~38%) và Dịch vụ (~42–43%, phần còn lại thuế sản phẩm) chiếm ưu thế.",
          "<strong>Nông – Lâm – Ngư nghiệp:</strong> Lúa gạo là cây lương thực chính (ĐBSCL là vựa lúa số 1); cây công nghiệp (cà phê, cao su, hồ tiêu ở Tây Nguyên & Đông Nam Bộ; chè ở Trung du miền núi Bắc Bộ); thủy sản phát triển mạnh.",
          "<strong>Công nghiệp & Dịch vụ:</strong> Công nghiệp chế biến – chế tạo (điện tử, dệt may, giày da, thực phẩm) phát triển nhanh; Dịch vụ (thương mại, giao thông vận tải, du lịch) đóng góp tỉ trọng lớn nhất trong GDP.",
          "<strong>6 vùng kinh tế:</strong> Trung du & miền núi Bắc Bộ, Đồng bằng sông Hồng, Bắc Trung Bộ & Duyên hải miền Trung, Tây Nguyên, Đông Nam Bộ (đầu tàu công nghiệp – dịch vụ), Đồng bằng sông Cửu Long."
        ],
        svgDiagram: `<svg viewBox="0 0 380 90" width="360" height="86" xmlns="http://www.w3.org/2000/svg">
          <rect x="18" y="24" width="60" height="44" rx="6" fill="#22c55e"/>
          <text x="48" y="45" text-anchor="middle" font-size="9.5" font-weight="bold" fill="#fff">Nông</text>
          <text x="48" y="59" text-anchor="middle" font-size="9" fill="#fff">~12%</text>
          <rect x="84" y="24" width="130" height="44" rx="6" fill="#0284c7"/>
          <text x="149" y="45" text-anchor="middle" font-size="9.5" font-weight="bold" fill="#fff">Công nghiệp – XD</text>
          <text x="149" y="59" text-anchor="middle" font-size="9" fill="#fff">~38%</text>
          <rect x="220" y="24" width="142" height="44" rx="6" fill="#f59e0b"/>
          <text x="291" y="45" text-anchor="middle" font-size="9.5" font-weight="bold" fill="#fff">Dịch vụ &amp; Thuế</text>
          <text x="291" y="59" text-anchor="middle" font-size="9" fill="#fff">~50%</text>
        </svg>`,
        dataTable: "Cơ cấu GDP hiện đại: Dịch vụ >42% • Công nghiệp–XD ~38% • Nông–Lâm–Ngư ~12% • ĐBSCL sản xuất >50% sản lượng lúa cả nước.",
        relationText: "Mỗi vùng khai thác lợi thế tự nhiên (Tây Nguyên đất bazan → cà phê; ĐBSCL sông nước phù sa → lúa, cá tra, tôm; Đông Nam Bộ vị trí cửa ngõ → công nghiệp, cảng biển).",
        realLife: "Việt Nam nằm trong nhóm các quốc gia xuất khẩu gạo, cà phê, hồ tiêu, hạt điều, dệt may và linh kiện điện tử hàng đầu thế giới.",
        simpleExplain: "Kinh tế Việt Nam đang chuyển từ làm nông là chính sang làm nhà máy (công nghiệp) và buôn bán, du lịch, công nghệ (dịch vụ) để tạo ra giá trị cao hơn.",
        advancedAnalysis: "Công nghiệp hóa gắn với chuyển dịch nội bộ ngành theo hướng tăng tỉ trọng công nghiệp chế biến công nghệ cao và nông nghiệp xanh, bền vững.",
        quickCheck: {
          question: "Vùng nào hiện nay là vùng sản xuất lúa gạo và nuôi trồng thủy sản lớn nhất nước ta?",
          options: ["Đồng bằng sông Cửu Long", "Tây Nguyên", "Trung du và miền núi Bắc Bộ", "Bắc Trung Bộ"],
          answerIndex: 0,
          explain: "Đồng bằng sông Cửu Long có diện tích đất phù sa rộng lớn (~40.000 km²) và mạng lưới sông kênh dày đặc, dẫn đầu cả nước về lúa và thủy sản."
        }
      }
    ]
  }
];
