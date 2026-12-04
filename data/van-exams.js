window.VAN8_DATA = window.VAN8_DATA || {};

window.VAN8_DATA.exams = {
  coreExams: [
    {
      id: "van-15p",
      title: "Kiểm tra 15 phút – Đọc hiểu & Tiếng Việt (Truyện hiện đại)",
      mode: "15p",
      durationMin: 15,
      level: "Trung bình",
      description: "Đề kiểm tra nhanh 15 phút gồm trắc nghiệm đọc hiểu, từ tượng hình/tượng thanh và biện pháp tu từ.",
      questions: [
        {
          id: "v15-1", type: "mcq", topicKey: "doc-hieu", points: 2,
          question: "Tiểu thuyết lịch sử <em>Lá cờ thêu sáu chữ vàng</em> (Nguyễn Huy Tưởng) kể về nhân vật anh hùng thiếu niên nào?",
          options: [
            "Trần Quốc Toản (Hoài Văn Hầu)",
            "Lý Thường Kiệt",
            "Ngô Quyền",
            "Đinh Bộ Lĩnh"
          ],
          answer: 0,
          solution: "Tác phẩm khắc họa hình tượng Hoài Văn Hầu Trần Quốc Toản với khát vọng đánh giặc Nguyên – Mông cứu nước."
        },
        {
          id: "v15-2", type: "mcq", topicKey: "doc-hieu", points: 2,
          question: "Trong truyện ngắn <em>Chiếc lá cuối cùng</em> (O. Hen-ri), điều gì đã giúp Giôn-xi vượt qua cơn tuyệt vọng và hồi sinh nghị lực sống?",
          options: [
            "Chiếc lá thường xuân cuối cùng không rụng sau đêm mưa tuyết (bức vẽ thầm lặng của cụ Bơ-men)",
            "Một bức thư chúc mừng từ quê nhà",
            "Lời khuyên bỏ nghề vẽ của bác sĩ",
            "Ánh nắng chói chang của mùa hè"
          ],
          answer: 0,
          solution: "Chiếc lá cuối cùng do cụ Bơ-men vẽ trong đêm mưa tuyết đã thắp lại niềm tin sống cho Giôn-xi."
        },
        {
          id: "v15-3", type: "mcq", topicKey: "tieng-viet", points: 2,
          question: "Từ nào dưới đây là <strong>từ tượng hình</strong>?",
          options: ["xộc xệch", "ào ào", "tí tách", "khúc khích"],
          answer: 0,
          solution: "'xộc xệch' gợi tả hình dáng lộn xộn, không ngay ngắn; các từ kia là từ tượng thanh."
        },
        {
          id: "v15-4", type: "mcq", topicKey: "tieng-viet", points: 2,
          question: "Câu <em>'Bác đã đi rồi sao, Bác ơi!'</em> (Tố Hữu) sử dụng biện pháp tu từ nào?",
          options: ["Nói giảm nói tránh", "Nói quá", "Chơi chữ", "Liệt kê"],
          answer: 0,
          solution: "Dùng từ 'đi' thay cho 'mất/qua đời' nhằm giảm bớt nỗi đau thương."
        },
        {
          id: "v15-5", type: "fill", topicKey: "tieng-viet", points: 2,
          question: "Điền từ loại thích hợp: Từ 'nhé' ở cuối câu <em>'Bạn nhớ giữ gìn sức khỏe nhé!'</em> gọi là ____.",
          accepts: ["tình thái từ"],
          solution: "Tình thái từ."
        }
      ]
    },
    {
      id: "van-45p",
      title: "Kiểm tra 45 phút – Đọc hiểu Thơ, Tiếng Việt & Viết đoạn văn",
      mode: "45p",
      durationMin: 45,
      level: "Trung bình - Khá",
      description: "Đề kiểm tra 1 tiết kết hợp trắc nghiệm, điền khuyết và viết đoạn văn cảm thụ ngắn.",
      questions: [
        {
          id: "v45-1", type: "mcq", topicKey: "doc-hieu", points: 1.5,
          question: "Hai bài thơ <em>Thu điếu</em> (Nguyễn Khuyến) và <em>Qua Đèo Ngang</em> (Bà Huyện Thanh Quan) cùng viết theo thể thơ nào?",
          options: ["Thất ngôn bát cú Đường luật", "Lục bát", "Thơ tự do", "Ngũ ngôn"],
          answer: 0,
          solution: "Cả hai đều viết theo thể thất ngôn bát cú Đường luật (8 câu, mỗi câu 7 chữ)."
        },
        {
          id: "v45-2", type: "mcq", topicKey: "doc-hieu", points: 1.5,
          question: "Trong bài thơ <em>Nắng mới</em> (Lưu Trọng Lư), hình ảnh nào gắn liền với kí ức đẹp đẽ về người mẹ?",
          options: ["Màu áo đỏ phơi trước giậu và nét cười đen nhánh sau tay áo", "Cánh buồm trắng ngoài khơi", "Ông đồ già ngồi viết chữ trên phố", "Ngọn núi cao phủ đầy tuyết"],
          answer: 0,
          solution: "Kí ức về mẹ hiện lên ấm áp qua sắc 'áo đỏ' và 'nét cười đen nhánh sau tay áo' mỗi khi nắng mới reo ngoài nội."
        },
        {
          id: "v45-3", type: "mcq", topicKey: "tieng-viet", points: 1.5,
          question: "Câu nào là câu ghép?",
          options: [
            "Gió thổi mạnh và mưa rơi nặng hạt.",
            "Cơn gió mùa thu thổi nhè nhẹ qua khung cửa sổ.",
            "Em rất thích ngắm biển vào buổi bình minh.",
            "Những hàng cây xanh mướt dọc theo con đường làng."
          ],
          answer: 0,
          solution: "Có 2 cụm C–V không bao chứa nhau: 'Gió / thổi mạnh' và 'mưa / rơi nặng hạt'."
        },
        {
          id: "v45-4", type: "mcq", topicKey: "noi-nghe", points: 1.5,
          question: "Khi tham gia thảo luận nhóm, thái độ nào cần tránh?",
          options: [
            "Ngắt lời bạn và chỉ trích cá nhân khi không đồng tình",
            "Lắng nghe và ghi chép ý chính",
            "Đưa ra dẫn chứng để bảo vệ quan điểm",
            "Tôn trọng ý kiến khác biệt"
          ],
          answer: 0,
          solution: "Phản biện cần văn minh, không ngắt lời hay công kích cá nhân."
        },
        {
          id: "v45-5", type: "essay", topicKey: "viet", points: 4,
          question: "Tự luận (Viết đoạn văn): Viết đoạn văn (6–8 câu) cảm nhận về hình ảnh bếp lửa và tình bà cháu trong khổ thơ <em>'Nhóm bếp lửa ấp iu nồng đượm...'</em> của bài thơ <em>Bếp lửa</em> (Bằng Việt).",
          rubric: [
            "Đảm bảo hình thức đoạn văn 6–8 câu, có câu chủ đề rõ ràng (1 điểm).",
            "Phân tích được điệp từ 'nhóm' và ý nghĩa biểu tượng của bếp lửa gắn với bàn tay tần tảo của bà (2 điểm).",
            "Thể hiện được tình cảm trân trọng, biết ơn sâu sắc của người cháu đối với bà và quê hương (1 điểm)."
          ],
          solution: "Đoạn văn cần làm nổi bật điệp ngữ 'nhóm' kết hợp ẩn dụ (bà không chỉ nhóm lửa sưởi ấm mà còn nhóm dậy niềm yêu thương, kí ức tuổi thơ), qua đó ca ngợi tình bà cháu thiêng liêng và đức hi sinh thầm lặng của người bà."
        }
      ]
    },
    {
      id: "van-chuong",
      title: "Đề ôn tập Chương 3 & 4 – Nghị luận, Thông tin & Tiếng Việt",
      mode: "chapter",
      durationMin: 30,
      level: "Khá",
      description: "Ôn tập trọng tâm Hịch tướng sĩ, Tinh thần yêu nước của nhân dân ta, Văn bản thông tin và ngữ pháp Tiếng Việt.",
      questions: [
        {
          id: "vc-1", type: "mcq", topicKey: "doc-hieu", points: 2,
          question: "Thể 'Hịch' trong văn học trung đại (như <em>Hịch tướng sĩ</em> của Trần Quốc Tuấn) thường được viết nhằm mục đích gì?",
          options: [
            "Cổ vũ, khích lệ tinh thần chiến đấu và kêu gọi tướng sĩ đoàn kết đánh giặc",
            "Ghi chép nhật ký sinh hoạt hằng ngày",
            "Miêu tả phong cảnh thiên nhiên bốn mùa",
            "Kể lại chuyện cổ tích dân gian"
          ],
          answer: 0,
          solution: "Hịch là thể văn nghị luận cổ do vua chúa, tướng lĩnh dùng để cổ vũ tinh thần, thuyết phục mọi người đứng lên đấu tranh."
        },
        {
          id: "vc-2", type: "mcq", topicKey: "doc-hieu", points: 2,
          question: "Trong văn bản <em>Tinh thần yêu nước của nhân dân ta</em>, Hồ Chí Minh đã chứng minh truyền thống yêu nước của dân tộc bằng những dẫn chứng nào?",
          options: [
            "Từ các vị anh hùng lịch sử (Bà Trưng, Bà Triệu, Trần Hưng Đạo, Lê Lợi, Quang Trung...) đến mọi tầng lớp nhân dân trong kháng chiến",
            "Chỉ kể tên một vài trận đánh ở nước ngoài",
            "Chỉ trích dẫn các câu ca dao về thiên nhiên",
            "So sánh khí hậu giữa các vùng miền"
          ],
          answer: 0,
          solution: "Bác Hồ đưa ra hệ thống dẫn chứng toàn diện theo chiều dài lịch sử và chiều rộng các tầng lớp nhân dân."
        },
        {
          id: "vc-3", type: "mcq", topicKey: "tieng-viet", points: 2,
          question: "Dấu ngoặc kép trong câu <em>'Hắn tự xưng mình là \"nhà thông thái\" nhưng chẳng biết gì'</em> có tác dụng gì?",
          options: ["Đánh dấu từ ngữ được hiểu theo nghĩa mỉa mai", "Đánh dấu lời dẫn trực tiếp", "Đánh dấu tên tác phẩm", "Chú thích năm sinh"],
          answer: 0,
          solution: "Dấu ngoặc kép đánh dấu từ ngữ dùng theo hàm ý mỉa mai, châm biếm."
        },
        {
          id: "vc-4", type: "essay", topicKey: "viet", points: 4,
          question: "Tự luận: Lập dàn ý ngắn gọn cho bài văn nghị luận về chủ đề <em>'Lòng yêu nước của thế hệ trẻ hôm nay'</em>.",
          rubric: [
            "Mở bài: Giới thiệu vấn đề lòng yêu nước của tuổi trẻ (0.75 điểm).",
            "Thân bài: Giải thích lòng yêu nước; Biểu hiện thời bình (học tập, giữ gìn văn hóa, bảo vệ môi trường, ứng xử văn minh); Phê phán thái độ thờ ơ (2.5 điểm).",
            "Kết bài: Khẳng định trách nhiệm và liên hệ bản thân (0.75 điểm)."
          ],
          solution: "Dàn ý chuẩn 3 phần Mở – Thân – Kết, kết hợp dẫn chứng gần gũi với học sinh lớp 8."
        }
      ]
    },
    {
      id: "van-final",
      title: "Đề Ôn Thi Tổng Hợp Hết Môn Ngữ Văn Lớp 8 (90 phút)",
      mode: "final",
      durationMin: 90,
      level: "Tổng hợp chuẩn",
      description: "Đề thi tổng hợp hết môn gồm Đọc hiểu văn bản, Tiếng Việt, Làm văn ngắn (nghị luận/biểu cảm) và Nói & Nghe.",
      questions: [
        {
          id: "vf-1", type: "mcq", topicKey: "doc-hieu", points: 1,
          question: "Trong truyện ngắn <em>Mắt sói</em> (Đa-ni-en Pen-nắc), vì sao sói Lam bị cụt một mắt và phải sống trong vườn thú?",
          options: [
            "Vì dũng cảm chiến đấu bảo vệ em gái Ánh Vàng khỏi bầy người thợ săn ở Bắc Cực",
            "Vì tự ý bỏ đàn đi lạc vào thành phố",
            "Vì bị đồng loại trong bầy đàn đuổi đi",
            "Vì thích sống trong chuồng để có thức ăn sẵn"
          ],
          answer: 0,
          solution: "Sói Lam đã hi sinh mắt và tự do của mình để cứu em gái Ánh Vàng thoát khỏi lưới bẫy thợ săn."
        },
        {
          id: "vf-2", type: "mcq", topicKey: "doc-hieu", points: 1,
          question: "Bài thơ <em>Thu điếu</em> của Nguyễn Khuyến sử dụng cách gieo vần nào tạo ấn tượng thu hẹp dần không gian, phù hợp tâm trạng trầm tư?",
          options: ["Vần 'eo' (trong veo, teo, vèo, bèo)", "Vần 'an'", "Vần 'ương'", "Thơ tự do không vần"],
          answer: 0,
          solution: "Vần 'eo' độc đáo giúp diễn tả sự tĩnh lặng, thanh sơ và chiều sâu cô đơn của cảnh thu."
        },
        {
          id: "vf-3", type: "mcq", topicKey: "tieng-viet", points: 1,
          question: "Từ 'tuy nhiên' dùng ở đầu câu sau để nối với câu trước thuộc phép liên kết nào?",
          options: ["Phép nối", "Phép lặp", "Phép thế", "Phép liên tưởng"],
          answer: 0,
          solution: "Phép nối dùng quan hệ từ hoặc tổ hợp từ chuyển tiếp."
        },
        {
          id: "vf-4", type: "mcq", topicKey: "tieng-viet", points: 1,
          question: "Trong câu <em>'Cô ấy hát hay <strong>đến nỗi</strong> cả hội trường lặng đi'</em>, cặp ý nghĩa giữa hai vế câu ghép là gì?",
          options: ["Nguyên nhân – Kết quả (Mức độ – Hệ quả)", "Tương phản", "Điều kiện – Giả thiết", "Tăng tiến"],
          answer: 0,
          solution: "Quan hệ từ 'đến nỗi' chỉ hệ quả do mức độ cao của vế trước."
        },
        {
          id: "vf-5", type: "mcq", topicKey: "noi-nghe", points: 1,
          question: "Khi kết thúc bài thuyết trình, người nói nên làm gì để thể hiện sự chuyên nghiệp và lịch sự?",
          options: [
            "Tóm tắt ngắn gọn thông điệp chính, cảm ơn người nghe và mời đặt câu hỏi trao đổi",
            "Gấp vở lại và đi thẳng về chỗ không nói gì",
            "Hỏi 'Có ai dám phản đối không?'",
            "Đọc lại toàn bộ mở bài"
          ],
          answer: 0,
          solution: "Tóm tắt thông điệp, cảm ơn và mở phần hỏi đáp thể hiện kỹ năng Nói & Nghe chuẩn mực."
        },
        {
          id: "vf-6", type: "essay", topicKey: "viet", points: 5,
          question: "Tập làm văn (5 điểm): Em hãy viết một bài văn ngắn (khoảng 15–20 câu hoặc dàn ý chi tiết + đoạn mở/kết) trình bày suy nghĩ của em về <strong>trách nhiệm của học sinh trong việc thích ứng với biến đổi khí hậu và bảo vệ môi trường</strong> (liên hệ văn bản thông tin <em>Thích ứng biến đổi khí hậu</em>).",
          rubric: [
            "Mở bài: Dẫn dắt từ hiện tượng biến đổi khí hậu toàn cầu và nêu trách nhiệm của thế hệ trẻ (1 điểm).",
            "Thân bài: Giải thích biểu hiện biến đổi khí hậu; Nêu hậu quả; Đề xuất giải pháp thiết thực của học sinh (tiết kiệm điện nước, trồng cây, giảm rác thải nhựa, tuyên truyền) (3 điểm).",
            "Kết bài: Khẳng định thông điệp hành động xanh và liên hệ bản thân (1 điểm)."
          ],
          solution: "Bài viết cần đảm bảo bố cục 3 phần rõ ràng, kết hợp thông tin khoa học từ văn bản <em>Thích ứng biến đổi khí hậu</em> và liên hệ hành động thiết thực của học sinh lớp 8."
        }
      ]
    }
  ]
};
