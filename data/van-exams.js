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
          question: "Truyện ngắn <em>Tôi đi học</em> của Thanh Tịnh được kể theo ngôi thứ mấy?",
          options: ["Ngôi thứ nhất (nhân vật 'tôi' hồi tưởng lại)", "Ngôi thứ ba", "Ngôi thứ hai", "Kết hợp ngôi thứ hai và ba"],
          answer: 0,
          solution: "Nhân vật 'tôi' trực tiếp kể lại kỷ niệm buổi tựu trường đầu tiên → Ngôi thứ nhất."
        },
        {
          id: "v15-2", type: "mcq", topicKey: "doc-hieu", points: 2,
          question: "Trong đoạn trích <em>Trong lòng mẹ</em>, chi tiết nào thể hiện rõ tình mẫu tử thiêng liêng của bé Hồng?",
          options: [
            "Chạy theo xe kéo, sà vào lòng mẹ và cảm nhận hơi ấm, mùi thơm quen thuộc",
            "Trả lời gay gắt với bà cô rồi bỏ đi chơi",
            "Ngồi khóc một mình ở góc sân",
            "Đi bộ ra ga tàu tìm mẹ"
          ],
          answer: 0,
          solution: "Khoảnh khắc gặp lại mẹ và sà vào lòng mẹ thể hiện tình yêu thương mẹ cháy bỏng của bé Hồng."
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
          question: "Hai bài thơ <em>Vào nhà ngục Quảng Đông cảm tác</em> và <em>Đập đá ở Côn Lôn</em> cùng viết theo thể thơ nào?",
          options: ["Thất ngôn bát cú Đường luật", "Lục bát", "Thơ tự do", "Ngũ ngôn"],
          answer: 0,
          solution: "Cả hai đều viết theo thể thất ngôn bát cú Đường luật."
        },
        {
          id: "v45-2", type: "mcq", topicKey: "doc-hieu", points: 1.5,
          question: "Trong bài thơ <em>Quê hương</em> của Tế Hanh, hình ảnh 'Cánh buồm giương to như mảnh hồn làng' sử dụng biện pháp tu từ gì?",
          options: ["So sánh", "Nói quá", "Chơi chữ", "Nói giảm nói tránh"],
          answer: 0,
          solution: "So sánh cánh buồm với mảnh hồn làng qua từ 'như'."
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
          question: "Tự luận (Viết đoạn văn): Viết đoạn văn (6–8 câu) cảm nhận về vẻ đẹp bức tranh mùa hè và tâm trạng của tác giả trong 6 câu đầu bài thơ <em>Khi con tu hú</em> (Tố Hữu).",
          rubric: [
            "Đảm bảo hình thức đoạn văn 6–8 câu, có câu chủ đề rõ ràng (1 điểm).",
            "Nêu được hình ảnh âm thanh, màu sắc rực rỡ của mùa hè: lúa chiêm chín, trái cây ngọt, tiếng ve, tiếng chim tu hú, cánh diều (2 điểm).",
            "Thấy được tâm hồn yêu thiên nhiên, nhạy cảm và khát vọng tự do của người chiến sĩ (1 điểm)."
          ],
          solution: "Đoạn văn cần làm nổi bật bức tranh mùa hè rộn rã âm thanh (ve ngân, tu hú gọi, sáo diều), rực rỡ sắc màu (lúa vàng, bắp rây vàng, trời xanh) và vị ngọt (trái cây chín), qua đó thể hiện tâm hồn trẻ trung, tha thiết yêu đời và khao khát tự do của Tố Hữu."
        }
      ]
    },
    {
      id: "van-chuong",
      title: "Đề ôn tập Chương 3 & 4 – Nghị luận trung đại & Tiếng Việt",
      mode: "chapter",
      durationMin: 30,
      level: "Khá",
      description: "Ôn tập trọng tâm Chiếu dời đô, Hịch tướng sĩ, Nước Đại Việt ta và ngữ pháp Tiếng Việt.",
      questions: [
        {
          id: "vc-1", type: "mcq", topicKey: "doc-hieu", points: 2,
          question: "Thể 'Chiếu' trong văn học trung đại thường do ai ban hành và nhằm mục đích gì?",
          options: [
            "Do vua ban bố mệnh lệnh hoặc chủ trương lớn xuống thần dân",
            "Do tướng sĩ viết để xin nghỉ phép",
            "Do nhân dân viết để kể chuyện dân gian",
            "Dùng để miêu tả phong cảnh thiên nhiên"
          ],
          answer: 0,
          solution: "Chiếu là thể văn nghị luận cổ do vua dùng để ban bố mệnh lệnh."
        },
        {
          id: "vc-2", type: "mcq", topicKey: "doc-hieu", points: 2,
          question: "Trong <em>Nước Đại Việt ta</em>, yếu tố nào được Nguyễn Trãi đặt lên hàng đầu để khẳng định chủ quyền dân tộc?",
          options: ["Nền văn hiến lâu đời ('Vốn xưng nền văn hiến đã lâu')", "Số lượng quân đội", "Diện tích cung điện", "Sự giàu có về vàng bạc"],
          answer: 0,
          solution: "Nguyễn Trãi khẳng định nền văn hiến lâu đời là nền tảng căn bản nhất của quốc gia."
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
          question: "Nhân vật Lão Hạc trong truyện ngắn cùng tên của Nam Cao chọn cái chết bằng bả chó nhằm mục đích gì?",
          options: [
            "Giữ trọn mảnh vườn cho con trai và không muốn làm phiền, mang nợ hàng xóm",
            "Vì muốn trốn tránh việc làm",
            "Vì giận ông giáo",
            "Vì bị cai lệ bắt"
          ],
          answer: 0,
          solution: "Lão Hạc hy sinh để bảo toàn mảnh vườn cho con và giữ lòng tự trọng."
        },
        {
          id: "vf-2", type: "mcq", topicKey: "doc-hieu", points: 1,
          question: "Bài thơ <em>Ông đồ</em> của Vũ Đình Liên được viết theo thể thơ nào?",
          options: ["Thơ ngũ ngôn (5 chữ)", "Thơ lục bát", "Thất ngôn bát cú", "Thơ 8 chữ"],
          answer: 0,
          solution: "Bài thơ gồm 5 khổ, mỗi khổ 4 dòng 5 chữ (ngũ ngôn)."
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
          question: "Tập làm văn (5 điểm): Em hãy viết một bài văn ngắn (khoảng 15–20 câu hoặc dàn ý chi tiết + đoạn mở/kết) trình bày suy nghĩ của em về <strong>trách nhiệm của học sinh đối với việc bảo vệ môi trường xanh – sạch – đẹp</strong> (liên hệ từ văn bản <em>Thông tin về Ngày Trái Đất năm 2000</em>).",
          rubric: [
            "Mở bài: Dẫn dắt từ vấn đề ô nhiễm / bao bì ni-lông và nêu vấn đề trách nhiệm học sinh (1 điểm).",
            "Thân bài: Giải thích thực trạng; Nêu tác hại của rác thải nhựa; Đề xuất hành động cụ thể của học sinh (giảm ni-lông, trồng cây, giữ vệ sinh lớp học) (3 điểm).",
            "Kết bài: Khẳng định thông điệp và lời hứa hành động của bản thân (1 điểm)."
          ],
          solution: "Bài viết cần đảm bảo bố cục 3 phần rõ ràng, kết hợp dẫn chứng thực tế từ <em>Thông tin về Ngày Trái Đất năm 2000</em> (hạn chế bao bì ni-lông) và liên hệ hành động thiết thực của lứa tuổi học sinh lớp 8."
        }
      ]
    }
  ]
};
