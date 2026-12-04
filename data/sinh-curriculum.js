window.SINH8_DATA = window.SINH8_DATA || {};

window.SINH8_DATA.curriculum = [
  {
    id: "s-ch1",
    week: "Tuần 1 – 6",
    title: "Chương 1: Khái quát cơ thể người & Hệ vận động",
    topicKey: "khai-quat-van-dong",
    description: "Cấu tạo tế bào, các loại mô, hệ cơ quan trong cơ thể người; cấu tạo bộ xương, hệ cơ và vệ sinh hệ vận động.",
    lessons: [
      {
        id: "s-ch1-b1",
        title: "Bài 1: Khái quát về cơ thể người – Tế bào, Mô & Hệ cơ quan",
        objectives: [
          "Phân biệt được 4 cấp độ tổ chức cơ thể: Tế bào → Mô → Cơ quan → Hệ cơ quan.",
          "Nắm được cấu tạo cơ bản của tế bào động vật (màng sinh chất, chất tế bào, nhân) và 4 loại mô chính (biểu bì, liên kết, cơ, thần kinh).",
          "Hiểu sự phối hợp thống nhất giữa các hệ cơ quan dưới sự điều khiển của hệ thần kinh và thể dịch."
        ],
        coreKnowledge: [
          "<strong>Tế bào</strong> là đơn vị cấu trúc và chức năng cơ bản của cơ thể sống, gồm: <em>Màng sinh chất</em> (trao đổi chất), <em>Chất tế bào</em> (chứa các bào quan thực hiện hoạt động sống), <em>Nhân</em> (điều khiển mọi hoạt động sống của tế bào).",
          "<strong>Mô</strong> là tập hợp các tế bào chuyên hóa có cấu tạo giống nhau, cùng thực hiện một chức năng nhất định. Có 4 loại mô: mô biểu bì (bảo vệ, hấp thụ, tiết), mô liên kết (nâng đỡ, liên kết, máu), mô cơ (co dãn), mô thần kinh (tiếp nhận kích thích, dẫn truyền xung).",
          "<strong>Hệ cơ quan</strong> gồm nhiều cơ quan cùng phối hợp thực hiện một chức năng sống (vận động, tiêu hóa, tuần hoàn, hô hấp, bài tiết, thần kinh, nội tiết, sinh sản)."
        ],
        svgDiagram: `<svg viewBox="0 0 380 110" width="360" height="104" xmlns="http://www.w3.org/2000/svg">
          <rect x="10" y="25" width="75" height="58" rx="10" fill="#dcfce7" stroke="#16a34a" stroke-width="2"/>
          <circle cx="47" cy="54" r="10" fill="#15803d"/>
          <text x="47" y="98" text-anchor="middle" font-size="11" font-weight="bold" fill="#166534">1. Tế bào</text>
          <path d="M90 54 L106 54" stroke="#0d9488" stroke-width="2.5"/><polygon points="106,54 99,50 99,58" fill="#0d9488"/>
          <rect x="110" y="25" width="75" height="58" rx="10" fill="#ccfbf1" stroke="#0d9488" stroke-width="2"/>
          <circle cx="135" cy="45" r="7" fill="#0f766e"/><circle cx="158" cy="45" r="7" fill="#0f766e"/><circle cx="147" cy="65" r="7" fill="#0f766e"/>
          <text x="147" y="98" text-anchor="middle" font-size="11" font-weight="bold" fill="#0f766e">2. Mô</text>
          <path d="M190 54 L206 54" stroke="#0d9488" stroke-width="2.5"/><polygon points="206,54 199,50 199,58" fill="#0d9488"/>
          <rect x="210" y="25" width="75" height="58" rx="10" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>
          <text x="247" y="58" text-anchor="middle" font-size="22">🫀</text>
          <text x="247" y="98" text-anchor="middle" font-size="11" font-weight="bold" fill="#b45309">3. Cơ quan</text>
          <path d="M290 54 L306 54" stroke="#0d9488" stroke-width="2.5"/><polygon points="306,54 299,50 299,58" fill="#0d9488"/>
          <rect x="310" y="25" width="60" height="58" rx="10" fill="#dbeafe" stroke="#2563eb" stroke-width="2"/>
          <text x="340" y="58" text-anchor="middle" font-size="22">🧍</text>
          <text x="340" y="98" text-anchor="middle" font-size="11" font-weight="bold" fill="#1d4ed8">4. Hệ CQ</text>
        </svg>`,
        formulas: [
          "<strong>Mối liên hệ cấu tạo – chức năng:</strong> Tế bào cơ có nhiều tơ cơ giúp co dãn; tế bào hồng cầu hình đĩa lõm hai mặt không nhân giúp tăng diện tích chứa Hemoglobin vận chuyển $\\text{O}_2$.",
          "<strong>Sự phối hợp hệ cơ quan:</strong> Khi chạy bộ, hệ vận động hoạt động mạnh → hệ hô hấp thở nhanh lấy $\\text{O}_2$ → hệ tuần hoàn đập nhanh bơm máu → tất cả được hệ thần kinh điều hòa."
        ],
        realLife: "Khi bị trầy xước nhẹ ngoài da, lớp mô biểu bì sẽ nhanh chóng phân chia tế bào mới để làm lành vết thương; máu đông lại nhờ tiểu cầu thuộc mô liên kết đặc biệt.",
        safetyNote: "Thông tin sinh học phục vụ học tập và nâng cao ý thức giữ gìn sức khỏe, không thay thế chẩn đoán hay tư vấn y tế chuyên khoa.",
        simpleExplain: "Hãy tưởng tượng cơ thể giống như một ngôi nhà lớn: Tế bào là từng viên gạch, Mô là bức tường xây từ cùng một loại gạch, Cơ quan là căn phòng hoàn chỉnh (như dạ dày, tim), và Hệ cơ quan là toàn bộ hệ thống điện hoặc hệ thống nước trong nhà.",
        advancedAnalysis: "Máu được xếp vào loại mô liên kết đặc biệt vì có chất nền là huyết tương lỏng và các tế bào máu (hồng cầu, bạch cầu, tiểu cầu) nằm rải rác, thực hiện chức năng liên kết trao đổi chất toàn cơ thể.",
        quickCheck: {
          question: "Bào quan hoặc thành phần nào đóng vai trò điều khiển mọi hoạt động sống của tế bào?",
          options: ["Nhân tế bào", "Màng sinh chất", "Không bào", "Lục lạp"],
          answerIndex: 0,
          explain: "Nhân tế bào chứa vật chất di truyền (NST, ADN), điều khiển mọi hoạt động sống của tế bào."
        }
      },
      {
        id: "s-ch1-b2",
        title: "Bài 2: Hệ vận động – Bộ xương, Hệ cơ & Phòng cong vẹo cột sống",
        objectives: [
          "Trình bày được cấu tạo chung của bộ xương (xương đầu, xương thân, xương chi) và 3 loại khớp xương.",
          "Hiểu cơ chế co cơ tạo công và vai trò của sự phối hợp cơ gấp – cơ duỗi đối kháng.",
          "Biết cách phòng chống cong vẹo cột sống và giữ vệ sinh hệ vận động ở tuổi học sinh."
        ],
        coreKnowledge: [
          "<strong>Bộ xương người</strong> gồm khoảng 206 xương chia 3 phần: xương đầu (hộp sọ, xương mặt), xương thân (cột sống có 4 chỗ cong hình chữ S, lồng ngực), xương chi (đai vai – tay, đai hông – chân).",
          "<strong>Thành phần hóa học của xương:</strong> Chất hữu cơ (cốt giao giúp xương mềm dẻo, đàn hồi) và chất vô cơ (muối canxi giúp xương cứng rắn). Ở trẻ em, tỉ lệ cốt giao nhiều nên xương dẻo, dễ biến dạng nếu ngồi sai tư thế.",
          "<strong>3 loại khớp:</strong> Khớp động (cử động linh hoạt như khớp khuỷu tay, đầu gối), Khớp bán động (cử động hạn chế như khớp các đốt sống), Khớp bất động (không cử động như khớp hộp sọ).",
          "<strong>Hệ cơ:</strong> Cơ bám vào xương qua gân; khi cơ co làm xương cử động quanh khớp (nguyên tắc đòn bẩy). Cơ co theo cặp đối kháng: cơ gấp co thì cơ duỗi dãn và ngược lại."
        ],
        svgDiagram: `<svg viewBox="0 0 380 105" width="360" height="100" xmlns="http://www.w3.org/2000/svg">
          <rect x="20" y="18" width="90" height="22" rx="6" fill="#fef3c7" stroke="#b45309" stroke-width="2"/>
          <text x="65" y="33" text-anchor="middle" font-size="11" font-weight="bold" fill="#92400e">Xương cánh tay</text>
          <circle cx="122" cy="48" r="11" fill="#fde68a" stroke="#d97706" stroke-width="2"/>
          <text x="122" y="52" text-anchor="middle" font-size="10" font-weight="bold" fill="#92400e">Khớp</text>
          <rect x="135" y="42" width="95" height="20" rx="6" fill="#fef3c7" stroke="#b45309" stroke-width="2" transform="rotate(-15 135 52)"/>
          <path d="M55 16 Q95 2 145 28" fill="none" stroke="#dc2626" stroke-width="7" stroke-linecap="round"/>
          <text x="105" y="12" text-anchor="middle" font-size="10" font-weight="bold" fill="#dc2626">Cơ nhị đầu (co)</text>
          <text x="300" y="35" text-anchor="middle" font-size="11" font-weight="bold" fill="#166534">Cốt giao: dẻo dai</text>
          <text x="300" y="55" text-anchor="middle" font-size="11" font-weight="bold" fill="#0f766e">Muối khoáng: bền chắc</text>
          <text x="300" y="75" text-anchor="middle" font-size="11" font-weight="bold" fill="#b45309">Đĩa sụn + Dịch khớp</text>
        </svg>`,
        formulas: [
          "<strong>Tăng trưởng của xương:</strong> Xương dài ra nhờ sự phân chia của các tế bào ở <em>sụn tăng trưởng</em>; xương to ra về bề ngang nhờ các tế bào <em>màng xương</em> phân chia.",
          "<strong>Mỏi cơ:</strong> Khi làm việc quá sức, cơ thể thiếu $\\text{O}_2$ nên tích tụ <strong>axit lactic</strong> gây đầu độc, mỏi cơ → cần nghỉ ngơi, xoa bóp, hít thở sâu."
        ],
        realLife: "Đeo cặp sách hai quai cân đối hai vai, ngồi học thẳng lưng (tạo góc vuông ở gối và khuỷu tay) giúp cột sống không bị vẹo sang một bên ở tuổi đang lớn.",
        safetyNote: "Khi tập thể dục hoặc mang vác nặng cần khởi động kỹ để tránh bong gân, trật khớp; nếu chấn thương xương khớp cần cố định tạm thời và đến cơ sở y tế.",
        simpleExplain: "Xương giống như bộ khung sắt của tòa nhà giúp đứng vững, còn cơ bắp là các dây cáp kéo khung xương chuyển động. Nếu cơ co quá lâu không nghỉ sẽ tích tụ chất thải (axit lactic) làm cơ bị mỏi.",
        advancedAnalysis: "Xương đùi có cấu tạo hình ống với mô xương cứng ở ngoài và mô xương xốp xếp thành nan cung ở đầu xương, vừa giúp giảm khối lượng xương vừa chịu lực nén cực tốt.",
        quickCheck: {
          question: "Nguyên nhân chính gây ra hiện tượng mỏi cơ khi vận động quá sức kéo dài là:",
          options: ["Tích tụ axit lactic do thiếu ôxi cung cấp cho cơ", "Xương bị mất hết muối canxi", "Gân bị đứt hoàn toàn", "Tim ngừng đập tạm thời"],
          answerIndex: 0,
          explain: "Khi cơ hoạt động mạnh thiếu $\\text{O}_2$, quá trình hô hấp kị khí sinh ra axit lactic tích tụ gây mỏi cơ."
        }
      }
    ]
  },
  {
    id: "s-ch2",
    week: "Tuần 7 – 14",
    title: "Chương 2: Tuần hoàn & Hô hấp",
    topicKey: "tuan-hoan-ho-hap",
    description: "Thành phần của máu, cấu tạo tim và hệ mạch, hai vòng tuần hoàn; đường dẫn khí, phổi và cơ chế trao đổi khí.",
    lessons: [
      {
        id: "s-ch2-b3",
        title: "Bài 3: Tuần hoàn – Máu, Tim, Hệ mạch & Lưu thông máu",
        objectives: [
          "Nêu được thành phần của máu (huyết tương 55%, tế bào máu 45%) và chức năng của hồng cầu, bạch cầu, tiểu cầu.",
          "Mô tả được cấu tạo tim 4 ngăn, các van tim và phân biệt động mạch, mao mạch, tĩnh mạch.",
          "Trình bày được đường đi của máu trong vòng tuần hoàn nhỏ và vòng tuần hoàn lớn."
        ],
        coreKnowledge: [
          "<strong>Máu:</strong> Huyết tương (nước, chất dinh dưỡng, hoocmon, chất thải) và các tế bào máu: <em>Hồng cầu</em> (chứa Hb vận chuyển $\\text{O}_2$ và $\\text{CO}_2$), <em>Bạch cầu</em> (bảo vệ cơ thể, thực bào, tiết kháng thể), <em>Tiểu cầu</em> (đông máu).",
          "<strong>Tim 4 ngăn:</strong> Tâm nhĩ phải, tâm nhĩ trái (nhận máu từ tĩnh mạch); Tâm thất phải, tâm thất trái (bơm máu vào động mạch). Giữa nhĩ–thất và thất–động mạch có <strong>van tim</strong> giúp máu chảy theo 1 chiều.",
          "<strong>Hệ mạch:</strong> Động mạch (thành dày, đàn hồi, dẫn máu từ tim đi), Mao mạch (thành chỉ gồm 1 lớp tế bào biểu bì giúp trao đổi chất với tế bào), Tĩnh mạch (có van tĩnh mạch ở chi dưới, dẫn máu về tim).",
          "<strong>2 vòng tuần hoàn:</strong> Vòng nhỏ (Tâm thất phải → Động mạch phổi → Mao mạch phổi nhận $\\text{O}_2$ → Tĩnh mạch phổi → Tâm nhĩ trái). Vòng lớn (Tâm thất trái → Động mạch chủ → Mao mạch cơ quan nuôi tế bào → Tĩnh mạch chủ → Tâm nhĩ phải)."
        ],
        svgDiagram: `<svg viewBox="0 0 380 108" width="360" height="102" xmlns="http://www.w3.org/2000/svg">
          <rect x="145" y="25" width="90" height="62" rx="14" fill="#fee2e2" stroke="#dc2626" stroke-width="2.5"/>
          <line x1="190" y1="25" x2="190" y2="87" stroke="#dc2626" stroke-width="2"/>
          <line x1="145" y1="52" x2="235" y2="52" stroke="#dc2626" stroke-width="2"/>
          <text x="167" y="42" text-anchor="middle" font-size="10" font-weight="bold" fill="#1d4ed8">NP</text>
          <text x="212" y="42" text-anchor="middle" font-size="10" font-weight="bold" fill="#dc2626">NT</text>
          <text x="167" y="72" text-anchor="middle" font-size="10" font-weight="bold" fill="#1d4ed8">TP</text>
          <text x="212" y="72" text-anchor="middle" font-size="10" font-weight="bold" fill="#dc2626">TT</text>
          <rect x="20" y="34" width="85" height="40" rx="10" fill="#dbeafe" stroke="#2563eb" stroke-width="2"/>
          <text x="62" y="58" text-anchor="middle" font-size="11" font-weight="bold" fill="#1e40af">Phổi (Nhận O₂)</text>
          <rect x="275" y="34" width="85" height="40" rx="10" fill="#dcfce7" stroke="#16a34a" stroke-width="2"/>
          <text x="317" y="58" text-anchor="middle" font-size="11" font-weight="bold" fill="#166534">Tế bào cơ thể</text>
          <path d="M145 45 L108 45" stroke="#2563eb" stroke-width="2"/><path d="M108 65 L145 65" stroke="#dc2626" stroke-width="2"/>
          <path d="M235 45 L272 45" stroke="#dc2626" stroke-width="2"/><path d="M272 65 L235 65" stroke="#2563eb" stroke-width="2"/>
        </svg>`,
        formulas: [
          "<strong>Chu kì co dãn của tim:</strong> Trung bình 0,8 giây (tâm nhĩ co 0,1s → tâm thất co 0,3s → pha dãn chung 0,4s), tương ứng nhịp tim khoảng $75\\text{ nhịp/phút}$ ở người trưởng thành nghỉ ngơi.",
          "<strong>Nhóm máu & Truyền máu:</strong> Hệ ABO gồm A, B, AB (nhận được cả 4 nhóm), O (cho được cả 4 nhóm trong trường hợp khẩn cấp đúng quy trình y khoa)."
        ],
        realLife: "Tập thể dục đều đặn giúp cơ tim phát triển khỏe hơn, mỗi nhịp bơm được nhiều máu hơn nên nhịp tim lúc nghỉ chậm và bền hơn.",
        safetyNote: "Khi thấy dấu hiệu chóng mặt, đau ngực hoặc chảy máu nhiều không cầm được, cần sơ cứu đúng cách và gọi cấp cứu y tế ngay.",
        simpleExplain: "Tim như chiếc máy bơm 4 buồng làm việc không nghỉ: nửa bên phải bơm máu nghèo ôxi lên phổi để 'nạp ôxi', còn nửa bên trái bơm máu giàu ôxi đi nuôi khắp cơ thể.",
        advancedAnalysis: "Thành tâm thất trái dày hơn hẳn thành tâm thất phải vì tâm thất trái phải tạo áp lực lớn để đẩy máu đi qua toàn bộ vòng tuần hoàn lớn tới tận đầu ngón chân.",
        quickCheck: {
          question: "Loại tế bào máu nào có chức năng vận chuyển khí $\\text{O}_2$ từ phổi đến các tế bào?",
          options: ["Hồng cầu", "Bạch cầu", "Tiểu cầu", "Huyết tương"],
          answerIndex: 0,
          explain: "Hồng cầu chứa huyết sắc tố (Hemoglobin) có khả năng kết hợp lỏng lẻo với $\\text{O}_2$ để vận chuyển đi khắp cơ thể."
        }
      },
      {
        id: "s-ch2-b4",
        title: "Bài 4: Hô hấp – Đường dẫn khí, Phổi & Trao đổi khí",
        objectives: [
          "Xác định được các cơ quan của hệ hô hấp: mũi, họng, thanh quản, khí quản, phế quản và hai lá phổi.",
          "Hiểu cơ chế thông khí ở phổi (hít vào, thở ra) nhờ hoạt động của cơ liên sườn và cơ hoành.",
          "Trình bày được sự trao đổi khí ở phổi (phế nang) và ở tế bào theo cơ chế khuếch tán."
        ],
        coreKnowledge: [
          "<strong>Đường dẫn khí:</strong> Khoang mũi (làm sạch, làm ẩm, sưởi ấm không khí) → Họng → Thanh quản → Khí quản (có vòng sụn chữ C và lông rung) → Phế quản.",
          "<strong>Hai lá phổi:</strong> Nằm trong lồng ngực, được bao bọc bởi 2 lớp màng phổi; đơn vị cấu tạo chức năng nhỏ nhất là <strong>phế nang</strong> (có mạng lưới mao mạch dày đặc).",
          "<strong>Cử động hô hấp:</strong> Khi <em>hít vào</em>, cơ liên sườn ngoài co (kéo xương ức, xương sườn lên) + cơ hoành co (hạ xuống) → thể tích lồng ngực tăng → không khí tràn vào phổi. Khi <em>thở ra</em>, các cơ dãn ra → thể tích lồng ngực giảm → đẩy khí ra ngoài.",
          "<strong>Trao đổi khí (khuếch tán từ nơi áp suất/nồng độ cao → thấp):</strong> Ở phổi, $\\text{O}_2$ từ phế nang vào máu, $\\text{CO}_2$ từ máu vào phế nang. Ở tế bào, $\\text{O}_2$ từ máu vào tế bào, $\\text{CO}_2$ từ tế bào vào máu."
        ],
        svgDiagram: `<svg viewBox="0 0 380 105" width="360" height="100" xmlns="http://www.w3.org/2000/svg">
          <rect x="172" y="10" width="36" height="32" rx="6" fill="#bae6fd" stroke="#0284c7" stroke-width="2"/>
          <text x="190" y="29" text-anchor="middle" font-size="9" font-weight="bold" fill="#0369a1">Khí quản</text>
          <path d="M172 42 Q125 48 115 80 Q135 92 162 82 Q168 62 172 42 Z" fill="#fecdd3" stroke="#e11d48" stroke-width="2"/>
          <path d="M208 42 Q255 48 265 80 Q245 92 218 82 Q212 62 208 42 Z" fill="#fecdd3" stroke="#e11d48" stroke-width="2"/>
          <text x="142" y="70" text-anchor="middle" font-size="10" font-weight="bold" fill="#9f1239">Phổi P</text>
          <text x="238" y="70" text-anchor="middle" font-size="10" font-weight="bold" fill="#9f1239">Phổi T</text>
          <text x="58" y="45" text-anchor="middle" font-size="10" font-weight="bold" fill="#0284c7">O₂ vào máu</text>
          <text x="58" y="65" text-anchor="middle" font-size="10" font-weight="bold" fill="#475569">CO₂ ra ngoài</text>
          <text x="322" y="55" text-anchor="middle" font-size="10" font-weight="bold" fill="#15803d">~16-20 nhịp/phút</text>
        </svg>`,
        formulas: [
          "<strong>Dung tích sống:</strong> Là thể tích không khí lớn nhất có thể thở ra sau khi đã hít vào hết sức ($= \\text{Khí lưu thông} + \\text{Khí dự trữ} + \\text{Khí bổ sung}$).",
          "<strong>Lưu lượng hô hấp:</strong> $\\text{Thông khí phút} = \\text{Nhịp thở (nhịp/phút)} \\times \\text{Thể tích khí lưu thông (lít/lần)}$."
        ],
        realLife: "Thở bằng mũi giúp bụi bẩn và vi khuẩn được giữ lại ở lông mũi và lớp chất nhầy; trồng nhiều cây xanh, tránh khói thuốc lá giúp bảo vệ phổi.",
        safetyNote: "Không tập thể dục ngoài trời khi không khí ô nhiễm nặng hoặc sương mù bụi mịn; khi có khó thở kéo dài cần thăm khám bác sĩ.",
        simpleExplain: "Phổi giống như hai miếng bọt biển chứa hàng trăm triệu bong bóng nhỏ xíu (phế nang). Khi bạn hít vào, cơ hoành hạ xuống kéo lồng ngực nở ra để hút khí giàu ôxi vào.",
        advancedAnalysis: "Tổng diện tích bề mặt của khoảng 700–800 triệu phế nang ở người lên tới $70–80\\text{ m}^2$, gấp khoảng 40 lần diện tích da, giúp trao đổi khí diễn ra cực kỳ nhanh.",
        quickCheck: {
          question: "Sự trao đổi khí ở phổi và ở tế bào diễn ra theo cơ chế nào?",
          options: ["Khuếch tán từ nơi có nồng độ cao sang nơi có nồng độ thấp", "Co bóp của thành mạch máu", "Thẩm thấu ngược chiều nồng độ", "Hoạt động lọc của thận"],
          answerIndex: 0,
          explain: "$\\text{O}_2$ và $\\text{CO}_2$ khuếch tán thụ động qua màng phế nang – mao mạch và màng tế bào từ nơi có áp suất riêng phần cao đến nơi thấp."
        }
      }
    ]
  },
  {
    id: "s-ch3",
    week: "Tuần 15 – 20",
    title: "Chương 3: Tiêu hóa, Trao đổi chất & Năng lượng",
    topicKey: "tieu-hoa-trao-doi-chat",
    description: "Cấu tạo ống tiêu hóa và tuyến tiêu hóa, biến đổi lí học và hóa học thức ăn; đồng hóa, dị hóa, vitamin, muối khoáng và nhu cầu năng lượng.",
    lessons: [
      {
        id: "s-ch3-b5",
        title: "Bài 5: Tiêu hóa – Biến đổi thức ăn & Hấp thụ chất dinh dưỡng",
        objectives: [
          "Kể tên đúng thứ tự các cơ quan trong ống tiêu hóa và các tuyến tiêu hóa.",
          "Phân biệt biến đổi lí học (nhai, nghiền, co bóp, nhũ tương hóa) và biến đổi hóa học (nhờ enzim).",
          "Hiểu vì sao ruột non là nơi hấp thụ chất dinh dưỡng chủ yếu."
        ],
        coreKnowledge: [
          "<strong>Ống tiêu hóa:</strong> Khoang miệng → Hầu → Thực quản → Dạ dày → Ruột non → Ruột già → Hậu môn.",
          "<strong>Biến đổi thức ăn theo chặng:</strong> Khoang miệng (răng nghiền lí học + enzim <em>amilaza</em> nước bọt biến tinh bột chín thành đường mantôzơ); Dạ dày (co bóp + axit HCl và enzim <em>pepsin</em> phân giải một phần prôtêin); Ruột non (dịch tụy, dịch ruột, dịch mật từ gan giúp biến đổi hoàn toàn tinh bột → đường đơn, prôtêin → axit amin, lipit → axit béo & glixêrin).",
          "<strong>Hấp thụ ở ruột non:</strong> Thành ruột non có nếp gấp, hàng triệu <strong>lông ruột</strong> và vi lông ruột làm tăng diện tích hấp thụ lên gấp hàng trăm lần.",
          "<strong>Ruột già:</strong> Hấp thụ lại nước và tạo phân thải ra ngoài qua hậu môn."
        ],
        svgDiagram: `<svg viewBox="0 0 380 95" width="360" height="90" xmlns="http://www.w3.org/2000/svg">
          <rect x="8" y="30" width="58" height="34" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>
          <text x="37" y="51" text-anchor="middle" font-size="10" font-weight="bold" fill="#92400e">Miệng</text>
          <path d="M68 47 L82 47" stroke="#16a34a" stroke-width="2"/>
          <rect x="84" y="30" width="66" height="34" rx="8" fill="#fee2e2" stroke="#dc2626" stroke-width="2"/>
          <text x="117" y="51" text-anchor="middle" font-size="10" font-weight="bold" fill="#991b1b">Dạ dày</text>
          <path d="M152 47 L166 47" stroke="#16a34a" stroke-width="2"/>
          <rect x="168" y="25" width="96" height="44" rx="8" fill="#dcfce7" stroke="#16a34a" stroke-width="2"/>
          <text x="216" y="45" text-anchor="middle" font-size="10" font-weight="bold" fill="#166534">Ruột non</text>
          <text x="216" y="60" text-anchor="middle" font-size="9" fill="#15803d">(Hấp thụ chính)</text>
          <path d="M266 47 L280 47" stroke="#16a34a" stroke-width="2"/>
          <rect x="282" y="30" width="88" height="34" rx="8" fill="#e0e7ff" stroke="#4f46e5" stroke-width="2"/>
          <text x="326" y="51" text-anchor="middle" font-size="10" font-weight="bold" fill="#3730a3">Ruột già → Thải</text>
        </svg>`,
        formulas: [
          "<strong>Sản phẩm cuối cùng được hấp thụ:</strong> Gluxit → Đường đơn (glucôzơ); Prôtêin → Axit amin; Lipit → Axit béo và Glixêrin.",
          "<strong>Vai trò của gan:</strong> Tiết <em>dịch mật</em> (không chứa enzim) để nhũ tương hóa lipit thành các giọt mỡ nhỏ giúp enzim lipaza dễ phân giải."
        ],
        realLife: "Nhai kỹ cơm thấy có vị ngọt nhẹ do enzim amilaza trong nước bọt biến đổi một phần tinh bột thành đường mantôzơ; ăn chậm nhai kỹ giúp giảm gánh nặng cho dạ dày.",
        safetyNote: "Ăn chín uống sôi, rửa tay trước khi ăn, không vừa ăn vừa chạy nhảy hay đọc sách để tránh rối loạn tiêu hóa và đau dạ dày.",
        simpleExplain: "Đường tiêu hóa giống như dây chuyền tháo lắp: miệng cắt nhỏ, dạ dày nhào trộn bằng axit nhẹ, ruột non dùng 'kéo hóa học' (enzim) cắt thức ăn thành hạt siêu nhỏ rồi hút qua lông ruột vào máu.",
        advancedAnalysis: "Axit HCl trong dạ dày vừa tạo môi trường pH thấp ($pH \\approx 2$) để hoạt hóa enzim pepsinogen thành pepsin, vừa tiêu diệt phần lớn vi khuẩn theo thức ăn đi vào.",
        quickCheck: {
          question: "Cơ quan nào đóng vai trò chủ yếu trong việc hấp thụ các chất dinh dưỡng vào máu và bạch huyết?",
          options: ["Ruột non", "Dạ dày", "Thực quản", "Ruột già"],
          answerIndex: 0,
          explain: "Ruột non dài, có nhiều nếp gấp và hàng triệu lông ruột giúp hấp thụ hầu hết chất dinh dưỡng."
        }
      },
      {
        id: "s-ch3-b6",
        title: "Bài 6: Trao đổi chất, Năng lượng, Vitamin & Muối khoáng",
        objectives: [
          "Phân biệt trao đổi chất ở cấp độ cơ thể và cấp độ tế bào.",
          "Hiểu rõ hai mặt đối lập nhưng thống nhất của chuyển hóa vật chất và năng lượng: Đồng hóa và Dị hóa.",
          "Nắm được vai trò của Vitamin, Muối khoáng và nguyên tắc lập khẩu phần ăn hợp lí (đơn vị kcal)."
        ],
        coreKnowledge: [
          "<strong>Trao đổi chất:</strong> Ở cấp cơ thể là sự lấy $\\text{O}_2$, thức ăn, nước và thải $\\text{CO}_2$, phân, nước tiểu. Ở cấp tế bào là trao đổi chất giữa tế bào với môi trường trong (máu, nước mô).",
          "<strong>Đồng hóa & Dị hóa:</strong> <em>Đồng hóa</em> là tổng hợp các chất đặc trưng của tế bào và tích lũy năng lượng. <em>Dị hóa</em> là phân giải các chất hữu cơ giải phóng năng lượng cho mọi hoạt động sống và tỏa nhiệt.",
          "<strong>Vitamin & Muối khoáng:</strong> Không sinh năng lượng nhưng không thể thiếu (Vitamin A tốt cho mắt, Vitamin D giúp hấp thụ Canxi tạo xương, Vitamin C tăng đề kháng; Sắt tạo hồng cầu, Iốt tạo hoocmôn tuyến giáp).",
          "<strong>Khẩu phần ăn hợp lí:</strong> Đáp ứng đủ nhu cầu năng lượng ($\\text{kcal/ngày}$) theo lứa tuổi, giới tính, mức độ lao động và cân đối tỉ lệ Đạm – Đường bột – Béo – Rau quả."
        ],
        svgDiagram: `<svg viewBox="0 0 380 95" width="360" height="90" xmlns="http://www.w3.org/2000/svg">
          <rect x="20" y="20" width="145" height="58" rx="10" fill="#dcfce7" stroke="#16a34a" stroke-width="2"/>
          <text x="92" y="42" text-anchor="middle" font-size="11" font-weight="bold" fill="#166534">ĐỒNG HÓA</text>
          <text x="92" y="60" text-anchor="middle" font-size="10" fill="#15803d">Tổng hợp chất + Tích năng lượng</text>
          <path d="M170 40 L210 40" stroke="#0d9488" stroke-width="2"/><polygon points="210,40 203,36 203,44" fill="#0d9488"/>
          <path d="M210 60 L170 60" stroke="#dc2626" stroke-width="2"/><polygon points="170,60 177,56 177,64" fill="#dc2626"/>
          <rect x="215" y="20" width="145" height="58" rx="10" fill="#fee2e2" stroke="#dc2626" stroke-width="2"/>
          <text x="287" y="42" text-anchor="middle" font-size="11" font-weight="bold" fill="#991b1b">DỊ HÓA</text>
          <text x="287" y="60" text-anchor="middle" font-size="10" fill="#b91c1c">Phân giải chất + Giải phóng kcal</text>
        </svg>`,
        formulas: [
          "<strong>Giá trị năng lượng sinh học:</strong> $1\\text{ g}$ Gluxit $\\approx 4{,}3\\text{ kcal}$; $1\\text{ g}$ Prôtêin $\\approx 4{,}1\\text{ kcal}$; $1\\text{ g}$ Lipit $\\approx 9{,}3\\text{ kcal}$.",
          "<strong>Nhu cầu học sinh lớp 8 (13–14 tuổi):</strong> Trung bình khoảng $2200 - 2500\\text{ kcal/ngày}$ tùy giới tính và mức độ vận động."
        ],
        realLife: "Thiếu Iốt dễ gây bệnh bướu cổ và chậm phát triển trí tuệ; sử dụng muối Iốt đúng cách (nêm khi thức ăn gần chín) giúp giữ trọn Iốt.",
        safetyNote: "Không nhịn ăn giảm cân cực đoan hoặc lạm dụng thực phẩm chức năng; nhu cầu dinh dưỡng đặc biệt cần tham khảo bác sĩ hoặc chuyên gia dinh dưỡng.",
        simpleExplain: "Đồng hóa giống như tích tiền vào tài khoản (xây dựng tế bào, dự trữ năng lượng), còn Dị hóa giống như rút tiền ra tiêu dùng để chạy nhảy, suy nghĩ và giữ ấm cơ thể.",
        advancedAnalysis: "Ở tuổi dậy thì (lớp 8), quá trình đồng hóa diễn ra mạnh hơn dị hóa nên cơ thể tăng trưởng nhanh về chiều cao và cân nặng.",
        quickCheck: {
          question: "Quá trình nào phân giải các chất hữu cơ trong tế bào để giải phóng năng lượng cho cơ thể hoạt động?",
          options: ["Dị hóa", "Đồng hóa", "Khuếch tán", "Thực bào"],
          answerIndex: 0,
          explain: "Dị hóa là quá trình phân giải các chất tích lũy trong tế bào thành chất đơn giản và giải phóng năng lượng (ATP, nhiệt)."
        }
      }
    ]
  },
  {
    id: "s-ch4",
    week: "Tuần 21 – 25",
    title: "Chương 4: Bài tiết & Da",
    topicKey: "bai-tiet-da",
    description: "Cấu tạo hệ bài tiết nước tiểu, cơ chế lọc máu tạo nước tiểu ở thận; cấu tạo và chức năng của da trong bảo vệ và điều hòa thân nhiệt.",
    lessons: [
      {
        id: "s-ch4-b7",
        title: "Bài 7: Bài tiết nước tiểu – Cấu tạo thận & Quá trình tạo nước tiểu",
        objectives: [
          "Nêu được các cơ quan của hệ bài tiết nước tiểu: hai quả thận, ống dẫn nước tiểu, bóng đái (bàng quang), ống đái.",
          "Hiểu cấu tạo đơn vị chức năng của thận (nephron) và 3 giai đoạn tạo nước tiểu.",
          "Biết các thói quen bảo vệ thận, phòng chống sỏi thận và viêm đường tiết niệu."
        ],
        coreKnowledge: [
          "<strong>Vai trò bài tiết:</strong> Loại bỏ các chất cặn bã (urê, axit uric, chất độc) và lượng nước, muối khoáng dư thừa để giữ ổn định môi trường trong cơ thể.",
          "<strong>Hệ bài tiết nước tiểu:</strong> Gồm 2 quả thận (mỗi thận có khoảng 1 triệu đơn vị chức năng gồm cầu thận, nang cầu thận và ống thận), ống dẫn nước tiểu, bóng đái và ống đái.",
          "<strong>3 quá trình tạo nước tiểu:</strong> (1) <em>Lọc máu</em> ở cầu thận tạo nước tiểu đầu; (2) <em>Hấp thụ lại</em> các chất cần thiết (nước, glucôzơ, axit amin, ion) ở ống thận; (3) <em>Bài tiết tiếp</em> chất cặn bã, chất thuốc thừa ở ống thận tạo nước tiểu chính thức."
        ],
        svgDiagram: `<svg viewBox="0 0 380 95" width="360" height="90" xmlns="http://www.w3.org/2000/svg">
          <rect x="15" y="25" width="100" height="46" rx="10" fill="#fee2e2" stroke="#dc2626" stroke-width="2"/>
          <text x="65" y="45" text-anchor="middle" font-size="10" font-weight="bold" fill="#991b1b">1. Lọc máu</text>
          <text x="65" y="60" text-anchor="middle" font-size="9" fill="#b91c1c">(Cầu thận → Nước tiểu đầu)</text>
          <path d="M118 48 L136 48" stroke="#16a34a" stroke-width="2"/>
          <rect x="138" y="25" width="106" height="46" rx="10" fill="#dcfce7" stroke="#16a34a" stroke-width="2"/>
          <text x="191" y="45" text-anchor="middle" font-size="10" font-weight="bold" fill="#166534">2. Hấp thụ lại</text>
          <text x="191" y="60" text-anchor="middle" font-size="9" fill="#15803d">(Ống thận giữ lại chất tốt)</text>
          <path d="M247 48 L265 48" stroke="#0d9488" stroke-width="2"/>
          <rect x="267" y="25" width="100" height="46" rx="10" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>
          <text x="317" y="45" text-anchor="middle" font-size="10" font-weight="bold" fill="#92400e">3. Bài tiết tiếp</text>
          <text x="317" y="60" text-anchor="middle" font-size="9" fill="#b45309">(Tạo nước tiểu chính thức)</text>
        </svg>`,
        formulas: [
          "<strong>Thống kê sinh lí thận:</strong> Mỗi ngày thận lọc khoảng $160 - 180\\text{ lít}$ nước tiểu đầu nhưng nhờ ống thận hấp thụ lại gần $99\\%$, lượng nước tiểu chính thức thải ra chỉ khoảng $1{,}2 - 1{,}5\\text{ lít/ngày}$."
        ],
        realLife: "Uống đủ nước mỗi ngày (khoảng $1{,}5 - 2\\text{ lít}$) và không nhịn tiểu giúp các tinh thể khoáng chất không bị lắng đọng tạo sỏi thận.",
        safetyNote: "Không tự ý dùng thuốc giảm đau, kháng sinh kéo dài vì dễ gây hại thận; khi tiểu buốt hoặc đau thắt lưng kéo dài cần đi khám.",
        simpleExplain: "Thận giống như chiếc máy lọc nước thông minh: bước 1 lọc toàn bộ nước thừa và chất bẩn ra; bước 2 nhặt lại đường và nước sạch trả về máu; bước 3 tống nốt chất thải ra ngoài.",
        advancedAnalysis: "Màng lọc ở cầu thận chỉ cho các phân tử nhỏ đi qua và giữ lại tế bào máu cùng prôtêin huyết tương có kích thước lớn.",
        quickCheck: {
          question: "Trong quá trình tạo nước tiểu, sự hấp thụ lại các chất dinh dưỡng (glucôzơ, axit amin) và phần lớn nước diễn ra ở đâu?",
          options: ["Ống thận", "Cầu thận", "Bóng đái", "Ống dẫn nước tiểu"],
          answerIndex: 0,
          explain: "Nước tiểu đầu sau khi lọc ở cầu thận đi qua ống thận sẽ được tái hấp thụ lại các chất cần thiết và gần hết lượng nước."
        }
      },
      {
        id: "s-ch4-b8",
        title: "Bài 8: Da & Điều hòa thân nhiệt",
        objectives: [
          "Mô tả được cấu tạo 3 lớp của da: biểu bì, lớp bì và lớp mỡ dưới da.",
          "Giải thích được vai trò của da trong bảo vệ, tiếp nhận kích thích, bài tiết mồ hôi và điều hòa thân nhiệt.",
          "Biết cách vệ sinh da và xử lí đúng khi trời quá nóng hoặc quá lạnh."
        ],
        coreKnowledge: [
          "<strong>Cấu tạo 3 lớp của da:</strong> (1) <em>Lớp biểu bì</em> (tầng sừng ngoài cùng bảo vệ + tầng tế bào sống chứa sắc tố melanin); (2) <em>Lớp bì</em> (chứa thụ quan, tuyến mồ hôi, tuyến nhờn, bao lông, mạch máu); (3) <em>Lớp mỡ dưới da</em> (cách nhiệt, dự trữ năng lượng).",
          "<strong>Điều hòa thân nhiệt ($37^\\circ\\text{C}$):</strong> Khi <em>trời nóng</em>: mạch máu dưới da dãn ra, tuyến mồ hôi tiết nhiều mồ hôi bay hơi giúp tỏa nhiệt. Khi <em>trời lạnh</em>: mạch máu dưới da co lại giữ nhiệt, cơ chân lông co (nổi da gà), cơ vân run sinh nhiệt."
        ],
        svgDiagram: `<svg viewBox="0 0 380 95" width="360" height="90" xmlns="http://www.w3.org/2000/svg">
          <rect x="20" y="12" width="165" height="22" fill="#fde68a" stroke="#d97706" stroke-width="1.5"/>
          <text x="102" y="27" text-anchor="middle" font-size="10" font-weight="bold" fill="#92400e">1. Lớp biểu bì (Tầng sừng + TB sống)</text>
          <rect x="20" y="34" width="165" height="28" fill="#fecdd3" stroke="#e11d48" stroke-width="1.5"/>
          <text x="102" y="52" text-anchor="middle" font-size="10" font-weight="bold" fill="#9f1239">2. Lớp bì (Mồ hôi, Mạch máu, Thụ quan)</text>
          <rect x="20" y="62" width="165" height="22" fill="#fef08a" stroke="#ca8a04" stroke-width="1.5"/>
          <text x="102" y="77" text-anchor="middle" font-size="10" font-weight="bold" fill="#854d0e">3. Lớp mỡ dưới da (Cách nhiệt)</text>
          <rect x="205" y="18" width="155" height="28" rx="6" fill="#fee2e2" stroke="#dc2626" stroke-width="1.5"/>
          <text x="282" y="36" text-anchor="middle" font-size="10" font-weight="bold" fill="#991b1b">Nóng: Dãn mạch + Tiết mồ hôi</text>
          <rect x="205" y="52" width="155" height="28" rx="6" fill="#dbeafe" stroke="#2563eb" stroke-width="1.5"/>
          <text x="282" y="70" text-anchor="middle" font-size="10" font-weight="bold" fill="#1e40af">Lạnh: Co mạch + Run sinh nhiệt</text>
        </svg>`,
        formulas: [
          "<strong>Thân nhiệt chuẩn:</strong> Cơ thể người khỏe mạnh luôn giữ ổn định quanh mức $37^\\circ\\text{C}$ nhờ cân bằng giữa quá trình <em>sinh nhiệt</em> (dị hóa) và <em>tỏa nhiệt</em> (qua da, hơi thở)."
        ],
        realLife: "Tuổi dậy thì tuyến nhờn hoạt động mạnh dễ gây mụn trứng cá; cần rửa mặt sạch dịu nhẹ, không tự ý nặn mụn bằng tay bẩn.",
        safetyNote: "Tránh hoạt động lâu dưới nắng gắt để phòng say nắng; nếu bị bỏng nhẹ chỉ ngâm/xả nước mát sạch, không bôi kem đánh răng hay nước mắm.",
        simpleExplain: "Da giống như chiếc áo khoác thông minh có điều hòa nhiệt độ: trời nóng thì mở lỗ chân lông đổ mồ hôi làm mát, trời lạnh thì khép mạch máu và có lớp mỡ giữ ấm.",
        advancedAnalysis: "Sắc tố melanin ở tầng tế bào sống của lớp biểu bì hấp thụ tia tử ngoại (UV) từ ánh nắng mặt trời, giúp bảo vệ ADN của tế bào da khỏi tổn thương.",
        quickCheck: {
          question: "Khi trời quá nóng, cơ thể phản ứng như thế nào để tăng cường tỏa nhiệt qua da?",
          options: ["Dãn mạch máu dưới da và tăng tiết mồ hôi", "Co mạch máu dưới da và run cơ", "Giảm tiết mồ hôi hoàn toàn", "Đóng toàn bộ lỗ chân lông"],
          answerIndex: 0,
          explain: "Dãn mạch đưa nhiều máu nóng ra gần bề mặt da, kết hợp bay hơi mồ hôi giúp hạ nhiệt nhanh."
        }
      }
    ]
  },
  {
    id: "s-ch5",
    week: "Tuần 26 – 35",
    title: "Chương 5: Thần kinh, Giác quan, Nội tiết & Sinh sản",
    topicKey: "than-kinh-noi-tiet-sinh-san",
    description: "Nơron, cung phản xạ, tủy sống và bộ não; cơ quan phân tích thị giác – thính giác; tuyến nội tiết, hoocmôn và sức khỏe sinh sản tuổi vị thành niên.",
    lessons: [
      {
        id: "s-ch5-b9",
        title: "Bài 9: Hệ thần kinh, Phản xạ & Các giác quan (Mắt, Tai)",
        objectives: [
          "Mô tả được cấu tạo nơron và 5 thành phần của một cung phản xạ.",
          "Phân biệt phản xạ không điều kiện (bẩm sinh) và phản xạ có điều kiện (học tập, rèn luyện).",
          "Hiểu cấu tạo cơ bản của mắt, tai và cách phòng chống tật cận thị học đường."
        ],
        coreKnowledge: [
          "<strong>Nơron (tế bào thần kinh):</strong> Gồm thân, sợi nhánh và sợi trục (có bao miêlin); có 2 chức năng cơ bản là <em>cảm ứng</em> và <em>dẫn truyền xung thần kinh</em>.",
          "<strong>Cung phản xạ (5 khâu):</strong> Cơ quan thụ cảm → Nơron hướng tâm → Trung ương thần kinh (tủy sống / não bộ) → Nơron li tâm → Cơ quan phản ứng.",
          "<strong>Bộ não & Tủy sống:</strong> Tủy sống điều khiển các phản xạ không điều kiện; Đại não (gồm vỏ chất xám nhiều nếp gấp và chất trắng) là trung khu của các hoạt động có ý thức, tư duy, ngôn ngữ.",
          "<strong>Thị giác & Thính giác:</strong> Ảnh của vật hiện trên <em>màng lưới</em> (võng mạc) của mắt; tật <em>cận thị</em> do cầu mắt dài hoặc thể thủy tinh quá phồng (cần đeo kính phân kì / kính lõm). Tai tiếp nhận sóng âm qua màng nhĩ → chuỗi xương tai → cơ quan Coocti ở ốc tai."
        ],
        svgDiagram: `<svg viewBox="0 0 380 90" width="360" height="86" xmlns="http://www.w3.org/2000/svg">
          <rect x="8" y="25" width="70" height="40" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>
          <text x="43" y="48" text-anchor="middle" font-size="9" font-weight="bold" fill="#92400e">Thụ quan</text>
          <path d="M80 45 L100 45" stroke="#16a34a" stroke-width="2"/><polygon points="100,45 94,41 94,49" fill="#16a34a"/>
          <rect x="102" y="25" width="66" height="40" rx="8" fill="#dcfce7" stroke="#16a34a" stroke-width="2"/>
          <text x="135" y="48" text-anchor="middle" font-size="9" font-weight="bold" fill="#166534">Hướng tâm</text>
          <path d="M170 45 L190 45" stroke="#dc2626" stroke-width="2"/>
          <rect x="192" y="20" width="68" height="50" rx="8" fill="#fee2e2" stroke="#dc2626" stroke-width="2"/>
          <text x="226" y="48" text-anchor="middle" font-size="9" font-weight="bold" fill="#991b1b">Trung ương</text>
          <path d="M262 45 L282 45" stroke="#2563eb" stroke-width="2"/>
          <rect x="284" y="25" width="88" height="40" rx="8" fill="#dbeafe" stroke="#2563eb" stroke-width="2"/>
          <text x="328" y="48" text-anchor="middle" font-size="9" font-weight="bold" fill="#1e40af">Li tâm → Phản ứng</text>
        </svg>`,
        formulas: [
          "<strong>Khắc phục tật khúc xạ:</strong> Cận thị (ảnh hiện trước màng lưới) → đeo <em>kính mặt lõm (phân kì)</em>; Viễn thị (ảnh hiện sau màng lưới) → đeo <em>kính mặt lồi (hội tụ)</em>."
        ],
        realLife: "Ngồi học nơi đủ ánh sáng, giữ khoảng cách từ mắt đến sách 30–35 cm và áp dụng quy tắc 20-20-20 khi dùng màn hình giúp phòng chống cận thị học đường.",
        safetyNote: "Không nghe tai nghe âm lượng quá lớn kéo dài để bảo vệ tế bào thính giác ở ốc tai; kiểm tra thị lực định kỳ tại cơ sở nhãn khoa.",
        simpleExplain: "Khi tay chạm vào cốc nước nóng, dây thần kinh truyền tin 'Nóng quá!' về tủy sống, và tủy sống lập tức gửi lệnh qua dây thần kinh ra cơ tay rụt lại trước khi bạn kịp suy nghĩ.",
        advancedAnalysis: "Vỏ đại não người có nhiều khe và rãnh giúp tăng diện tích bề mặt chất xám lên rất lớn trong một hộp sọ gọn gàng, tạo điều kiện cho tư duy trừu tượng và ngôn ngữ phát triển.",
        quickCheck: {
          question: "Người bị cận thị cần đeo loại kính nào để đưa ảnh của vật ở xa về đúng trên màng lưới?",
          options: ["Kính mặt lõm (kính phân kì)", "Kính mặt lồi (kính hội tụ)", "Kính phẳng không độ", "Kính râm"],
          answerIndex: 0,
          explain: "Cận thị làm ảnh hội tụ trước màng lưới nên cần kính phân kì (mặt lõm) để đẩy ảnh lùi đúng về màng lưới."
        }
      },
      {
        id: "s-ch5-b10",
        title: "Bài 10: Nội tiết, Sinh sản & Sức khỏe vị thành niên",
        objectives: [
          "Nắm được đặc điểm tuyến nội tiết, hoocmôn và chức năng của tuyến yên, tuyến giáp, tuyến tụy.",
          "Hiểu cơ chế điều hòa lượng đường huyết nhờ hoocmôn Insulin và Glucagon của đảo tụy.",
          "Có kiến thức đúng đắn về cơ quan sinh sản, tuổi dậy thì và kỹ năng chăm sóc sức khỏe sinh sản vị thành niên."
        ],
        coreKnowledge: [
          "<strong>Tuyến nội tiết:</strong> Không có ống dẫn, tiết <strong>hoocmôn</strong> đổ trực tiếp vào máu; tác động với lượng rất nhỏ nhưng hiệu quả cao và có tính đặc hiệu.",
          "<strong>Các tuyến chính:</strong> <em>Tuyến yên</em> (nằm ở nền sọ, tiết hoocmôn tăng trưởng GH và điều khiển nhiều tuyến khác); <em>Tuyến giáp</em> (tiết tirôxin chứa Iốt điều hòa trao đổi chất); <em>Tuyến tụy</em> (vừa ngoại tiết dịch tiêu hóa, vừa nội tiết <strong>Insulin</strong> làm giảm đường huyết và <strong>Glucagon</strong> làm tăng đường huyết).",
          "<strong>Sinh sản & Tuổi dậy thì:</strong> Tinh hoàn sản sinh tinh trùng và testostêrôn; Buồng trứng sản sinh trứng và ơstrôgen. Tuổi dậy thì có sự phát triển mạnh về thể chất, tâm sinh lí và khả năng sinh sản.",
          "<strong>Kỹ năng sống khỏe mạnh:</strong> Giữ vệ sinh cơ quan sinh dục sạch sẽ, hiểu biết đúng để phòng tránh xâm hại, không mang thai ở tuổi vị thành niên và phòng chống bệnh lây truyền qua đường tình dục."
        ],
        svgDiagram: `<svg viewBox="0 0 380 95" width="360" height="90" xmlns="http://www.w3.org/2000/svg">
          <rect x="18" y="20" width="160" height="55" rx="10" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>
          <text x="98" y="42" text-anchor="middle" font-size="11" font-weight="bold" fill="#92400e">Đường huyết TĂNG</text>
          <text x="98" y="60" text-anchor="middle" font-size="10" fill="#b45309">Đảo tụy tiết INSULIN → Hạ xuống</text>
          <rect x="202" y="20" width="160" height="55" rx="10" fill="#dcfce7" stroke="#16a34a" stroke-width="2"/>
          <text x="282" y="42" text-anchor="middle" font-size="11" font-weight="bold" fill="#166534">Đường huyết GIẢM</text>
          <text x="282" y="60" text-anchor="middle" font-size="10" fill="#15803d">Đảo tụy tiết GLUCAGON → Tăng lên</text>
        </svg>`,
        formulas: [
          "<strong>Điều hòa đường huyết ổn định (~0,12%):</strong> Sau ăn đường tăng → Insulin chuyển glucôzơ thành glicôgen dự trữ ở gan/cơ; Khi đói đường giảm → Glucagon phân giải glicôgen thành glucôzơ."
        ],
        realLife: "Ăn quá nhiều đồ ngọt và ít vận động kéo dài làm tuyến tụy phải làm việc quá tải, tăng nguy cơ rối loạn đường huyết (đái tháo đường).",
        safetyNote: "Khi có thắc mắc về thay đổi cơ thể tuổi dậy thì hoặc dấu hiệu bất thường, hãy trao đổi với cha mẹ, thầy cô hoặc bác sĩ chuyên khoa.",
        simpleExplain: "Hoocmôn giống như những 'bức thư hóa học' chạy trong dòng máu để báo cho các cơ quan biết khi nào cần lớn nhanh, khi nào cần cất bớt đường vào kho gan.",
        advancedAnalysis: "Hệ thần kinh và hệ nội tiết phối hợp chặt chẽ tạo thành cơ chế điều hòa thần kinh – thể dịch giúp cơ thể thích nghi liên tục với môi trường.",
        quickCheck: {
          question: "Hoocmôn nào do tuyến tụy tiết ra có tác dụng làm giảm lượng đường trong máu khi đường huyết tăng cao?",
          options: ["Insulin", "Glucagon", "Tirôxin", "Ađrênalin"],
          answerIndex: 0,
          explain: "Tế bào beta đảo tụy tiết Insulin giúp đưa glucôzơ vào tế bào và chuyển thành glicôgen dự trữ, làm giảm đường huyết."
        }
      }
    ]
  },
  {
    id: "s-ch6",
    week: "Tuần 28 – 35",
    title: "Chương 6: Sinh vật và Môi trường (KHTN 8 KNTT)",
    topicKey: "sinh-thai",
    description: "Môi trường và các nhân tố sinh thái, Quần thể, Quần xã, Hệ sinh thái, Chuỗi & Lưới thức ăn và Bảo vệ đa dạng sinh học.",
    lessons: [
      {
        id: "s-ch6-b1",
        title: "Bài 11: Môi trường, Nhân tố sinh thái & Quần thể – Quần xã sinh vật",
        objectives: [
          "Phân biệt được 4 loại môi trường sống và hai nhóm nhân tố sinh thái (vô sinh, hữu sinh).",
          "Phân biệt được quần thể sinh vật (cùng loài) và quần xã sinh vật (nhiều loài cùng chung sống)."
        ],
        coreKnowledge: [
          "<strong>4 môi trường sống chủ yếu:</strong> Môi trường đất, môi trường nước, môi trường trên cạn và môi trường sinh vật (kí sinh/cộng sinh).",
          "<strong>Nhân tố sinh thái:</strong> Nhóm vô sinh (ánh sáng, nhiệt độ, độ ẩm, đất, gió) và nhóm hữu sinh (các sinh vật khác và con người).",
          "<strong>Quần thể sinh vật:</strong> Tập hợp các cá thể <strong>cùng loài</strong>, cùng sống trong một không gian xác định, vào một thời điểm nhất định và có khả năng sinh sản tạo thế hệ mới.",
          "<strong>Quần xã sinh vật:</strong> Tập hợp nhiều quần thể sinh vật thuộc các loài khác nhau cùng sống trong một không gian xác định và có mối quan hệ gắn bó với nhau."
        ],
        realLife: "Rừng ngập mặn Cần Giờ hay Vườn quốc gia Cúc Phương là những quần xã sinh vật phong phú gồm cây rừng, chim, cá, côn trùng cùng chung sống.",
        simpleExplain: "Quần thể là tập hợp một loài (ví dụ đàn cá chép trong ao), còn Quần xã là cả 'xóm' nhiều loài khác nhau cùng sống chung trong ao đó (cá chép, rong, bèo, ốc, ếch).",
        advancedAnalysis: "Giới hạn sinh thái là khoảng giá trị của một nhân tố sinh thái mà trong đó sinh vật có thể tồn tại và phát triển ổn định; ngoài giới hạn này sinh vật sẽ yếu dần hoặc chết.",
        quickCheck: {
          question: "Tập hợp nào sau đây là một <strong>quần thể sinh vật</strong>?",
          options: [
            "Các cây thông mọc tập trung trên một đồi thông ở Đà Lạt",
            "Các loài cá đang bơi trong một cái ao tự nhiên",
            "Các loài cây và động vật trong rừng nhiệt đới",
            "Những con gà bán trong lồng ở chợ"
          ],
          answerIndex: 0,
          explain: "Quần thể gồm các cá thể cùng loài (cây thông) cùng sống trong một không gian tự nhiên xác định và có khả năng sinh sản."
        }
      },
      {
        id: "s-ch6-b2",
        title: "Bài 12: Hệ sinh thái, Chuỗi thức ăn & Bảo vệ đa dạng sinh học",
        objectives: [
          "Nắm được thành phần cấu trúc của một hệ sinh thái hoàn chỉnh (vô sinh + hữu sinh).",
          "Viết và phân tích được chuỗi thức ăn, lưới thức ăn; nêu biện pháp bảo vệ đa dạng sinh học và cân bằng tự nhiên."
        ],
        coreKnowledge: [
          "<strong>Hệ sinh thái</strong> gồm quần xã sinh vật và sinh cảnh (môi trường vô sinh) tác động qua lại tạo thành một hệ thống hoàn chỉnh.",
          "<strong>3 nhóm sinh vật trong hệ sinh thái:</strong> Sinh vật sản xuất (thực vật quang hợp), Sinh vật tiêu thụ (động vật ăn thực vật/ăn thịt) và Sinh vật phân giải (vi khuẩn, nấm phân hủy xác bã).",
          "<strong>Chuỗi thức ăn:</strong> Một dãy nhiều loài sinh vật có quan hệ dinh dưỡng với nhau (bắt đầu từ sinh vật sản xuất, ví dụ: Cỏ → Châu chấu → Ếch → Rắn → Đại bàng).",
          "<strong>Cân bằng tự nhiên & Bảo vệ đa dạng sinh học:</strong> Không săn bắt động vật hoang dã, chống chặt phá rừng, giảm ô nhiễm để giữ cân bằng lưới thức ăn."
        ],
        realLife: "Nuôi thiên địch (như ong mắt đỏ, bọ rùa) diệt sâu hại lúa giúp bảo vệ mùa màng mà không gây ô nhiễm thuốc trừ sâu.",
        simpleExplain: "Trong tự nhiên không có rác thải: cây xanh tạo thức ăn (sản xuất) → động vật ăn nhau tạo thành chuỗi → vi khuẩn, nấm dọn dẹp xác chết trả lại chất khoáng cho đất (phân giải).",
        advancedAnalysis: "Nhiều chuỗi thức ăn có mắt xích chung tạo thành lưới thức ăn; quần xã càng đa dạng loài thì lưới thức ăn càng phức tạp và hệ sinh thái càng ổn định.",
        quickCheck: {
          question: "Trong chuỗi thức ăn: <em>Lúa → Chuột → Rắn → Diều hâu</em>, sinh vật nào đóng vai trò là <strong>sinh vật sản xuất</strong>?",
          options: ["Lúa", "Chuột", "Rắn", "Diều hâu"],
          answerIndex: 0,
          explain: "Thực vật (Lúa) có khả năng quang hợp tổng hợp chất hữu cơ từ chất vô cơ là sinh vật sản xuất."
        }
      }
    ]
  }
];
