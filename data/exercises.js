window.MATH8_DATA = window.MATH8_DATA || {};

window.MATH8_DATA.exercises = [
  // === CHƯƠNG 1: ĐẠI SỐ & HẰNG ĐẲNG THỨC (10 bài) ===
  {
    id: "ex-01", topicKey: "dai-so", chapter: "Chương 1: Đa thức & Hằng đẳng thức",
    level: "Nhận biết", type: "Trắc nghiệm",
    question: "Khai triển biểu thức $(x + 4)^2$ ta được kết quả là:",
    options: ["$x^2 + 8x + 16$", "$x^2 + 4x + 16$", "$x^2 + 8x + 8$", "$x^2 + 16$"],
    answer: 0,
    hints: [
      "Xác định dữ kiện: Biểu thức có dạng bình phương của một tổng $(A+B)^2$ với $A=x, B=4$.",
      "Chọn công thức: $(A + B)^2 = A^2 + 2AB + B^2$.",
      "Thay số: $x^2 + 2 \\cdot x \\cdot 4 + 4^2$.",
      "Kiểm tra: $2\\cdot 4 = 8$, $4^2 = 16$.",
      "Kết luận: $x^2 + 8x + 16$."
    ],
    solution: "$(x + 4)^2 = x^2 + 2\\cdot x \\cdot 4 + 4^2 = x^2 + 8x + 16$.",
    similarGroup: "square-sum"
  },
  {
    id: "ex-02", topicKey: "dai-so", chapter: "Chương 1: Đa thức & Hằng đẳng thức",
    level: "Nhận biết", type: "Đúng/sai",
    question: "Khẳng định sau đúng hay sai? $(2x - 1)^2 = 4x^2 - 2x + 1$.",
    options: ["Đúng", "Sai"],
    answer: 1,
    hints: [
      "Xác định dữ kiện: Vế trái là bình phương một hiệu với $A = 2x, B = 1$.",
      "Chọn công thức: $(A - B)^2 = A^2 - 2AB + B^2$.",
      "Thay số: $(2x)^2 - 2\\cdot 2x \\cdot 1 + 1^2 = 4x^2 - 4x + 1$.",
      "Kiểm tra: Hệ số của $x$ phải là $-4$, không phải $-2$.",
      "Kết luận: Khẳng định là Sai."
    ],
    solution: "Sai vì thiếu hệ số $2$ trong tích $2AB$: $(2x - 1)^2 = 4x^2 - 4x + 1$."
  },
  {
    id: "ex-03", topicKey: "dai-so", chapter: "Chương 1: Đa thức & Hằng đẳng thức",
    level: "Thông hiểu", type: "Điền vào chỗ trống",
    question: "Điền số thích hợp: Giá trị của biểu thức $A = x^2 - 6x + 9$ tại $x = 103$ là ____.",
    answerText: "10000",
    accepts: ["10000", "10.000", "10 000"],
    hints: [
      "Xác định dữ kiện: $A = x^2 - 6x + 9$ và $x = 103$.",
      "Chọn công thức: Nhận dạng $x^2 - 2\\cdot x\\cdot 3 + 3^2 = (x - 3)^2$.",
      "Thay số: $A = (103 - 3)^2 = 100^2$.",
      "Kiểm tra: $100^2 = 10000$.",
      "Kết luận: $10000$."
    ],
    solution: "$A = (x - 3)^2 = (103 - 3)^2 = 100^2 = 10000$.",
    similarGroup: "eval-square"
  },
  {
    id: "ex-04", topicKey: "dai-so", chapter: "Chương 1: Đa thức & Hằng đẳng thức",
    level: "Thông hiểu", type: "Rút gọn biểu thức",
    question: "Rút gọn biểu thức $P = (x + 2)^2 - (x - 2)^2$. Kết quả là:",
    options: ["$8x$", "$4x$", "$2x^2 + 8$", "$8$"],
    answer: 0,
    hints: [
      "Xác định dữ kiện: Hiệu hai bình phương với $A = x+2, B = x-2$.",
      "Chọn công thức: $A^2 - B^2 = (A - B)(A + B)$ hoặc khai triển trực tiếp.",
      "Lập luận: $((x+2)-(x-2))((x+2)+(x-2)) = 4 \\cdot 2x$.",
      "Kiểm tra: $4 \\cdot 2x = 8x$.",
      "Kết luận: $P = 8x$."
    ],
    solution: "$P = [(x+2)-(x-2)][(x+2)+(x-2)] = 4 \\cdot 2x = 8x$."
  },
  {
    id: "ex-05", topicKey: "dai-so", chapter: "Chương 1: Đa thức & Hằng đẳng thức",
    level: "Thông hiểu", type: "Trắc nghiệm",
    question: "Phân tích đa thức $x^3 - 4x$ thành nhân tử ta được:",
    options: ["$x(x - 2)(x + 2)$", "$x(x^2 - 4)$", "$(x - 2)(x + 2)$", "$x(x - 4)^2$"],
    answer: 0,
    hints: [
      "Xác định dữ kiện: Đa thức $x^3 - 4x$ có nhân tử chung là $x$.",
      "Chọn phương pháp: Đặt nhân tử chung, sau đó dùng hiệu hai bình phương.",
      "Lập luận: $x(x^2 - 4) = x(x - 2)(x + 2)$.",
      "Kiểm tra: Nhân lại $x(x^2-4) = x^3 - 4x$.",
      "Kết luận: $x(x - 2)(x + 2)$."
    ],
    solution: "$x^3 - 4x = x(x^2 - 4) = x(x - 2)(x + 2)$."
  },
  {
    id: "ex-06", topicKey: "dai-so", chapter: "Chương 1: Đa thức & Hằng đẳng thức",
    level: "Vận dụng", type: "Rút gọn biểu thức",
    question: "Phân tích đa thức $x^2 - 5x + 6$ thành nhân tử:",
    options: ["$(x - 2)(x - 3)$", "$(x + 2)(x + 3)$", "$(x - 1)(x - 6)$", "$(x + 1)(x - 6)$"],
    answer: 0,
    hints: [
      "Xác định dữ kiện: Tam thức bậc hai $x^2 - 5x + 6$.",
      "Chọn phương pháp: Tách hạng tử $-5x = -2x - 3x$ (vì $(-2)+(-3)=-5$ và $(-2)(-3)=6$).",
      "Lập luận: $x^2 - 2x - 3x + 6 = x(x-2) - 3(x-2) = (x-2)(x-3)$.",
      "Kiểm tra: $(x-2)(x-3) = x^2 - 5x + 6$.",
      "Kết luận: $(x - 2)(x - 3)$."
    ],
    solution: "$x^2 - 5x + 6 = x(x-2) - 3(x-2) = (x-2)(x-3)$."
  },
  {
    id: "ex-07", topicKey: "dai-so", chapter: "Chương 1: Đa thức & Hằng đẳng thức",
    level: "Vận dụng", type: "Điền vào chỗ trống",
    question: "Cho $x + y = 7$ và $xy = 10$. Giá trị của $x^2 + y^2$ là ____.",
    answerText: "29",
    accepts: ["29"],
    hints: [
      "Xác định dữ kiện: Biết tổng $x+y=7$ và tích $xy=10$.",
      "Chọn công thức: $x^2 + y^2 = (x + y)^2 - 2xy$.",
      "Thay số: $7^2 - 2 \\cdot 10 = 49 - 20$.",
      "Kiểm tra: $49 - 20 = 29$.",
      "Kết luận: $29$."
    ],
    solution: "$x^2 + y^2 = (x+y)^2 - 2xy = 7^2 - 2\\cdot 10 = 29$."
  },
  {
    id: "ex-08", topicKey: "dai-so", chapter: "Chương 1: Đa thức & Hằng đẳng thức",
    level: "Vận dụng", type: "Trắc nghiệm",
    question: "Thương của phép chia $(6x^3y^2 - 9x^2y^3) : (3x^2y^2)$ là:",
    options: ["$2x - 3y$", "$2x^2 - 3y$", "$2x - 3y^2$", "$3x - 3y$"],
    answer: 0,
    hints: [
      "Xác định dữ kiện: Chia đa thức cho đơn thức $3x^2y^2$.",
      "Chọn công thức: Chia từng hạng tử của đa thức cho đơn thức.",
      "Thay số: $6x^3y^2 : (3x^2y^2) = 2x$; $-9x^2y^3 : (3x^2y^2) = -3y$.",
      "Kiểm tra: $3x^2y^2(2x - 3y) = 6x^3y^2 - 9x^2y^3$.",
      "Kết luận: $2x - 3y$."
    ],
    solution: "$(6x^3y^2 : 3x^2y^2) - (9x^2y^3 : 3x^2y^2) = 2x - 3y$."
  },
  {
    id: "ex-09", topicKey: "dai-so", chapter: "Chương 1: Đa thức & Hằng đẳng thức",
    level: "Vận dụng cao", type: "Điền vào chỗ trống",
    question: "Giá trị nhỏ nhất của biểu thức $M = x^2 - 4x + 11$ là ____.",
    answerText: "7",
    accepts: ["7"],
    hints: [
      "Xác định dữ kiện: Tam thức bậc hai $M = x^2 - 4x + 11$.",
      "Chọn công thức: Đưa về dạng $(x - a)^2 + k \\ge k$.",
      "Lập luận: $M = (x^2 - 4x + 4) + 7 = (x - 2)^2 + 7$.",
      "Kiểm tra: Vì $(x-2)^2 \\ge 0$ với mọi $x$, nên $M \\ge 7$, dấu '=' xảy ra khi $x=2$.",
      "Kết luận: Giá trị nhỏ nhất là $7$."
    ],
    solution: "$M = (x - 2)^2 + 7 \\ge 7$. Dấu '=' xảy ra tại $x = 2$."
  },
  {
    id: "ex-10", topicKey: "dai-so", chapter: "Chương 1: Đa thức & Hằng đẳng thức",
    level: "Tính toán và chứng minh", type: "Bài toán thực tế",
    question: "Một sân hình vuông cạnh $(x+3)\\text{ m}$, người ta làm lối đi rộng $1\\text{ m}$ xung quanh phần đất trồng hoa ở giữa. Phần trồng hoa là hình vuông cạnh $(x+1)\\text{ m}$. Hiệu diện tích sân và phần trồng hoa bằng $24\\text{ m}^2$. Tìm $x$ (m).",
    answerText: "4",
    accepts: ["4", "4m", "4 m"],
    hints: [
      "Xác định dữ kiện: $S_{\\text{sân}} = (x+3)^2$, $S_{\\text{hoa}} = (x+1)^2$, hiệu bằng $24$.",
      "Chọn công thức: $(x+3)^2 - (x+1)^2 = 24$.",
      "Lập luận: $[(x+3)-(x+1)][(x+3)+(x+1)] = 2(2x+4) = 24$.",
      "Kiểm tra: $2x + 4 = 12 \\Rightarrow 2x = 8 \\Rightarrow x = 4$.",
      "Kết luận: $x = 4\\text{ m}$."
    ],
    solution: "$(x+3)^2 - (x+1)^2 = 2(2x+4) = 4x + 8 = 24 \\Rightarrow 4x = 16 \\Rightarrow x = 4$."
  },

  // === CHƯƠNG 2: PHÂN THỨC ĐẠI SỐ (7 bài) ===
  {
    id: "ex-11", topicKey: "phan-thuc", chapter: "Chương 2: Phân thức đại số",
    level: "Nhận biết", type: "Trắc nghiệm",
    question: "Điều kiện xác định của phân thức $\\frac{2x - 1}{x + 5}$ là:",
    options: ["$x \\neq -5$", "$x \\neq 5$", "$x \\neq \\frac{1}{2}$", "$x \\neq 0$"],
    answer: 0,
    hints: [
      "Xác định dữ kiện: Mẫu thức là $x + 5$.",
      "Chọn điều kiện: Phân thức xác định khi mẫu thức khác $0$.",
      "Lập luận: $x + 5 \\neq 0 \\Leftrightarrow x \\neq -5$.",
      "Kiểm tra: Tại $x = -5$, mẫu bằng $0$.",
      "Kết luận: $x \\neq -5$."
    ],
    solution: "Mẫu thức $x + 5 \\neq 0 \\Leftrightarrow x \\neq -5$."
  },
  {
    id: "ex-12", topicKey: "phan-thuc", chapter: "Chương 2: Phân thức đại số",
    level: "Thông hiểu", type: "Rút gọn biểu thức",
    question: "Rút gọn phân thức $\\frac{x^2 - 16}{x^2 + 4x}$ (với $x \\neq 0, x \\neq -4$) ta được:",
    options: ["$\\frac{x - 4}{x}$", "$\\frac{x + 4}{x}$", "$\\frac{x - 4}{x + 4}$", "$\\frac{-4}{x}$"],
    answer: 0,
    hints: [
      "Xác định dữ kiện: Tử là $x^2 - 16$, mẫu là $x^2 + 4x$.",
      "Chọn phương pháp: Phân tích cả tử và mẫu thành nhân tử.",
      "Lập luận: Tử $= (x-4)(x+4)$; Mẫu $= x(x+4)$.",
      "Kiểm tra: Rút gọn nhân tử chung $(x+4)$.",
      "Kết luận: $\\frac{x - 4}{x}$."
    ],
    solution: "$\\frac{(x-4)(x+4)}{x(x+4)} = \\frac{x-4}{x}$."
  },
  {
    id: "ex-13", topicKey: "phan-thuc", chapter: "Chương 2: Phân thức đại số",
    level: "Thông hiểu", type: "Trắc nghiệm",
    question: "Kết quả phép cộng $\\frac{2x}{x - 3} + \\frac{-6}{x - 3}$ (với $x \\neq 3$) là:",
    options: ["$2$", "$-2$", "$\\frac{2x-6}{2(x-3)}$", "$\\frac{2}{x-3}$"],
    answer: 0,
    hints: [
      "Xác định dữ kiện: Hai phân thức có cùng mẫu $x - 3$.",
      "Chọn công thức: Cộng các tử, giữ nguyên mẫu.",
      "Lập luận: $\\frac{2x - 6}{x - 3} = \\frac{2(x - 3)}{x - 3}$.",
      "Kiểm tra: Rút gọn $(x-3)$ vì $x \\neq 3$.",
      "Kết luận: Kết quả bằng $2$."
    ],
    solution: "$\\frac{2x - 6}{x - 3} = \\frac{2(x - 3)}{x - 3} = 2$."
  },
  {
    id: "ex-14", topicKey: "phan-thuc", chapter: "Chương 2: Phân thức đại số",
    level: "Vận dụng", type: "Rút gọn biểu thức",
    question: "Thực hiện phép tính $\\frac{3}{x} - \\frac{3}{x + 1}$ (với $x \\neq 0, x \\neq -1$):",
    options: ["$\\frac{3}{x(x + 1)}$", "$\\frac{6}{x(x + 1)}$", "$\\frac{-3}{x(x + 1)}$", "$\\frac{3}{x + 1}$"],
    answer: 0,
    hints: [
      "Xác định dữ kiện: Hai phân thức khác mẫu $x$ và $x+1$.",
      "Chọn phương pháp: Quy đồng mẫu thức chung $x(x+1)$.",
      "Lập luận: $\\frac{3(x+1) - 3x}{x(x+1)} = \\frac{3x + 3 - 3x}{x(x+1)}$.",
      "Kiểm tra: $3x - 3x = 0$, tử còn $3$.",
      "Kết luận: $\\frac{3}{x(x+1)}$."
    ],
    solution: "$\\frac{3(x+1)-3x}{x(x+1)} = \\frac{3}{x(x+1)}$."
  },
  {
    id: "ex-15", topicKey: "phan-thuc", chapter: "Chương 2: Phân thức đại số",
    level: "Vận dụng", type: "Đúng/sai",
    question: "Khẳng định sau đúng hay sai? $\\frac{x^2 - 1}{x + 1} \\cdot \\frac{1}{x - 1} = 1$ với mọi $x \\neq \\pm 1$.",
    options: ["Đúng", "Sai"],
    answer: 0,
    hints: [
      "Xác định dữ kiện: Tích hai phân thức với $x \\neq \\pm 1$.",
      "Chọn công thức: Phân tích $x^2 - 1 = (x-1)(x+1)$.",
      "Lập luận: $\\frac{(x-1)(x+1)}{x+1} \\cdot \\frac{1}{x-1} = 1$.",
      "Kiểm tra: Điều kiện $x \\neq \\pm 1$ đảm bảo cả hai mẫu khác $0$.",
      "Kết luận: Đúng."
    ],
    solution: "Đúng. Sau khi phân tích $x^2 - 1 = (x-1)(x+1)$, cả tử và mẫu đều rút gọn còn $1$."
  },
  {
    id: "ex-16", topicKey: "phan-thuc", chapter: "Chương 2: Phân thức đại số",
    level: "Vận dụng cao", type: "Điền vào chỗ trống",
    question: "Có bao nhiêu giá trị nguyên của $x$ để phân thức $P = \\frac{5}{x - 2}$ nhận giá trị nguyên?",
    answerText: "4",
    accepts: ["4"],
    hints: [
      "Xác định dữ kiện: $x \\in \\mathbb{Z}$ và $P = \\frac{5}{x - 2} \\in \\mathbb{Z}$.",
      "Chọn phương pháp: $P$ nguyên khi $x - 2$ là ước của $5$.",
      "Lập luận: các ước của 5 là $\\{\\pm 1; \\pm 5\\}$, gồm $4$ giá trị.",
      "Kiểm tra: $x \\in \\{3; 1; 7; -3\\}$ đều thỏa $x \\neq 2$.",
      "Kết luận: Có $4$ giá trị nguyên."
    ],
    solution: "$x - 2 \\in \\{-5, -1, 1, 5\\} \\Rightarrow x \\in \\{-3, 1, 3, 7\\}$. Vậy có $4$ giá trị."
  },
  {
    id: "ex-17", topicKey: "phan-thuc", chapter: "Chương 2: Phân thức đại số",
    level: "Tính toán và chứng minh", type: "Bài toán thực tế",
    question: "Một đội công nhân dự định làm $120$ sản phẩm trong $x$ ngày. Do cải tiến kỹ thuật, đội hoàn thành sớm hơn $2$ ngày. Biểu thức biểu thị số sản phẩm làm được mỗi ngày theo thực tế là:",
    options: ["$\\frac{120}{x - 2}$", "$\\frac{120}{x + 2}$", "$\\frac{120}{x} - 2$", "$\\frac{120}{x} + 2$"],
    answer: 0,
    hints: [
      "Xác định dữ kiện: Tổng sản phẩm $120$, thời gian thực tế ít hơn dự kiến $2$ ngày.",
      "Chọn công thức: Năng suất = Tổng sản phẩm / Thời gian thực tế.",
      "Lập luận: Thời gian thực tế là $x - 2$ (ngày).",
      "Kiểm tra: Điều kiện $x > 2$.",
      "Kết luận: $\\frac{120}{x - 2}$."
    ],
    solution: "Thời gian thực tế là $x - 2$ ngày, nên năng suất thực tế là $\\frac{120}{x - 2}$ sản phẩm/ngày."
  },

  // === CHƯƠNG 3: PHƯƠNG TRÌNH (8 bài) ===
  {
    id: "ex-18", topicKey: "phuong-trinh", chapter: "Chương 3: Phương trình bậc nhất một ẩn",
    level: "Nhận biết", type: "Giải phương trình",
    question: "Nghiệm của phương trình $3x - 12 = 0$ là $x =$ ____.",
    answerText: "4",
    accepts: ["4", "x=4"],
    hints: [
      "Xác định dữ kiện: Phương trình bậc nhất $3x - 12 = 0$.",
      "Chọn phương pháp: Chuyển vế đổi dấu rồi chia cho hệ số của $x$.",
      "Thay số: $3x = 12 \\Rightarrow x = 12 : 3$.",
      "Kiểm tra: $3 \\cdot 4 - 12 = 0$ (đúng).",
      "Kết luận: $x = 4$."
    ],
    solution: "$3x = 12 \\Leftrightarrow x = 4$.",
    similarGroup: "linear-eq"
  },
  {
    id: "ex-19", topicKey: "phuong-trinh", chapter: "Chương 3: Phương trình bậc nhất một ẩn",
    level: "Thông hiểu", type: "Giải phương trình",
    question: "Tổng các nghiệm của phương trình $(x - 3)(2x + 8) = 0$ là:",
    options: ["$-1$", "$7$", "$1$", "$-7$"],
    answer: 0,
    hints: [
      "Xác định dữ kiện: Phương trình tích $(x - 3)(2x + 8) = 0$.",
      "Chọn công thức: $A(x)B(x) = 0 \\Leftrightarrow A(x)=0$ hoặc $B(x)=0$.",
      "Lập luận: $x = 3$ hoặc $x = -4$.",
      "Kiểm tra: Tổng $3 + (-4) = -1$.",
      "Kết luận: $-1$."
    ],
    solution: "Các nghiệm là $x = 3$ và $x = -4$. Tổng là $3 + (-4) = -1$."
  },
  {
    id: "ex-20", topicKey: "phuong-trinh", chapter: "Chương 3: Phương trình bậc nhất một ẩn",
    level: "Vận dụng", type: "Giải phương trình",
    question: "Số nghiệm của phương trình $\\frac{x + 2}{x - 2} = \\frac{4}{x - 2}$ là:",
    options: ["$0$ (vô nghiệm)", "$1$", "$2$", "Vô số nghiệm"],
    answer: 0,
    hints: [
      "Xác định dữ kiện: Phương trình chứa ẩn ở mẫu $x - 2$.",
      "Chọn bước 1: ĐKXĐ: $x \\neq 2$.",
      "Lập luận: Khử mẫu được $x + 2 = 4 \\Rightarrow x = 2$.",
      "Kiểm tra: $x = 2$ vi phạm ĐKXĐ nên bị loại.",
      "Kết luận: Phương trình vô nghiệm ($0$ nghiệm)."
    ],
    solution: "ĐKXĐ: $x \\neq 2$. Khử mẫu ta có $x + 2 = 4 \\Leftrightarrow x = 2$ (loại). Vậy phương trình vô nghiệm."
  },
  {
    id: "ex-21", topicKey: "phuong-trinh", chapter: "Chương 3: Phương trình bậc nhất một ẩn",
    level: "Vận dụng", type: "Điền vào chỗ trống",
    question: "Giải phương trình $x^2 - 7x = 0$, nghiệm lớn hơn trong hai nghiệm là $x =$ ____.",
    answerText: "7",
    accepts: ["7"],
    hints: [
      "Xác định dữ kiện: $x^2 - 7x = 0$.",
      "Chọn phương pháp: Đặt nhân tử chung $x$ để đưa về phương trình tích.",
      "Lập luận: $x(x - 7) = 0 \\Leftrightarrow x = 0$ hoặc $x = 7$.",
      "Kiểm tra: $7 > 0$.",
      "Kết luận: Nghiệm lớn hơn là $7$."
    ],
    solution: "$x(x - 7) = 0 \\Leftrightarrow x \\in \\{0; 7\\}$. Nghiệm lớn hơn là $7$."
  },
  {
    id: "ex-22", topicKey: "phuong-trinh", chapter: "Chương 3: Phương trình bậc nhất một ẩn",
    level: "Vận dụng", type: "Bài toán thực tế",
    question: "Một ô tô đi từ A đến B với vận tốc $50\\text{ km/h}$, lúc về đi với vận tốc $40\\text{ km/h}$. Thời gian cả đi và về mất $4{,}5$ giờ. Quãng đường AB dài bao nhiêu km?",
    answerText: "100",
    accepts: ["100", "100km", "100 km"],
    hints: [
      "Xác định dữ kiện: $v_{\\text{đi}} = 50, v_{\\text{về}} = 40$, tổng thời gian $4{,}5\\text{ h}$.",
      "Chọn ẩn: Gọi quãng đường AB là $x\\text{ (km)}$ ($x > 0$).",
      "Lập phương trình: $\\frac{x}{50} + \\frac{x}{40} = 4{,}5$.",
      "Kiểm tra: $\\frac{4x + 5x}{200} = 4{,}5 \\Rightarrow 9x = 900 \\Rightarrow x = 100$.",
      "Kết luận: $100\\text{ km}$."
    ],
    solution: "$\\frac{x}{50} + \\frac{x}{40} = 4{,}5 \\Leftrightarrow \\frac{9x}{200} = 4{,}5 \\Leftrightarrow x = 100\\text{ (km)}$."
  },
  {
    id: "ex-23", topicKey: "phuong-trinh", chapter: "Chương 3: Phương trình bậc nhất một ẩn",
    level: "Thông hiểu", type: "Trắc nghiệm",
    question: "Phương trình nào sau đây là phương trình bậc nhất một ẩn?",
    options: ["$5 - 2x = 0$", "$0x + 3 = 0$", "$x^2 - 1 = 0$", "$\\frac{1}{x} + 2 = 0$"],
    answer: 0,
    hints: [
      "Xác định dữ kiện: Định nghĩa phương trình bậc nhất một ẩn $ax + b = 0$ ($a \\neq 0$).",
      "Chọn tiêu chí: Bậc của ẩn là $1$, hệ số $a \\neq 0$, không chứa ẩn ở mẫu.",
      "Lập luận: $5 - 2x = 0$ có $a = -2 \\neq 0, b = 5$.",
      "Kiểm tra: Các đáp án khác có $a=0$, bậc $2$, hoặc ẩn ở mẫu.",
      "Kết luận: $5 - 2x = 0$."
    ],
    solution: "$5 - 2x = 0$ có dạng $ax + b = 0$ với $a = -2 \\neq 0$."
  },
  {
    id: "ex-24", topicKey: "phuong-trinh", chapter: "Chương 3: Phương trình bậc nhất một ẩn",
    level: "Vận dụng cao", type: "Giải phương trình",
    question: "Tìm $m$ để phương trình $(m - 2)x = m^2 - 4$ có vô số nghiệm:",
    options: ["$m = 2$", "$m = -2$", "$m = 0$", "Không có $m$"],
    answer: 0,
    hints: [
      "Xác định dữ kiện: Phương trình dạng $Ax = B$ với $A = m-2, B = m^2 - 4$.",
      "Chọn điều kiện: Phương trình $Ax = B$ có vô số nghiệm khi $A = 0$ và $B = 0$.",
      "Lập luận: $m - 2 = 0 \\Leftrightarrow m = 2$. Khi đó $B = 2^2 - 4 = 0$.",
      "Kiểm tra: Với $m = 2$, PT trở thành $0x = 0$ (đúng với mọi $x$).",
      "Kết luận: $m = 2$."
    ],
    solution: "$m - 2 = 0$ và $m^2 - 4 = 0 \\Leftrightarrow m = 2$."
  },
  {
    id: "ex-25", topicKey: "phuong-trinh", chapter: "Chương 3: Phương trình bậc nhất một ẩn",
    level: "Tính toán và chứng minh", type: "Bài toán thực tế",
    question: "Năm nay tuổi bố gấp 3 lần tuổi con. Sau 12 năm nữa, tuổi bố chỉ còn gấp 2 lần tuổi con. Tuổi con hiện nay là ____ tuổi.",
    answerText: "12",
    accepts: ["12"],
    hints: [
      "Xác định dữ kiện: Hiện tại bố $= 3\\times$ con; sau 12 năm: bố $= 2\\times$ con.",
      "Chọn ẩn: Gọi tuổi con hiện nay là $x$ ($x \\in \\mathbb{N}^*$). Tuổi bố là $3x$.",
      "Lập phương trình: $3x + 12 = 2(x + 12)$.",
      "Kiểm tra: $3x + 12 = 2x + 24 \\Rightarrow x = 12$. Hiện bố 36, sau 12 năm là 48 và 24.",
      "Kết luận: Con hiện nay $12$ tuổi."
    ],
    solution: "$3x + 12 = 2(x + 12) \\Leftrightarrow 3x + 12 = 2x + 24 \\Leftrightarrow x = 12$."
  },

  // === CHƯƠNG 4: BẤT PHƯƠNG TRÌNH (6 bài) ===
  {
    id: "ex-26", topicKey: "bat-phuong-trinh", chapter: "Chương 4: Bất phương trình bậc nhất một ẩn",
    level: "Nhận biết", type: "Đúng/sai",
    question: "Nếu $a < b$ thì $-2a < -2b$. Khẳng định này đúng hay sai?",
    options: ["Đúng", "Sai"],
    answer: 1,
    hints: [
      "Xác định dữ kiện: Bất đẳng thức $a < b$ nhân hai vế với $-2$.",
      "Chọn tính chất: Nhân với số âm phải đổi chiều bất đẳng thức.",
      "Lập luận: $a < b \\Rightarrow -2a > -2b$.",
      "Kiểm tra: Thử $a = 1, b = 2 \\Rightarrow -2 > -4$.",
      "Kết luận: Sai."
    ],
    solution: "Sai. Khi nhân cả hai vế với $-2 < 0$, chiều phải đổi thành $-2a > -2b$."
  },
  {
    id: "ex-27", topicKey: "bat-phuong-trinh", chapter: "Chương 4: Bất phương trình bậc nhất một ẩn",
    level: "Thông hiểu", type: "Giải bất phương trình",
    question: "Tập nghiệm của bất phương trình $4x - 8 \\ge 0$ là:",
    options: ["$x \\ge 2$", "$x \\le 2$", "$x > 2$", "$x \\ge -2$"],
    answer: 0,
    hints: [
      "Xác định dữ kiện: $4x - 8 \\ge 0$.",
      "Chọn phương pháp: Chuyển vế rồi chia cho $4 > 0$ (giữ nguyên chiều).",
      "Thay số: $4x \\ge 8 \\Leftrightarrow x \\ge 2$.",
      "Kiểm tra: Thử $x = 2 \\Rightarrow 0 \\ge 0$ (đúng).",
      "Kết luận: $x \\ge 2$."
    ],
    solution: "$4x \\ge 8 \\Leftrightarrow x \\ge 2$."
  },
  {
    id: "ex-28", topicKey: "bat-phuong-trinh", chapter: "Chương 4: Bất phương trình bậc nhất một ẩn",
    level: "Thông hiểu", type: "Giải bất phương trình",
    question: "Nghiệm của bất phương trình $10 - 3x > 1$ là:",
    options: ["$x < 3$", "$x > 3$", "$x < -3$", "$x > -3$"],
    answer: 0,
    hints: [
      "Xác định dữ kiện: $10 - 3x > 1$.",
      "Chọn phương pháp: Chuyển $10$ sang vế phải, chia cho $-3 < 0$ và ĐỔI CHIỀU.",
      "Lập luận: $-3x > -9 \\Leftrightarrow x < 3$.",
      "Kiểm tra: Thử $x = 0 \\Rightarrow 10 > 1$ (đúng).",
      "Kết luận: $x < 3$."
    ],
    solution: "$-3x > 1 - 10 = -9 \\Leftrightarrow x < 3$."
  },
  {
    id: "ex-29", topicKey: "bat-phuong-trinh", chapter: "Chương 4: Bất phương trình bậc nhất một ẩn",
    level: "Vận dụng", type: "Điền vào chỗ trống",
    question: "Số nguyên dương lớn nhất thỏa mãn bất phương trình $2x + 1 < 12$ là ____.",
    answerText: "5",
    accepts: ["5"],
    hints: [
      "Xác định dữ kiện: $2x + 1 < 12$, $x \\in \\mathbb{Z}^+$.",
      "Chọn phương pháp: Giải BPT tìm miền giá trị của $x$.",
      "Lập luận: $2x < 11 \\Leftrightarrow x < 5{,}5$.",
      "Kiểm tra: Số nguyên lớn nhất nhỏ hơn $5{,}5$ là $5$.",
      "Kết luận: $5$."
    ],
    solution: "$2x < 11 \\Leftrightarrow x < 5{,}5$. Vì $x$ nguyên nên $x$ lớn nhất là $5$."
  },
  {
    id: "ex-30", topicKey: "bat-phuong-trinh", chapter: "Chương 4: Bất phương trình bậc nhất một ẩn",
    level: "Vận dụng", type: "Bài toán thực tế",
    question: "Một học sinh có điểm kiểm tra 3 bài là $7, 8, 9$. Điểm bài thứ tư ít nhất phải là bao nhiêu để điểm trung bình 4 bài từ $8{,}0$ trở lên?",
    answerText: "8",
    accepts: ["8", "8.0", "8,0"],
    hints: [
      "Xác định dữ kiện: 3 bài đã có tổng $7 + 8 + 9 = 24$, trung bình 4 bài $\\ge 8$.",
      "Chọn ẩn: Gọi điểm bài thứ 4 là $x$.",
      "Lập BPT: $\\frac{24 + x}{4} \\ge 8$.",
      "Kiểm tra: $24 + x \\ge 32 \\Rightarrow x \\ge 8$.",
      "Kết luận: Ít nhất $8$ điểm."
    ],
    solution: "$\\frac{7+8+9+x}{4} \\ge 8 \\Leftrightarrow 24 + x \\ge 32 \\Leftrightarrow x \\ge 8$."
  },
  {
    id: "ex-31", topicKey: "bat-phuong-trinh", chapter: "Chương 4: Bất phương trình bậc nhất một ẩn",
    level: "Vận dụng cao", type: "Trắc nghiệm",
    question: "Tập nghiệm của bất phương trình $\\frac{x - 1}{2} - \\frac{x + 1}{3} \\le 1$ là:",
    options: ["$x \\le 11$", "$x \\ge 11$", "$x \\le 7$", "$x \\le 5$"],
    answer: 0,
    hints: [
      "Xác định dữ kiện: BPT có mẫu số dương $2$ và $3$.",
      "Chọn phương pháp: Nhân cả hai vế với mẫu chung $6 > 0$ (giữ nguyên chiều).",
      "Lập luận: $3(x - 1) - 2(x + 1) \\le 6 \\Leftrightarrow 3x - 3 - 2x - 2 \\le 6$.",
      "Kiểm tra: $x - 5 \\le 6 \\Leftrightarrow x \\le 11$.",
      "Kết luận: $x \\le 11$."
    ],
    solution: "$3(x-1) - 2(x+1) \\le 6 \\Leftrightarrow x - 5 \\le 6 \\Leftrightarrow x \\le 11$."
  },

  // === CHƯƠNG 5: TỨ GIÁC (7 bài) ===
  {
    id: "ex-32", topicKey: "hinh-hoc", chapter: "Chương 5: Tứ giác & Các hình đặc biệt",
    level: "Nhận biết", type: "Điền vào chỗ trống",
    question: "Cho tứ giác $ABCD$ có $\\widehat{A} = 70^\\circ, \\widehat{B} = 100^\\circ, \\widehat{C} = 110^\\circ$. Số đo góc $\\widehat{D}$ là ____ độ.",
    answerText: "80",
    accepts: ["80", "80°", "80 độ"],
    hints: [
      "Xác định dữ kiện: Biết 3 góc của tứ giác $ABCD$.",
      "Chọn định lí: Tổng bốn góc trong một tứ giác bằng $360^\\circ$.",
      "Thay số: $\\widehat{D} = 360^\\circ - (70^\\circ + 100^\\circ + 110^\\circ)$.",
      "Kiểm tra: $360 - 280 = 80$.",
      "Kết luận: $80^\\circ$."
    ],
    solution: "$\\widehat{D} = 360^\\circ - (70^\\circ + 100^\\circ + 110^\\circ) = 80^\\circ$."
  },
  {
    id: "ex-33", topicKey: "hinh-hoc", chapter: "Chương 5: Tứ giác & Các hình đặc biệt",
    level: "Nhận biết", type: "Trắc nghiệm",
    question: "Hình bình hành có hai đường chéo vuông góc với nhau là:",
    options: ["Hình thoi", "Hình chữ nhật", "Hình thang cân", "Hình thang vuông"],
    answer: 0,
    hints: [
      "Xác định dữ kiện: Hình bình hành + hai đường chéo vuông góc.",
      "Chọn dấu hiệu nhận biết: Các dấu hiệu nhận biết hình thoi.",
      "Lập luận: Hình bình hành có hai đường chéo vuông góc là hình thoi.",
      "Kiểm tra: Hình chữ nhật có 2 đường chéo bằng nhau (không nhất thiết vuông góc).",
      "Kết luận: Hình thoi."
    ],
    solution: "Theo dấu hiệu nhận biết, hình bình hành có hai đường chéo vuông góc là hình thoi."
  },
  {
    id: "ex-34", topicKey: "hinh-hoc", chapter: "Chương 5: Tứ giác & Các hình đặc biệt",
    level: "Thông hiểu", type: "Bài toán thực tế",
    question: "Một mảnh đất hình thang có hai đáy dài $12\\text{ m}$ và $18\\text{ m}$, chiều cao $10\\text{ m}$. Diện tích mảnh đất là ____ $\\text{m}^2$.",
    answerText: "150",
    accepts: ["150", "150m2"],
    hints: [
      "Xác định dữ kiện: $a = 12, b = 18, h = 10$.",
      "Chọn công thức: $S = \\frac{(a + b) \\cdot h}{2}$.",
      "Thay số: $S = \\frac{(12 + 18) \\cdot 10}{2} = \\frac{300}{2}$.",
      "Kiểm tra: $30 \\cdot 5 = 150$.",
      "Kết luận: $150\\text{ m}^2$."
    ],
    solution: "$S = \\frac{(12 + 18) \\cdot 10}{2} = 150\\text{ m}^2$."
  },
  {
    id: "ex-35", topicKey: "hinh-hoc", chapter: "Chương 5: Tứ giác & Các hình đặc biệt",
    level: "Thông hiểu", type: "Điền vào chỗ trống",
    question: "Một hình thoi có độ dài hai đường chéo là $10\\text{ cm}$ và $24\\text{ cm}$. Chu vi hình thoi đó là ____ cm.",
    answerText: "52",
    accepts: ["52", "52cm"],
    hints: [
      "Xác định dữ kiện: $d_1 = 10, d_2 = 24$.",
      "Chọn định lí: Hai đường chéo hình thoi vuông góc và cắt nhau tại trung điểm.",
      "Thay số: Nửa đường chéo là $5$ và $12$. Cạnh hình thoi $= \\sqrt{5^2 + 12^2} = 13\\text{ cm}$.",
      "Kiểm tra: Chu vi $= 4 \\cdot 13 = 52$.",
      "Kết luận: $52\\text{ cm}$."
    ],
    solution: "Cạnh hình thoi $a = \\sqrt{5^2 + 12^2} = 13\\text{ cm}$. Chu vi $= 4 \\cdot 13 = 52\\text{ cm}$."
  },
  {
    id: "ex-36", topicKey: "hinh-hoc", chapter: "Chương 5: Tứ giác & Các hình đặc biệt",
    level: "Vận dụng", type: "Chứng minh hình học",
    question: "Cho $\\triangle ABC$ vuông tại $A$, $M$ là trung điểm $BC$. Gọi $D, E$ lần lượt là hình chiếu của $M$ trên $AB, AC$. Tứ giác $ADME$ là hình gì? Hãy chọn kết luận đúng và trình bày hướng chứng minh.",
    options: [
      "Hình chữ nhật (vì có 3 góc vuông: $\\widehat{A}=\\widehat{D}=\\widehat{E}=90^\\circ$)",
      "Hình thoi (vì $MD = ME$)",
      "Hình vuông (vì $AM \\perp BC$)",
      "Hình thang cân"
    ],
    answer: 0,
    hints: [
      "Xác định dữ kiện: $\\widehat{A}=90^\\circ$, $MD \\perp AB \\Rightarrow \\widehat{ADM}=90^\\circ$, $ME \\perp AC \\Rightarrow \\widehat{AEM}=90^\\circ$.",
      "Chọn dấu hiệu: Tứ giác có 3 góc vuông là hình chữ nhật.",
      "Lập luận: Tứ giác $ADME$ có $\\widehat{DAE}=\\widehat{ADM}=\\widehat{AEM}=90^\\circ$.",
      "Kiểm tra: $ADME$ chỉ là hình vuông khi $\\triangle ABC$ vuông cân tại $A$.",
      "Kết luận: Hình chữ nhật."
    ],
    solution: "Vì $\\triangle ABC$ vuông tại $A$ nên $\\widehat{DAE}=90^\\circ$. Do $MD \\perp AB, ME \\perp AC$ nên $\\widehat{ADM}=\\widehat{AEM}=90^\\circ$. Tứ giác $ADME$ có 3 góc vuông nên là hình chữ nhật."
  },
  {
    id: "ex-37", topicKey: "hinh-hoc", chapter: "Chương 5: Tứ giác & Các hình đặc biệt",
    level: "Vận dụng", type: "Đúng/sai",
    question: "Trong hình bình hành $ABCD$, hai góc kề một cạnh luôn bù nhau (tổng bằng $180^\\circ$). Đúng hay sai?",
    options: ["Đúng", "Sai"],
    answer: 0,
    hints: [
      "Xác định dữ kiện: Hai cạnh đối của hình bình hành song song.",
      "Chọn định lí: Hai góc trong cùng phía bù nhau.",
      "Lập luận: $AB \\parallel CD \\Rightarrow \\widehat{A} + \\widehat{D} = 180^\\circ$.",
      "Kiểm tra: Tương tự với mọi cặp góc kề cạnh.",
      "Kết luận: Đúng."
    ],
    solution: "Đúng, vì các cạnh đối song song nên hai góc kề một cạnh là hai góc trong cùng phía, có tổng bằng $180^\\circ$."
  },
  {
    id: "ex-38", topicKey: "hinh-hoc", chapter: "Chương 5: Tứ giác & Các hình đặc biệt",
    level: "Vận dụng cao", type: "Chứng minh hình học",
    question: "Cho hình chữ nhật $ABCD$. Gọi $M, N, P, Q$ lần lượt là trung điểm các cạnh $AB, BC, CD, DA$. Tứ giác $MNPQ$ là hình gì?",
    options: ["Hình thoi", "Hình chữ nhật", "Hình vuông", "Hình thang"],
    answer: 0,
    hints: [
      "Xác định dữ kiện: $M, N, P, Q$ là trung điểm 4 cạnh của hình chữ nhật $ABCD$.",
      "Chọn công thức: Đường trung bình của tam giác.",
      "Lập luận: $MN = QP = \\frac{1}{2}AC$ và $MQ = NP = \\frac{1}{2}BD$. Vì $ABCD$ là hình chữ nhật nên $AC = BD$.",
      "Kiểm tra: Suy ra $MN = NP = PQ = QM$.",
      "Kết luận: $MNPQ$ là hình thoi."
    ],
    solution: "Theo tính chất đường trung bình, các cạnh của $MNPQ$ đều bằng nửa đường chéo $AC$ hoặc $BD$. Vì $AC = BD$ nên $MN = NP = PQ = QM \\Rightarrow MNPQ$ là hình thoi."
  },

  // === CHƯƠNG 6: TA-LÉT & TAM GIÁC ĐỒNG DẠNG (7 bài) ===
  {
    id: "ex-39", topicKey: "ta-let-dong-dang", chapter: "Chương 6: Định lí Ta-lét & Tam giác đồng dạng",
    level: "Nhận biết", type: "Điền vào chỗ trống",
    question: "Cho $\\triangle ABC$, $DE \\parallel BC$ ($D \\in AB, E \\in AC$). Biết $AD = 2, DB = 4, AE = 3$. Độ dài $EC =$ ____.",
    answerText: "6",
    accepts: ["6"],
    hints: [
      "Xác định dữ kiện: $DE \\parallel BC$, $AD=2, DB=4, AE=3$.",
      "Chọn định lí: Định lí Ta-lét: $\\frac{AD}{DB} = \\frac{AE}{EC}$.",
      "Thay số: $\\frac{2}{4} = \\frac{3}{EC} \\Rightarrow EC = \\frac{3\\cdot 4}{2}$.",
      "Kiểm tra: $EC = 6$.",
      "Kết luận: $6$."
    ],
    solution: "Theo định lí Ta-lét: $\\frac{AD}{DB} = \\frac{AE}{EC} \\Rightarrow \\frac{2}{4} = \\frac{3}{EC} \\Rightarrow EC = 6$."
  },
  {
    id: "ex-40", topicKey: "ta-let-dong-dang", chapter: "Chương 6: Định lí Ta-lét & Tam giác đồng dạng",
    level: "Thông hiểu", type: "Trắc nghiệm",
    question: "Cho $\\triangle ABC$, $AD$ là tia phân giác góc $A$ ($D \\in BC$). Biết $AB = 8\\text{ cm}, AC = 12\\text{ cm}, BC = 10\\text{ cm}$. Độ dài $BD$ là:",
    options: ["$4\\text{ cm}$", "$6\\text{ cm}$", "$5\\text{ cm}$", "$3\\text{ cm}$"],
    answer: 0,
    hints: [
      "Xác định dữ kiện: $AD$ phân giác $\\widehat{A}$, $AB=8, AC=12, BD+DC=10$.",
      "Chọn định lí: $\\frac{BD}{DC} = \\frac{AB}{AC} = \\frac{8}{12} = \\frac{2}{3}$.",
      "Lập luận: Chia $BC = 10$ thành $2 + 3 = 5$ phần, $BD$ chiếm $2$ phần.",
      "Kiểm tra: $BD = \\frac{2}{5} \\cdot 10 = 4$.",
      "Kết luận: $4\\text{ cm}$."
    ],
    solution: "$\\frac{BD}{DC} = \\frac{8}{12} = \\frac{2}{3} \\Rightarrow \\frac{BD}{BC} = \\frac{2}{5} \\Rightarrow BD = 4\\text{ cm}$."
  },
  {
    id: "ex-41", topicKey: "ta-let-dong-dang", chapter: "Chương 6: Định lí Ta-lét & Tam giác đồng dạng",
    level: "Thông hiểu", type: "Trắc nghiệm",
    question: "Cho $\\triangle ABC \\sim \\triangle MNP$ theo tỉ số $k = 3$. Biết chu vi $\\triangle MNP$ là $15\\text{ cm}$, chu vi $\\triangle ABC$ là:",
    options: ["$45\\text{ cm}$", "$5\\text{ cm}$", "$135\\text{ cm}$", "$18\\text{ cm}$"],
    answer: 0,
    hints: [
      "Xác định dữ kiện: $\\triangle ABC \\sim \\triangle MNP$, $k = 3$, $C_{MNP} = 15$.",
      "Chọn công thức: Tỉ số chu vi bằng tỉ số đồng dạng $k$.",
      "Thay số: $C_{ABC} = 3 \\cdot 15 = 45$.",
      "Kiểm tra: Chú ý thứ tự $\\triangle ABC$ ở tử nên lớn hơn gấp 3 lần.",
      "Kết luận: $45\\text{ cm}$."
    ],
    solution: "$\\frac{C_{ABC}}{C_{MNP}} = k = 3 \\Rightarrow C_{ABC} = 3 \\cdot 15 = 45\\text{ cm}$."
  },
  {
    id: "ex-42", topicKey: "ta-let-dong-dang", chapter: "Chương 6: Định lí Ta-lét & Tam giác đồng dạng",
    level: "Vận dụng", type: "Bài toán thực tế",
    question: "Một cái cọc cao $1{,}5\\text{ m}$ đặt thẳng đứng có bóng dài $2\\text{ m}$. Cùng lúc đó một cái cây có bóng dài $10\\text{ m}$. Chiều cao của cây là ____ m.",
    answerText: "7.5",
    accepts: ["7.5", "7,5", "7.5m", "7,5m"],
    hints: [
      "Xác định dữ kiện: $h_{\\text{cọc}} = 1{,}5, b_{\\text{cọc}} = 2, b_{\\text{cây}} = 10$.",
      "Chọn định lí: Tia nắng song song tạo hai tam giác vuông đồng dạng.",
      "Thay số: $\\frac{h_{\\text{cây}}}{1{,}5} = \\frac{10}{2} = 5$.",
      "Kiểm tra: $h_{\\text{cây}} = 1{,}5 \\cdot 5 = 7{,}5$.",
      "Kết luận: $7{,}5\\text{ m}$."
    ],
    solution: "Theo tam giác đồng dạng: $h_{\\text{cây}} = 1{,}5 \\cdot \\frac{10}{2} = 7{,}5\\text{ m}$."
  },
  {
    id: "ex-43", topicKey: "ta-let-dong-dang", chapter: "Chương 6: Định lí Ta-lét & Tam giác đồng dạng",
    level: "Vận dụng", type: "Chứng minh hình học",
    question: "Cho $\\triangle ABC$ có hai đường cao $BD$ và $CE$ cắt nhau tại $H$. Cặp tam giác nào đồng dạng với nhau theo trường hợp góc–góc?",
    options: [
      "$\\triangle ABD \\sim \\triangle ACE$",
      "$\\triangle ABC \\sim \\triangle HDE$",
      "$\\triangle BHD \\sim \\triangle BAC$",
      "$\\triangle ADE \\sim \\triangle HCD$"
    ],
    answer: 0,
    hints: [
      "Xác định dữ kiện: $BD \\perp AC, CE \\perp AB \\Rightarrow \\widehat{ADB} = \\widehat{AEC} = 90^\\circ$.",
      "Chọn trường hợp: Góc–góc (g.g).",
      "Lập luận: $\\triangle ABD$ và $\\triangle ACE$ có $\\widehat{A}$ chung và $\\widehat{ADB} = \\widehat{AEC} = 90^\\circ$.",
      "Kiểm tra: Đúng thứ tự đỉnh tương ứng.",
      "Kết luận: $\\triangle ABD \\sim \\triangle ACE$ (g.g)."
    ],
    solution: "Xét $\\triangle ABD$ và $\\triangle ACE$ có $\\widehat{ADB} = \\widehat{AEC} = 90^\\circ$ và $\\widehat{A}$ chung $\\Rightarrow \\triangle ABD \\sim \\triangle ACE$ (g.g)."
  },
  {
    id: "ex-44", topicKey: "ta-let-dong-dang", chapter: "Chương 6: Định lí Ta-lét & Tam giác đồng dạng",
    level: "Vận dụng cao", type: "Điền vào chỗ trống",
    question: "Cho $\\triangle ABC$ vuông tại $A$, đường cao $AH$. Biết $BH = 4\\text{ cm}, CH = 9\\text{ cm}$. Độ dài $AH$ là ____ cm.",
    answerText: "6",
    accepts: ["6", "6cm"],
    hints: [
      "Xác định dữ kiện: $\\triangle ABC$ vuông tại $A$, $AH \\perp BC$, $BH=4, CH=9$.",
      "Chọn phương pháp: Chứng minh $\\triangle HBA \\sim \\triangle HAC$ (g.g).",
      "Lập luận: $\\frac{AH}{BH} = \\frac{CH}{AH} \\Rightarrow AH^2 = BH \\cdot CH$.",
      "Kiểm tra: $AH^2 = 4 \\cdot 9 = 36 \\Rightarrow AH = 6$.",
      "Kết luận: $6\\text{ cm}$."
    ],
    solution: "$\\triangle HBA \\sim \\triangle HAC$ (g.g) $\\Rightarrow AH^2 = BH \\cdot CH = 4 \\cdot 9 = 36 \\Rightarrow AH = 6\\text{ cm}$."
  },
  {
    id: "ex-45", topicKey: "ta-let-dong-dang", chapter: "Chương 6: Định lí Ta-lét & Tam giác đồng dạng",
    level: "Tính toán và chứng minh", type: "Trắc nghiệm",
    question: "Tỉ số diện tích của hai tam giác đồng dạng có tỉ số đồng dạng $k = \\frac{3}{4}$ là:",
    options: ["$\\frac{9}{16}$", "$\\frac{3}{4}$", "$\\frac{6}{8}$", "$\\frac{16}{9}$"],
    answer: 0,
    hints: [
      "Xác định dữ kiện: $k = \\frac{3}{4}$.",
      "Chọn công thức: Tỉ số diện tích bằng $k^2$.",
      "Thay số: $(3/4)^2 = 9/16$.",
      "Kiểm tra: Đúng bình phương cả tử và mẫu.",
      "Kết luận: $\\frac{9}{16}$."
    ],
    solution: "Tỉ số diện tích bằng $k^2 = \\left(\\frac{3}{4}\\right)^2 = \\frac{9}{16}$."
  },

  // === CHƯƠNG 7: HÌNH KHÔNG GIAN (5 bài) ===
  {
    id: "ex-46", topicKey: "hinh-khong-gian", chapter: "Chương 7: Hình học trực quan",
    level: "Nhận biết", type: "Trắc nghiệm",
    question: "Các mặt bên của hình lăng trụ đứng là hình gì?",
    options: ["Hình chữ nhật", "Hình tam giác cân", "Hình thang", "Hình thoi"],
    answer: 0,
    hints: [
      "Xác định dữ kiện: Tính chất hình lăng trụ đứng.",
      "Chọn kiến thức: Các cạnh bên vuông góc với mặt đáy.",
      "Lập luận: Mỗi mặt bên có các góc đều bằng $90^\\circ$.",
      "Kiểm tra: Hình chóp đều mới có mặt bên là tam giác cân.",
      "Kết luận: Hình chữ nhật."
    ],
    solution: "Các mặt bên của hình lăng trụ đứng đều là hình chữ nhật."
  },
  {
    id: "ex-47", topicKey: "hinh-khong-gian", chapter: "Chương 7: Hình học trực quan",
    level: "Thông hiểu", type: "Điền vào chỗ trống",
    question: "Một hình lăng trụ đứng tam giác có chu vi đáy $18\\text{ cm}$ và chiều cao $10\\text{ cm}$. Diện tích xung quanh là ____ $\\text{cm}^2$.",
    answerText: "180",
    accepts: ["180"],
    hints: [
      "Xác định dữ kiện: $C_{\\text{đáy}} = 18\\text{ cm}, h = 10\\text{ cm}$.",
      "Chọn công thức: $S_{\\text{xq}} = C_{\\text{đáy}} \\cdot h$.",
      "Thay số: $18 \\cdot 10 = 180$.",
      "Kiểm tra: Đơn vị $\\text{cm}^2$.",
      "Kết luận: $180\\text{ cm}^2$."
    ],
    solution: "$S_{\\text{xq}} = 18 \\cdot 10 = 180\\text{ cm}^2$."
  },
  {
    id: "ex-48", topicKey: "hinh-khong-gian", chapter: "Chương 7: Hình học trực quan",
    level: "Thông hiểu", type: "Điền vào chỗ trống",
    question: "Hình chóp tứ giác đều có cạnh đáy $5\\text{ cm}$, chiều cao $6\\text{ cm}$. Thể tích của hình chóp là ____ $\\text{cm}^3$.",
    answerText: "50",
    accepts: ["50"],
    hints: [
      "Xác định dữ kiện: Đáy vuông cạnh $5$, $h = 6$.",
      "Chọn công thức: $V = \\frac{1}{3} S_{\\text{đáy}} \\cdot h$.",
      "Thay số: $S_{\\text{đáy}} = 25$; $V = \\frac{1}{3} \\cdot 25 \\cdot 6 = 50$.",
      "Kiểm tra: $25 \\cdot 2 = 50$.",
      "Kết luận: $50\\text{ cm}^3$."
    ],
    solution: "$V = \\frac{1}{3} \\cdot 5^2 \\cdot 6 = 50\\text{ cm}^3$."
  },
  {
    id: "ex-49", topicKey: "hinh-khong-gian", chapter: "Chương 7: Hình học trực quan",
    level: "Vận dụng", type: "Bài toán thực tế",
    question: "Một chiếc lều dạng hình chóp tứ giác đều cạnh đáy $4\\text{ m}$, trung đoạn $3\\text{ m}$. Diện tích vải bạt cần dùng để làm phần mái xung quanh (không tính đáy) là ____ $\\text{m}^2$.",
    answerText: "24",
    accepts: ["24"],
    hints: [
      "Xác định dữ kiện: $a = 4\\text{ m}$, trung đoạn $d = 3\\text{ m}$.",
      "Chọn công thức: $S_{\\text{xq}} = p \\cdot d$ với $p = \\frac{4 \\cdot a}{2} = 2a$.",
      "Thay số: $p = 8\\text{ m}$, $S_{\\text{xq}} = 8 \\cdot 3 = 24$.",
      "Kiểm tra: Hoặc 4 tam giác bên, mỗi tam giác $\\frac{1}{2}\\cdot 4\\cdot 3 = 6\\text{ m}^2 \\Rightarrow 4\\cdot 6 = 24$.",
      "Kết luận: $24\\text{ m}^2$."
    ],
    solution: "$S_{\\text{xq}} = 4 \\cdot \\left(\\frac{1}{2} \\cdot 4 \\cdot 3\\right) = 24\\text{ m}^2$."
  },
  {
    id: "ex-50", topicKey: "hinh-khong-gian", chapter: "Chương 7: Hình học trực quan",
    level: "Vận dụng cao", type: "Bài toán thực tế",
    question: "Một bể cá hình hộp chữ nhật (lăng trụ đứng tứ giác) dài $60\\text{ cm}$, rộng $30\\text{ cm}$, đang chứa nước cao $25\\text{ cm}$. Thể tích nước trong bể là ____ lít.",
    answerText: "45",
    accepts: ["45", "45 lít", "45l"],
    hints: [
      "Xác định dữ kiện: $60\\text{ cm}, 30\\text{ cm}, 25\\text{ cm}$. Nhớ đổi $1\\text{ lít} = 1000\\text{ cm}^3$.",
      "Chọn công thức: $V = a \\cdot b \\cdot h$.",
      "Thay số: $V = 60 \\cdot 30 \\cdot 25 = 45000\\text{ cm}^3$.",
      "Kiểm tra: $45000 : 1000 = 45$ lít.",
      "Kết luận: $45$ lít."
    ],
    solution: "$V = 60 \\cdot 30 \\cdot 25 = 45000\\text{ cm}^3 = 45\\text{ dm}^3 = 45\\text{ lít}$."
  },

  // === CHƯƠNG 8 & 9: THỐNG KÊ, XÁC SUẤT & KỸ NĂNG (6 bài) ===
  {
    id: "ex-51", topicKey: "thong-ke", chapter: "Chương 8: Thống kê và Xác suất",
    level: "Nhận biết", type: "Thống kê và xác suất",
    question: "Gieo một đồng xu cân đối 1 lần. Xác suất để xuất hiện mặt Ngửa là:",
    options: ["$0{,}5$", "$0{,}25$", "$1$", "$0$"],
    answer: 0,
    hints: [
      "Xác định dữ kiện: Đồng xu có 2 mặt (Sấp, Ngửa) đồng khả năng.",
      "Chọn công thức: $P(A) = \\frac{n(A)}{n(\\Omega)}$.",
      "Thay số: $P = \\frac{1}{2} = 0{,}5$.",
      "Kiểm tra: $0 \\le 0{,}5 \\le 1$.",
      "Kết luận: $0{,}5$."
    ],
    solution: "Có $2$ kết quả đồng khả năng, $1$ kết quả thuận lợi nên $P = \\frac{1}{2} = 0{,}5$."
  },
  {
    id: "ex-52", topicKey: "thong-ke", chapter: "Chương 8: Thống kê và Xác suất",
    level: "Thông hiểu", type: "Thống kê và xác suất",
    question: "Tung một con xúc xắc 6 mặt. Xác suất để số chấm xuất hiện lớn hơn $4$ là:",
    options: ["$\\frac{1}{3}$", "$\\frac{1}{2}$", "$\\frac{2}{3}$", "$\\frac{1}{6}$"],
    answer: 0,
    hints: [
      "Xác định dữ kiện: Xúc xắc 6 mặt $\\{1,2,3,4,5,6\\}$.",
      "Chọn kết quả thuận lợi: Số chấm $> 4$ là $\\{5, 6\\}$ (2 kết quả).",
      "Thay số: $P = \\frac{2}{6} = \\frac{1}{3}$.",
      "Kiểm tra: Mặt $4$ không tính vì đề ghi 'lớn hơn $4$'.",
      "Kết luận: $\\frac{1}{3}$."
    ],
    solution: "Các mặt lớn hơn $4$ là $5$ và $6$ ($2$ mặt). Xác suất là $\\frac{2}{6} = \\frac{1}{3}$."
  },
  {
    id: "ex-53", topicKey: "thong-ke", chapter: "Chương 8: Thống kê và Xác suất",
    level: "Vận dụng", type: "Thống kê và xác suất",
    question: "Biểu đồ quạt tròn biểu diễn sở thích thể thao của 200 học sinh: Bóng đá $45\\%$, Cầu lông $25\\%$, Bơi lội $20\\%$, Bóng bàn $10\\%$. Số học sinh thích Bóng đá là ____ bạn.",
    answerText: "90",
    accepts: ["90"],
    hints: [
      "Xác định dữ kiện: Tổng $200$ học sinh, Bóng đá chiếm $45\\%$.",
      "Chọn công thức: Số lượng = Tổng $\\times$ tỉ lệ phần trăm.",
      "Thay số: $200 \\cdot 45\\% = 200 \\cdot 0{,}45$.",
      "Kiểm tra: $200 \\cdot 45 / 100 = 90$.",
      "Kết luận: $90$ bạn."
    ],
    solution: "Số học sinh thích Bóng đá là $200 \\cdot \\frac{45}{100} = 90$ học sinh."
  },
  {
    id: "ex-54", topicKey: "thong-ke", chapter: "Chương 8: Thống kê và Xác suất",
    level: "Vận dụng", type: "Thống kê và xác suất",
    question: "Trong một hộp có 20 tấm thẻ đánh số từ 1 đến 20. Rút ngẫu nhiên 1 thẻ. Xác suất rút được thẻ mang số chia hết cho 5 là:",
    options: ["$0{,}2$", "$0{,}25$", "$0{,}1$", "$0{,}4$"],
    answer: 0,
    hints: [
      "Xác định dữ kiện: Tập số $\\{1, 2, \\dots, 20\\}$ có $20$ phần tử.",
      "Chọn kết quả thuận lợi: Các số chia hết cho $5$ là $5, 10, 15, 20$ ($4$ số).",
      "Thay số: $P = \\frac{4}{20} = 0{,}2$.",
      "Kiểm tra: $4/20 = 1/5 = 0{,}2$.",
      "Kết luận: $0{,}2$."
    ],
    solution: "Có $4$ số chia hết cho $5$ là $5, 10, 15, 20$. Xác suất là $\\frac{4}{20} = 0{,}2$."
  },
  {
    id: "ex-55", topicKey: "ky-nang", chapter: "Chương 9: Kỹ năng Giải toán & Chứng minh",
    level: "Thông hiểu", type: "Trắc nghiệm",
    question: "Khi giải phương trình chứa ẩn ở mẫu, bước nào KHÔNG ĐƯỢC PHÉP bỏ qua để tránh nhận nghiệm ngoại lai?",
    options: [
      "Tìm ĐKXĐ và đối chiếu nghiệm tìm được với ĐKXĐ",
      "Vẽ đồ thị hàm số",
      "Nhân chéo ngay lập tức không cần điều kiện",
      "Dùng dấu tương đương $\\Leftrightarrow$ ở bước khử mẫu"
    ],
    answer: 0,
    hints: [
      "Xác định dữ kiện: Quy trình 4 bước giải PT chứa ẩn ở mẫu.",
      "Chọn bước then chốt: Bước 1 (ĐKXĐ) và Bước 4 (Đối chiếu ĐKXĐ).",
      "Lập luận: Khử mẫu có thể sinh nghiệm làm mẫu bằng $0$.",
      "Kiểm tra: Bước khử mẫu phải dùng dấu suy ra $\\Rightarrow$.",
      "Kết luận: Tìm ĐKXĐ và đối chiếu."
    ],
    solution: "Luôn phải tìm ĐKXĐ ở bước 1 và đối chiếu nghiệm tìm được với ĐKXĐ ở bước cuối."
  },
  {
    id: "ex-56", topicKey: "ky-nang", chapter: "Chương 9: Kỹ năng Giải toán & Chứng minh",
    level: "Vận dụng", type: "Chứng minh hình học",
    question: "Để chứng minh $MA \\cdot MB = MC \\cdot MD$ trong một bài toán hình học lớp 8, cách làm chuẩn mực nhất là:",
    options: [
      "Lập tỉ lệ thức $\\frac{MA}{MC} = \\frac{MD}{MB}$ rồi chứng minh $\\triangle MAD \\sim \\triangle MCB$ (hoặc $\\triangle MAC \\sim \\triangle MDB$)",
      "Đo độ dài 4 đoạn thẳng bằng thước kẻ rồi nhân lại",
      "Giả sử hai tam giác bằng nhau",
      "Áp dụng tổng các góc tứ giác"
    ],
    answer: 0,
    hints: [
      "Xác định dữ kiện: Đẳng thức tích $MA \\cdot MB = MC \\cdot MD$.",
      "Chọn phương pháp: Phân tích ngược từ đẳng thức tích về tỉ lệ thức.",
      "Lập luận: Chọn 2 tam giác chứa 4 đoạn thẳng đó và chứng minh đồng dạng.",
      "Kiểm tra: Đỉnh tương ứng phải khớp với tỉ lệ cạnh.",
      "Kết luận: Lập tỉ lệ thức và chứng minh tam giác đồng dạng."
    ],
    solution: "Từ đẳng thức tích đưa về tỉ lệ thức, ghép 3 điểm ở tử và 3 điểm ở mẫu để xác định cặp tam giác đồng dạng cần chứng minh."
  }
];
