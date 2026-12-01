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
          solution: "Đường bờ biển Việt Nam kéo dài từ Móng Cái (Quảng Ninh) đến Hà Tiên (Kiên Giang) dài 3.260 km."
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
          options: ["Cà Mau", "Kiên Giang", "Bạc Liêu", "An Giang"],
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
      title: "Đề ôn tập Chương 4 – Dân cư, Kinh tế & Kỹ năng Địa lí",
      mode: "chapter",
      durationMin: 45,
      level: "Khá",
      description: "Tổng ôn mật độ dân số, phân bố dân cư, chuyển dịch cơ cấu GDP, các vùng kinh tế và tính toán số liệu.",
      questions: [
        {
          id: "dc-1", type: "mcq", topicKey: "dan-cu-kinh-te", points: 2,
          question: "Trong cơ cấu GDP Việt Nam hiện nay, khu vực kinh tế nào chiếm tỉ trọng cao nhất?",
          options: ["Dịch vụ", "Nông – Lâm – Ngư nghiệp", "Khai khoáng đơn thuần", "Kinh tế tự cấp"],
          answer: 0,
          solution: "Khu vực Dịch vụ chiếm tỉ trọng lớn nhất (trên 42% GDP), tiếp theo là Công nghiệp – Xây dựng."
        },
        {
          id: "dc-2", type: "mcq", topicKey: "dan-cu-kinh-te", points: 2,
          question: "Vùng nào sau đây nổi tiếng là vùng chuyên canh cây công nghiệp lâu năm (cà phê, hồ tiêu, cao su) trên đất đỏ bazan?",
          options: ["Tây Nguyên", "Đồng bằng sông Hồng", "Đồng bằng sông Cửu Long", "Duyên hải Bắc Trung Bộ"],
          answer: 0,
          solution: "Tây Nguyên có diện tích đất đỏ bazan màu mỡ rộng lớn, dẫn đầu cả nước về cà phê và hồ tiêu."
        },
        {
          id: "dc-3", type: "fill", topicKey: "dan-cu-kinh-te", points: 2,
          question: "Một thành phố có dân số $2.400.000$ người và diện tích $1.200\\text{ km}^2$. Mật độ dân số là ____ người/km².",
          accepts: ["2000", "2.000"],
          solution: "$2.400.000 : 1.200 = 2.000\\text{ người/km}^2$."
        },
        {
          id: "dc-4", type: "fill", topicKey: "dan-cu-kinh-te", points: 2,
          question: "Năm 2023, tỉ suất sinh là $14{,}5\\text{‰}$, tỉ suất tử là $6{,}0\\text{‰}$. Tỉ lệ gia tăng tự nhiên dân số là ____ %.",
          accepts: ["0.85", "0,85", "0.85%", "0,85%"],
          solution: "$(14{,}5 - 6{,}0)\\text{‰} = 8{,}5\\text{‰} = 0{,}85\\%$."
        },
        {
          id: "dc-5", type: "essay", topicKey: "dan-cu-kinh-te", points: 2,
          question: "Phân tích thuận lợi và khó khăn của sự phân bố dân cư không đều giữa đồng bằng và miền núi ở Việt Nam.",
          rubric: [
            "Đồng bằng đông dân: thuận lợi lao động dồi dào, thị trường lớn; khó khăn ùn tắc, ô nhiễm, thiếu đất ở.",
            "Miền núi thưa dân: giàu tài nguyên rừng, khoáng sản, thủy điện nhưng thiếu nhân lực có trình độ để khai thác."
          ],
          solution: "Phân bố dân cư không đều vừa tạo thế mạnh nhân lực cho đô thị – đồng bằng, vừa gây áp lực hạ tầng và làm miền núi thiếu lao động phát triển kinh tế."
        }
      ]
    },
    {
      id: "dia-final",
      title: "Đề Thi Tổng Hợp Hết Môn Địa Lý Lớp 8",
      mode: "final",
      durationMin: 45,
      level: "Tổng hợp",
      description: "Đề thi cuối năm bao phủ Tự nhiên (Vị trí, Địa hình, Khí hậu, Thủy văn, Đất–Sinh vật), Dân cư, Kinh tế và Kỹ năng Địa lí.",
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
          id: "df-5", type: "mcq", topicKey: "dan-cu-kinh-te", points: 1,
          question: "Vùng nào dẫn đầu cả nước về công nghiệp chế biến, cảng biển và thu hút đầu tư nước ngoài?",
          options: ["Đông Nam Bộ", "Tây Nguyên", "Trung du miền núi Bắc Bộ", "Bắc Trung Bộ"],
          answer: 0,
          solution: "Đông Nam Bộ (TP.HCM, Bình Dương, Đồng Nai, Bà Rịa – Vũng Tàu) là đầu tàu kinh tế – công nghiệp."
        },
        {
          id: "df-6", type: "mcq", topicKey: "dat-sinh-vat", points: 1,
          question: "Để thể hiện tốc độ tăng trưởng sản lượng lúa từ năm 2010 đến 2023 (lấy năm 2010 = 100%), biểu đồ nào phù hợp nhất?",
          options: ["Biểu đồ đường", "Biểu đồ tròn", "Biểu đồ thanh ngang 1 năm", "Lát cắt địa hình"],
          answer: 0,
          solution: "Biểu đồ đường dùng để thể hiện tốc độ tăng trưởng (%) qua nhiều mốc thời gian."
        },
        {
          id: "df-7", type: "fill", topicKey: "dan-cu-kinh-te", points: 2,
          question: "Tổng GDP một địa phương là $400$ nghìn tỉ đồng, trong đó Dịch vụ đạt $180$ nghìn tỉ đồng. Tỉ trọng ngành Dịch vụ chiếm ____ %.",
          accepts: ["45", "45%"],
          solution: "$(180 : 400) \\times 100\\% = 45\\%$."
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
