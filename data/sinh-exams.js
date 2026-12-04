window.SINH8_DATA = window.SINH8_DATA || {};

window.SINH8_DATA.exams = {
  coreExams: [
    {
      id: "sinh-15p",
      title: "Kiểm tra 15 phút – Tế bào, Hệ vận động & Tuần hoàn",
      mode: "15p",
      durationMin: 15,
      level: "Trung bình",
      description: "Đề kiểm tra nhanh 15 phút gồm trắc nghiệm và điền khuyết về cấu tạo tế bào, xương – cơ và máu.",
      questions: [
        {
          id: "s15-1", type: "mcq", topicKey: "khai-quat-van-dong", points: 2,
          question: "Bốn loại mô chính trong cơ thể người gồm:",
          options: [
            "Mô biểu bì, mô liên kết, mô cơ, mô thần kinh",
            "Mô xương, mô máu, mô mỡ, mô da",
            "Mô tim, mô phổi, mô gan, mô thận",
            "Mô biểu bì, mô sụn, mô gân, mô não"
          ],
          answer: 0,
          solution: "Cơ thể người có 4 loại mô chính: mô biểu bì, mô liên kết, mô cơ và mô thần kinh."
        },
        {
          id: "s15-2", type: "mcq", topicKey: "khai-quat-van-dong", points: 2,
          question: "Thành phần hóa học nào giúp xương có tính mềm dẻo và đàn hồi?",
          options: ["Chất hữu cơ (cốt giao)", "Muối canxi", "Nước và khí ôxi", "Axit lactic"],
          answer: 0,
          solution: "Cốt giao tạo tính mềm dẻo, còn muối khoáng (canxi, phôtpho) tạo độ cứng rắn cho xương."
        },
        {
          id: "s15-3", type: "mcq", topicKey: "tuan-hoan-ho-hap", points: 2,
          question: "Tế bào máu nào đóng vai trò chủ yếu trong việc đông máu khi bị thương?",
          options: ["Tiểu cầu", "Hồng cầu", "Bạch cầu trung tính", "Tương bào"],
          answer: 0,
          solution: "Tiểu cầu vỡ ra giải phóng enzim giúp chuyển chất sinh tơ máu thành mạng tơ máu gây đông máu."
        },
        {
          id: "s15-4", type: "fill", topicKey: "khai-quat-van-dong", points: 2,
          question: "Khi cơ hoạt động quá sức trong điều kiện thiếu ôxi, chất thải tích tụ gây mỏi cơ là axit ____.",
          accepts: ["lactic"],
          solution: "Axit lactic tích tụ trong cơ là nguyên nhân chính gây mỏi cơ."
        },
        {
          id: "s15-5", type: "fill", topicKey: "tuan-hoan-ho-hap", points: 2,
          question: "Tim người bình thường có ____ ngăn (gồm 2 tâm nhĩ và 2 tâm thất).",
          accepts: ["4", "bốn"],
          solution: "Tim người có 4 ngăn: tâm nhĩ phải, tâm nhĩ trái, tâm thất phải, tâm thất trái."
        }
      ]
    },
    {
      id: "sinh-45p",
      title: "Kiểm tra 45 phút – Tuần hoàn, Hô hấp & Tiêu hóa",
      mode: "45p",
      durationMin: 45,
      level: "Trung bình – Khá",
      description: "Đề kiểm tra 1 tiết bao phủ Tuần hoàn, Hô hấp, Tiêu hóa cùng bài tập tính toán nhịp tim và tự luận.",
      questions: [
        {
          id: "s45-1", type: "mcq", topicKey: "tuan-hoan-ho-hap", points: 1.5,
          question: "Trong vòng tuần hoàn lớn, máu giàu ôxi xuất phát từ ngăn tim nào để đi nuôi cơ thể?",
          options: ["Tâm thất trái", "Tâm thất phải", "Tâm nhĩ phải", "Tâm nhĩ trái"],
          answer: 0,
          solution: "Tâm thất trái có thành cơ dày nhất, bơm máu giàu $\\text{O}_2$ vào động mạch chủ đi khắp cơ thể."
        },
        {
          id: "s45-2", type: "mcq", topicKey: "tuan-hoan-ho-hap", points: 1.5,
          question: "Khi hít vào bình thường, cơ hoành và cơ liên sườn ngoài hoạt động như thế nào?",
          options: [
            "Cơ liên sườn ngoài co và cơ hoành co làm tăng thể tích lồng ngực",
            "Cả hai cơ đều dãn ra làm lồng ngực xẹp xuống",
            "Chỉ có cơ hoành dãn, cơ liên sườn co",
            "Không có sự tham gia của cơ nào"
          ],
          answer: 0,
          solution: "Khi hít vào, cơ liên sườn ngoài co kéo xương sườn lên, cơ hoành co hạ xuống giúp lồng ngực giãn rộng."
        },
        {
          id: "s45-3", type: "mcq", topicKey: "tieu-hoa-trao-doi-chat", points: 1.5,
          question: "Enzim amilaza trong nước bọt có tác dụng biến đổi chất nào thành đường mantôzơ?",
          options: ["Tinh bột chín", "Prôtêin", "Lipit (chất béo)", "Chất xơ xenlulôzơ"],
          answer: 0,
          solution: "Amilaza nước bọt phân giải một phần tinh bột chín thành đường mantôzơ ngay tại khoang miệng."
        },
        {
          id: "s45-4", type: "mcq", topicKey: "tieu-hoa-trao-doi-chat", points: 1.5,
          question: "Cấu tạo nào của ruột non giúp tăng diện tích hấp thụ chất dinh dưỡng lên gấp nhiều lần?",
          options: [
            "Nếp gấp niêm mạc, hàng triệu lông ruột và vi lông ruột",
            "Các vòng sụn chữ C",
            "Thành cơ dày 3 lớp như dạ dày",
            "Các van bán nguyệt"
          ],
          answer: 0,
          solution: "Ruột non có nếp gấp, lông ruột và vi lông ruột tạo diện tích hấp thụ rất lớn (khoảng $400 - 500\\text{ m}^2$)."
        },
        {
          id: "s45-5", type: "fill", topicKey: "tuan-hoan-ho-hap", points: 2,
          question: "Nếu mỗi chu kì tim kéo dài $0{,}8\\text{ giây}$ thì nhịp tim trong 1 phút ($60\\text{ giây}$) là ____ nhịp/phút.",
          accepts: ["75"],
          solution: "$60 : 0{,}8 = 75\\text{ nhịp/phút}$."
        },
        {
          id: "s45-6", type: "essay", topicKey: "tieu-hoa-trao-doi-chat", points: 2,
          question: "Giải thích vì sao khi ăn chúng ta nên nhai kỹ và tránh vừa ăn vừa chạy nhảy?",
          rubric: [
            "Nhai kỹ giúp nghiền nhỏ thức ăn (biến đổi lí học) và trộn đều nước bọt để enzim amilaza tiêu hóa tinh bột tốt hơn.",
            "Giảm áp lực co bóp cho dạ dày, giúp dịch vị thấm đều.",
            "Tránh chạy nhảy khi ăn vì máu bị dồn về cơ bắp, giảm lượng máu đến hệ tiêu hóa gây khó tiêu, đau dạ dày."
          ],
          solution: "Nhai kỹ giúp tăng diện tích tiếp xúc với enzim tiêu hóa và giảm tải cho dạ dày; không chạy nhảy khi ăn giúp máu tập trung nuôi ống tiêu hóa hoạt động hiệu quả."
        }
      ]
    },
    {
      id: "sinh-chuong",
      title: "Đề ôn tập Chương 4 & 5 – Bài tiết, Da, Thần kinh & Nội tiết",
      mode: "chapter",
      durationMin: 45,
      level: "Khá",
      description: "Tổng ôn hệ bài tiết nước tiểu, da điều hòa thân nhiệt, cung phản xạ, mắt và tuyến nội tiết.",
      questions: [
        {
          id: "sc-1", type: "mcq", topicKey: "bai-tiet-da", points: 2,
          question: "Quá trình lọc máu để tạo thành nước tiểu đầu diễn ra ở bộ phận nào của thận?",
          options: ["Cầu thận", "Ống thận", "Bể thận", "Bóng đái"],
          answer: 0,
          solution: "Máu qua cầu thận được lọc qua vách mao mạch và vách nang cầu thận tạo nước tiểu đầu."
        },
        {
          id: "sc-2", type: "mcq", topicKey: "bai-tiet-da", points: 2,
          question: "Lớp nào của da chứa tuyến mồ hôi, tuyến nhờn, mạch máu và các cơ quan thụ cảm?",
          options: ["Lớp bì", "Tầng sừng", "Lớp mỡ dưới da", "Màng sinh chất"],
          answer: 0,
          solution: "Lớp bì nằm dưới biểu bì, chứa các bộ phận chức năng như thụ quan, mạch máu, tuyến mồ hôi, bao lông."
        },
        {
          id: "sc-3", type: "mcq", topicKey: "than-kinh-noi-tiet-sinh-san", points: 2,
          question: "Trong cung phản xạ, bộ phận dẫn truyền xung thần kinh từ cơ quan thụ cảm về trung ương thần kinh là:",
          options: ["Nơron hướng tâm", "Nơron li tâm", "Nơron trung gian", "Cơ quan phản ứng"],
          answer: 0,
          solution: "Nơron hướng tâm truyền xung từ thụ quan về trung ương thần kinh (tủy sống hoặc não bộ)."
        },
        {
          id: "sc-4", type: "fill", topicKey: "than-kinh-noi-tiet-sinh-san", points: 2,
          question: "Người bị cận thị cần đeo kính mặt ____ (phân kì) để nhìn rõ vật ở xa.",
          accepts: ["lõm"],
          solution: "Kính mặt lõm (phân kì) giúp đẩy ảnh từ trước màng lưới lùi đúng vào màng lưới."
        },
        {
          id: "sc-5", type: "essay", topicKey: "than-kinh-noi-tiet-sinh-san", points: 2,
          question: "Phân biệt vai trò của hai hoocmôn Insulin và Glucagon do đảo tụy tiết ra trong điều hòa đường huyết.",
          rubric: [
            "Insulin (tế bào beta): tiết ra khi đường huyết tăng cao sau bữa ăn, giúp chuyển glucôzơ thành glicôgen dự trữ ở gan và cơ → giảm đường huyết.",
            "Glucagon (tế bào alpha): tiết ra khi đường huyết hạ thấp (lúc đói), giúp phân giải glicôgen thành glucôzơ đưa vào máu → tăng đường huyết."
          ],
          solution: "Insulin làm hạ đường huyết khi tăng; Glucagon làm tăng đường huyết khi giảm, phối hợp giữ đường huyết ổn định quanh mức $0{,}12\\%$."
        }
      ]
    },
    {
      id: "sinh-final",
      title: "Đề Thi Tổng Hợp Hết Môn Sinh Học Lớp 8",
      mode: "final",
      durationMin: 45,
      level: "Tổng hợp",
      description: "Đề thi cuối kỳ bao phủ đầy đủ 5 chương Sinh học 8: Tế bào, Vận động, Tuần hoàn, Hô hấp, Tiêu hóa, Bài tiết, Thần kinh và Nội tiết.",
      questions: [
        {
          id: "sf-1", type: "mcq", topicKey: "khai-quat-van-dong", points: 1,
          question: "Khớp nào sau đây là khớp bất động?",
          options: ["Khớp giữa các xương hộp sọ", "Khớp khuỷu tay", "Khớp đầu gối", "Khớp giữa các đốt sống"],
          answer: 0,
          solution: "Xương hộp sọ gắn kết bằng khớp bất động (đường khớp răng cưa) để bảo vệ chắc chắn cho não bộ."
        },
        {
          id: "sf-2", type: "mcq", topicKey: "tuan-hoan-ho-hap", points: 1,
          question: "Máu chảy trong động mạch phổi có đặc điểm nào sau đây?",
          options: ["Máu đỏ thẫm (giàu CO₂, nghèo O₂)", "Máu đỏ tươi (giàu O₂)", "Không chứa hồng cầu", "Chỉ chảy về tâm nhĩ trái"],
          answer: 0,
          solution: "Động mạch phổi dẫn máu đỏ thẫm từ tâm thất phải lên phổi để trao đổi khí."
        },
        {
          id: "sf-3", type: "mcq", topicKey: "tuan-hoan-ho-hap", points: 1,
          question: "Nơi diễn ra sự trao đổi khí giữa không khí và máu ở phổi là:",
          options: ["Phế nang", "Khí quản", "Khoang mũi", "Thanh quản"],
          answer: 0,
          solution: "Phế nang có vách mỏng 1 lớp tế bào và mao mạch bao quanh dày đặc giúp trao đổi khí."
        },
        {
          id: "sf-4", type: "mcq", topicKey: "tieu-hoa-trao-doi-chat", points: 1,
          question: "Chất nào sau đây không sinh năng lượng nhưng rất cần cho quá trình tạo hồng cầu (chống thiếu máu)?",
          options: ["Sắt (Fe)", "Tinh bột", "Chất béo", "Axit béo"],
          answer: 0,
          solution: "Sắt là thành phần cấu tạo nhân Hem của Hemoglobin trong hồng cầu."
        },
        {
          id: "sf-5", type: "mcq", topicKey: "bai-tiet-da", points: 1,
          question: "Thân nhiệt của người khỏe mạnh bình thường duy trì ổn định quanh mức:",
          options: ["37°C", "34°C", "40°C", "25°C"],
          answer: 0,
          solution: "Thân nhiệt người bình thường ổn định quanh mức $37^\\circ\\text{C}$."
        },
        {
          id: "sf-6", type: "mcq", topicKey: "than-kinh-noi-tiet-sinh-san", points: 1,
          question: "Phản xạ nào sau đây là phản xạ có điều kiện?",
          options: [
            "Nghe tiếng trống trường thì học sinh vào lớp",
            "Tay chạm vật nóng tự động rụt lại",
            "Ánh sáng chói chiếu vào mắt thì đồng tử co lại",
            "Trẻ sơ sinh khóc khi vừa chào đời"
          ],
          answer: 0,
          solution: "Nghe tiếng trống vào lớp được hình thành qua quá trình học tập và rèn luyện ở trường nên là phản xạ có điều kiện."
        },
        {
          id: "sf-7", type: "fill", topicKey: "tieu-hoa-trao-doi-chat", points: 2,
          question: "Nếu khẩu phần ăn có $100\\text{ g}$ chất bột đường (1g sinh $4{,}3\\text{ kcal}$), năng lượng do lượng bột đường này cung cấp là ____ kcal.",
          accepts: ["430"],
          solution: "$100 \\times 4{,}3 = 430\\text{ kcal}$."
        },
        {
          id: "sf-8", type: "essay", topicKey: "tuan-hoan-ho-hap", points: 2,
          question: "Trình bày mối liên hệ phối hợp giữa hệ hô hấp và hệ tuần hoàn khi học sinh chạy bền 400m.",
          rubric: [
            "Khi chạy, cơ bắp tiêu thụ nhiều $\\text{O}_2$ và thải nhiều $\\text{CO}_2$.",
            "Hệ hô hấp tăng nhịp thở và độ sâu hô hấp để lấy thêm $\\text{O}_2$ và thải $\\text{CO}_2$.",
            "Hệ tuần hoàn tăng nhịp tim và lưu lượng máu để vận chuyển nhanh $\\text{O}_2$ từ phổi đến tế bào cơ và mang $\\text{CO}_2$ về phổi thải ra ngoài."
          ],
          solution: "Hệ hô hấp cung cấp $\\text{O}_2$ vào máu và thải $\\text{CO}_2$; hệ tuần hoàn tăng tốc độ bơm máu vận chuyển khí giữa phổi và tế bào cơ dưới sự điều hòa của hệ thần kinh."
        },
        {
          id: "sf-9", type: "mcq", topicKey: "sinh-thai", points: 1,
          question: "Trong hệ sinh thái, sinh vật nào sau đây thuộc nhóm <strong>sinh vật sản xuất</strong>?",
          options: ["Cây xanh có khả năng quang hợp", "Nấm hoại sinh", "Sâu ăn lá", "Chim ưng"],
          answer: 0,
          solution: "Cây xanh tự tổng hợp chất hữu cơ nhờ quang hợp nên là sinh vật sản xuất."
        },
        {
          id: "sf-10", type: "mcq", topicKey: "sinh-thai", points: 1,
          question: "Biện pháp nào sau đây giúp bảo vệ đa dạng sinh học và cân bằng hệ sinh thái bền vững?",
          options: [
            "Trồng rừng, thành lập vườn quốc gia và nghiêm cấm săn bắt động vật hoang dã",
            "Đánh bắt thủy sản bằng xung điện và thuốc nổ",
            "Đốt rừng làm nương rẫy tràn lan",
            "Xả rác thải nhựa ra sông biển"
          ],
          answer: 0,
          solution: "Bảo vệ rừng, khu bảo tồn và nghiêm cấm săn bắt trái phép giúp duy trì đa dạng sinh học."
        }
      ]
    }
  ]
};
