window.HOA8_DATA = window.HOA8_DATA || {};

window.HOA8_DATA.exercises = [
  // === CHƯƠNG 1: CHẤT, NGUYÊN TỬ, PHÂN TỬ & CTHH (14 bài) ===
  {
    id: "hex-01", topicKey: "nguyen-tu", chapter: "Chương 1: Nguyên tử & CTHH",
    level: "Nhận biết", type: "Trắc nghiệm",
    question: "Hạt nhân của hầu hết các nguyên tử được cấu tạo bởi những loại hạt nào?",
    options: ["Proton và Neutron", "Proton và Electron", "Neutron và Electron", "Chỉ có Electron"],
    answer: 0,
    hints: [
      "Xác định dữ kiện: Cấu tạo hạt nhân nguyên tử.",
      "Chọn kiến thức: Nguyên tử gồm hạt nhân ở tâm và lớp vỏ xung quanh.",
      "Lập luận: Hạt nhân chứa proton (+) và neutron (không mang điện).",
      "Kiểm tra: Electron (-) chuyển động ở lớp vỏ.",
      "Kết luận: Proton và Neutron."
    ],
    solution: "Hạt nhân nguyên tử gồm hạt proton (mang điện dương) và neutron (không mang điện)."
  },
  {
    id: "hex-02", topicKey: "nguyen-tu", chapter: "Chương 1: Nguyên tử & CTHH",
    level: "Nhận biết", type: "Đúng/sai",
    question: "Nước cất ($\\text{H}_2\\text{O}$) là một đơn chất vì chỉ gồm một loại phân tử nước. Đúng hay sai?",
    options: ["Đúng", "Sai"],
    answer: 1,
    hints: [
      "Xác định dữ kiện: Phân tử nước có công thức $\\text{H}_2\\text{O}$.",
      "Chọn định nghĩa: Đơn chất tạo từ 1 nguyên tố hóa học; Hợp chất tạo từ 2 nguyên tố trở lên.",
      "Lập luận: $\\text{H}_2\\text{O}$ tạo từ 2 nguyên tố là H và O.",
      "Kiểm tra: Nước cất là chất tinh khiết nhưng là HỢP CHẤT.",
      "Kết luận: Sai."
    ],
    solution: "Sai. Nước ($\\text{H}_2\\text{O}$) tạo nên từ 2 nguyên tố hóa học (H và O) nên là hợp chất."
  },
  {
    id: "hex-03", topicKey: "nguyen-tu", chapter: "Chương 1: Nguyên tử & CTHH",
    level: "Nhận biết", type: "Điền vào chỗ trống",
    question: "Nguyên tử Natri (Na) có 11 proton trong hạt nhân. Số electron ở lớp vỏ của nguyên tử Na là ____.",
    answerText: "11",
    accepts: ["11"],
    hints: [
      "Xác định dữ kiện: Số $p = 11$.",
      "Chọn quy tắc: Nguyên tử trung hòa điện nên số $p =$ số $e$.",
      "Thay số: $e = 11$.",
      "Kiểm tra đơn vị: 11 hạt electron.",
      "Kết luận: 11."
    ],
    solution: "Vì nguyên tử trung hòa về điện nên số electron = số proton = <strong>11</strong>."
  },
  {
    id: "hex-04", topicKey: "nguyen-tu", chapter: "Chương 1: Nguyên tử & CTHH",
    level: "Thông hiểu", type: "Tính toán hóa học",
    question: "Phân tử khối của khí Cacbon đioxit ($\\text{CO}_2$, biết C = 12, O = 16) là ____ amu.",
    answerText: "44",
    accepts: ["44", "44 amu"],
    hints: [
      "Xác định dữ kiện: 1 nguyên tử C (12) và 2 nguyên tử O (16).",
      "Chọn công thức: $\\text{PTK} = 1 \\cdot 12 + 2 \\cdot 16$.",
      "Thay số: $12 + 32 = 44$.",
      "Kiểm tra đơn vị: amu (đvC).",
      "Kết luận: 44."
    ],
    solution: "$\\text{PTK}(\\text{CO}_2) = 12 + 2 \\cdot 16 = 44\\text{ amu}$."
  },
  {
    id: "hex-05", topicKey: "nguyen-tu", chapter: "Chương 1: Nguyên tử & CTHH",
    level: "Thông hiểu", type: "Tính toán hóa học",
    question: "Phân tử khối của Axit sunfuric ($\\text{H}_2\\text{SO}_4$, biết H=1, S=32, O=16) là ____ amu.",
    answerText: "98",
    accepts: ["98", "98 amu"],
    hints: [
      "Xác định dữ kiện: 2H, 1S, 4O.",
      "Chọn công thức: $2\\cdot 1 + 1\\cdot 32 + 4\\cdot 16$.",
      "Thay số: $2 + 32 + 64 = 98$.",
      "Kiểm tra đơn vị: amu.",
      "Kết luận: 98."
    ],
    solution: "$\\text{PTK}(\\text{H}_2\\text{SO}_4) = 2 + 32 + 64 = 98\\text{ amu}$."
  },
  {
    id: "hex-06", topicKey: "nguyen-tu", chapter: "Chương 1: Nguyên tử & CTHH",
    level: "Thông hiểu", type: "Trắc nghiệm",
    question: "Dựa vào công thức hóa học $\\text{Al}_2(\\text{SO}_4)_3$, nhận xét nào sau đây là ĐÚNG về thành phần cấu tạo của phân tử?",
    options: [
      "Gồm 2 nguyên tử Al, 3 nguyên tử S và 12 nguyên tử O",
      "Gồm 2 nguyên tử Al, 1 nguyên tử S và 4 nguyên tử O",
      "Gồm 1 nguyên tử Al, 3 nguyên tử S và 7 nguyên tử O",
      "Là đơn chất kim loại nhôm"
    ],
    answer: 0,
    hints: [
      "Xác định dữ kiện: Công thức hóa học $\\text{Al}_2(\\text{SO}_4)_3$.",
      "Chọn quy tắc đếm: Chỉ số ngoài ngoặc nhân với chỉ số từng nguyên tố trong ngoặc.",
      "Thay số: Al có $2$, S có $1 \\cdot 3 = 3$, O có $4 \\cdot 3 = 12$.",
      "Kiểm tra: $2 + 3 + 12 = 17$ nguyên tử.",
      "Kết luận: 2 Al, 3 S, 12 O."
    ],
    solution: "Trong 1 phân tử $\\text{Al}_2(\\text{SO}_4)_3$ có $2$ nguyên tử Al, $3$ nguyên tử S và $4 \\cdot 3 = 12$ nguyên tử O."
  },
  {
    id: "hex-07", topicKey: "nguyen-tu", chapter: "Chương 1: Nguyên tử & CTHH",
    level: "Vận dụng", type: "Điền vào chỗ trống",
    question: "Phân tử khối của sắt(III) oxit $\\text{Fe}_2\\text{O}_3$ (biết $\\text{Fe} = 56, \\text{O} = 16$) là ____ amu.",
    answerText: "160",
    accepts: ["160", "160 amu"],
    hints: [
      "Xác định dữ kiện: $\\text{Fe}_2\\text{O}_3$, $\\text{Fe} = 56$, $\\text{O} = 16$.",
      "Chọn công thức: $\\text{PTK}(\\text{Fe}_2\\text{O}_3) = 2 \\cdot 56 + 3 \\cdot 16$.",
      "Thay số: $112 + 48 = 160$.",
      "Kiểm tra: Đơn vị amu.",
      "Kết luận: 160."
    ],
    solution: "$\\text{PTK}(\\text{Fe}_2\\text{O}_3) = 2 \\cdot 56 + 3 \\cdot 16 = 160\\text{ amu}$."
  },
  {
    id: "hex-08", topicKey: "nguyen-tu", chapter: "Chương 1: Nguyên tử & CTHH",
    level: "Vận dụng", type: "Trắc nghiệm",
    question: "Nguyên tố X tạo với Oxi hợp chất $\\text{XO}$ có phân tử khối là $56\\text{ amu}$ (O = 16). X là nguyên tố nào?",
    options: ["Canxi (Ca = 40)", "Magie (Mg = 24)", "Sắt (Fe = 56)", "Đồng (Cu = 64)"],
    answer: 0,
    hints: [
      "Xác định dữ kiện: $\\text{PTK}(\\text{XO}) = M_X + 16 = 56$.",
      "Chọn công thức: $M_X = 56 - 16$.",
      "Thay số: $M_X = 40$.",
      "Kiểm tra: Nguyên tử khối 40 là Canxi (Ca).",
      "Kết luận: Canxi (Ca)."
    ],
    solution: "$M_X = 56 - 16 = 40 \\Rightarrow X$ là Canxi (Ca)."
  },
  {
    id: "hex-09", topicKey: "nguyen-tu", chapter: "Chương 1: Nguyên tử & CTHH",
    level: "Nhận biết", type: "Trắc nghiệm",
    question: "Trong các chất sau, dãy nào chỉ gồm các <strong>đơn chất</strong>?",
    options: ["$\\text{Fe}, \\text{O}_2, \\text{Al}, \\text{H}_2$", "$\\text{H}_2\\text{O}, \\text{NaCl}, \\text{Fe}$", "$\\text{CO}_2, \\text{O}_2, \\text{N}_2$", "$\\text{HCl}, \\text{CaO}, \\text{Cu}$"],
    answer: 0,
    hints: [
      "Xác định dữ kiện: Đơn chất chỉ gồm 1 nguyên tố hóa học.",
      "Chọn tiêu chí: Loại bỏ các công thức có từ 2 ký hiệu nguyên tố trở lên.",
      "Lập luận: $\\text{Fe}, \\text{O}_2, \\text{Al}, \\text{H}_2$ mỗi chất chỉ có 1 nguyên tố.",
      "Kiểm tra: Các đáp án khác đều có hợp chất ($\\text{H}_2\\text{O}, \\text{CO}_2, \\text{HCl}$).",
      "Kết luận: Đáp án 1."
    ],
    solution: "$\\text{Fe}, \\text{O}_2, \\text{Al}, \\text{H}_2$ đều cấu tạo từ 1 nguyên tố hóa học → đơn chất."
  },
  {
    id: "hex-10", topicKey: "nguyen-tu", chapter: "Chương 1: Nguyên tử & CTHH",
    level: "Thông hiểu", type: "Trắc nghiệm",
    question: "Cách viết $3\\text{H}_2\\text{O}$ có ý nghĩa gì?",
    options: ["3 phân tử nước", "3 nguyên tử hiđro và 1 nguyên tử oxi", "3 nguyên tố nước", "1 phân tử nước nặng 3g"],
    answer: 0,
    hints: [
      "Xác định dữ kiện: Hệ số 3 đứng trước công thức hóa học $\\text{H}_2\\text{O}$.",
      "Chọn quy ước: Hệ số đứng trước CTHH chỉ số phân tử.",
      "Lập luận: $3\\text{H}_2\\text{O}$ chỉ 3 phân tử nước.",
      "Kiểm tra: Chính xác.",
      "Kết luận: 3 phân tử nước."
    ],
    solution: "Hệ số đứng trước CTHH biểu thị số phân tử của chất đó → 3 phân tử nước."
  },
  {
    id: "hex-11", topicKey: "nguyen-tu", chapter: "Chương 1: Nguyên tử & CTHH",
    level: "Vận dụng cao", type: "Tính toán hóa học",
    question: "Một hợp chất $X_2(\\text{SO}_4)_3$ có phân tử khối là $342\\text{ amu}$ (S = 32, O = 16). Nguyên tử khối của X là ____ amu.",
    answerText: "27",
    accepts: ["27", "27 amu"],
    hints: [
      "Xác định dữ kiện: $\\text{PTK}(\\text{SO}_4) = 32 + 4\\cdot 16 = 96$.",
      "Chọn công thức: $2\\cdot M_X + 3\\cdot 96 = 342$.",
      "Thay số: $2\\cdot M_X + 288 = 342 \\Rightarrow 2\\cdot M_X = 54 \\Rightarrow M_X = 27$.",
      "Kiểm tra: 27 là Nhôm (Al), hợp chất $\\text{Al}_2(\\text{SO}_4)_3$.",
      "Kết luận: 27."
    ],
    solution: "$2M_X + 3(32 + 64) = 342 \\Rightarrow 2M_X = 54 \\Rightarrow M_X = 27\\text{ (Al)}$."
  },
  {
    id: "hex-12", topicKey: "nguyen-tu", chapter: "Chương 1: Nguyên tử & CTHH",
    level: "Nhận biết", type: "Trắc nghiệm",
    question: "Số hiệu nguyên tử (Z) trong ô nguyên tố của Bảng tuần hoàn cho biết điều gì?",
    options: ["Số proton trong hạt nhân (và bằng số electron)", "Số neutron trong hạt nhân", "Khối lượng riêng của chất", "Nhiệt độ sôi"],
    answer: 0,
    hints: [
      "Xác định dữ kiện: Ý nghĩa số hiệu nguyên tử Z.",
      "Chọn kiến thức: Số thứ tự ô = Z = số p = số e.",
      "Lập luận: Đáp án 1.",
      "Kiểm tra: Chính xác.",
      "Kết luận: Số proton (= số electron)."
    ],
    solution: "Số hiệu nguyên tử $Z$ bằng số đơn vị điện tích hạt nhân (số proton = số electron)."
  },
  {
    id: "hex-13", topicKey: "nguyen-tu", chapter: "Chương 1: Nguyên tử & CTHH",
    level: "Thông hiểu", type: "Nối chất – công thức – loại hợp chất",
    question: "Ghép đúng Tên – Ký hiệu hóa học: Ký hiệu của các nguyên tố Sắt, Đồng, Natri, Kali lần lượt là:",
    options: ["Fe, Cu, Na, K", "S, D, N, K", "Fe, Co, Na, Ca", "Ag, Cu, Na, K"],
    answer: 0,
    hints: [
      "Xác định dữ kiện: Ký hiệu hóa học chuẩn quốc tế (tên Latin).",
      "Chọn kiến thức: Sắt (Ferrum = Fe), Đồng (Cuprum = Cu), Natri (Na), Kali (K).",
      "Lập luận: Fe, Cu, Na, K.",
      "Kiểm tra: Ag là Bạc, Ca là Canxi.",
      "Kết luận: Fe, Cu, Na, K."
    ],
    solution: "Sắt: Fe, Đồng: Cu, Natri: Na, Kali: K."
  },
  {
    id: "hex-14", topicKey: "nguyen-tu", chapter: "Chương 1: Nguyên tử & CTHH",
    level: "Vận dụng", type: "Bài tập thực tiễn",
    question: "Khí Ozon ($\\text{O}_3$) trên tầng bình lưu giúp chắn tia cực tím bảo vệ Trái Đất. Phân tử khối của khí Ozon là ____ amu.",
    answerText: "48",
    accepts: ["48", "48 amu"],
    hints: [
      "Xác định dữ kiện: CTHH là $\\text{O}_3$, O = 16.",
      "Chọn công thức: $3 \\cdot 16$.",
      "Thay số: $48$.",
      "Kiểm tra đơn vị: amu.",
      "Kết luận: 48."
    ],
    solution: "$\\text{PTK}(\\text{O}_3) = 3 \\cdot 16 = 48\\text{ amu}$."
  },

  // === CHƯƠNG 2: PHẢN ỨNG HÓA HỌC & CÂN BẰNG PTHH (12 bài) ===
  {
    id: "hex-15", topicKey: "phan-ung", chapter: "Chương 2: Phản ứng & PTHH",
    level: "Nhận biết", type: "Trắc nghiệm",
    question: "Quá trình nào sau đây là <strong>hiện tượng vật lí</strong>?",
    options: [
      "Nước đá tan chảy thành nước lỏng",
      "Đốt cháy củi trong bếp",
      "Sữa để lâu bị lên men chua",
      "Thức ăn bị ôi thiu"
    ],
    answer: 0,
    hints: [
      "Xác định dữ kiện: Hiện tượng vật lí không sinh ra chất mới.",
      "Chọn tiêu chí: Chỉ thay đổi thể (rắn → lỏng) mà vẫn là $\\text{H}_2\\text{O}$.",
      "Lập luận: Nước đá tan vẫn là nước.",
      "Kiểm tra: Đốt củi, lên men, ôi thiu đều tạo chất mới.",
      "Kết luận: Nước đá tan chảy."
    ],
    solution: "Nước đá tan chảy chỉ là sự chuyển thể của $\\text{H}_2\\text{O}$, không có chất mới tạo thành."
  },
  {
    id: "hex-16", topicKey: "phan-ung", chapter: "Chương 2: Phản ứng & PTHH",
    level: "Thông hiểu", type: "Cân bằng phương trình hóa học",
    question: "Hệ số cân bằng của PTHH: $a\\text{Fe} + b\\text{O}_2 \\xrightarrow{t^\\circ} c\\text{Fe}_3\\text{O}_4$ lần lượt $(a, b, c)$ là:",
    options: ["$3, 2, 1$", "$2, 3, 1$", "$3, 4, 1$", "$1, 2, 1$"],
    answer: 0,
    hints: [
      "Xác định dữ kiện: Số nguyên tử Fe và O ở sản phẩm $\\text{Fe}_3\\text{O}_4$ là 3 Fe và 4 O.",
      "Chọn cách cân bằng: Đặt $c = 1 \\Rightarrow$ cần $3\\text{Fe}$ ($a=3$) và $2\\text{O}_2$ ($b=2$, vì $2\\cdot 2 = 4$).",
      "Thay số: $3\\text{Fe} + 2\\text{O}_2 \\rightarrow \\text{Fe}_3\\text{O}_4$.",
      "Kiểm tra: Trái: 3 Fe, 4 O; Phải: 3 Fe, 4 O.",
      "Kết luận: 3, 2, 1."
    ],
    solution: "$3\\text{Fe} + 2\\text{O}_2 \\xrightarrow{t^\\circ} \\text{Fe}_3\\text{O}_4$."
  },
  {
    id: "hex-17", topicKey: "phan-ung", chapter: "Chương 2: Phản ứng & PTHH",
    level: "Thông hiểu", type: "Cân bằng phương trình hóa học",
    question: "Tổng các hệ số nguyên tối giản của PTHH sau khi cân bằng: $\\text{Al} + \\text{HCl} \\rightarrow \\text{AlCl}_3 + \\text{H}_2$ là ____.",
    answerText: "13",
    accepts: ["13"],
    hints: [
      "Xác định dữ kiện: Phương trình $\\text{Al} + \\text{HCl} \\rightarrow \\text{AlCl}_3 + \\text{H}_2$.",
      "Chọn cách cân bằng: BCNN của Cl (3) và H (2) là 6 → đặt 6 trước HCl.",
      "Thay số: $2\\text{Al} + 6\\text{HCl} \\rightarrow 2\\text{AlCl}_3 + 3\\text{H}_2$.",
      "Kiểm tra: Tổng hệ số = $2 + 6 + 2 + 3 = 13$.",
      "Kết luận: 13."
    ],
    solution: "$2\\text{Al} + 6\\text{HCl} \\rightarrow 2\\text{AlCl}_3 + 3\\text{H}_2$. Tổng hệ số $= 2+6+2+3 = 13$."
  },
  {
    id: "hex-18", topicKey: "phan-ung", chapter: "Chương 2: Phản ứng & PTHH",
    level: "Vận dụng", type: "Tính toán hóa học",
    question: "Nung $100\\text{ g}$ đá vôi ($\\text{CaCO}_3$) thu được $56\\text{ g}$ vôi sống ($\\text{CaO}$) và $m$ gam khí $\\text{CO}_2$. Giá trị của $m$ là ____ g.",
    answerText: "44",
    accepts: ["44", "44g", "44 g"],
    hints: [
      "Xác định dữ kiện: $m_{\\text{CaCO}_3} = 100\\text{ g}$, $m_{\\text{CaO}} = 56\\text{ g}$.",
      "Chọn công thức: ĐLBTKL $m_{\\text{CaCO}_3} = m_{\\text{CaO}} + m_{\\text{CO}_2}$.",
      "Thay số: $100 = 56 + m \\Rightarrow m = 44$.",
      "Kiểm tra đơn vị: gam (g).",
      "Kết luận: 44 g."
    ],
    solution: "Theo ĐLBTKL: $m_{\\text{CO}_2} = 100 - 56 = 44\\text{ g}$."
  },
  {
    id: "hex-19", topicKey: "phan-ung", chapter: "Chương 2: Phản ứng & PTHH",
    level: "Vận dụng", type: "Cân bằng phương trình hóa học",
    question: "Hệ số cân bằng của $\\text{O}_2$ trong phản ứng đốt cháy khí Metan: $\\text{CH}_4 + \\text{O}_2 \\xrightarrow{t^\\circ} \\text{CO}_2 + 2\\text{H}_2\\text{O}$ là ____.",
    answerText: "2",
    accepts: ["2"],
    hints: [
      "Xác định dữ kiện: Sản phẩm có $1\\text{ CO}_2$ (2 O) và $2\\text{ H}_2\\text{O}$ (2 O).",
      "Chọn cách cân bằng: Tổng số nguyên tử O bên phải = $2 + 2 = 4$.",
      "Thay số: Bên trái cần $4 : 2 = 2$ phân tử $\\text{O}_2$.",
      "Kiểm tra: $\\text{CH}_4 + 2\\text{O}_2 \\rightarrow \\text{CO}_2 + 2\\text{H}_2\\text{O}$.",
      "Kết luận: 2."
    ],
    solution: "Số nguyên tử O bên phải là $2 + 2 = 4$, nên hệ số của $\\text{O}_2$ là <strong>2</strong>."
  },
  {
    id: "hex-20", topicKey: "phan-ung", chapter: "Chương 2: Phản ứng & PTHH",
    level: "Nhận biết", type: "Đúng/sai",
    question: "Trong phản ứng hóa học, số lượng phân tử các chất luôn giữ nguyên không đổi trước và sau phản ứng. Đúng hay sai?",
    options: ["Đúng", "Sai"],
    answer: 1,
    hints: [
      "Xác định dữ kiện: So sánh bảo toàn nguyên tử và số phân tử.",
      "Chọn kiến thức: Trong PƯHH, số NGUYÊN TỬ mỗi nguyên tố bảo toàn, còn phân tử chất cũ biến thành phân tử chất mới nên số phân tử có thể thay đổi.",
      "Lập luận: Ví dụ $2\\text{H}_2 + \\text{O}_2 \\rightarrow 2\\text{H}_2\\text{O}$ (3 phân tử thành 2 phân tử).",
      "Kiểm tra: Sai.",
      "Kết luận: Sai."
    ],
    solution: "Sai. Số nguyên tử mỗi nguyên tố được bảo toàn, còn số phân tử có thể thay đổi."
  },
  {
    id: "hex-21", topicKey: "phan-ung", chapter: "Chương 2: Phản ứng & PTHH",
    level: "Thông hiểu", type: "Cân bằng phương trình hóa học",
    question: "Cân bằng PTHH: $\\text{P} + \\text{O}_2 \\xrightarrow{t^\\circ} \\text{P}_2\\text{O}_5$. Hệ số lần lượt là:",
    options: ["$4, 5, 2$", "$2, 5, 1$", "$4, 2, 2$", "$2, 3, 1$"],
    answer: 0,
    hints: [
      "Xác định dữ kiện: O bên trái là 2, bên phải là 5.",
      "Chọn cách cân bằng: BCNN(2, 5) = 10 → đặt 5 trước $\\text{O}_2$, 2 trước $\\text{P}_2\\text{O}_5$.",
      "Thay số: Bên phải có $2\\cdot 2 = 4\\text{ P}$ → đặt 4 trước P.",
      "Kiểm tra: $4\\text{P} + 5\\text{O}_2 \\rightarrow 2\\text{P}_2\\text{O}_5$.",
      "Kết luận: 4, 5, 2."
    ],
    solution: "$4\\text{P} + 5\\text{O}_2 \\xrightarrow{t^\\circ} 2\\text{P}_2\\text{O}_5$."
  },
  {
    id: "hex-22", topicKey: "phan-ung", chapter: "Chương 2: Phản ứng & PTHH",
    level: "Vận dụng", type: "Tính toán hóa học",
    question: "Đốt cháy hoàn toàn $12\\text{ g}$ Cacbon trong khí Oxi thu được $44\\text{ g}$ khí $\\text{CO}_2$. Khối lượng khí Oxi đã tham gia phản ứng là ____ g.",
    answerText: "32",
    accepts: ["32", "32g", "32 g"],
    hints: [
      "Xác định dữ kiện: $m_{\\text{C}} = 12\\text{ g}$, $m_{\\text{CO}_2} = 44\\text{ g}$.",
      "Chọn công thức: $m_{\\text{C}} + m_{\\text{O}_2} = m_{\\text{CO}_2}$.",
      "Thay số: $m_{\\text{O}_2} = 44 - 12 = 32$.",
      "Kiểm tra đơn vị: gam.",
      "Kết luận: 32 g."
    ],
    solution: "Theo ĐLBTKL: $m_{\\text{O}_2} = 44 - 12 = 32\\text{ g}$."
  },
  {
    id: "hex-23", topicKey: "phan-ung", chapter: "Chương 2: Phản ứng & PTHH",
    level: "Vận dụng cao", type: "Cân bằng phương trình hóa học",
    question: "Hệ số của $\\text{NaOH}$ trong PTHH: $\\text{FeCl}_3 + \\text{NaOH} \\rightarrow \\text{Fe(OH)}_3\\downarrow + \\text{NaCl}$ là ____.",
    answerText: "3",
    accepts: ["3"],
    hints: [
      "Xác định dữ kiện: Sản phẩm có 3 nhóm OH trong $\\text{Fe(OH)}_3$ và 3 Cl trong $\\text{FeCl}_3$.",
      "Chọn cách cân bằng: Đặt 3 trước NaOH và 3 trước NaCl.",
      "Thay số: $\\text{FeCl}_3 + 3\\text{NaOH} \\rightarrow \\text{Fe(OH)}_3 + 3\\text{NaCl}$.",
      "Kiểm tra: 1 Fe, 3 Cl, 3 Na, 3 OH đều bằng nhau.",
      "Kết luận: 3."
    ],
    solution: "$\\text{FeCl}_3 + 3\\text{NaOH} \\rightarrow \\text{Fe(OH)}_3\\downarrow + 3\\text{NaCl}$."
  },
  {
    id: "hex-24", topicKey: "phan-ung", chapter: "Chương 2: Phản ứng & PTHH",
    level: "Thông hiểu", type: "Trắc nghiệm",
    question: "Dấu hiệu nào KHÔNG phải là dấu hiệu nhận biết có phản ứng hóa học xảy ra?",
    options: [
      "Chỉ thay đổi hình dạng khi bẻ cong thanh sắt",
      "Có chất kết tủa không tan xuất hiện",
      "Có bọt khí sủi lên",
      "Dung dịch đổi màu"
    ],
    answer: 0,
    hints: [
      "Xác định dữ kiện: Dấu hiệu PƯHH gồm đổi màu, sủi khí, kết tủa, tỏa nhiệt/phát sáng.",
      "Lập luận: Bẻ cong thanh sắt chỉ đổi hình dạng (vật lí).",
      "Kiểm tra: Đáp án 1.",
      "Kết luận: Đáp án 1."
    ],
    solution: "Bẻ cong thanh sắt là biến dạng vật lí, không tạo chất mới."
  },
  {
    id: "hex-25", topicKey: "phan-ung", chapter: "Chương 2: Phản ứng & PTHH",
    level: "Vận dụng", type: "Bài tập thực tiễn",
    question: "Vì sao khi đốt than trong lò, người ta thường làm các lỗ thông gió dưới đáy bếp và thổi nhẹ không khí vào?",
    options: [
      "Để cung cấp đủ khí Oxi ($\\text{O}_2$) giúp phản ứng cháy xảy ra hoàn toàn và tỏa nhiều nhiệt",
      "Để làm nguội than nhanh hơn",
      "Để tăng lượng khí Nitơ",
      "Để tạo ra hiện tượng vật lí"
    ],
    answer: 0,
    hints: [
      "Xác định dữ kiện: Phản ứng cháy cần $\\text{O}_2$.",
      "Lập luận: Tăng diện tích tiếp xúc và lượng $\\text{O}_2$ giúp cháy mạnh hơn.",
      "Kiểm tra: Đáp án 1.",
      "Kết luận: Cung cấp đủ $\\text{O}_2$."
    ],
    solution: "Cung cấp đủ khí Oxi giúp nhiên liệu cháy hoàn toàn, hạn chế sinh khí độc CO."
  },
  {
    id: "hex-26", topicKey: "phan-ung", chapter: "Chương 2: Phản ứng & PTHH",
    level: "Vận dụng cao", type: "Tính toán hóa học",
    question: "Cho $m$ gam Magie (Mg) tác dụng với $7.3\\text{ g}$ axit HCl thu được $9.5\\text{ g}$ muối $\\text{MgCl}_2$ và $0.2\\text{ g}$ khí $\\text{H}_2$. Giá trị của $m$ là ____ g.",
    answerText: "2.4",
    accepts: ["2.4", "2,4", "2.4g"],
    hints: [
      "Xác định dữ kiện: $m_{\\text{HCl}}=7.3, m_{\\text{MgCl}_2}=9.5, m_{\\text{H}_2}=0.2$.",
      "Chọn công thức: $m_{\\text{Mg}} + 7.3 = 9.5 + 0.2$.",
      "Thay số: $m_{\\text{Mg}} = 9.7 - 7.3 = 2.4$.",
      "Kiểm tra đơn vị: gam.",
      "Kết luận: 2.4 g."
    ],
    solution: "Theo ĐLBTKL: $m = 9.5 + 0.2 - 7.3 = 2.4\\text{ g}$."
  },

  // === CHƯƠNG 3: MOL & TÍNH TOÁN HÓA HỌC (14 bài) ===
  {
    id: "hex-27", topicKey: "mol", chapter: "Chương 3: Mol & Tính toán",
    level: "Nhận biết", type: "Trắc nghiệm",
    question: "1 mol nguyên tử hoặc phân tử của bất kỳ chất nào đều chứa khoảng bao nhiêu hạt (số Avogadro $N_A$)?",
    options: ["$6.022 \\times 10^{23}$", "$6.022 \\times 10^{20}$", "$3.14 \\times 10^{23}$", "$1000$"],
    answer: 0,
    hints: [
      "Xác định dữ kiện: Hằng số Avogadro.",
      "Chọn kiến thức: $N_A \\approx 6.022 \\times 10^{23}$.",
      "Kiểm tra: Chính xác.",
      "Kết luận: $6.022 \\times 10^{23}$."
    ],
    solution: "1 mol chứa $N_A \\approx 6.022 \\times 10^{23}$ hạt vi mô."
  },
  {
    id: "hex-28", topicKey: "mol", chapter: "Chương 3: Mol & Tính toán",
    level: "Thông hiểu", type: "Tính toán hóa học",
    question: "Số mol của $11.2\\text{ g}$ Sắt (Fe, M = 56) là ____ mol.",
    answerText: "0.2",
    accepts: ["0.2", "0,2", "0.2 mol"],
    hints: [
      "Xác định dữ kiện: $m = 11.2\\text{ g}, M = 56\\text{ g/mol}$.",
      "Chọn công thức: $n = \\frac{m}{M}$.",
      "Thay số: $n = 11.2 : 56 = 0.2$.",
      "Kiểm tra đơn vị: mol.",
      "Kết luận: 0.2 mol."
    ],
    solution: "$n_{\\text{Fe}} = \\frac{11.2}{56} = 0.2\\text{ mol}$."
  },
  {
    id: "hex-29", topicKey: "mol", chapter: "Chương 3: Mol & Tính toán",
    level: "Thông hiểu", type: "Tính toán hóa học",
    question: "Khối lượng của $0.5\\text{ mol}$ khí $\\text{O}_2$ (O = 16) là ____ g.",
    answerText: "16",
    accepts: ["16", "16g", "16 g"],
    hints: [
      "Xác định dữ kiện: $n = 0.5\\text{ mol}$, $M_{\\text{O}_2} = 2 \\cdot 16 = 32\\text{ g/mol}$.",
      "Chọn công thức: $m = n \\cdot M$.",
      "Thay số: $m = 0.5 \\cdot 32 = 16$.",
      "Kiểm tra đơn vị: gam.",
      "Kết luận: 16 g."
    ],
    solution: "$m_{\\text{O}_2} = 0.5 \\cdot 32 = 16\\text{ g}$."
  },
  {
    id: "hex-30", topicKey: "mol", chapter: "Chương 3: Mol & Tính toán",
    level: "Thông hiểu", type: "Tính toán hóa học",
    question: "Ở điều kiện chuẩn ($25^\\circ\\text{C}, 1\\text{ bar}$, $V_m = 24.79\\text{ L/mol}$), thể tích của $0.2\\text{ mol}$ khí $\\text{H}_2$ là ____ lít.",
    answerText: "4.958",
    accepts: ["4.958", "4,958", "4.96", "4,96"],
    hints: [
      "Xác định dữ kiện: $n = 0.2\\text{ mol}$, đkc $24.79\\text{ L/mol}$.",
      "Chọn công thức: $V = n \\cdot 24.79$.",
      "Thay số: $0.2 \\cdot 24.79 = 4.958$.",
      "Kiểm tra đơn vị: lít.",
      "Kết luận: 4.958 lít."
    ],
    solution: "$V = 0.2 \\cdot 24.79 = 4.958\\text{ lít}$."
  },
  {
    id: "hex-31", topicKey: "mol", chapter: "Chương 3: Mol & Tính toán",
    level: "Vận dụng", type: "Trắc nghiệm",
    question: "Tỉ khối của khí $\\text{SO}_2$ ($M = 64$) đối với khí $\\text{O}_2$ ($M = 32$) là:",
    options: ["2 (nặng gấp 2 lần $\\text{O}_2$)", "0.5 (nhẹ bằng nửa $\\text{O}_2$)", "32", "4"],
    answer: 0,
    hints: [
      "Xác định dữ kiện: $M_{\\text{SO}_2} = 64, M_{\\text{O}_2} = 32$.",
      "Chọn công thức: $d_{\\text{SO}_2/\\text{O}_2} = \\frac{64}{32}$.",
      "Thay số: $64 : 32 = 2$.",
      "Kiểm tra: Nặng gấp 2 lần.",
      "Kết luận: 2."
    ],
    solution: "$d_{\\text{SO}_2/\\text{O}_2} = \\frac{64}{32} = 2$."
  },
  {
    id: "hex-32", topicKey: "mol", chapter: "Chương 3: Mol & Tính toán",
    level: "Vận dụng", type: "Tính toán hóa học",
    question: "Thành phần phần trăm khối lượng của Canxi (Ca = 40) trong $\\text{CaCO}_3$ (M = 100) là ____ %.",
    answerText: "40",
    accepts: ["40", "40%"],
    hints: [
      "Xác định dữ kiện: $M_{\\text{Ca}} = 40$, $M_{\\text{CaCO}_3} = 40 + 12 + 48 = 100$.",
      "Chọn công thức: $\\%m_{\\text{Ca}} = \\frac{40}{100} \\cdot 100\\%$.",
      "Thay số: $40\\%$.",
      "Kiểm tra đơn vị: %.",
      "Kết luận: 40%."
    ],
    solution: "$\\%m_{\\text{Ca}} = \\frac{40}{100} \\cdot 100\\% = 40\\%$."
  },
  {
    id: "hex-33", topicKey: "mol", chapter: "Chương 3: Mol & Tính toán",
    level: "Vận dụng", type: "Tính toán hóa học",
    question: "Cho $6.5\\text{ g}$ Kẽm (Zn = 65) tác dụng hoàn toàn với axit $\\text{HCl}$ theo PTHH: $\\text{Zn} + 2\\text{HCl} \\rightarrow \\text{ZnCl}_2 + \\text{H}_2\\uparrow$. Số mol khí $\\text{H}_2$ thu được là ____ mol.",
    answerText: "0.1",
    accepts: ["0.1", "0,1"],
    hints: [
      "Xác định dữ kiện: $m_{\\text{Zn}} = 6.5\\text{ g} \\Rightarrow n_{\\text{Zn}} = 6.5 : 65 = 0.1\\text{ mol}$.",
      "Chọn công thức: Theo PTHH, tỉ lệ $n_{\\text{H}_2} = n_{\\text{Zn}}$.",
      "Thay số: $n_{\\text{H}_2} = 0.1\\text{ mol}$.",
      "Kiểm tra đơn vị: mol.",
      "Kết luận: 0.1 mol."
    ],
    solution: "$n_{\\text{Zn}} = \\frac{6.5}{65} = 0.1\\text{ mol}$. Theo PTHH: $n_{\\text{H}_2} = n_{\\text{Zn}} = 0.1\\text{ mol}$."
  },
  {
    id: "hex-34", topicKey: "mol", chapter: "Chương 3: Mol & Tính toán",
    level: "Vận dụng cao", type: "Tính toán hóa học",
    question: "Đốt cháy $5.4\\text{ g}$ Nhôm (Al = 27) trong bình chứa $0.2\\text{ mol}$ khí $\\text{O}_2$ theo PTHH: $4\\text{Al} + 3\\text{O}_2 \\xrightarrow{t^\\circ} 2\\text{Al}_2\\text{O}_3$. Sau phản ứng chất nào còn dư?",
    options: ["Khí $\\text{O}_2$ dư", "Nhôm ($\\text{Al}$) dư", "Cả hai vừa hết", "Không phản ứng"],
    answer: 0,
    hints: [
      "Xác định dữ kiện: $n_{\\text{Al}} = 5.4 : 27 = 0.2\\text{ mol}$; $n_{\\text{O}_2} = 0.2\\text{ mol}$.",
      "Chọn công thức: So sánh $\\frac{n_{\\text{Al}}}{4}$ và $\\frac{n_{\\text{O}_2}}{3}$.",
      "Thay số: $\\frac{0.2}{4} = 0.05 < \\frac{0.2}{3} \\approx 0.067$.",
      "Kiểm tra: Al hết trước, $\\text{O}_2$ dư ($0.2 - 0.15 = 0.05\\text{ mol}$).",
      "Kết luận: Khí $\\text{O}_2$ dư."
    ],
    solution: "Vì $\\frac{0.2}{4} < \\frac{0.2}{3}$ nên Al phản ứng hết, khí $\\text{O}_2$ còn dư $0.05\\text{ mol}$."
  },
  {
    id: "hex-35", topicKey: "mol", chapter: "Chương 3: Mol & Tính toán",
    level: "Vận dụng", type: "Tính toán hóa học",
    question: "Nung $10\\text{ g}$ $\\text{CaCO}_3$ (M = 100) với hiệu suất phản ứng $80\\%$ theo PTHH $\\text{CaCO}_3 \\xrightarrow{t^\\circ} \\text{CaO} + \\text{CO}_2$. Số mol $\\text{CaO}$ thực tế thu được là ____ mol.",
    answerText: "0.08",
    accepts: ["0.08", "0,08"],
    hints: [
      "Xác định dữ kiện: $n_{\\text{CaCO}_3} = 10 : 100 = 0.1\\text{ mol}$, hiệu suất $80\\%$.",
      "Chọn công thức: $n_{\\text{CaO(thực tế)}} = n_{\\text{lý thuyết}} \\cdot \\frac{H}{100}$.",
      "Thay số: $0.1 \\cdot 0.8 = 0.08$.",
      "Kiểm tra đơn vị: mol.",
      "Kết luận: 0.08 mol."
    ],
    solution: "$n_{\\text{CaO}} = 0.1 \\cdot 80\\% = 0.08\\text{ mol}$."
  },
  {
    id: "hex-36", topicKey: "mol", chapter: "Chương 3: Mol & Tính toán",
    level: "Thông hiểu", type: "Trắc nghiệm",
    question: "Trong các khí sau: $\\text{H}_2$ (M=2), $\\text{N}_2$ (M=28), $\\text{CO}_2$ (M=44), $\\text{Cl}_2$ (M=71), khí nào nặng hơn không khí ($M_{\\text{kk}}=29$)?",
    options: ["$\\text{CO}_2$ và $\\text{Cl}_2$", "$\\text{H}_2$ và $\\text{N}_2$", "Chỉ có $\\text{H}_2$", "Tất cả các khí"],
    answer: 0,
    hints: [
      "Xác định dữ kiện: Khí nặng hơn không khí khi $M > 29$.",
      "Lập luận: $44 > 29$ và $71 > 29$; còn $2 < 29$ và $28 < 29$.",
      "Kiểm tra: Đáp án 1.",
      "Kết luận: $\\text{CO}_2$ và $\\text{Cl}_2$."
    ],
    solution: "$\\text{CO}_2$ (44) và $\\text{Cl}_2$ (71) có khối lượng mol lớn hơn 29 nên nặng hơn không khí."
  },
  {
    id: "hex-37", topicKey: "mol", chapter: "Chương 3: Mol & Tính toán",
    level: "Vận dụng", type: "Tính toán hóa học",
    question: "Khí A có tỉ khối đối với khí Hiđro ($\\text{H}_2$, M=2) bằng $17$. Khối lượng mol của khí A là ____ g/mol.",
    answerText: "34",
    accepts: ["34"],
    hints: [
      "Xác định dữ kiện: $d_{A/\\text{H}_2} = 17$, $M_{\\text{H}_2} = 2$.",
      "Chọn công thức: $M_A = d_{A/\\text{H}_2} \\cdot 2$.",
      "Thay số: $17 \\cdot 2 = 34$.",
      "Kiểm tra: $M=34$ là khí $\\text{H}_2\\text{S}$.",
      "Kết luận: 34."
    ],
    solution: "$M_A = 17 \\cdot 2 = 34\\text{ g/mol}$."
  },
  {
    id: "hex-38", topicKey: "mol", chapter: "Chương 3: Mol & Tính toán",
    level: "Vận dụng cao", type: "Tính toán hóa học",
    question: "Tìm công thức hóa học của oxit sắt biết thành phần phần trăm về khối lượng của Sắt (Fe = 56) là $70\\%$, Oxi (O = 16) là $30\\%$.",
    options: ["$\\text{Fe}_2\\text{O}_3$", "$\\text{FeO}$", "$\\text{Fe}_3\\text{O}_4$", "$\\text{FeO}_2$"],
    answer: 0,
    hints: [
      "Xác định dữ kiện: $\\%\\text{Fe} = 70\\%, \\%\\text{O} = 30\\%$.",
      "Chọn công thức: Tỉ lệ $x : y = \\frac{70}{56} : \\frac{30}{16}$.",
      "Thay số: $1.25 : 1.875 = 2 : 3$.",
      "Kiểm tra: $\\text{Fe}_2\\text{O}_3$ có PTK = 160, $\\%\\text{Fe} = 112/160 = 70\\%$.",
      "Kết luận: $\\text{Fe}_2\\text{O}_3$."
    ],
    solution: "$x : y = \\frac{70}{56} : \\frac{30}{16} = 1.25 : 1.875 = 2 : 3 \\Rightarrow \\text{Fe}_2\\text{O}_3$."
  },
  {
    id: "hex-39", topicKey: "mol", chapter: "Chương 3: Mol & Tính toán",
    level: "Nhận biết", type: "Điền vào chỗ trống",
    question: "Khối lượng mol ($M$) của một chất có trị số bằng nguyên tử khối hoặc ____ của chất đó (tính theo g/mol).",
    answerText: "phân tử khối",
    accepts: ["phân tử khối"],
    hints: [
      "Xác định dữ kiện: Khái niệm khối lượng mol.",
      "Chọn kiến thức: Nguyên tử khối (đơn chất nguyên tử) hoặc Phân tử khối.",
      "Kiểm tra: Chính xác.",
      "Kết luận: phân tử khối."
    ],
    solution: "Khối lượng mol có cùng trị số với nguyên tử khối hoặc <strong>phân tử khối</strong>."
  },
  {
    id: "hex-40", topicKey: "mol", chapter: "Chương 3: Mol & Tính toán",
    level: "Vận dụng", type: "Bài tập thực tiễn",
    question: "Để điều chế $0.5\\text{ mol}$ khí $\\text{O}_2$ trong phòng thí nghiệm bằng phản ứng nhiệt phân $2\\text{KMnO}_4 \\xrightarrow{t^\\circ} \\text{K}_2\\text{MnO}_4 + \\text{MnO}_2 + \\text{O}_2\\uparrow$, số mol $\\text{KMnO}_4$ tối thiểu cần dùng là ____ mol.",
    answerText: "1",
    accepts: ["1", "1 mol"],
    hints: [
      "Xác định dữ kiện: $n_{\\text{O}_2} = 0.5\\text{ mol}$.",
      "Chọn tỉ lệ PTHH: $n_{\\text{KMnO}_4} = 2 \\cdot n_{\\text{O}_2}$.",
      "Thay số: $2 \\cdot 0.5 = 1$.",
      "Kiểm tra đơn vị: mol.",
      "Kết luận: 1 mol."
    ],
    solution: "Theo PTHH: $n_{\\text{KMnO}_4} = 2 \\cdot 0.5 = 1\\text{ mol}$."
  },

  // === CHƯƠNG 4: DUNG DỊCH & NỒNG ĐỘ (11 bài) ===
  {
    id: "hex-41", topicKey: "dung-dich", chapter: "Chương 4: Dung dịch & Nồng độ",
    level: "Nhận biết", type: "Trắc nghiệm",
    question: "Khi hòa tan một thìa đường vào cốc nước lọc khuấy đều, chất nào đóng vai trò là <strong>dung môi</strong>?",
    options: ["Nước", "Đường", "Cốc thủy tinh", "Cả đường và nước"],
    answer: 0,
    hints: [
      "Xác định dữ kiện: Đường tan vào nước.",
      "Chọn khái niệm: Dung môi là chất có khả năng hòa tan chất khác.",
      "Lập luận: Nước hòa tan đường → Nước là dung môi, Đường là chất tan.",
      "Kiểm tra: Chính xác.",
      "Kết luận: Nước."
    ],
    solution: "Nước là dung môi phổ biến nhất, đường là chất tan."
  },
  {
    id: "hex-42", topicKey: "dung-dich", chapter: "Chương 4: Dung dịch & Nồng độ",
    level: "Thông hiểu", type: "Bài toán nồng độ",
    question: "Hòa tan $15\\text{ g}$ đường vào $135\\text{ g}$ nước. Nồng độ phần trăm ($C\\%$) của dung dịch đường thu được là ____ %.",
    answerText: "10",
    accepts: ["10", "10%"],
    hints: [
      "Xác định dữ kiện: $m_{\\text{ct}} = 15\\text{ g}$, $m_{\\text{dm}} = 135\\text{ g}$.",
      "Chọn công thức: $m_{\\text{dd}} = 15 + 135 = 150\\text{ g}$; $C\\% = \\frac{m_{\\text{ct}}}{m_{\\text{dd}}} \\cdot 100\\%$.",
      "Thay số: $\\frac{15}{150} \\cdot 100\\% = 10\\%$.",
      "Kiểm tra đơn vị: %.",
      "Kết luận: 10%."
    ],
    solution: "$m_{\\text{dd}} = 15 + 135 = 150\\text{ g} \\Rightarrow C\\% = \\frac{15}{150} \\cdot 100\\% = 10\\%$."
  },
  {
    id: "hex-43", topicKey: "dung-dich", chapter: "Chương 4: Dung dịch & Nồng độ",
    level: "Thông hiểu", type: "Bài toán nồng độ",
    question: "Trong $200\\text{ g}$ dung dịch $\\text{NaOH } 10\\%$ có chứa bao nhiêu gam $\\text{NaOH}$ nguyên chất?",
    answerText: "20",
    accepts: ["20", "20g", "20 g"],
    hints: [
      "Xác định dữ kiện: $m_{\\text{dd}} = 200\\text{ g}, C\\% = 10\\%$.",
      "Chọn công thức: $m_{\\text{ct}} = \\frac{C\\% \\cdot m_{\\text{dd}}}{100\\%}$.",
      "Thay số: $\\frac{10 \\cdot 200}{100} = 20$.",
      "Kiểm tra đơn vị: gam.",
      "Kết luận: 20 g."
    ],
    solution: "$m_{\\text{NaOH}} = \\frac{10 \\cdot 200}{100} = 20\\text{ g}$."
  },
  {
    id: "hex-44", topicKey: "dung-dich", chapter: "Chương 4: Dung dịch & Nồng độ",
    level: "Vận dụng", type: "Bài toán nồng độ",
    question: "Hòa tan $0.4\\text{ mol}$ $\\text{CuSO}_4$ vào nước thu được $200\\text{ mL}$ dung dịch. Nồng độ mol ($C_M$) của dung dịch là ____ M.",
    answerText: "2",
    accepts: ["2", "2M", "2 M"],
    hints: [
      "Xác định dữ kiện: $n = 0.4\\text{ mol}$, $V = 200\\text{ mL} = 0.2\\text{ L}$.",
      "Chọn công thức: $C_M = \\frac{n}{V}$.",
      "Thay số: $C_M = \\frac{0.4}{0.2} = 2$.",
      "Kiểm tra đơn vị: Đừng quên đổi 200 mL = 0.2 L!",
      "Kết luận: 2 M."
    ],
    solution: "Đổi $V = 0.2\\text{ L} \\Rightarrow C_M = \\frac{0.4}{0.2} = 2\\text{ M}$."
  },
  {
    id: "hex-45", topicKey: "dung-dich", chapter: "Chương 4: Dung dịch & Nồng độ",
    level: "Vận dụng", type: "Bài toán nồng độ",
    question: "Cần bao nhiêu gam $\\text{NaCl}$ ($M = 58.5$) để pha chế $500\\text{ mL}$ dung dịch $\\text{NaCl } 0.2\\text{M}$?",
    answerText: "5.85",
    accepts: ["5.85", "5,85", "5.85g"],
    hints: [
      "Xác định dữ kiện: $V = 0.5\\text{ L}, C_M = 0.2\\text{ M}, M = 58.5$.",
      "Chọn công thức: $n = C_M \\cdot V$; $m = n \\cdot M$.",
      "Thay số: $n = 0.2 \\cdot 0.5 = 0.1\\text{ mol} \\Rightarrow m = 0.1 \\cdot 58.5 = 5.85$.",
      "Kiểm tra đơn vị: gam.",
      "Kết luận: 5.85 g."
    ],
    solution: "$n = 0.2 \\cdot 0.5 = 0.1\\text{ mol} \\Rightarrow m_{\\text{NaCl}} = 0.1 \\cdot 58.5 = 5.85\\text{ g}$."
  },
  {
    id: "hex-46", topicKey: "dung-dich", chapter: "Chương 4: Dung dịch & Nồng độ",
    level: "Vận dụng cao", type: "Bài toán nồng độ",
    question: "Ở $20^\\circ\\text{C}$, độ tan của muối ăn $\\text{NaCl}$ trong nước là $36\\text{ g}$. Nồng độ phần trăm của dung dịch $\\text{NaCl}$ bão hòa ở nhiệt độ này là (làm tròn 1 chữ số thập phân):",
    options: ["$26.5\\%$", "$36\\%$", "$64\\%$", "$18\\%$"],
    answer: 0,
    hints: [
      "Xác định dữ kiện: $S = 36\\text{ g}$ trong $100\\text{ g}$ nước.",
      "Chọn công thức: $C\\% = \\frac{S}{100 + S} \\cdot 100\\%$.",
      "Thay số: $\\frac{36}{136} \\cdot 100\\% \\approx 26.47\\%$.",
      "Kiểm tra: Làm tròn là 26.5%.",
      "Kết luận: 26.5%."
    ],
    solution: "$C\\% = \\frac{36}{100 + 36} \\cdot 100\\% \\approx 26.5\\%$."
  },
  {
    id: "hex-47", topicKey: "dung-dich", chapter: "Chương 4: Dung dịch & Nồng độ",
    level: "Vận dụng", type: "Bài tập thực tiễn",
    question: "Để pha $500\\text{ g}$ nước muối sinh lý $0.9\\%$ súc miệng tại nhà, cần hòa tan bao nhiêu gam muối ăn tinh khiết?",
    answerText: "4.5",
    accepts: ["4.5", "4,5", "4.5g"],
    hints: [
      "Xác định dữ kiện: $m_{\\text{dd}} = 500\\text{ g}, C\\% = 0.9\\%$.",
      "Chọn công thức: $m_{\\text{ct}} = \\frac{0.9 \\cdot 500}{100}$.",
      "Thay số: $0.9 \\cdot 5 = 4.5$.",
      "Kiểm tra đơn vị: gam.",
      "Kết luận: 4.5 g."
    ],
    solution: "$m_{\\text{muối}} = \\frac{0.9 \\cdot 500}{100} = 4.5\\text{ g}$ (hòa vào $495.5\\text{ g}$ nước)."
  },
  {
    id: "hex-48", topicKey: "dung-dich", chapter: "Chương 4: Dung dịch & Nồng độ",
    level: "Vận dụng cao", type: "Bài toán nồng độ",
    question: "Trộn $100\\text{ mL}$ dung dịch $\\text{HCl } 2\\text{M}$ với $100\\text{ mL}$ nước cất. Nồng độ mol của dung dịch sau khi pha loãng là ____ M.",
    answerText: "1",
    accepts: ["1", "1M"],
    hints: [
      "Xác định dữ kiện: $n = 0.1 \\cdot 2 = 0.2\\text{ mol}$, thể tích mới $V = 0.1 + 0.1 = 0.2\\text{ L}$.",
      "Chọn công thức: $C_M = \\frac{n}{V_{\\text{mới}}}$.",
      "Thay số: $0.2 : 0.2 = 1$.",
      "Kiểm tra: Thể tích tăng gấp đôi nên nồng độ giảm một nửa.",
      "Kết luận: 1 M."
    ],
    solution: "Thể tích mới $= 200\\text{ mL} = 0.2\\text{ L}$; $n = 0.2\\text{ mol} \\Rightarrow C_M = 1\\text{ M}$."
  },
  {
    id: "hex-49", topicKey: "dung-dich", chapter: "Chương 4: Dung dịch & Nồng độ",
    level: "Nhận biết", type: "Đúng/sai",
    question: "Khi pha loãng axit sunfuric ($\\text{H}_2\\text{SO}_4$) đặc, ta rót từ từ nước vào bình chứa axit đặc. Đúng hay sai?",
    options: ["Đúng", "Sai"],
    answer: 1,
    hints: [
      "Xác định dữ kiện: Quy tắc an toàn pha loãng $\\text{H}_2\\text{SO}_4$ đặc.",
      "Chọn quy tắc: Rót từ từ AXIT vào NƯỚC và khuấy nhẹ.",
      "Lập luận: Rót nước vào axit đặc gây tỏa nhiệt mạnh làm sôi bắn axit nguy hiểm.",
      "Kiểm tra: Sai.",
      "Kết luận: Sai."
    ],
    solution: "Sai! Phải rót từ từ axit đặc vào nước (không làm ngược lại)."
  },
  {
    id: "hex-50", topicKey: "dung-dich", chapter: "Chương 4: Dung dịch & Nồng độ",
    level: "Thông hiểu", type: "Trắc nghiệm",
    question: "Khi mở nắp chai nước ngọt có ga, thấy bọt khí $\\text{CO}_2$ sủi lên mạnh vì sao?",
    options: [
      "Áp suất giảm đột ngột làm độ tan của khí $\\text{CO}_2$ trong nước giảm",
      "Nước ngọt bị đóng băng",
      "Nhiệt độ giảm xuống 0°C",
      "Đường kết tinh thành khí"
    ],
    answer: 0,
    hints: [
      "Xác định dữ kiện: Độ tan chất khí phụ thuộc áp suất và nhiệt độ.",
      "Lập luận: Khi mở nắp, áp suất giảm → độ tan khí giảm → khí thoát ra.",
      "Kiểm tra: Đáp án 1.",
      "Kết luận: Áp suất giảm làm độ tan khí giảm."
    ],
    solution: "Giảm áp suất khi mở nắp làm độ tan của khí $\\text{CO}_2$ giảm, khí thoát ra tạo bọt."
  },
  {
    id: "hex-51", topicKey: "dung-dich", chapter: "Chương 4: Dung dịch & Nồng độ",
    level: "Vận dụng", type: "Bài toán nồng độ",
    question: "Thêm $50\\text{ g}$ nước vào $200\\text{ g}$ dung dịch muối $20\\%$. Nồng độ phần trăm của dung dịch mới là ____ %.",
    answerText: "16",
    accepts: ["16", "16%"],
    hints: [
      "Xác định dữ kiện: $m_{\\text{ct}} = 200 \\cdot 20\\% = 40\\text{ g}$; $m_{\\text{dd mới}} = 200 + 50 = 250\\text{ g}$.",
      "Chọn công thức: $C\\% = \\frac{40}{250} \\cdot 100\\%$.",
      "Thay số: $16\\%$.",
      "Kiểm tra đơn vị: %.",
      "Kết luận: 16%."
    ],
    solution: "$m_{\\text{ct}} = 40\\text{ g}$, $m_{\\text{dd mới}} = 250\\text{ g} \\Rightarrow C\\% = \\frac{40}{250}\\cdot 100\\% = 16\\%$."
  },

  // === CHƯƠNG 5: OXIT, AXIT, BAZƠ, MUỐI & THỰC HÀNH (11 bài) ===
  {
    id: "hex-52", topicKey: "hop-chat", chapter: "Chương 5: Oxit, Axit, Bazơ, Muối",
    level: "Nhận biết", type: "Nối chất – công thức – loại hợp chất",
    question: "Dãy chất nào sau đây gồm toàn bộ các <strong>Oxit</strong>?",
    options: ["$\\text{CaO}, \\text{CO}_2, \\text{Fe}_2\\text{O}_3$", "$\\text{HCl}, \\text{NaOH}, \\text{NaCl}$", "$\\text{NaOH}, \\text{Ca(OH)}_2, \\text{KOH}$", "$\\text{H}_2\\text{SO}_4, \\text{HNO}_3, \\text{CaO}$"],
    answer: 0,
    hints: [
      "Xác định dữ kiện: Oxit là hợp chất gồm 2 nguyên tố, trong đó có 1 nguyên tố là Oxi.",
      "Lập luận: $\\text{CaO}, \\text{CO}_2, \\text{Fe}_2\\text{O}_3$ đều chỉ có 2 nguyên tố và có Oxi.",
      "Kiểm tra: Đáp án 1.",
      "Kết luận: $\\text{CaO}, \\text{CO}_2, \\text{Fe}_2\\text{O}_3$."
    ],
    solution: "$\\text{CaO}, \\text{CO}_2, \\text{Fe}_2\\text{O}_3$ đều là Oxit."
  },
  {
    id: "hex-53", topicKey: "hop-chat", chapter: "Chương 5: Oxit, Axit, Bazơ, Muối",
    level: "Nhận biết", type: "Nối chất – công thức – loại hợp chất",
    question: "Chất $\\text{CuSO}_4$ (Đồng(II) sunfat) thuộc loại hợp chất vô cơ nào?",
    options: ["Muối", "Axit", "Bazơ", "Oxit"],
    answer: 0,
    hints: [
      "Xác định dữ kiện: $\\text{CuSO}_4$ gồm kim loại Cu và gốc axit $\\text{SO}_4$.",
      "Chọn định nghĩa: Kim loại + gốc axit = Muối.",
      "Kiểm tra: Không bắt đầu bằng H, không có OH.",
      "Kết luận: Muối."
    ],
    solution: "$\\text{CuSO}_4$ cấu tạo từ kim loại Cu liên kết với gốc axit $\\text{SO}_4$ → <strong>Muối</strong>."
  },
  {
    id: "hex-54", topicKey: "hop-chat", chapter: "Chương 5: Oxit, Axit, Bazơ, Muối",
    level: "Thông hiểu", type: "Trắc nghiệm",
    question: "Nhúng giấy quỳ tím vào dung dịch giấm ăn (chứa axit axetic, $\\text{pH} \\approx 3$), giấy quỳ chuyển sang màu gì?",
    options: ["Màu đỏ", "Màu xanh", "Không đổi màu", "Màu đen"],
    answer: 0,
    hints: [
      "Xác định dữ kiện: Giấm ăn có tính axit ($\\text{pH} < 7$).",
      "Chọn kiến thức: Axit làm quỳ tím hóa đỏ.",
      "Kiểm tra: Bazơ/kiềm làm quỳ hóa xanh.",
      "Kết luận: Màu đỏ."
    ],
    solution: "Dung dịch có tính axit ($\\text{pH} < 7$) làm giấy quỳ tím chuyển sang <strong>màu đỏ</strong>."
  },
  {
    id: "hex-55", topicKey: "hop-chat", chapter: "Chương 5: Oxit, Axit, Bazơ, Muối",
    level: "Thông hiểu", type: "Trắc nghiệm",
    question: "Dung dịch nào sau đây làm dung dịch Phenolphtalein không màu chuyển sang <strong>màu hồng</strong>?",
    options: ["Dung dịch $\\text{NaOH}$ (Bazơ tan)", "Dung dịch $\\text{HCl}$", "Nước cất", "Dung dịch $\\text{NaCl}$"],
    answer: 0,
    hints: [
      "Xác định dữ kiện: Chất chỉ thị Phenolphtalein.",
      "Chọn kiến thức: Phenolphtalein hóa hồng trong môi trường kiềm (bazơ tan).",
      "Lập luận: NaOH là dung dịch kiềm ($\\text{pH} > 7$).",
      "Kiểm tra: Đáp án 1.",
      "Kết luận: Dung dịch NaOH."
    ],
    solution: "Dung dịch kiềm ($\\text{NaOH}$) làm phenolphtalein hóa hồng."
  },
  {
    id: "hex-56", topicKey: "hop-chat", chapter: "Chương 5: Oxit, Axit, Bazơ, Muối",
    level: "Vận dụng", type: "Cân bằng phương trình hóa học",
    question: "Sản phẩm của phản ứng trung hòa $\\text{H}_2\\text{SO}_4 + 2\\text{NaOH} \\rightarrow$ là:",
    options: ["$\\text{Na}_2\\text{SO}_4 + 2\\text{H}_2\\text{O}$", "$\\text{NaSO}_4 + \\text{H}_2$", "$\\text{Na}_2\\text{O} + \\text{H}_2\\text{O}$", "$\\text{NaCl} + \\text{H}_2\\text{O}$"],
    answer: 0,
    hints: [
      "Xác định dữ kiện: Axit + Bazơ → Muối + Nước.",
      "Chọn công thức: Kim loại Na kết hợp với gốc axit $\\text{SO}_4$ tạo muối $\\text{Na}_2\\text{SO}_4$.",
      "Lập luận: Cân bằng được $2\\text{H}_2\\text{O}$.",
      "Kiểm tra: Đáp án 1.",
      "Kết luận: $\\text{Na}_2\\text{SO}_4 + 2\\text{H}_2\\text{O}$."
    ],
    solution: "$\\text{H}_2\\text{SO}_4 + 2\\text{NaOH} \\rightarrow \\text{Na}_2\\text{SO}_4 + 2\\text{H}_2\\text{O}$."
  },
  {
    id: "hex-57", topicKey: "hop-chat", chapter: "Chương 5: Oxit, Axit, Bazơ, Muối",
    level: "Vận dụng", type: "Bài tập thực tiễn",
    question: "Nông dân thường bón vôi bột ($\\text{CaO}$ hoặc $\\text{Ca(OH)}_2$) cho ruộng bị phèn (chua) nhằm mục đích gì?",
    options: [
      "Trung hòa lượng axit dư trong đất, nâng độ pH của đất lên mức phù hợp cho cây trồng",
      "Làm đất chua thêm",
      "Để nhuộm trắng đất",
      "Để diệt toàn bộ giun đất có ích"
    ],
    answer: 0,
    hints: [
      "Xác định dữ kiện: Đất chua có $\\text{pH} < 7$ (dư axit), vôi có tính kiềm/bazơ.",
      "Lập luận: Phản ứng trung hòa Axit + Bazơ làm giảm độ chua.",
      "Kiểm tra: Đáp án 1.",
      "Kết luận: Trung hòa axit trong đất."
    ],
    solution: "Vôi có tính bazơ sẽ trung hòa axit dư trong đất chua, cải thiện pH cho cây trồng."
  },
  {
    id: "hex-58", topicKey: "hop-chat", chapter: "Chương 5: Oxit, Axit, Bazơ, Muối",
    level: "Nhận biết", type: "Điền vào chỗ trống",
    question: "Nước tinh khiết ở $25^\\circ\\text{C}$ có môi trường trung tính với chỉ số $\\text{pH} =$ ____.",
    answerText: "7",
    accepts: ["7"],
    hints: [
      "Xác định dữ kiện: Thang pH từ 0 đến 14.",
      "Chọn mốc: $\\text{pH} = 7$ là trung tính.",
      "Kiểm tra: $<7$ axit, $>7$ bazơ.",
      "Kết luận: 7."
    ],
    solution: "Môi trường trung tính có $\\text{pH} = 7$."
  },
  {
    id: "hex-59", topicKey: "hop-chat", chapter: "Chương 5: Oxit, Axit, Bazơ, Muối",
    level: "Vận dụng", type: "Trắc nghiệm",
    question: "Cho đinh sắt (Fe) vào ống nghiệm chứa dung dịch Đồng(II) sunfat ($\\text{CuSO}_4$) màu xanh lam. Hiện tượng quan sát được là:",
    options: [
      "Có lớp đồng màu đỏ bám ngoài đinh sắt và màu xanh lam của dung dịch nhạt dần",
      "Không có hiện tượng gì xảy ra",
      "Xuất hiện khí màu tím bay lên",
      "Đinh sắt biến thành vàng"
    ],
    answer: 0,
    hints: [
      "Xác định dữ kiện: $\\text{Fe} + \\text{CuSO}_4 \\rightarrow \\text{FeSO}_4 + \\text{Cu}$.",
      "Lập luận: Kim loại Cu sinh ra có màu đỏ bám vào Fe; $\\text{CuSO}_4$ xanh lam giảm dần.",
      "Kiểm tra: Đáp án 1.",
      "Kết luận: Lớp đồng đỏ bám ngoài Fe, dung dịch nhạt màu xanh."
    ],
    solution: "Sắt đẩy Đồng ra khỏi muối $\\text{CuSO}_4$, tạo lớp Cu màu đỏ bám trên đinh sắt."
  },
  {
    id: "hex-60", topicKey: "hop-chat", chapter: "Chương 5: Oxit, Axit, Bazơ, Muối",
    level: "Vận dụng cao", type: "Tính toán hóa học",
    question: "Trung hòa hoàn toàn $100\\text{ mL}$ dung dịch $\\text{HCl } 1\\text{M}$ bằng dung dịch $\\text{NaOH } 1\\text{M}$ theo PTHH $\\text{HCl} + \\text{NaOH} \\rightarrow \\text{NaCl} + \\text{H}_2\\text{O}$. Thể tích dung dịch $\\text{NaOH}$ cần dùng là ____ mL.",
    answerText: "100",
    accepts: ["100", "100ml", "100 ml"],
    hints: [
      "Xác định dữ kiện: $n_{\\text{HCl}} = 0.1 \\cdot 1 = 0.1\\text{ mol}$.",
      "Chọn công thức: Theo PTHH $n_{\\text{NaOH}} = n_{\\text{HCl}} = 0.1\\text{ mol}$.",
      "Thay số: $V_{\\text{NaOH}} = \\frac{0.1}{1} = 0.1\\text{ L} = 100\\text{ mL}$.",
      "Kiểm tra đơn vị: mL.",
      "Kết luận: 100 mL."
    ],
    solution: "$n_{\\text{NaOH}} = n_{\\text{HCl}} = 0.1\\text{ mol} \\Rightarrow V = 0.1\\text{ L} = 100\\text{ mL}$."
  },
  {
    id: "hex-61", topicKey: "hop-chat", chapter: "Chương 5: Oxit, Axit, Bazơ, Muối",
    level: "Thông hiểu", type: "Trắc nghiệm",
    question: "Khi nhỏ vài giọt dung dịch $\\text{NaOH}$ vào ống nghiệm chứa dung dịch $\\text{CuSO}_4$, hiện tượng xảy ra là:",
    options: [
      "Xuất hiện kết tủa màu xanh lam ($\\text{Cu(OH)}_2$)",
      "Có khí mùi hắc bay lên",
      "Kết tủa màu đỏ gạch",
      "Dung dịch trong suốt không đổi"
    ],
    answer: 0,
    hints: [
      "Xác định dữ kiện: $\\text{CuSO}_4 + 2\\text{NaOH} \\rightarrow \\text{Cu(OH)}_2\\downarrow + \\text{Na}_2\\text{SO}_4$.",
      "Chọn kiến thức: $\\text{Cu(OH)}_2$ là kết tủa màu xanh lam.",
      "Kiểm tra: Đáp án 1.",
      "Kết luận: Kết tủa xanh lam."
    ],
    solution: "Phản ứng tạo kết tủa Đồng(II) hiđroxit $\\text{Cu(OH)}_2$ màu xanh lam đặc trưng."
  },
  {
    id: "hex-62", topicKey: "hop-chat", chapter: "Chương 5: Oxit, Axit, Bazơ, Muối",
    level: "Nhận biết", type: "Trắc nghiệm",
    question: "Biểu tượng hình ngọn lửa trên nhãn chai hóa chất cảnh báo điều gì?",
    options: ["Hóa chất dễ cháy, cần để xa nguồn lửa và tia lửa điện", "Hóa chất dùng để dập lửa", "Nước uống tinh khiết", "Chất làm lạnh"],
    answer: 0,
    hints: [
      "Xác định dữ kiện: Biển cảnh báo an toàn hóa chất.",
      "Chọn kiến thức: Ngọn lửa = Dễ cháy (Flammable).",
      "Kiểm tra: Tránh xa nguồn nhiệt.",
      "Kết luận: Hóa chất dễ cháy."
    ],
    solution: "Ký hiệu ngọn lửa cảnh báo hóa chất dễ bắt lửa, cần bảo quản xa nguồn nhiệt."
  }
];
