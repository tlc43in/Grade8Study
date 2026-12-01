window.CN8_DATA = window.CN8_DATA || {};

window.CN8_DATA.curriculum = [
  {
    id: "cn-ch1",
    week: "Tuần 1 – 9",
    title: "Chương 1: Vẽ kĩ thuật (Kết nối tri thức)",
    topicKey: "ve-ki-thuat",
    description: "Tiêu chuẩn bản vẽ kĩ thuật, hình chiếu vuông góc, bản vẽ chi tiết, bản vẽ lắp và bản vẽ nhà.",
    lessons: [
      {
        id: "cn-b1",
        title: "Bài 1: Tiêu chuẩn bản vẽ kĩ thuật & Hình chiếu vuông góc",
        objectives: [
          "Nắm được 5 khổ giấy chính (A0, A1, A2, A3, A4), tỉ lệ thu nhỏ/nguyên hình/phóng to và các loại nét vẽ cơ bản.",
          "Hiểu phương pháp chiếu góc thứ nhất và vị trí 3 hình chiếu: Đứng (trước), Bằng (trên xuống, đặt dưới), Cạnh (trái sang, đặt phải)."
        ],
        coreKnowledge: [
          "<strong>Khổ giấy:</strong> A4 ($210 \\times 297\\text{ mm}$) nhỏ nhất trong 5 khổ; mỗi khổ lớn hơn có diện tích gấp đôi khổ liền sau ($A0 = 2 A1 = 4 A2 = 8 A3 = 16 A4$).",
          "<strong>Các nét vẽ:</strong> Nét liền đậm (cạnh thấy, đường bao thấy), Nét đứt mảnh (cạnh khuất), Nét gạch dài chấm mảnh (đường tâm, trục đối xứng), Nét liền mảnh (đường kích thước, gióng).",
          "<strong>3 Hình chiếu vuông góc:</strong> Hình chiếu đứng (từ trước tới), Hình chiếu bằng (từ trên xuống, nằm ngay dưới hình chiếu đứng), Hình chiếu cạnh (từ trái sang, nằm bên phải hình chiếu đứng)."
        ],
        svgDiagram: `<svg viewBox="0 0 360 110" width="340" height="104" xmlns="http://www.w3.org/2000/svg">
          <rect x="40" y="15" width="75" height="38" fill="#fed7aa" stroke="#c2410c" stroke-width="2"/>
          <text x="77" y="38" text-anchor="middle" font-size="10" font-weight="bold" fill="#9a3412">HC Đứng</text>
          <rect x="40" y="62" width="75" height="32" fill="#bbf7d0" stroke="#15803d" stroke-width="2"/>
          <text x="77" y="82" text-anchor="middle" font-size="10" font-weight="bold" fill="#166534">HC Bằng</text>
          <rect x="130" y="15" width="52" height="38" fill="#dbeafe" stroke="#1d4ed8" stroke-width="2"/>
          <text x="156" y="38" text-anchor="middle" font-size="9.5" font-weight="bold" fill="#1e40af">HC Cạnh</text>
          <text x="270" y="35" text-anchor="middle" font-size="10" font-weight="bold" fill="#334155">Tỉ lệ 1:1 (Nguyên hình)</text>
          <text x="270" y="55" text-anchor="middle" font-size="10" font-weight="bold" fill="#334155">1:2 (Thu nhỏ) • 2:1 (Phóng to)</text>
          <text x="270" y="75" text-anchor="middle" font-size="10" font-weight="bold" fill="#c2410c">A4: 210 × 297 mm</text>
        </svg>`,
        realLife: "Kĩ sư dùng bản vẽ chi tiết để gia công đúng kích thước ốc vít, và kiến trúc sư dùng bản vẽ nhà (mặt bằng, mặt đứng, mặt cắt) để thi công xây dựng.",
        simpleExplain: "Hãy tưởng tượng bạn chiếu đèn pin vào một cái hộp từ 3 phía (trước, trên, trái) rồi in bóng lên tường — 3 cái bóng đó chính là 3 hình chiếu vuông góc!",
        advancedAnalysis: "Quy ước trình tự đọc bản vẽ chi tiết: Khung tên → Hình biểu diễn → Kích thước → Yêu cầu kĩ thuật.",
        quickCheck: {
          question: "Trong phương pháp chiếu góc thứ nhất, hình chiếu BẰNG được đặt ở vị trí nào so với hình chiếu ĐỨNG?",
          options: ["Ngay phía dưới hình chiếu đứng", "Bên phải hình chiếu đứng", "Bên trái hình chiếu đứng", "Phía trên hình chiếu đứng"],
          answerIndex: 0,
          explain: "Hình chiếu bằng đặt ngay dưới hình chiếu đứng; hình chiếu cạnh đặt bên phải hình chiếu đứng."
        }
      },
      {
        id: "cn-b2",
        title: "Bài 2: Bản vẽ chi tiết, Bản vẽ lắp & Bản vẽ nhà",
        objectives: [
          "Phân biệt công dụng và nội dung của bản vẽ chi tiết, bản vẽ lắp và bản vẽ nhà.",
          "Đọc được các kí hiệu quy ước thông dụng trong bản vẽ nhà (cửa đi, cửa sổ, cầu thang)."
        ],
        coreKnowledge: [
          "<strong>Bản vẽ chi tiết:</strong> Dùng để chế tạo và kiểm tra một chi tiết máy riêng lẻ (gồm hình biểu diễn, kích thước, yêu cầu kĩ thuật, khung tên).",
          "<strong>Bản vẽ lắp:</strong> Diễn tả hình dạng, kết cấu và vị trí tương quan của một nhóm chi tiết lắp với nhau (có thêm <em>bảng kê</em> tên chi tiết, số lượng, vật liệu).",
          "<strong>Bản vẽ nhà:</strong> Gồm mặt bằng (quan trọng nhất, thể hiện vị trí tường, cửa, phòng), mặt đứng (hình dáng bên ngoài) và mặt cắt (chiều cao tầng, mái)."
        ],
        svgDiagram: `<svg viewBox="0 0 360 90" width="340" height="86" xmlns="http://www.w3.org/2000/svg">
          <rect x="15" y="18" width="100" height="54" rx="8" fill="#fed7aa" stroke="#ea580c" stroke-width="2"/>
          <text x="65" y="42" text-anchor="middle" font-size="10" font-weight="bold" fill="#9a3412">BV Chi tiết</text>
          <text x="65" y="58" text-anchor="middle" font-size="9" fill="#c2410c">Chế tạo 1 chi tiết</text>
          <rect x="130" y="18" width="100" height="54" rx="8" fill="#dbeafe" stroke="#2563eb" stroke-width="2"/>
          <text x="180" y="42" text-anchor="middle" font-size="10" font-weight="bold" fill="#1e40af">BV Lắp</text>
          <text x="180" y="58" text-anchor="middle" font-size="9" fill="#1d4ed8">Có Bảng kê lắp ráp</text>
          <rect x="245" y="18" width="100" height="54" rx="8" fill="#dcfce7" stroke="#16a34a" stroke-width="2"/>
          <text x="295" y="42" text-anchor="middle" font-size="10" font-weight="bold" fill="#166534">BV Nhà</text>
          <text x="295" y="58" text-anchor="middle" font-size="9" fill="#15803d">Mặt bằng, đứng, cắt</text>
        </svg>`,
        realLife: "Tờ hướng dẫn lắp ráp kệ sách hoặc mô hình LEGO chính là dạng đơn giản của bản vẽ lắp có bảng kê.",
        simpleExplain: "Bản vẽ chi tiết giống như công thức làm từng viên gạch; bản vẽ lắp là sơ đồ ghép các bộ phận thành cái xe; bản vẽ nhà là sơ đồ thiết kế ngôi nhà.",
        advancedAnalysis: "Trên mặt bằng ngôi nhà, cửa đi được vẽ bằng nét cung tròn biểu diễn hướng mở cánh cửa.",
        quickCheck: {
          question: "Nội dung nào chỉ có ở bản vẽ lắp mà không có ở bản vẽ chi tiết?",
          options: ["Bảng kê các chi tiết", "Khung tên", "Kích thước chung", "Hình biểu diễn"],
          answerIndex: 0,
          explain: "Bản vẽ lắp có thêm bảng kê để liệt kê số thứ tự, tên gọi, số lượng và vật liệu từng chi tiết."
        }
      }
    ]
  },
  {
    id: "cn-ch2",
    week: "Tuần 10 – 18",
    title: "Chương 2: Cơ khí (Vật liệu, Gia công & Truyền động)",
    topicKey: "co-khi",
    description: "Vật liệu cơ khí, dụng cụ gia công cầm tay, truyền và biến đổi chuyển động, ngành nghề cơ khí.",
    lessons: [
      {
        id: "cn-b3",
        title: "Bài 3: Vật liệu cơ khí & Gia công cơ khí cầm tay",
        objectives: [
          "Phân biệt kim loại đen (gang, thép – chứa sắt và cacbon), kim loại màu (đồng, nhôm) và vật liệu phi kim (nhựa, cao su).",
          "Biết công dụng và an toàn khi sử dụng búa, cưa, đục, dũa, thước cặp."
        ],
        coreKnowledge: [
          "<strong>Kim loại đen:</strong> Chủ yếu gồm sắt (Fe) và cacbon (C). <em>Thép</em> ($C \\le 2{,}14\\%$) dẻo dai, cứng; <em>Gang</em> ($C > 2{,}14\\%$) cứng nhưng giòn.",
          "<strong>Kim loại màu:</strong> Đồng (dẫn điện, nhiệt tốt), Nhôm (nhẹ, chống ăn mòn).",
          "<strong>Phi kim:</strong> Chất dẻo (nhẹ, cách điện), Cao su (đàn hồi tốt).",
          "<strong>Gia công cầm tay:</strong> Lấy dấu (vạch dấu) → Cưa kim loại → Đục → Dũa làm phẳng/nhẵn."
        ],
        svgDiagram: `<svg viewBox="0 0 360 85" width="340" height="80" xmlns="http://www.w3.org/2000/svg">
          <rect x="15" y="18" width="105" height="48" rx="8" fill="#e2e8f0" stroke="#475569" stroke-width="2"/>
          <text x="67" y="40" text-anchor="middle" font-size="10" font-weight="bold" fill="#0f172a">Kim loại đen</text>
          <text x="67" y="55" text-anchor="middle" font-size="9" fill="#334155">Thép (≤2,14%C), Gang</text>
          <rect x="130" y="18" width="105" height="48" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>
          <text x="182" y="40" text-anchor="middle" font-size="10" font-weight="bold" fill="#92400e">Kim loại màu</text>
          <text x="182" y="55" text-anchor="middle" font-size="9" fill="#b45309">Đồng, Nhôm, Hợp kim</text>
          <rect x="245" y="18" width="100" height="48" rx="8" fill="#dcfce7" stroke="#16a34a" stroke-width="2"/>
          <text x="295" y="40" text-anchor="middle" font-size="10" font-weight="bold" fill="#166534">Phi kim loại</text>
          <text x="295" y="55" text-anchor="middle" font-size="9" fill="#15803d">Nhựa, Cao su</text>
        </svg>`,
        realLife: "Khung xe đạp làm bằng thép hoặc hợp kim nhôm cho nhẹ và bền; dây điện lõi đồng vỏ nhựa PVC.",
        simpleExplain: "Thép và gang đều làm từ sắt trộn cacbon: ít cacbon thì dẻo (thép làm dao, khung xe), nhiều cacbon thì giòn (gang làm vỏ máy, chảo).",
        advancedAnalysis: "Khi dũa kim loại, chỉ đẩy mạnh tạo lực cắt ở hành trình tiến, khi kéo về phải nhấc nhẹ để bảo vệ răng dũa.",
        quickCheck: {
          question: "Tiêu chí phân biệt giữa thép và gang trong nhóm kim loại đen là:",
          options: ["Tỉ lệ phần trăm cacbon (Thép ≤ 2,14%, Gang > 2,14%)", "Màu sắc của dây đồng", "Tính đàn hồi của cao su", "Độ dẫn điện của nhựa"],
          answerIndex: 0,
          explain: "Thép có hàm lượng cacbon $\\le 2{,}14\\%$, gang có hàm lượng cacbon $> 2{,}14\\%$."
        }
      },
      {
        id: "cn-b4",
        title: "Bài 4: Truyền và biến đổi chuyển động",
        objectives: [
          "Tính được tỉ số truyền $i$ của bộ truyền động đai và bộ truyền động ăn khớp (bánh răng, xích).",
          "Phân biệt cơ cấu biến đổi chuyển động (tay quay – con trượt, tay quay – thanh lắc)."
        ],
        coreKnowledge: [
          "<strong>Tỉ số truyền $i$:</strong> $i = \\frac{n_{bd}}{n_d} = \\frac{n_2}{n_1} = \\frac{D_1}{D_2} = \\frac{Z_1}{Z_2}$ ($n_1, D_1, Z_1$: bánh dẫn; $n_2, D_2, Z_2$: bánh bị dẫn).",
          "<strong>Nhận xét:</strong> Nếu $D_1 > D_2$ (hoặc $Z_1 > Z_2$) thì $i > 1$, bánh bị dẫn quay nhanh hơn bánh dẫn (ví dụ đĩa–líp xe đạp).",
          "<strong>Biến đổi chuyển động:</strong> Cơ cấu <em>tay quay – con trượt</em> biến quay tròn thành tịnh tiến (máy khâu, động cơ); <em>tay quay – thanh lắc</em> biến quay tròn thành lắc qua lại."
        ],
        svgDiagram: `<svg viewBox="0 0 360 85" width="340" height="80" xmlns="http://www.w3.org/2000/svg">
          <circle cx="75" cy="45" r="24" fill="#fed7aa" stroke="#ea580c" stroke-width="2.5"/>
          <circle cx="185" cy="45" r="14" fill="#fed7aa" stroke="#ea580c" stroke-width="2.5"/>
          <line x1="75" y1="21" x2="185" y2="31" stroke="#334155" stroke-width="2"/>
          <line x1="75" y1="69" x2="185" y2="59" stroke="#334155" stroke-width="2"/>
          <text x="75" y="49" text-anchor="middle" font-size="9.5" font-weight="bold" fill="#9a3412">D1 (Z1)</text>
          <text x="185" y="49" text-anchor="middle" font-size="8.5" font-weight="bold" fill="#9a3412">D2</text>
          <text x="285" y="40" text-anchor="middle" font-size="11" font-weight="bold" fill="#c2410c">i = n2/n1 = D1/D2</text>
          <text x="285" y="58" text-anchor="middle" font-size="10" fill="#475569">Z1 · n1 = Z2 · n2</text>
        </svg>`,
        realLife: "Đĩa xe đạp ($Z_1 = 48$ răng) kéo líp ($Z_2 = 16$ răng) có $i = 48/16 = 3$, nghĩa là đạp 1 vòng đĩa thì bánh sau quay 3 vòng!",
        simpleExplain: "Bánh răng to kéo bánh răng nhỏ thì bánh nhỏ quay tít nhanh hơn (giống đĩa xe đạp kéo líp). Ngược lại bánh nhỏ kéo bánh to thì quay chậm hơn nhưng khỏe hơn.",
        advancedAnalysis: "Truyền động ma sát (đai) chạy êm và phòng quá tải nhờ trượt nhưng tỉ số truyền không tuyệt đối; truyền động ăn khớp (xích, bánh răng) giữ tỉ số truyền chính xác.",
        quickCheck: {
          question: "Một bộ truyền động bánh răng có bánh dẫn $Z_1 = 60$ răng quay $100\\text{ vòng/phút}$, bánh bị dẫn có $Z_2 = 20$ răng. Tốc độ quay của bánh bị dẫn là:",
          options: ["300 vòng/phút", "33,3 vòng/phút", "120 vòng/phút", "600 vòng/phút"],
          answerIndex: 0,
          explain: "$i = \\frac{Z_1}{Z_2} = \\frac{60}{20} = 3 \\Rightarrow n_2 = 3 \\times 100 = 300\\text{ vòng/phút}$."
        }
      }
    ]
  },
  {
    id: "cn-ch3",
    week: "Tuần 19 – 27",
    title: "Chương 3: Kĩ thuật điện (An toàn & Mạch điện điều khiển)",
    topicKey: "ki-thuat-dien",
    description: "An toàn điện, sơ cứu người bị điện giật, cấu trúc mạch điện điều khiển và mô đun cảm biến.",
    lessons: [
      {
        id: "cn-b5",
        title: "Bài 5: An toàn điện & Sơ cứu người bị tai nạn điện",
        objectives: [
          "Nhận biết nguyên nhân gây tai nạn điện và các biện pháp an toàn khi sử dụng, sửa chữa điện.",
          "Nắm vững quy trình tách nạn nhân khỏi nguồn điện an toàn và sơ cứu ban đầu."
        ],
        coreKnowledge: [
          "<strong>Nguyên nhân tai nạn điện:</strong> Chạm trực tiếp vào dây trần mang điện; vỏ kim loại thiết bị bị rò điện; vi phạm khoảng cách an toàn lưới điện cao áp.",
          "<strong>Biện pháp an toàn:</strong> Ngắt cầu dao/aptomat trước khi sửa; dùng dụng cụ bọc cách điện; nối đất vỏ kim loại.",
          "<strong>Cứu người bị điện giật:</strong> (1) Nhanh chóng cắt nguồn điện (aptomat/cầu dao); nếu không kịp, đứng trên vật cách điện khô (ván gỗ) dùng sào gỗ/nhựa khô gạt dây điện ra — TUYỆT ĐỐI không chạm tay trần vào nạn nhân; (2) Đưa ra nơi thoáng, kiểm tra hô hấp/tim mạch và gọi 115."
        ],
        svgDiagram: `<svg viewBox="0 0 360 80" width="340" height="76" xmlns="http://www.w3.org/2000/svg">
          <rect x="12" y="16" width="105" height="48" rx="8" fill="#fee2e2" stroke="#dc2626" stroke-width="2"/>
          <text x="64" y="38" text-anchor="middle" font-size="10" font-weight="bold" fill="#991b1b">1. Ngắt nguồn điện</text>
          <text x="64" y="54" text-anchor="middle" font-size="8.5" fill="#b91c1c">Cầu dao / Gậy gỗ khô</text>
          <rect x="128" y="16" width="105" height="48" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>
          <text x="180" y="38" text-anchor="middle" font-size="10" font-weight="bold" fill="#92400e">2. Kiểm tra nạn nhân</text>
          <text x="180" y="54" text-anchor="middle" font-size="8.5" fill="#b45309">Nơi thoáng, gọi 115</text>
          <rect x="244" y="16" width="105" height="48" rx="8" fill="#dcfce7" stroke="#16a34a" stroke-width="2"/>
          <text x="296" y="38" text-anchor="middle" font-size="10" font-weight="bold" fill="#166534">3. Hô hấp nhân tạo</text>
          <text x="296" y="54" text-anchor="middle" font-size="8.5" fill="#15803d">Nếu ngừng thở/tim</text>
        </svg>`,
        realLife: "Không dùng tay ướt cắm phích điện, không vừa sạc điện thoại vừa sử dụng để phòng rò điện.",
        simpleExplain: "Gặp người bị điện giật, việc đầu tiên là cắt cầu dao hoặc dùng gậy gỗ khô gạt dây điện ra — tuyệt đối không nắm tay kéo trực tiếp kẻo bị giật theo!",
        advancedAnalysis: "Aptomat chống giật (RCCB/RCBO) tự động ngắt mạch trong vài mili-giây khi phát hiện dòng rò qua cơ thể người.",
        quickCheck: {
          question: "Hành động nào ĐÚNG nhất khi phát hiện một người đang bị điện giật?",
          options: ["Lập tức ngắt cầu dao/aptomat hoặc dùng sào gỗ khô tách dây điện ra", "Chạy lại nắm tay kéo nạn nhân ra ngay", "Tạt nước vào người nạn nhân", "Đứng chờ tự hết điện"],
          answerIndex: 0,
          explain: "Phải cắt nguồn điện hoặc dùng vật cách điện khô tách nạn nhân khỏi nguồn điện."
        }
      },
      {
        id: "cn-b6",
        title: "Bài 6: Mạch điện điều khiển & Mô đun cảm biến",
        objectives: [
          "Mô tả được sơ đồ khối mạch điện điều khiển đơn giản (Nguồn → Cảm biến → Xử lí → Phụ tải).",
          "Phân biệt một số mô đun cảm biến phổ biến: ánh sáng, nhiệt độ, độ ẩm."
        ],
        coreKnowledge: [
          "<strong>Cấu trúc mạch điện điều khiển:</strong> Nguồn điện → Khối cảm biến (thu tín hiệu môi trường) → Khối điều khiển/xử lí (rơ-le, vi điều khiển) → Phụ tải (đèn, bơm, còi).",
          "<strong>Cảm biến ánh sáng:</strong> Tự bật đèn đường khi trời tối, tắt khi trời sáng.",
          "<strong>Cảm biến nhiệt độ / độ ẩm:</strong> Tự bật quạt làm mát khi phòng nóng hoặc bơm tưới cây khi đất khô."
        ],
        svgDiagram: `<svg viewBox="0 0 360 75" width="340" height="72" xmlns="http://www.w3.org/2000/svg">
          <rect x="10" y="18" width="72" height="38" rx="6" fill="#fef3c7" stroke="#d97706" stroke-width="1.8"/><text x="46" y="41" text-anchor="middle" font-size="9.5" font-weight="bold">Nguồn điện</text>
          <path d="M84 37 L98 37" stroke="#334155" stroke-width="2"/>
          <rect x="100" y="18" width="76" height="38" rx="6" fill="#dbeafe" stroke="#2563eb" stroke-width="1.8"/><text x="138" y="41" text-anchor="middle" font-size="9.5" font-weight="bold">Cảm biến</text>
          <path d="M178 37 L192 37" stroke="#334155" stroke-width="2"/>
          <rect x="194" y="18" width="76" height="38" rx="6" fill="#fed7aa" stroke="#ea580c" stroke-width="1.8"/><text x="232" y="41" text-anchor="middle" font-size="9.5" font-weight="bold">Xử lí</text>
          <path d="M272 37 L286 37" stroke="#334155" stroke-width="2"/>
          <rect x="288" y="18" width="64" height="38" rx="6" fill="#dcfce7" stroke="#16a34a" stroke-width="1.8"/><text x="320" y="41" text-anchor="middle" font-size="9.5" font-weight="bold">Phụ tải</text>
        </svg>`,
        realLife: "Hệ thống tưới rau tự động dùng cảm biến độ ẩm đất; đèn hành lang tự sáng khi trời tối.",
        simpleExplain: "Cảm biến giống như 'giác quan' (mắt nhìn sáng tối, da cảm nhận nóng lạnh) giúp mạch điện tự bật/tắt thông minh mà không cần người bấm công tắc.",
        advancedAnalysis: "Rơ-le điện từ cho phép tín hiệu dòng nhỏ từ mạch cảm biến đóng/ngắt an toàn phụ tải công suất lớn.",
        quickCheck: {
          question: "Để thiết kế hệ thống đèn sân vườn tự động bật khi trời tối và tắt khi trời sáng, ta cần dùng loại cảm biến nào?",
          options: ["Cảm biến ánh sáng", "Cảm biến độ ẩm đất", "Cảm biến tốc độ gió", "Cảm biến khối lượng"],
          answerIndex: 0,
          explain: "Cảm biến ánh sáng (quang trở) nhận biết cường độ sáng môi trường để đóng/ngắt đèn."
        }
      }
    ]
  },
  {
    id: "cn-ch4",
    week: "Tuần 28 – 35",
    title: "Chương 4: Thiết kế kĩ thuật (Kết nối tri thức)",
    topicKey: "thiet-ke-ki-thuat",
    description: "Quy trình thiết kế kĩ thuật, thiết kế sản phẩm cơ – điện đơn giản và ngành nghề thiết kế.",
    lessons: [
      {
        id: "cn-b7",
        title: "Bài 7: Quy trình thiết kế kĩ thuật & Thực hành sáng tạo",
        objectives: [
          "Nắm được 5 bước trong quy trình thiết kế kĩ thuật.",
          "Vận dụng thiết kế một sản phẩm đơn giản thân thiện môi trường."
        ],
        coreKnowledge: [
          "<strong>5 bước thiết kế kĩ thuật:</strong> (1) Xác định vấn đề/nhu cầu → (2) Tìm hiểu tổng quan & đề xuất giải pháp → (3) Lựa chọn giải pháp & lập hồ sơ thiết kế → (4) Chế tạo nguyên mẫu → (5) Thử nghiệm, đánh giá và hoàn thiện.",
          "<strong>Tiêu chí sản phẩm tốt:</strong> Đáp ứng đúng công năng, an toàn, thẩm mĩ, tiết kiệm chi phí và thân thiện môi trường."
        ],
        svgDiagram: `<svg viewBox="0 0 360 75" width="340" height="72" xmlns="http://www.w3.org/2000/svg">
          <rect x="8" y="20" width="64" height="36" rx="6" fill="#fed7aa" stroke="#ea580c"/><text x="40" y="42" text-anchor="middle" font-size="8.5" font-weight="bold">1. Vấn đề</text>
          <rect x="78" y="20" width="64" height="36" rx="6" fill="#fef3c7" stroke="#d97706"/><text x="110" y="42" text-anchor="middle" font-size="8.5" font-weight="bold">2. Giải pháp</text>
          <rect x="148" y="20" width="64" height="36" rx="6" fill="#dbeafe" stroke="#2563eb"/><text x="180" y="42" text-anchor="middle" font-size="8.5" font-weight="bold">3. Bản vẽ</text>
          <rect x="218" y="20" width="64" height="36" rx="6" fill="#dcfce7" stroke="#16a34a"/><text x="250" y="42" text-anchor="middle" font-size="8.5" font-weight="bold">4. Chế tạo</text>
          <rect x="288" y="20" width="64" height="36" rx="6" fill="#e0e7ff" stroke="#4f46e5"/><text x="320" y="42" text-anchor="middle" font-size="8.5" font-weight="bold">5. Thử nghiệm</text>
        </svg>`,
        realLife: "Thiết kế giá đỡ điện thoại bằng gỗ/nhựa tái chế hoặc đèn học chống cận tự điều chỉnh độ sáng.",
        simpleExplain: "Thiết kế kĩ thuật giống như làm một dự án STEM: tìm xem mình cần giải quyết vấn đề gì → phác thảo ý tưởng → vẽ kích thước → làm thử → kiểm tra và sửa cho hoàn hảo.",
        advancedAnalysis: "Bước thử nghiệm và đánh giá có thể lặp lại nhiều vòng (iteration) để tối ưu hóa vật liệu và độ bền sản phẩm.",
        quickCheck: {
          question: "Bước đầu tiên trong quy trình thiết kế kĩ thuật là gì?",
          options: ["Xác định vấn đề và yêu cầu cần giải quyết", "Mang sản phẩm đi bán ngay", "Đóng gói sản phẩm", "Bỏ qua bản vẽ để làm bừa"],
          answerIndex: 0,
          explain: "Mọi quy trình thiết kế kĩ thuật đều bắt đầu từ việc xác định rõ vấn đề/nhu cầu thực tế."
        }
      },
      {
        id: "cn-b8",
        title: "Bài 8: Ngành nghề phổ biến trong lĩnh vực kĩ thuật – công nghệ",
        objectives: [
          "Nhận biết các ngành nghề tiêu biểu: Kĩ sư cơ khí, Kĩ sư điện, Kiến trúc sư, Nhà thiết kế sản phẩm.",
          "Hiểu yêu cầu năng lực và sự phù hợp sở thích cá nhân."
        ],
        coreKnowledge: [
          "<strong>Nhóm nghề Cơ khí:</strong> Thiết kế, chế tạo, vận hành và bảo dưỡng máy móc, dây chuyền tự động.",
          "<strong>Nhóm nghề Điện – Tự động hóa:</strong> Thiết kế mạch điện, hệ thống truyền tải điện, điều khiển thông minh.",
          "<strong>Nhóm nghề Thiết kế & Xây dựng:</strong> Thiết kế công trình, sản phẩm công nghiệp đẹp và an toàn."
        ],
        svgDiagram: `<svg viewBox="0 0 360 75" width="340" height="72" xmlns="http://www.w3.org/2000/svg">
          <rect x="18" y="16" width="100" height="44" rx="8" fill="#fed7aa" stroke="#ea580c"/><text x="68" y="42" text-anchor="middle" font-size="9.5" font-weight="bold">⚙️ Cơ khí</text>
          <rect x="130" y="16" width="100" height="44" rx="8" fill="#dbeafe" stroke="#2563eb"/><text x="180" y="42" text-anchor="middle" font-size="9.5" font-weight="bold">⚡ Điện – ĐK</text>
          <rect x="242" y="16" width="100" height="44" rx="8" fill="#dcfce7" stroke="#16a34a"/><text x="292" y="42" text-anchor="middle" font-size="9.5" font-weight="bold">📐 Thiết kế KT</text>
        </svg>`,
        realLife: "Học tốt Toán, Vật lý, Tin học và Công nghệ lớp 8 là nền tảng vững chắc cho các ngành kĩ thuật tương lai.",
        simpleExplain: "Các ngành kĩ thuật giúp biến ý tưởng trên giấy thành máy móc, ngôi nhà và thiết bị thông minh phục vụ đời sống.",
        advancedAnalysis: "Xu hướng Công nghiệp 4.0 kết hợp chặt chẽ giữa cơ khí chính xác, điện tử cảm biến và lập trình điều khiển.",
        quickCheck: {
          question: "Người chuyên lập bản vẽ, tính toán kết cấu máy móc và dây chuyền sản xuất thuộc ngành nghề nào?",
          options: ["Kĩ sư cơ khí", "Bác sĩ đa khoa", "Biên tập viên văn học", "Hướng dẫn viên du lịch"],
          answerIndex: 0,
          explain: "Kĩ sư cơ khí phụ trách thiết kế, chế tạo và bảo trì máy móc thiết bị."
        }
      }
    ]
  }
];
