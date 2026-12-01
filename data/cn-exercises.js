window.CN8_DATA = window.CN8_DATA || {};

window.CN8_DATA.exercises = (function () {
  const seeds = [
    ["ve-ki-thuat", "Nhận biết", "Trắc nghiệm", "Khổ giấy A4 có kích thước tiêu chuẩn là:", ["210 × 297 mm", "297 × 420 mm", "420 × 594 mm", "594 × 841 mm"], 0, "Khổ A4 chuẩn là 210 × 297 mm."],
    ["ve-ki-thuat", "Nhận biết", "Trắc nghiệm", "Nét liền đậm trên bản vẽ kĩ thuật dùng để vẽ:", ["Cạnh thấy, đường bao thấy", "Cạnh khuất", "Đường tâm", "Đường kích thước"], 0, "Nét liền đậm biểu diễn cạnh thấy và đường bao thấy."],
    ["ve-ki-thuat", "Thông hiểu", "Trắc nghiệm", "Tỉ lệ 2:1 trên bản vẽ kĩ thuật có nghĩa là:", ["Tỉ lệ phóng to gấp 2 lần kích thước thật", "Tỉ lệ thu nhỏ 2 lần", "Tỉ lệ nguyên hình", "Không đo được"], 0, "2:1 là tỉ lệ phóng to (bản vẽ lớn gấp 2 lần vật thật)."],
    ["ve-ki-thuat", "Thông hiểu", "Trắc nghiệm", "Chiếu vật thể theo hướng từ trên xuống dưới ta thu được hình chiếu nào?", ["Hình chiếu bằng", "Hình chiếu đứng", "Hình chiếu cạnh", "Hình cắt"], 0, "Từ trên xuống thu được hình chiếu bằng (đặt dưới hình chiếu đứng)."],
    ["ve-ki-thuat", "Vận dụng", "Điền từ", "Một tờ giấy A1 có thể cắt được thành ____ tờ giấy A4.", "8", "A1 = 2 A2 = 4 A3 = 8 A4."],
    ["ve-ki-thuat", "Thông hiểu", "Trắc nghiệm", "Đơn vị độ dài mặc định ghi trên bản vẽ cơ khí (nếu không ghi đơn vị) là:", ["Milimét (mm)", "Mét (m)", "Kilômét (km)", "Xen-ti-mét (cm)"], 0, "Trên bản vẽ cơ khí, kích thước độ dài mặc định tính bằng mm."],
    ["ve-ki-thuat", "Nhận biết", "Trắc nghiệm", "Bản vẽ nào dùng để thể hiện hình dạng bên trong và vị trí phòng ốc của ngôi nhà?", ["Mặt bằng", "Mặt đứng", "Bản vẽ lắp xe đạp", "Sơ đồ khối"], 0, "Mặt bằng là hình cắt bằng thể hiện vị trí tường, cửa, phòng ốc."],
    ["ve-ki-thuat", "Vận dụng", "Trắc nghiệm", "Trên bản vẽ có ghi kích thước là 50 với tỉ lệ 1:2. Kích thước thực tế của chi tiết là:", ["50 mm (trên bản vẽ luôn ghi kích thước thật)", "25 mm", "100 mm", "200 mm"], 0, "Con số kích thước ghi trên bản vẽ luôn là kích thước THẬT của vật thể, không phụ thuộc tỉ lệ."],
    ["ve-ki-thuat", "Vận dụng cao", "Trắc nghiệm", "Trình tự đọc bản vẽ chi tiết đúng quy chuẩn là:", ["Khung tên → Hình biểu diễn → Kích thước → Yêu cầu kĩ thuật", "Kích thước → Khung tên → Yêu cầu kĩ thuật → Hình biểu diễn", "Yêu cầu kĩ thuật → Khung tên → Hình biểu diễn", "Đọc ngẫu nhiên"], 0, "Trình tự chuẩn: Khung tên → Hình biểu diễn → Kích thước → Yêu cầu kĩ thuật."],
    ["ve-ki-thuat", "Thông hiểu", "Đúng/sai", "Khối tròn xoay (hình trụ, hình nón, hình cầu) luôn có hai hình chiếu giống nhau và một hình chiếu là hình tròn. Nhận định này Đúng hay Sai?", ["Đúng", "Sai"], 0, "Đúng. Ví dụ hình trụ có 2 hình chiếu là hình chữ nhật và 1 hình chiếu là hình tròn."],

    ["co-khi", "Nhận biết", "Trắc nghiệm", "Vật liệu nào thuộc nhóm kim loại màu?", ["Nhôm và Đồng", "Gang và Thép", "Nhựa PVC", "Cao su"], 0, "Nhôm, đồng và hợp kim của chúng thuộc nhóm kim loại màu."],
    ["co-khi", "Thông hiểu", "Trắc nghiệm", "Gang khác thép chủ yếu ở đặc điểm nào?", ["Hàm lượng cacbon lớn hơn 2,14% nên cứng và giòn hơn", "Dẻo hơn thép", "Là phi kim loại", "Không chứa sắt"], 0, "Gang có C > 2,14% nên giòn; Thép có C ≤ 2,14% nên dẻo dai."],
    ["co-khi", "Nhận biết", "Trắc nghiệm", "Dụng cụ nào dùng để đo đường kính ngoài, đường kính trong và chiều sâu lỗ chính xác đến 0,02–0,05 mm?", ["Thước cặp", "Thước dây vải", "Búa nguội", "Dũa dẹt"], 0, "Thước cặp dùng đo chính xác kích thước chi tiết cơ khí."],
    ["co-khi", "Vận dụng", "Điền từ", "Bánh dẫn có $D_1 = 30\\text{ cm}$, bánh bị dẫn có $D_2 = 15\\text{ cm}$. Tỉ số truyền $i =$ ____.", "2", "$i = D_1 / D_2 = 30 / 15 = 2$."],
    ["co-khi", "Vận dụng", "Điền từ", "Bánh dẫn $Z_1 = 40$ răng quay $60\\text{ vòng/phút}$, bánh bị dẫn $Z_2 = 20$ răng quay ____ vòng/phút.", "120", "$n_2 = (40/20) \\times 60 = 120\\text{ vòng/phút}$."],
    ["co-khi", "Vận dụng cao", "Trắc nghiệm", "Nếu muốn giảm tốc độ quay (bánh bị dẫn quay chậm hơn bánh dẫn) thì ta phải chọn:", ["Bánh bị dẫn có đường kính/số răng lớn hơn bánh dẫn", "Bánh bị dẫn nhỏ hơn bánh dẫn", "Hai bánh bằng nhau", "Không cần bánh bị dẫn"], 0, "Khi $D_2 > D_1$ thì $i = D_1/D_2 < 1$, tức giảm tốc độ quay."],
    ["co-khi", "Thông hiểu", "Trắc nghiệm", "Bộ truyền động nào giữ tỉ số truyền chính xác tuyệt đối nhờ ăn khớp răng?", ["Truyền động bánh răng / Truyền động xích", "Truyền động đai dẹt", "Truyền động ma sát trụ", "Dây cao su"], 0, "Truyền động ăn khớp (bánh răng, xích) không bị trượt nên giữ đúng tỉ số truyền."],
    ["co-khi", "Nhận biết", "Trắc nghiệm", "Cơ cấu biến chuyển động quay tròn thành chuyển động tịnh tiến qua lại là:", ["Cơ cấu tay quay – con trượt", "Bộ truyền động đai", "Bộ truyền động xích", "Bánh răng nón"], 0, "Tay quay – con trượt biến quay tròn thành tịnh tiến (pít-tông, máy khâu)."],
    ["co-khi", "Thông hiểu", "Đúng/sai", "Khi cưa kim loại, ta phải kẹp chặt vật cần cưa trên ê tô để đảm bảo an toàn và đường cưa thẳng. Nhận định này Đúng hay Sai?", ["Đúng", "Sai"], 0, "Đúng. Kẹp chặt phôi trên ê tô là quy tắc an toàn cơ khí bắt buộc."],
    ["co-khi", "Vận dụng", "Trắc nghiệm", "Thép không gỉ (inox) thường được dùng làm đồ dùng nhà bếp và dụng cụ y tế vì tính chất nổi bật nào?", ["Chống ăn mòn, sáng bóng và bền cơ học", "Rất giòn dễ vỡ", "Cách điện hoàn toàn như nhựa", "Mềm như cao su"], 0, "Inox chống gỉ sét tốt và bền chắc."],

    ["ki-thuat-dien", "Nhận biết", "Trắc nghiệm", "Khoảng cách an toàn tối thiểu khi tiếp xúc gần dây điện cao áp là do yêu cầu:", ["Phòng tránh phóng điện cao áp gây nguy hiểm tính mạng", "Để tiết kiệm điện", "Để dây điện mát hơn", "Không cần giữ khoảng cách"], 0, "Điện cao áp có thể phóng qua không khí gây tai nạn chết người."],
    ["ki-thuat-dien", "Nhận biết", "Trắc nghiệm", "Dụng cụ bảo hộ nào có tác dụng cách điện khi thao tác sửa chữa điện hạ áp?", ["Găng tay cao su cách điện và kìm bọc nhựa cách điện", "Găng tay vải ướt", "Thước sắt", "Dây đồng trần"], 0, "Cao su và nhựa là vật liệu cách điện an toàn."],
    ["ki-thuat-dien", "Thông hiểu", "Trắc nghiệm", "Trong sơ đồ khối mạch điện điều khiển, khối nào có nhiệm vụ tiếp nhận tín hiệu từ môi trường (ánh sáng, nhiệt độ)?", ["Khối cảm biến", "Khối nguồn điện", "Khối phụ tải", "Dây dẫn"], 0, "Cảm biến chuyển đổi đại lượng môi trường thành tín hiệu điện."],
    ["ki-thuat-dien", "Vận dụng", "Trắc nghiệm", "Cảm biến nhiệt độ phù hợp để ứng dụng trong thiết bị nào sau đây?", ["Bình đun nước tự ngắt hoặc quạt tự bật khi phòng nóng", "Đèn tự bật khi trời tối", "Cân điện tử", "Khóa cửa vân tay"], 0, "Cảm biến nhiệt độ đo nhiệt độ để điều khiển làm nóng/làm mát."],
    ["ki-thuat-dien", "Vận dụng", "Điền từ", "Số điện thoại gọi cấp cứu y tế khẩn cấp tại Việt Nam khi có người bị tai nạn điện giật là ____.", "115", "115 là số cấp cứu y tế; 114 là cứu hỏa/cứu nạn."],
    ["ki-thuat-dien", "Thông hiểu", "Đúng/sai", "Có thể dùng sào tre hoặc gậy gỗ khô để gạt dây điện đang chạm vào nạn nhân khi đứng trên ván gỗ khô. Nhận định này Đúng hay Sai?", ["Đúng", "Sai"], 0, "Đúng. Gỗ/tre khô là vật cách điện giúp tách nạn nhân an toàn nếu không kịp cắt cầu dao."],
    ["ki-thuat-dien", "Vận dụng cao", "Trắc nghiệm", "Chức năng chính của cầu dao tự động chống giật (Aptomat RCCB) trong gia đình là:", ["Tự động ngắt mạch nhanh chóng khi phát hiện dòng điện rò qua người hoặc xuống đất", "Tăng điện áp lên 500V", "Làm đèn sáng hơn", "Đo lượng nước tiêu thụ"], 0, "Aptomat chống giật bảo vệ tính mạng khi có sự cố rò điện."],
    ["ki-thuat-dien", "Nhận biết", "Trắc nghiệm", "Đâu là vật liệu DẪN ĐIỆN thường dùng làm lõi dây điện dân dụng?", ["Đồng và Nhôm", "Nhựa PVC", "Thủy tinh", "Gỗ khô"], 0, "Đồng và nhôm dẫn điện tốt."],
    ["ki-thuat-dien", "Thông hiểu", "Trắc nghiệm", "Khi lắp mạch điện điều khiển dùng mô đun cảm biến ánh sáng bật đèn, nguồn điện 12V DC cần chú ý điều gì?", ["Đấu đúng cực dương (+) và cực âm (-) của nguồn một chiều", "Đấu ngược cực cũng được", "Nhúng mạch vào nước", "Cắm trực tiếp vào ổ 220V không qua bộ đổi nguồn"], 0, "Mạch điện tử cảm biến 12V DC phải cấp đúng nguồn một chiều và đúng cực +/-."],
    ["ki-thuat-dien", "Vận dụng", "Trắc nghiệm", "Lắp bóng đèn học dùng cảm biến tiệm cận (siêu âm) giúp giải quyết vấn đề gì?", ["Tự bật/tắt khi có người ngồi vào bàn học, tránh quên tắt đèn gây lãng phí điện", "Làm tăng hóa đơn tiền điện", "Phát nhạc thay loa", "Thay thế máy tính"], 0, "Tự động hóa tiết kiệm điện năng và tiện lợi."],

    ["thiet-ke-ki-thuat", "Nhận biết", "Trắc nghiệm", "Quy trình thiết kế kĩ thuật cơ bản gồm bao nhiêu bước chính?", ["5 bước", "2 bước", "1 bước", "10 bước"], 0, "5 bước: Xác định vấn đề → Tìm hiểu & đề xuất giải pháp → Lựa chọn & lập hồ sơ → Chế tạo nguyên mẫu → Thử nghiệm & hoàn thiện."],
    ["thiet-ke-ki-thuat", "Thông hiểu", "Trắc nghiệm", "Mục đích của bước 'Chế tạo nguyên mẫu và thử nghiệm' là gì?", ["Kiểm tra khả năng hoạt động thực tế của sản phẩm để phát hiện lỗi và cải tiến", "Trang trí cho đẹp rồi bỏ đi", "Bỏ qua bản vẽ", "Tăng giá bán"], 0, "Thử nghiệm nguyên mẫu giúp kiểm chứng thiết kế trước khi hoàn thiện."],
    ["thiet-ke-ki-thuat", "Vận dụng", "Trắc nghiệm", "Khi thiết kế một giá đỡ điện thoại học trực tuyến, tiêu chí nào quan trọng nhất về công năng?", ["Đứng vững chắc, góc nghiêng dễ nhìn màn hình và không che nút bấm", "Phải nặng 20 kg", "Phải làm bằng vàng", "Không đặt được điện thoại"], 0, "Thiết kế luôn ưu tiên công năng sử dụng an toàn và tiện lợi."],
    ["thiet-ke-ki-thuat", "Thông hiểu", "Đúng/sai", "Thiết kế kĩ thuật chỉ cần làm một lần từ đầu đến cuối, không bao giờ phải quay lại chỉnh sửa bản vẽ nếu thử nghiệm chưa đạt. Nhận định này Đúng hay Sai?", ["Sai", "Đúng"], 0, "Sai. Quá trình thiết kế mang tính lặp, có thể quay lại chỉnh sửa giải pháp/bản vẽ khi thử nghiệm chưa đạt."],
    ["thiet-ke-ki-thuat", "Nhận biết", "Trắc nghiệm", "Ngành nghề nào chuyên thiết kế bản vẽ kiến trúc nhà ở, công trình dân dụng?", ["Kiến trúc sư", "Thợ sửa đồng hồ", "Kĩ sư hóa dầu", "Bác sĩ nha khoa"], 0, "Kiến trúc sư thiết kế không gian và bản vẽ công trình."],
    ["thiet-ke-ki-thuat", "Vận dụng", "Trắc nghiệm", "Sử dụng gỗ vụn, tre hoặc nhựa tái chế trong thiết kế sản phẩm học tập thể hiện tiêu chí nào?", ["Thân thiện với môi trường và tiết kiệm chi phí", "Gây ô nhiễm hơn", "Làm sản phẩm nhanh hỏng", "Lãng phí tài nguyên"], 0, "Tái chế vật liệu giúp bảo vệ môi trường và giảm chi phí."]
  ];

  const out = [];
  for (let i = 0; i < 60; i++) {
    const s = seeds[i % seeds.length];
    const [topicKey, level, type, q, optOrAns, ansOrSol, solMaybe] = s;
    const isFill = typeof optOrAns === "string";
    const suffix = i >= seeds.length ? ` (Luyện tập #${i + 1})` : "";
    out.push({
      id: `cnex-${String(i + 1).padStart(2, "0")}`,
      topicKey,
      level,
      type,
      question: q + suffix,
      options: isFill ? undefined : optOrAns,
      answer: isFill ? undefined : ansOrSol,
      accepts: isFill ? [optOrAns] : undefined,
      hints: [
        "Bước 1: Xác định chủ đề bài học (Vẽ KT / Cơ khí / Điện / Thiết kế).",
        "Bước 2: Nhớ lại tiêu chuẩn, công thức hoặc quy tắc an toàn tương ứng.",
        "Bước 3: Đối chiếu đáp án hợp lí nhất."
      ],
      solution: isFill ? solMaybe : (typeof ansOrSol === "string" ? ansOrSol : solMaybe)
    });
  }
  return out;
})();
