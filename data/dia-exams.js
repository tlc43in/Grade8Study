window.DIA8_DATA = window.DIA8_DATA || {};

window.DIA8_DATA.exams = {
  coreExams: [
    {
      id: "dia-15p",
      title: "Kiểm tra 15 phút – Vị trí địa lí & Địa hình Việt Nam",
      mode: "15p",
      durationMin: 15,
      level: "Trung bình",
      description: "Đề kiểm tra nhanh 15 phút gồm trắc nghiệm và điền khuyết về tọa độ cực, Biển Đông và địa hình.",
      questions: [
        {
          id: "d15-1", type: "mcq", topicKey: "tu-nhien", points: 2,
          question: "Đường bờ biển hình chữ S của nước ta dài khoảng bao nhiêu km?",
          options: ["3.260 km", "1.650 km", "4.600 km", "500 km"],
          answer: 0,
          solution: "Đường bờ biển Việt Nam kéo dài từ Móng Cái (Quảng Ninh) đến Hà Tiên (An Giang) dài 3.260 km."
        },
        {
          id: "d15-2", type: "mcq", topicKey: "tu-nhien", points: 2,
          question: "Hai hướng chủ yếu của địa hình đồi núi Việt Nam là:",
          options: [
            "Tây Bắc – Đông Nam và vòng cung",
            "Đông – Tây và Bắc – Nam",
            "Đông Bắc – Tây Nam và thẳng đứng",
            "Xoắn ốc và vòng tròn"
          ],
          answer: 0,
          solution: "Địa hình núi nước ta nghiêng theo hướng Tây Bắc – Đông Nam (Hoàng Liên Sơn, Trường Sơn Bắc) và vòng cung (4 cánh cung Đông Bắc)."
        },
        {
          id: "d15-3", type: "mcq", topicKey: "tu-nhien", points: 2,
          question: "Điểm cực Nam trên đất liền của nước ta thuộc tỉnh:",
          options: ["Cà Mau", "An Giang", "Đồng Tháp", "Vĩnh Long"],
          answer: 0,
          solution: "Điểm cực Nam trên đất liền ở xã Đất Mũi, huyện Ngọc Hiển, tỉnh Cà Mau ($8^\\circ 34'\\text{B}$)."
        },
        {
          id: "d15-4", type: "fill", topicKey: "tu-nhien", points: 2,
          question: "Đồi núi chiếm khoảng ____ diện tích đất liền nước ta (ghi phân số dạng 3/4 hoặc số phần trăm 75%).",
          accepts: ["3/4", "75%", "75"],
          solution: "Đồi núi chiếm 3/4 (75%) diện tích, đồng bằng chiếm 1/4 (25%)."
        },
        {
          id: "d15-5", type: "fill", topicKey: "tu-nhien", points: 2,
          question: "Việt Nam nằm ở múi giờ số ____ theo giờ quốc tế GMT/UTC.",
          accepts: ["7", "+7", "utc+7", "gmt+7"],
          solution: "Toàn lãnh thổ Việt Nam thống nhất theo múi giờ số 7 (kinh tuyến 105°Đ đi qua)."
        }
      ]
    },
    {
      id: "dia-45p",
      title: "Kiểm tra 45 phút – Khí hậu, Thủy văn, Đất & Sinh vật",
      mode: "45p",
      durationMin: 45,
      level: "Trung bình – Khá",
      description: "Đề kiểm tra 1 tiết về khí hậu nhiệt đới ẩm gió mùa, sông ngòi, đất feralit – phù sa và tự luận phân tích tự nhiên.",
      questions: [
        {
          id: "d45-1", type: "mcq", topicKey: "khi-hau-thuy-van", points: 1.5,
          question: "Gió mùa mùa hạ thổi vào nước ta chủ yếu theo hướng nào?",
          options: ["Tây Nam", "Đông Bắc", "Tây Bắc", "Đông"],
          answer: 0,
          solution: "Từ tháng 5 đến tháng 10, gió mùa Tây Nam thổi từ biển vào mang ẩm và mưa lớn cho cả nước."
        },
        {
          id: "d45-2", type: "mcq", topicKey: "khi-hau-thuy-van", points: 1.5,
          question: "Đặc điểm nào đúng với hệ thống sông Cửu Long (hạ lưu sông Mê Kông)?",
          options: [
            "Lũ lên chậm và rút chậm nhờ có Biển Hồ (Campuchia) điều tiết",
            "Lũ lên rất nhanh, đột ngột do sông ngắn và dốc",
            "Không có phù sa",
            "Chỉ chảy ở miền Bắc"
          ],
          answer: 0,
          solution: "Biển Hồ (Tôn-lê-xáp) giúp điều hòa lưu lượng nước nên lũ sông Cửu Long lên xuống điều hòa hơn sông Hồng."
        },
        {
          id: "d45-3", type: "mcq", topicKey: "dat-sinh-vat", points: 1.5,
          question: "Nhóm đất phù sa chiếm khoảng 24% diện tích tự nhiên nước ta thích hợp nhất cho việc phát triển:",
          options: [
            "Cây lương thực (lúa nước), cây công nghiệp hàng năm và hoa màu",
            "Rừng lá kim ôn đới trên 2.500m",
            "Khai thác than đá",
            "Chăn nuôi tuần lộc"
          ],
          answer: 0,
          solution: "Đất phù sa màu mỡ phân bố ở đồng bằng sông Hồng, sông Cửu Long và đồng bằng ven biển rất thích hợp trồng lúa nước."
        },
        {
          id: "d45-4", type: "mcq", topicKey: "dat-sinh-vat", points: 1.5,
          question: "Loại biểu đồ thích hợp nhất để biểu diễn nhiệt độ (°C) và lượng mưa (mm) 12 tháng của một địa phương là:",
          options: [
            "Biểu đồ kết hợp cột (lượng mưa) và đường (nhiệt độ)",
            "Biểu đồ tròn",
            "Biểu đồ miền",
            "Lát cắt địa hình"
          ],
          answer: 0,
          solution: "Biểu đồ khí hậu chuẩn dùng cột cho lượng mưa (mm) và đường cong cho nhiệt độ (°C)."
        },
        {
          id: "d45-5", type: "fill", topicKey: "khi-hau-thuy-van", points: 2,
          question: "Theo quy luật đai cao, cứ lên cao $100\\text{ m}$ thì nhiệt độ không khí giảm khoảng $0{,}6^\\circ\\text{C}$. Nếu chân núi là $28^\\circ\\text{C}$ thì ở độ cao $1.000\\text{ m}$ nhiệt độ là ____ °C.",
          accepts: ["22", "22°c"],
          solution: "Độ cao tăng $1.000\\text{ m}$ giảm $10 \\times 0{,}6 = 6^\\circ\\text{C}$ → $28 - 6 = 22^\\circ\\text{C}$."
        },
        {
          id: "d45-6", type: "essay", topicKey: "khi-hau-thuy-van", points: 2,
          question: "Giải thích mối quan hệ giữa chế độ mưa gió mùa và chế độ nước sông ngòi ở Việt Nam.",
          rubric: [
            "Nêu được sông ngòi Việt Nam có nguồn cung cấp nước chủ yếu là nước mưa.",
            "Chế độ mưa phân hóa 2 mùa (mưa – khô) làm sông ngòi có 2 mùa nước rõ rệt: mùa lũ (70–80% lượng nước) trùng mùa mưa, mùa cạn trùng mùa khô.",
            "Ví dụ ở miền Trung, mùa mưa lệch về thu – đông nên mùa lũ cũng muộn hơn (tháng 9–12)."
          ],
          solution: "Vì nguồn cung cấp nước chính của sông ngòi là nước mưa nên chế độ dòng chảy phản ánh trực tiếp nhịp điệu mùa mưa – mùa khô của khí hậu gió mùa."
        }
      ]
    },
    {
      id: "dia-chuong",
      title: "Đề ôn tập Chương 4 – Biển đảo Việt Nam & Chủ đề chung",
      mode: "chapter",
      durationMin: 45,
      level: "Khá",
      description: "Tổng ôn vùng biển Việt Nam theo Luật Biển 2012, tài nguyên – chủ quyền Biển Đông và văn minh châu thổ sông Hồng, sông Cửu Long.",
      questions: [
        {
          id: "dc-1", type: "mcq", topicKey: "bien-dao-viet-nam", points: 2,
          question: "Theo Luật Biển Việt Nam năm 2012, vùng biển nước ta bao gồm mấy bộ phận hợp thành?",
          options: [
            "5 bộ phận (nội thủy, lãnh hải, vùng tiếp giáp lãnh hải, vùng đặc quyền kinh tế, thềm lục địa)",
            "3 bộ phận (nội thủy, lãnh hải, vùng trời)",
            "2 bộ phận (vùng bờ và vùng khơi)",
            "4 bộ phận (sông ngòi, cửa biển, hải đảo, đại dương)"
          ],
          answer: 0,
          solution: "Vùng biển Việt Nam gồm 5 bộ phận: nội thủy, lãnh hải, vùng tiếp giáp lãnh hải, vùng đặc quyền kinh tế và thềm lục địa."
        },
        {
          id: "dc-2", type: "mcq", topicKey: "bien-dao-viet-nam", points: 2,
          question: "Hai quần đảo xa bờ Hoàng Sa và Trường Sa hiện nay lần lượt thuộc đơn vị hành chính nào của nước ta?",
          options: [
            "TP. Đà Nẵng (Hoàng Sa) và tỉnh Khánh Hòa (Trường Sa)",
            "Tỉnh Quảng Ninh và TP. Hải Phòng",
            "TP. Cần Thơ và tỉnh Cà Mau",
            "Tỉnh Nghệ An và tỉnh Hà Tĩnh"
          ],
          answer: 0,
          solution: "Quần đảo Hoàng Sa thuộc TP. Đà Nẵng; quần đảo Trường Sa thuộc tỉnh Khánh Hòa."
        },
        {
          id: "dc-3", type: "fill", topicKey: "bien-dao-viet-nam", points: 2,
          question: "Theo Luật Biển Việt Nam 2012, Vùng đặc quyền kinh tế có chiều rộng ____ hải lí tính từ đường cơ sở.",
          accepts: ["200", "200 hải lí", "200 hải lý"],
          solution: "Vùng đặc quyền kinh tế rộng 200 hải lí tính từ đường cơ sở."
        },
        {
          id: "dc-4", type: "mcq", topicKey: "bien-dao-viet-nam", points: 2,
          question: "Điểm khác biệt nổi bật về trị thủy và thích ứng với lũ giữa châu thổ sông Hồng và châu thổ sông Cửu Long là gì?",
          options: [
            "Châu thổ sông Hồng đắp hệ thống đê điều đồ sộ chống lũ; châu thổ sông Cửu Long sống chung với lũ mùa nước nổi",
            "Châu thổ sông Cửu Long đắp đê cao hơn sông Hồng",
            "Châu thổ sông Hồng không bao giờ có lũ",
            "Cả hai vùng đều không trồng lúa nước"
          ],
          answer: 0,
          solution: "Sông Hồng lũ lên nhanh, mạnh nên nhân dân đắp đê trị thủy từ lâu đời; sông Cửu Long lũ hiền hòa nên hình thành văn hóa sống chung với lũ."
        },
        {
          id: "dc-5", type: "essay", topicKey: "bien-dao-viet-nam", points: 2,
          question: "Phân tích ý nghĩa của việc bảo vệ môi trường biển đảo và giữ vững chủ quyền của Việt Nam trên Biển Đông.",
          rubric: [
            "Nêu được vai trò chiến lược của Biển Đông về kinh tế biển (hàng hải, thủy sản, dầu khí, du lịch) và quốc phòng an ninh.",
            "Đề xuất hành động bảo vệ môi trường biển (giảm rác thải nhựa, bảo vệ rạn san hô, rừng ngập mặn) và giữ vững chủ quyền bằng biện pháp hòa bình theo UNCLOS 1982."
          ],
          solution: "Bảo vệ môi trường và chủ quyền Biển Đông giúp phát triển kinh tế biển bền vững, bảo tồn hệ sinh thái biển và giữ vững toàn vẹn lãnh thổ thiêng liêng của Tổ quốc."
        }
      ]
    },
    {
      id: "dia-final",
      title: "Đề Thi Tổng Hợp Hết Môn Địa Lý Lớp 8",
      mode: "final",
      durationMin: 45,
      level: "Tổng hợp",
      description: "Đề thi cuối năm bao phủ Tự nhiên Việt Nam (Vị trí, Địa hình, Khí hậu, Thủy văn, Đất–Sinh vật), Biển đảo Việt Nam, Chủ đề chung và Kỹ năng Địa lí.",
      questions: [
        {
          id: "df-1", type: "mcq", topicKey: "tu-nhien", points: 1,
          question: "Đỉnh núi cao nhất Việt Nam (3.147,3 m) nằm trên dãy núi nào?",
          options: ["Hoàng Liên Sơn", "Trường Sơn Nam", "Bạch Mã", "Ngân Sơn"],
          answer: 0,
          solution: "Đỉnh Phan-xi-păng nằm trên dãy Hoàng Liên Sơn ở vùng núi Tây Bắc."
        },
        {
          id: "df-2", type: "mcq", topicKey: "khi-hau-thuy-van", points: 1,
          question: "Tính chất chung của khí hậu Việt Nam là:",
          options: ["Nhiệt đới ẩm gió mùa", "Ôn đới hải dương", "Cận cực giá lạnh", "Hoang mạc khô hạn"],
          answer: 0,
          solution: "Nhờ vị trí nội chí tuyến và giáp Biển Đông, nước ta có khí hậu nhiệt đới ẩm gió mùa."
        },
        {
          id: "df-3", type: "mcq", topicKey: "khi-hau-thuy-van", points: 1,
          question: "Hai hệ thống sông lớn nhất nước ta là:",
          options: ["Sông Hồng và Sông Mê Kông (Cửu Long)", "Sông Mã và Sông Cả", "Sông Đà Rằng và Sông Thu Bồn", "Sông Sài Gòn và Sông Hương"],
          answer: 0,
          solution: "Sông Hồng (Bắc Bộ) và Sông Cửu Long (Nam Bộ) là hai hệ thống sông lớn và quan trọng nhất."
        },
        {
          id: "df-4", type: "mcq", topicKey: "dat-sinh-vat", points: 1,
          question: "Nhóm đất chiếm diện tích lớn nhất ở vùng đồi núi nước ta là:",
          options: ["Đất feralit", "Đất phù sa", "Đất mùn núi cao", "Đất cát"],
          answer: 0,
          solution: "Đất feralit chiếm khoảng 65% diện tích tự nhiên cả nước."
        },
        {
          id: "df-5", type: "mcq", topicKey: "bien-dao-viet-nam", points: 1,
          question: "Theo Luật Biển Việt Nam 2012, Lãnh hải của nước ta có chiều rộng bao nhiêu hải lí tính từ đường cơ sở?",
          options: ["12 hải lí", "24 hải lí", "200 hải lí", "100 hải lí"],
          answer: 0,
          solution: "Lãnh hải Việt Nam rộng 12 hải lí tính từ đường cơ sở ra phía biển."
        },
        {
          id: "df-6", type: "mcq", topicKey: "dat-sinh-vat", points: 1,
          question: "Để thể hiện sự thay đổi cơ cấu diện tích rừng (tự nhiên và rừng trồng) qua nhiều năm (%), biểu đồ nào phù hợp nhất?",
          options: ["Biểu đồ miền", "Biểu đồ tròn 1 năm", "Lát cắt địa hình", "Biểu đồ thanh ngang đơn"],
          answer: 0,
          solution: "Biểu đồ miền dùng để thể hiện sự chuyển dịch cơ cấu (%) qua chuỗi nhiều năm."
        },
        {
          id: "df-7", type: "fill", topicKey: "khi-hau-thuy-van", points: 2,
          question: "Một trạm khí tượng đo được lượng mưa cả năm là $2.000\\text{ mm}$, trong đó 6 tháng mùa mưa đạt $1.600\\text{ mm}$. Tỉ trọng lượng mưa mùa mưa chiếm ____ %.",
          accepts: ["80", "80%"],
          solution: "$(1.600 : 2.000) \\times 100\\% = 80\\%$."
        },
        {
          id: "df-8", type: "essay", topicKey: "tu-nhien", points: 2,
          question: "Trình bày ảnh hưởng của Biển Đông đối với khí hậu và kinh tế Việt Nam.",
          rubric: [
            "Khí hậu: Biển Đông là nguồn cung cấp ẩm dồi dào, làm khí hậu mang tính hải dương điều hòa hơn, giảm khô hạn.",
            "Kinh tế: phát triển giao thông vận tải biển, khai thác – nuôi trồng thủy sản, du lịch biển đảo và dầu khí.",
            "Thách thức: bão nhiệt đới và xói lở bờ biển."
          ],
          solution: "Biển Đông giúp khí hậu nước ta ấm ẩm, mưa nhiều và mở ra thế mạnh kinh tế biển đa dạng (cảng biển, thủy sản, du lịch, dầu khí) bên cạnh thách thức thiên tai bão biển."
        }
      ]
    }
  ]
};
