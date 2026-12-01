window.CN8_DATA = window.CN8_DATA || {};

window.CN8_DATA.exams = {
  coreExams: [
    {
      id: "cn-15p",
      title: "Kiểm tra 15 phút – Vẽ kĩ thuật (KNTT)",
      mode: "15p",
      durationMin: 15,
      level: "Cơ bản",
      description: "Đề kiểm tra nhanh 15 phút về khổ giấy, nét vẽ và 3 hình chiếu vuông góc.",
      questions: [
        { id: "c15-1", type: "mcq", topicKey: "ve-ki-thuat", points: 2, question: "Kích thước của khổ giấy A4 theo tiêu chuẩn là:", options: ["210 × 297 mm", "297 × 420 mm", "420 × 594 mm", "100 × 200 mm"], answer: 0, solution: "Khổ A4 có kích thước chuẩn $210 \\times 297\\text{ mm}$." },
        { id: "c15-2", type: "mcq", topicKey: "ve-ki-thuat", points: 2, question: "Loại nét vẽ nào dùng để vẽ cạnh khuất, đường bao khuất?", options: ["Nét đứt mảnh", "Nét liền đậm", "Nét gạch dài chấm mảnh", "Nét lượn sóng"], answer: 0, solution: "Nét đứt mảnh biểu diễn cạnh khuất và đường bao khuất." },
        { id: "c15-3", type: "mcq", topicKey: "ve-ki-thuat", points: 2, question: "Hình chiếu cạnh (chiếu từ trái sang) nằm ở vị trí nào?", options: ["Bên phải hình chiếu đứng", "Ngay dưới hình chiếu đứng", "Phía trên hình chiếu đứng", "Bên trái hình chiếu bằng"], answer: 0, solution: "Hình chiếu cạnh đặt bên phải hình chiếu đứng." },
        { id: "c15-4", type: "fill", topicKey: "ve-ki-thuat", points: 2, question: "Tỉ lệ 1:1 trên bản vẽ được gọi là tỉ lệ ____.", accepts: ["nguyên hình"], solution: "1:1 là tỉ lệ nguyên hình; 1:2 là thu nhỏ; 2:1 là phóng to." },
        { id: "c15-5", type: "fill", topicKey: "ve-ki-thuat", points: 2, question: "Một tờ giấy khổ A2 có diện tích bằng ____ tờ giấy khổ A4.", accepts: ["4", "bốn"], solution: "$A2 = 2 A3 = 4 A4$." }
      ]
    },
    {
      id: "cn-45p",
      title: "Kiểm tra 45 phút – Vẽ kĩ thuật & Cơ khí (KNTT)",
      mode: "45p",
      durationMin: 45,
      level: "Trung bình – Khá",
      description: "Đề 1 tiết gồm Bản vẽ kĩ thuật, Vật liệu cơ khí, Dụng cụ gia công và Tính tỉ số truyền.",
      questions: [
        { id: "c45-1", type: "mcq", topicKey: "ve-ki-thuat", points: 2, question: "Bản vẽ nào có thêm bảng kê để phục vụ việc lắp ghép các chi tiết?", options: ["Bản vẽ lắp", "Bản vẽ chi tiết", "Bản vẽ phác thảo", "Sơ đồ mạch điện"], answer: 0, solution: "Bản vẽ lắp có bảng kê liệt kê tên, số lượng, vật liệu các chi tiết." },
        { id: "c45-2", type: "mcq", topicKey: "co-khi", points: 2, question: "Trong nhóm kim loại đen, thép khác gang ở điểm nào?", options: ["Thép có tỉ lệ cacbon ≤ 2,14% nên dẻo dai hơn gang", "Thép làm từ nhựa", "Gang dẫn điện tốt hơn đồng", "Thép chỉ có màu đỏ"], answer: 0, solution: "Thép ($C \\le 2{,}14\\%$) dẻo dai; Gang ($C > 2{,}14\\%$) giòn hơn." },
        { id: "c45-3", type: "mcq", topicKey: "co-khi", points: 2, question: "Cơ cấu tay quay – con trượt biến đổi chuyển động như thế nào?", options: ["Quay tròn thành tịnh tiến qua lại (hoặc ngược lại)", "Tịnh tiến thành đứng yên", "Lắc qua lại thành đứng yên", "Không biến đổi chuyển động"], answer: 0, solution: "Tay quay – con trượt biến chuyển động quay tròn thành tịnh tiến (như pít-tông xi-lanh)." },
        { id: "c45-4", type: "fill", topicKey: "co-khi", points: 2, question: "Đĩa xe đạp có $Z_1 = 44$ răng quay $50\\text{ vòng/phút}$, líp có $Z_2 = 22$ răng. Tốc độ quay của líp là ____ vòng/phút.", accepts: ["100"], solution: "$i = 44/22 = 2 \\Rightarrow n_2 = 2 \\times 50 = 100\\text{ vòng/phút}$." },
        { id: "c45-5", type: "essay", topicKey: "co-khi", points: 2, question: "Nêu 3 quy tắc an toàn khi sử dụng dụng cụ gia công cơ khí cầm tay (cưa, đục, dũa).", rubric: ["Kẹp chặt vật gia công bằng ê tô.", "Đeo kính/găng tay bảo hộ phù hợp, không thổi phoi bằng miệng.", "Kiểm tra cán búa/dũa chắc chắn trước khi làm."], solution: "Kẹp chặt phôi trên ê tô, kiểm tra độ chắc chắn của cán dụng cụ, mang bảo hộ và dùng chổi quét phoi thay vì thổi bằng miệng." }
      ]
    },
    {
      id: "cn-chuong",
      title: "Đề ôn tập Chương 3 & 4 – Kĩ thuật điện & Thiết kế kĩ thuật",
      mode: "chapter",
      durationMin: 45,
      level: "Khá",
      description: "Tổng ôn An toàn điện, Sơ cứu điện giật, Mạch điều khiển cảm biến và Quy trình thiết kế 5 bước.",
      questions: [
        { id: "cc-1", type: "mcq", topicKey: "ki-thuat-dien", points: 2, question: "Khi thấy bạn bị điện giật, việc đầu tiên cần làm là:", options: ["Ngắt ngay cầu dao/aptomat hoặc dùng gậy gỗ khô gạt dây điện ra", "Nắm tay kéo bạn ra", "Dùng thanh sắt gạt dây điện", "Tạt nước lên người bạn"], answer: 0, solution: "Phải cắt nguồn điện hoặc dùng vật cách điện khô." },
        { id: "cc-2", type: "mcq", topicKey: "ki-thuat-dien", points: 2, question: "Để máy bơm tự động tưới khi đất khô, ta dùng loại mô đun cảm biến nào?", options: ["Cảm biến độ ẩm đất", "Cảm biến ánh sáng", "Cảm biến âm thanh", "Cảm biến áp suất lốp"], answer: 0, solution: "Cảm biến độ ẩm đất đo lượng ẩm để bật/tắt máy bơm." },
        { id: "cc-3", type: "mcq", topicKey: "thiet-ke-ki-thuat", points: 2, question: "Trong quy trình thiết kế kĩ thuật, bước 'Chế tạo nguyên mẫu' nằm ngay sau bước nào?", options: ["Lập hồ sơ/bản vẽ thiết kế giải pháp đã chọn", "Đem bán hàng loạt", "Vứt bỏ ý tưởng", "Thử nghiệm"], answer: 0, solution: "Quy trình: Vấn đề → Giải pháp → Bản vẽ/Hồ sơ → Chế tạo nguyên mẫu → Thử nghiệm." },
        { id: "cc-4", type: "fill", topicKey: "ki-thuat-dien", points: 2, question: "Sơ đồ khối mạch điện điều khiển gồm: Nguồn điện → Cảm biến → Khối xử lí → ____.", accepts: ["phụ tải", "thiết bị tiêu thụ"], solution: "Khối cuối cùng thực hiện công việc (đèn, bơm, còi) gọi là phụ tải." },
        { id: "cc-5", type: "essay", topicKey: "thiet-ke-ki-thuat", points: 2, question: "Em hãy đề xuất ý tưởng thiết kế 1 sản phẩm đơn giản thân thiện môi trường cho góc học tập và nêu 2 tiêu chí đánh giá.", rubric: ["Nêu tên sản phẩm rõ ràng (vd: hộp bút từ chai nhựa/gỗ vụn, đèn học tự tắt).", "Nêu ít nhất 2 tiêu chí: an toàn, tiết kiệm, tái chế, thẩm mĩ."], solution: "Ví dụ: Thiết kế giá đỡ sách/hộp bút từ bìa cứng và gỗ tái chế; đánh giá theo tiêu chí độ bền chắc, an toàn không cạnh sắc và thân thiện môi trường." }
      ]
    },
    {
      id: "cn-final",
      title: "Đề Thi Tổng Hợp Hết Môn Công Nghệ Lớp 8 (KNTT)",
      mode: "final",
      durationMin: 45,
      level: "Tổng hợp",
      description: "Đề thi cuối năm bao phủ Vẽ kĩ thuật, Cơ khí, Kĩ thuật điện và Thiết kế kĩ thuật.",
      questions: [
        { id: "cf-1", type: "mcq", topicKey: "ve-ki-thuat", points: 1.5, question: "Nét gạch dài chấm mảnh dùng để vẽ đối tượng nào trên bản vẽ kĩ thuật?", options: ["Đường tâm và đường trục đối xứng", "Cạnh thấy", "Cạnh khuất", "Đường kích thước"], answer: 0, solution: "Nét gạch dài chấm mảnh biểu diễn đường tâm, trục đối xứng." },
        { id: "cf-2", type: "mcq", topicKey: "co-khi", points: 1.5, question: "Kim loại nào sau đây thuộc nhóm kim loại màu, nhẹ và chống ăn mòn tốt?", options: ["Nhôm (Al)", "Gang", "Thép cacbon", "Cao su"], answer: 0, solution: "Nhôm và đồng là các kim loại màu tiêu biểu." },
        { id: "cf-3", type: "mcq", topicKey: "co-khi", points: 1.5, question: "Bộ truyền động nào truyền chuyển động êm, không ồn nhưng có thể bị trượt khi quá tải?", options: ["Truyền động đai", "Truyền động bánh răng", "Truyền động xích", "Tay quay con trượt"], answer: 0, solution: "Truyền động đai nhờ lực ma sát nên êm và chống quá tải bằng cách trượt." },
        { id: "cf-4", type: "mcq", topicKey: "ki-thuat-dien", points: 1.5, question: "Vật liệu nào sau đây là vật liệu CÁCH ĐIỆN an toàn để làm vỏ bọc dây dẫn?", options: ["Nhựa PVC / Cao su", "Đồng", "Nhôm", "Sắt"], answer: 0, solution: "Nhựa và cao su là vật liệu cách điện." },
        { id: "cf-5", type: "fill", topicKey: "co-khi", points: 2, question: "Bánh dẫn đường kính $D_1 = 20\\text{ cm}$ kéo bánh bị dẫn $D_2 = 10\\text{ cm}$. Tỉ số truyền $i =$ ____.", accepts: ["2"], solution: "$i = D_1 / D_2 = 20 / 10 = 2$." },
        { id: "cf-6", type: "essay", topicKey: "ki-thuat-dien", points: 2, question: "Giải thích vì sao trước khi sửa chữa ổ cắm điện trong nhà ta bắt buộc phải ngắt aptomat tổng và dùng bút thử điện kiểm tra lại.", rubric: ["Ngắt aptomat để cắt hoàn toàn nguồn điện 220V.", "Dùng bút thử điện kiểm tra lại để chắc chắn không còn điện rò hoặc nhầm nhánh mạch, đảm bảo an toàn tính mạng."], solution: "Ngắt aptomat giúp loại bỏ điện áp nguy hiểm 220V và bút thử điện giúp xác nhận mạch đã thực sự mất điện trước khi chạm tay vào dây dẫn." }
      ]
    }
  ]
};
