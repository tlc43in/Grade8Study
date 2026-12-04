window.SU8_DATA = window.SU8_DATA || {};

window.SU8_DATA.exams = {
  coreExams: [
    {
      id: "su-15p",
      title: "Kiểm tra 15 phút – Cách mạng tư sản & Cách mạng công nghiệp",
      mode: "15p",
      durationMin: 15,
      level: "Trung bình",
      description: "Đề kiểm tra nhanh 15 phút về Cách mạng tư sản Anh, Bắc Mỹ, Pháp và Cách mạng công nghiệp.",
      questions: [
        {
          id: "u15-1", type: "mcq", topicKey: "the-gioi-can-dai", points: 2,
          question: "Ngày 14/7/1789 gắn liền với sự kiện mở đầu của cuộc cách mạng nào?",
          options: ["Cách mạng tư sản Pháp (phá ngục Ba-xti)", "Cách mạng tư sản Anh", "Chiến tranh giành độc lập Bắc Mỹ", "Công xã Pa-ri"],
          answer: 0,
          solution: "Ngày 14/7/1789, nhân dân Pa-ri tấn công chiếm ngục Ba-xti, mở đầu Cách mạng tư sản Pháp."
        },
        {
          id: "u15-2", type: "mcq", topicKey: "the-gioi-can-dai", points: 2,
          question: "Cách mạng công nghiệp thế kỉ XVIII khởi phát đầu tiên ở quốc gia nào?",
          options: ["Nước Anh", "Nước Pháp", "Nước Nga", "Nước Đức"],
          answer: 0,
          solution: "Anh có đủ điều kiện vốn, nhân công và kĩ thuật nên Cách mạng công nghiệp bắt đầu từ ngành dệt ở Anh."
        },
        {
          id: "u15-3", type: "mcq", topicKey: "the-gioi-can-dai", points: 2,
          question: "Ai là người lãnh đạo nghĩa quân 13 thuộc địa Bắc Mỹ giành độc lập và trở thành Tổng thống đầu tiên của Hoa Kỳ?",
          options: ["Gioóc-giơ Oa-sinh-tơn", "Ô-li-vơ Crôm-oen", "Rô-be-spie", "Na-pô-lê-ông"],
          answer: 0,
          solution: "G. Oa-sinh-tơn chỉ huy quân đội thuộc địa đánh thắng Anh và trở thành Tổng thống đầu tiên của Mỹ."
        },
        {
          id: "u15-4", type: "fill", topicKey: "the-gioi-can-dai", points: 2,
          question: "Năm 1784, kĩ sư ____ đã hoàn thiện máy hơi nước, mở đầu thời đại cơ khí hóa.",
          accepts: ["giêm oát", "james watt", "oát"],
          solution: "Giêm Oát (James Watt) hoàn thiện máy hơi nước năm 1784."
        },
        {
          id: "u15-5", type: "fill", topicKey: "the-gioi-can-dai", points: 2,
          question: "Tuyên ngôn Độc lập của Hợp chúng quốc Hoa Kỳ được công bố vào ngày 4 tháng 7 năm ____.",
          accepts: ["1776"],
          solution: "Ngày 4/7/1776, Tuyên ngôn Độc lập của Mỹ ra đời."
        }
      ]
    },
    {
      id: "su-45p",
      title: "Kiểm tra 45 phút – Đông Nam Á & Việt Nam (XVI–XVIII)",
      mode: "45p",
      durationMin: 45,
      level: "Trung bình – Khá",
      description: "Đề kiểm tra 1 tiết về Đông Nam Á cận đại, xung đột Trịnh – Nguyễn, phong trào Tây Sơn và văn hóa XVI–XVIII.",
      questions: [
        {
          id: "u45-1", type: "mcq", topicKey: "the-gioi-can-dai", points: 1.5,
          question: "Nước nào ở Đông Nam Á giữ được độc lập nhờ cải cách của vua Ra-ma V cuối thế kỉ XIX?",
          options: ["Xiêm (Thái Lan)", "In-đô-nê-xi-a", "Phi-líp-pin", "Mi-an-ma"],
          answer: 0,
          solution: "Vua Ra-ma V (Chulalongkorn) cải cách toàn diện giúp Xiêm giữ vững độc lập."
        },
        {
          id: "u45-2", type: "mcq", topicKey: "viet-nam-xvi-xviii", points: 1.5,
          question: "Ranh giới chia cắt Đàng Ngoài (chúa Trịnh) và Đàng Trong (chúa Nguyễn) thế kỉ XVII là con sông nào?",
          options: ["Sông Gianh (Quảng Bình)", "Sông Hồng", "Sông Tiền", "Sông Thu Bồn"],
          answer: 0,
          solution: "Sau 7 lần giao chiến bất phân thắng bại (1627–1672), hai họ lấy sông Gianh làm ranh giới."
        },
        {
          id: "u45-3", type: "mcq", topicKey: "viet-nam-xvi-xviii", points: 1.5,
          question: "Chiến thắng Ngọc Hồi – Đống Đa của vua Quang Trung diễn ra vào dịp nào?",
          options: ["Tết Kỷ Dậu năm 1789", "Mùa thu năm 1771", "Tháng 1 năm 1785", "Năm 1802"],
          answer: 0,
          solution: "Đêm 30 Tết đến mùng 5 Tết Kỷ Dậu (1789), Quang Trung đại phá 29 vạn quân Thanh."
        },
        {
          id: "u45-4", type: "mcq", topicKey: "viet-nam-xvi-xviii", points: 1.5,
          question: "Thương cảng nào nổi tiếng sầm uất bậc nhất ở Đàng Trong thế kỉ XVII–XVIII?",
          options: ["Hội An (Quảng Nam)", "Phố Hiến (Hưng Yên)", "Vân Đồn (Quảng Ninh)", "Cần Giờ"],
          answer: 0,
          solution: "Hội An là thương cảng quốc tế phồn thịnh nhất Đàng Trong; Phố Hiến ở Đàng Ngoài."
        },
        {
          id: "u45-5", type: "fill", topicKey: "viet-nam-xvi-xviii", points: 2,
          question: "Năm 1698, Thống suất ____ vâng lệnh chúa Nguyễn vào kinh lí miền Nam và lập phủ Gia Định.",
          accepts: ["nguyễn hữu cảnh"],
          solution: "Nguyễn Hữu Cảnh lập phủ Gia Định năm 1698, khẳng định chủ quyền vùng đất Nam Bộ."
        },
        {
          id: "u45-6", type: "essay", topicKey: "viet-nam-xvi-xviii", points: 2,
          question: "Nêu đóng góp to lớn của phong trào Tây Sơn và anh hùng dân tộc Quang Trung đối với lịch sử Việt Nam thế kỉ XVIII.",
          rubric: [
            "Lật đổ các tập đoàn phong kiến Trịnh – Nguyễn, chấm dứt hơn 200 năm chia cắt đất nước, bước đầu thống nhất quốc gia.",
            "Đánh tan 5 vạn quân Xiêm ở Rạch Gầm – Xoài Mút (1785) và 29 vạn quân Thanh ở Ngọc Hồi – Đống Đa (1789), bảo vệ độc lập dân tộc.",
            "Thi hành nhiều chính sách tiến bộ về nông nghiệp, giáo dục (Chiếu lập học) và chữ Nôm."
          ],
          solution: "Phong trào Tây Sơn vừa thống nhất đất nước sau hơn 2 thế kỉ chia cắt, vừa đánh thắng hai cuộc xâm lược lớn của quân Xiêm và quân Thanh."
        }
      ]
    },
    {
      id: "su-chuong",
      title: "Đề ôn tập Chương 3 & 4 – Triều Nguyễn, Thế giới XIX–XX & KHKT",
      mode: "chapter",
      durationMin: 45,
      level: "Khá",
      description: "Tổng ôn triều Nguyễn nửa đầu thế kỉ XIX, Chủ nghĩa đế quốc, Thế chiến I, Cách mạng tháng Mười Nga và KHKT XVIII–XIX.",
      questions: [
        {
          id: "uc-1", type: "mcq", topicKey: "viet-nam-xix", points: 2,
          question: "Triều Nguyễn được thành lập năm 1802, đóng đô tại đâu?",
          options: ["Phú Xuân (Huế)", "Thăng Long (Hà Nội)", "Hoa Lư (Ninh Bình)", "Gia Định"],
          answer: 0,
          solution: "Năm 1802, Nguyễn Ánh lên ngôi Gia Long, đặt kinh đô tại Phú Xuân (Huế)."
        },
        {
          id: "uc-2", type: "mcq", topicKey: "viet-nam-xix", points: 2,
          question: "Chính sách đối ngoại nào của triều Nguyễn nửa đầu thế kỉ XIX khiến nước ta chậm tiếp thu kĩ thuật phương Tây và bị cô lập?",
          options: ["'Bế quan tỏa cảng' (đóng cửa, hạn chế giao thương)", "Mở cửa tự do toàn cầu", "Cải cách Duy tân Minh Trị", "Liên minh với Mỹ"],
          answer: 0,
          solution: "Chính sách 'bế quan tỏa cảng' bảo thủ làm đất nước suy yếu trước nguy cơ xâm lược của thực dân."
        },
        {
          id: "uc-3", type: "mcq", topicKey: "the-gioi-cuoi-xix-dau-xx", points: 2,
          question: "Chiến tranh thế giới thứ nhất diễn ra trong khoảng thời gian nào?",
          options: ["1914 – 1918", "1939 – 1945", "1870 – 1871", "1789 – 1799"],
          answer: 0,
          solution: "Chiến tranh thế giới thứ nhất bùng nổ năm 1914 và kết thúc năm 1918."
        },
        {
          id: "uc-4", type: "fill", topicKey: "the-gioi-cuoi-xix-dau-xx", points: 2,
          question: "Cách mạng tháng Mười Nga thắng lợi năm 1917 do V.I. ____ và Đảng Bôn-sê-vích lãnh đạo.",
          accepts: ["lê-nin", "lenin", "lê nin"],
          solution: "V.I. Lê-nin lãnh đạo Cách mạng tháng Mười Nga thành công năm 1917."
        },
        {
          id: "uc-5", type: "essay", topicKey: "viet-nam-xix", points: 2,
          question: "Vì sao khi đánh giá triều Nguyễn (1802–1858) cần nhìn nhận cả mặt tích cực lẫn hạn chế?",
          rubric: [
            "Mặt tích cực: thống nhất lãnh thổ hoàn chỉnh, cải cách hành chính 30 tỉnh (Minh Mạng), đào kênh Vĩnh Tế, để lại di sản văn hóa lớn (Cố đô Huế, Truyện Kiều).",
            "Mặt hạn chế: bảo thủ 'bế quan tỏa cảng', trọng nông ức thương, đàn áp nông dân khởi nghĩa nên không đủ sức mạnh chống thực dân xâm lược."
          ],
          solution: "Triều Nguyễn có công lớn trong thống nhất lãnh thổ và bảo tồn văn hóa, nhưng chính sách đối ngoại đóng cửa bảo thủ đã làm nước ta tụt hậu."
        }
      ]
    },
    {
      id: "su-final",
      title: "Đề Thi Tổng Hợp Hết Môn Lịch Sử Lớp 8",
      mode: "final",
      durationMin: 45,
      level: "Tổng hợp",
      description: "Đề thi cuối năm bao phủ Lịch sử thế giới cận đại, Lịch sử Việt Nam XVI–XIX và kỹ năng phân tích tư liệu lịch sử.",
      questions: [
        {
          id: "uf-1", type: "mcq", topicKey: "the-gioi-can-dai", points: 1,
          question: "Thể chế chính trị được thiết lập ở nước Anh sau Cách mạng tư sản (1689) là:",
          options: ["Quân chủ lập hiến", "Cộng hòa tổng thống", "Chuyên chế phong kiến", "Chế độ nô lệ"],
          answer: 0,
          solution: "Đạo luật Quyền lực năm 1689 xác lập chế độ Quân chủ lập hiến ở Anh (vua trị vì nhưng không cai trị)."
        },
        {
          id: "uf-2", type: "mcq", topicKey: "viet-nam-xvi-xviii", points: 1,
          question: "Nghĩa quân Tây Sơn khởi nghĩa năm 1771 dưới sự lãnh đạo của ba anh em nào?",
          options: ["Nguyễn Nhạc, Nguyễn Huệ, Nguyễn Lữ", "Lê Lợi, Nguyễn Trãi, Trần Nguyên Hãn", "Trưng Trắc, Trưng Nhị, Lê Chân", "Phan Bội Châu, Phan Châu Trinh, Huỳnh Thúc Kháng"],
          answer: 0,
          solution: "Ba anh em Tây Sơn là Nguyễn Nhạc, Nguyễn Huệ, Nguyễn Lữ dựng cờ khởi nghĩa năm 1771."
        },
        {
          id: "uf-3", type: "mcq", topicKey: "viet-nam-xvi-xviii", points: 1,
          question: "Tác phẩm 'Truyện Kiều' (Đoạn trường tân thanh) bằng chữ Nôm là kiệt tác của đại thi hào nào?",
          options: ["Nguyễn Du", "Nguyễn Bỉnh Khiêm", "Hồ Xuân Hương", "Cao Bá Quát"],
          answer: 0,
          solution: "Đại thi hào Nguyễn Du (1765–1820) sáng tác Truyện Kiều bằng chữ Nôm."
        },
        {
          id: "uf-4", type: "mcq", topicKey: "viet-nam-xix", points: 1,
          question: "Kênh đào lớn được triều Nguyễn tổ chức đào ở vùng biên giới Tây Nam Bộ (tỉnh An Giang, nối Châu Đốc ra Hà Tiên) là:",
          options: ["Kênh Vĩnh Tế", "Kênh Nhiêu Lộc", "Sông Tô Lịch", "Kênh Tân Hóa"],
          answer: 0,
          solution: "Kênh Vĩnh Tế (1819–1824) có giá trị to lớn về thủy lợi, giao thông và quốc phòng vùng Tây Nam Bộ."
        },
        {
          id: "uf-5", type: "mcq", topicKey: "the-gioi-cuoi-xix-dau-xx", points: 1,
          question: "Nhà khoa học nào được mệnh danh là người đặt nền móng cho Bảng tuần hoàn các nguyên tố hóa học (1869)?",
          options: ["Đ. I. Men-đê-lê-ép", "S. Đác-uyn", "I. Niu-tơn", "L. Pa-xtơ"],
          answer: 0,
          solution: "Nhà hóa học người Nga Đ. I. Men-đê-lê-ép công bố Bảng tuần hoàn năm 1869."
        },
        {
          id: "uf-6", type: "mcq", topicKey: "viet-nam-xix", points: 1,
          question: "Trong kĩ năng đọc tư liệu lịch sử, câu nào sau đây là 'sự kiện lịch sử' (không phải nhận xét chủ quan)?",
          options: [
            "Công xã Pa-ri tồn tại trong 72 ngày (18/3 – 28/5/1871)",
            "Chủ nghĩa đế quốc rất đáng ghét",
            "Thế kỉ XIX là thời kì đẹp nhất của nhân loại",
            "Ai cũng thích học sử hơn toán"
          ],
          answer: 0,
          solution: "Mốc thời gian 72 ngày (18/3 – 28/5/1871) là dữ kiện lịch sử khách quan có thể kiểm chứng."
        },
        {
          id: "uf-7", type: "fill", topicKey: "the-gioi-cuoi-xix-dau-xx", points: 2,
          question: "Công xã Pa-ri năm ____ là nhà nước kiểu mới đầu tiên của giai cấp công nhân thế giới.",
          accepts: ["1871"],
          solution: "Công xã Pa-ri bùng nổ năm 1871."
        },
        {
          id: "uf-8", type: "essay", topicKey: "the-gioi-cuoi-xix-dau-xx", points: 2,
          question: "Trình bày ngắn gọn bài học lịch sử rút ra từ hậu quả của Chiến tranh thế giới thứ nhất (1914–1918) đối với thế giới ngày nay.",
          rubric: [
            "Chiến tranh thế giới I gây thiệt hại khổng lồ (~10 triệu người chết, tàn phá kinh tế, di chứng xã hội).",
            "Bài học: Giải quyết tranh chấp quốc tế bằng đối thoại hòa bình, tôn trọng độc lập chủ quyền và đoàn kết chống chiến tranh."
          ],
          solution: "Hậu quả nặng nề của Thế chiến I nhắc nhở nhân loại phải giải quyết xung đột bằng biện pháp hòa bình, tôn trọng luật pháp quốc tế và bảo vệ hòa bình thế giới."
        }
      ]
    }
  ]
};
