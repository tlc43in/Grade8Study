window.MATH8_DATA = window.MATH8_DATA || {};

window.MATH8_DATA.advanced = {
  levels: [
    { id: 1, name: "Cấp 1 – Nền tảng nâng cao", target: "Thành thạo biến đổi đại số, hằng đẳng thức, phân tích đa thức, kỹ năng trình bày.", badge: "🌱", minDone: 10 },
    { id: 2, name: "Cấp 2 – Cấp trường", target: "Bài toán đa dạng trong chương trình, 1–2 bước suy luận, thời gian 60–90 phút. Đủ tự tin dự thi cấp trường.", badge: "🏫", minDone: 20 },
    { id: 3, name: "Cấp 3 – Cấp quận/huyện", target: "Kết hợp đại số – hình học, BĐT cơ bản, PT nghiệm nguyên, chứng minh hình học. Đủ năng lực dự thi cấp quận/huyện.", badge: "🏛️", minDone: 30 },
    { id: 4, name: "Cấp 4 – Cấp tỉnh/thành phố", target: "Bài toán tổng hợp, BĐT nâng cao, cực trị, số học, hình học phẳng chuyên sâu. Đủ năng lực dự thi cấp tỉnh/TP.", badge: "🌟", minDone: 40 },
    { id: 5, name: "Cấp 5 – Quốc gia & Quốc tế", target: "Tư duy cao, đa lĩnh vực, kỹ thuật đặc biệt, tiếp cận đề Olympic & kỳ thi quốc tế.", badge: "👑", minDone: 50 }
  ],
  topics: [
    { id: "ptdt", name: "Phân tích đa thức thành nhân tử nâng cao", icon: "🧩" },
    { id: "huu-ti", name: "Biến đổi biểu thức hữu tỉ & Rút gọn nâng cao", icon: "➗" },
    { id: "nghiem-nguyen", name: "Phương trình nghiệm nguyên & PT bậc cao", icon: "🔢" },
    { id: "bdt", name: "Bất đẳng thức (Cauchy, Bunhiacopxki, Điểm rơi)", icon: "⚖️" },
    { id: "cuc-tri", name: "Cực trị đại số & Cực trị hình học", icon: "📈" },
    { id: "so-hoc", name: "Số học (Chia hết, Đồng dư, Số nguyên tố)", icon: "🔐" },
    { id: "hinh-nang-cao", name: "Hình học phẳng chuyên sâu & Quỹ tích", icon: "📐" },
    { id: "to-hop-thuc-te", name: "Tổ hợp – Xác suất nâng cao & Mô hình hóa", icon: "🎲" }
  ],
  handbook: [
    { title: "Hằng đẳng thức mở rộng bậc 2 & 3", items: [
      "$(a + b + c)^2 = a^2 + b^2 + c^2 + 2(ab + bc + ca)$",
      "$a^3 + b^3 + c^3 - 3abc = (a+b+c)(a^2+b^2+c^2-ab-bc-ca) = \\frac{1}{2}(a+b+c)[(a-b)^2+(b-c)^2+(c-a)^2]$",
      "Hệ quả: Nếu $a + b + c = 0$ thì $a^3 + b^3 + c^3 = 3abc$."
    ]},
    { title: "Bất đẳng thức Cauchy (AM–GM)", items: [
      "Với $a, b \\ge 0$: $a + b \\ge 2\\sqrt{ab}$ hay $\\frac{a+b}{2} \\ge \\sqrt{ab}$. Dấu '=' $\\Leftrightarrow a = b$.",
      "Với $a, b, c \\ge 0$: $a + b + c \\ge 3\\sqrt[3]{abc}$. Dấu '=' $\\Leftrightarrow a = b = c$.",
      "BĐT cộng mẫu (Cauchy-Schwarz dạng phân thức): $\\frac{x^2}{a} + \\frac{y^2}{b} \\ge \\frac{(x+y)^2}{a+b}$ với $a,b > 0$."
    ]},
    { title: "Bất đẳng thức Bunhiacopxki (Cauchy–Schwarz)", items: [
      "$(a^2 + b^2)(x^2 + y^2) \\ge (ax + by)^2$. Dấu '=' $\\Leftrightarrow \\frac{a}{x} = \\frac{b}{y}$.",
      "Bộ 3 số: $(a^2+b^2+c^2)(x^2+y^2+z^2) \\ge (ax+by+cz)^2$."
    ]},
    { title: "Số học & Đồng dư thức", items: [
      "Nếu $a \\equiv b \\pmod m$ và $c \\equiv d \\pmod m$ thì $a \\pm c \\equiv b \\pm d \\pmod m$ và $ac \\equiv bd \\pmod m$.",
      "Số chính phương chia $3$ dư $0$ hoặc $1$; chia $4$ dư $0$ hoặc $1$; chia $8$ dư $0, 1$ hoặc $4$.",
      "Định lí Fermat nhỏ: Với $p$ nguyên tố và $\\gcd(a,p)=1$, ta có $a^{p-1} \\equiv 1 \\pmod p$."
    ]},
    { title: "Hình học nâng cao lớp 8", items: [
      "Định lí Menelaus: Đường thẳng cắt $BC, CA, AB$ của $\\triangle ABC$ tại $D, E, F \\Leftrightarrow \\frac{DB}{DC}\\cdot\\frac{EC}{EA}\\cdot\\frac{FA}{FB} = 1$.",
      "Định lí Ceva: $AD, BE, CF$ đồng quy $\\Leftrightarrow \\frac{DB}{DC}\\cdot\\frac{EC}{EA}\\cdot\\frac{FA}{FB} = 1$.",
      "Hệ thức lượng trong tam giác vuông: $AH^2 = BH \\cdot CH$, $AB^2 = BH \\cdot BC$, $\\frac{1}{AH^2} = \\frac{1}{AB^2} + \\frac{1}{AC^2}$."
    ]}
  ],
  roadmaps: [
    { id: "4w", title: "Lộ trình tăng tốc 4 tuần (Cấp trường)", weeks: [
      "Tuần 1: Củng cố Hằng đẳng thức mở rộng, Phân tích đa thức (thêm bớt, đặt ẩn phụ), Rút gọn hữu tỉ.",
      "Tuần 2: Phương trình bậc cao, PT nghiệm nguyên cơ bản, BĐT hệ quả bình phương.",
      "Tuần 3: Tứ giác đặc biệt, Ta-lét, Tam giác đồng dạng và các bài toán đẳng thức tích.",
      "Tuần 4: Luyện 3 đề mô phỏng cấp trường (60–90 phút), rà soát lỗi trình bày."
    ]},
    { id: "8w", title: "Lộ trình chuyên sâu 8 tuần (Cấp quận/huyện)", weeks: [
      "Tuần 1–2: Phân tích đa thức bậc 4, phân thức hữu tỉ & bài toán giá trị nguyên.",
      "Tuần 3–4: PT nghiệm nguyên (ước số, kẹp miền), BĐT AM–GM và kỹ thuật chọn điểm rơi.",
      "Tuần 5–6: Cực trị đại số, Số học chia hết & đồng dư thức.",
      "Tuần 7–8: Hình học tổng hợp (đồng quy, thẳng hàng, cực trị hình học) + 4 đề cấp quận/huyện."
    ]},
    { id: "12w", title: "Lộ trình toàn diện 12 tuần (Cấp tỉnh/TP & Quốc gia)", weeks: [
      "Tuần 1–3: Nắm trọn Đại số nâng cao (Đa thức đối xứng, BĐT Bunhiacopxki, Cực trị nhiều biến).",
      "Tuần 4–6: Số học chuyên sâu (Số chính phương, Số nguyên tố, Đồng dư, Phương trình Diophante).",
      "Tuần 7–9: Hình học phẳng chuyên sâu (Menelaus, Ceva, Điểm cố định, Quỹ tích, Dựng hình).",
      "Tuần 10–12: Tổ hợp, Nguyên lí Dirichlet, Bất biến + Giải đề cấp tỉnh & Olympic."
    ]}
  ],
  problems: [
    // === 1. PHÂN TÍCH ĐA THỨC THÀNH NHÂN TỬ NÂNG CAO (13 bài) ===
    {
      id: "adv-ptdt-01", topicId: "ptdt", level: 1,
      title: "Tách hạng tử bậc hai hệ số $a \\neq 1$",
      question: "Phân tích đa thức $6x^2 + 11x - 10$ thành nhân tử.",
      hint: "Tìm hai số có tích bằng $6 \\cdot (-10) = -60$ và tổng bằng $11$.",
      answerCheck: "(2x+5)(3x-2)",
      solution: "$6x^2 + 11x - 10 = 6x^2 + 15x - 4x - 10 = 3x(2x+5) - 2(2x+5) = (2x+5)(3x-2)$.",
      techniqueNote: "Kỹ thuật tách $bx = b_1x + b_2x$ sao cho $b_1 b_2 = ac$."
    },
    {
      id: "adv-ptdt-02", topicId: "ptdt", level: 1,
      title: "Nhóm hạng tử kết hợp hằng đẳng thức",
      question: "Phân tích đa thức $x^2 - y^2 + 4x - 4y$ thành nhân tử.",
      hint: "Nhóm hai số đầu và hai số sau để xuất hiện nhân tử chung $(x+y)$ hoặc $(x-y)$.",
      solution: "$(x^2 - y^2) + (4x - 4y) = (x-y)(x+y) + 4(x-y) = (x-y)(x+y+4)$.",
      techniqueNote: "Phối hợp $A^2 - B^2$ với đặt nhân tử chung."
    },
    {
      id: "adv-ptdt-03", topicId: "ptdt", level: 2,
      title: "Thêm bớt hạng tử (Kỹ thuật Sophie Germain)",
      question: "Phân tích đa thức $x^4 + 4$ thành nhân tử.",
      hint: "Thêm và bớt $4x^2$ để tạo bình phương của một tổng.",
      solution: "$x^4 + 4 = (x^4 + 4x^2 + 4) - 4x^2 = (x^2 + 2)^2 - (2x)^2 = (x^2 - 2x + 2)(x^2 + 2x + 2)$.",
      techniqueNote: "Hằng đẳng thức Sophie Germain: $a^4 + 4b^4 = (a^2 - 2ab + 2b^2)(a^2 + 2ab + 2b^2)$."
    },
    {
      id: "adv-ptdt-04", topicId: "ptdt", level: 2,
      title: "Đặt ẩn phụ cho đa thức bậc 4",
      question: "Phân tích đa thức $(x^2 + x)^2 + 4(x^2 + x) - 12$ thành nhân tử.",
      hint: "Đặt $t = x^2 + x$, đưa về tam thức bậc hai theo $t$.",
      solution: "Đặt $t = x^2 + x$, ta có $t^2 + 4t - 12 = (t + 6)(t - 2) = (x^2 + x + 6)(x^2 + x - 2) = (x^2 + x + 6)(x - 1)(x + 2)$.",
      techniqueNote: "Đặt ẩn phụ giúp hạ bậc đa thức; luôn kiểm tra xem các nhân tử có phân tích tiếp được không."
    },
    {
      id: "adv-ptdt-05", topicId: "ptdt", level: 2,
      title: "Ghép cặp 4 thừa số bậc nhất",
      question: "Phân tích đa thức $P = (x+1)(x+2)(x+3)(x+4) - 24$ thành nhân tử.",
      hint: "Ghép $(x+1)(x+4)$ và $(x+2)(x+3)$ để xuất hiện phần chung $x^2 + 5x$.",
      solution: "$P = (x^2+5x+4)(x^2+5x+6) - 24$. Đặt $t = x^2+5x+5$: $P = (t-1)(t+1) - 24 = t^2 - 25 = (t-5)(t+5) = (x^2+5x)(x^2+5x+10) = x(x+5)(x^2+5x+10)$.",
      techniqueNote: "Ghép cặp sao cho tổng hai hằng số trong mỗi cặp bằng nhau."
    },
    {
      id: "adv-ptdt-06", topicId: "ptdt", level: 3,
      title: "Đa thức đối xứng bậc 4",
      question: "Phân tích đa thức $x^4 + x^3 + 2x^2 + x + 1$ thành nhân tử.",
      hint: "Tách $2x^2 = x^2 + x^2$ rồi nhóm theo $x^2+x+1$.",
      solution: "$x^4 + x^3 + 2x^2 + x + 1 = (x^4 + x^3 + x^2) + (x^2 + x + 1) = x^2(x^2 + x + 1) + (x^2 + x + 1) = (x^2 + 1)(x^2 + x + 1)$.",
      techniqueNote: "Tách hạng tử giữa để tạo nhân tử chung $x^2 + x + 1$."
    },
    {
      id: "adv-ptdt-07", topicId: "ptdt", level: 3,
      title: "Thêm bớt $x^2$ với đa thức bậc 5",
      question: "Phân tích đa thức $x^5 + x + 1$ thành nhân tử.",
      hint: "Thêm bớt $x^2$ để tách $x^5 - x^2$ chứa $(x^3 - 1)$.",
      solution: "$x^5 + x + 1 = (x^5 - x^2) + (x^2 + x + 1) = x^2(x^3 - 1) + (x^2 + x + 1) = x^2(x-1)(x^2+x+1) + (x^2+x+1) = (x^2+x+1)(x^3 - x^2 + 1)$.",
      techniqueNote: "Các đa thức dạng $x^{3k+2} + x^{3m+1} + 1$ luôn chia hết cho $x^2 + x + 1$."
    },
    {
      id: "adv-ptdt-08", topicId: "ptdt", level: 3,
      title: "Đa thức hoán vị vòng quanh 3 biến",
      question: "Phân tích $a^2(b - c) + b^2(c - a) + c^2(a - b)$ thành nhân tử.",
      hint: "Thay $c - a = -(b - c) - (a - b)$ để làm xuất hiện nhân tử chung.",
      solution: "$a^2(b-c) - b^2(b-c) - b^2(a-b) + c^2(a-b) = (b-c)(a^2-b^2) - (a-b)(b^2-c^2) = (a-b)(b-c)(a+b-b-c) = (a-b)(b-c)(a-c)$.",
      techniqueNote: "Khai triển 1 hạng tử hoặc tách $c-a = -(a-b)-(b-c)$ để thu gọn đa thức hoán vị."
    },
    {
      id: "adv-ptdt-09", topicId: "ptdt", level: 4,
      title: "Tổng 3 lập phương đặc biệt",
      question: "Phân tích $(x - y)^3 + (y - z)^3 + (z - x)^3$ thành nhân tử.",
      hint: "Đặt $a = x-y, b = y-z, c = z-x$ rồi nhận xét $a + b + c = 0$.",
      solution: "Đặt $a=x-y, b=y-z, c=z-x \\Rightarrow a+b+c=0$. Do đó $a^3+b^3+c^3 = 3abc = 3(x-y)(y-z)(z-x)$.",
      techniqueNote: "Hệ quả vàng: Nếu $a + b + c = 0$ thì $a^3 + b^3 + c^3 = 3abc$."
    },
    {
      id: "adv-ptdt-10", topicId: "ptdt", level: 4,
      title: "Hệ số bất định cho đa thức bậc 4",
      question: "Phân tích $x^4 - 6x^3 + 11x^2 - 6x + 1$ thành nhân tử.",
      hint: "Nhẩm nghiệm hoặc viết dưới dạng $(x^2 + ax + 1)(x^2 + bx + 1)$ hoặc $(x^2 + ax - 1)(x^2 + bx - 1)$.",
      solution: "Đặt nhân tử dạng $(x^2 + ax + 1)(x^2 + bx + 1) = x^4 + (a+b)x^3 + (ab+2)x^2 + (a+b)x + 1$. Đồng nhất hệ số với đa thức đã cho, ta có $a + b = -6$ và $ab + 2 = 11 \\Rightarrow ab = 9$. Suy ra $a = b = -3$. Vậy đa thức phân tích thành $(x^2 - 3x + 1)^2$.",
      techniqueNote: "Phương pháp hệ số bất định rất mạnh cho đa thức bậc 4 không có nghiệm hữu tỉ."
    },
    {
      id: "adv-ptdt-11", topicId: "ptdt", level: 4,
      title: "Phân tích đa thức đối xứng 3 biến bậc 3",
      question: "Phân tích $(a+b+c)^3 - a^3 - b^3 - c^3$ thành nhân tử.",
      hint: "Nhóm $[(a+b)+c]^3 - c^3$ và $-(a^3+b^3)$.",
      solution: "$[(a+b+c)^3 - c^3] - (a^3+b^3) = (a+b)[(a+b+c)^2 + c(a+b+c) + c^2 - (a^2-ab+b^2)] = (a+b)(3ab+3bc+3ca+3c^2) = 3(a+b)(b+c)(c+a)$.",
      techniqueNote: "Ghi nhớ hằng đẳng thức: $(a+b+c)^3 - a^3 - b^3 - c^3 = 3(a+b)(b+c)(c+a)$."
    },
    {
      id: "adv-ptdt-12", topicId: "ptdt", level: 5,
      title: "Đa thức bậc 7 dạng $x^7 + x^2 + 1$",
      question: "Phân tích đa thức $x^7 + x^2 + 1$ thành nhân tử.",
      hint: "Thêm bớt $x$ hoặc xét $x^7 - x = x(x^6-1)$ chia hết cho $x^2+x+1$.",
      solution: "$x^7 + x^2 + 1 = (x^7 - x) + (x^2 + x + 1) = x(x^3-1)(x^3+1) + (x^2+x+1) = (x^2+x+1)[x(x-1)(x^3+1) + 1] = (x^2+x+1)(x^5 - x^4 + x^2 - x + 1)$.",
      techniqueNote: "Tổng quát hóa $x^n + x^m + 1$ bằng cách xét số dư của $n, m$ khi chia cho $3$."
    },
    {
      id: "adv-ptdt-13", topicId: "ptdt", level: 5,
      title: "Chứng minh tính chất số học từ phân tích đa thức",
      question: "Phân tích $A = n^4 + 6n^3 + 11n^2 + 6n$ thành nhân tử và chứng minh $A$ luôn chia hết cho $24$ với mọi số nguyên $n$.",
      hint: "Đặt $n$ làm nhân tử chung: $A = n(n^3 + 6n^2 + 11n + 6)$, rồi nhẩm nghiệm $n = -1$ để tách tiếp.",
      solution: "$A = n(n^3 + 6n^2 + 11n + 6) = n(n+1)(n^2 + 5n + 6) = n(n+1)(n+2)(n+3)$. Đây là tích của $4$ số nguyên liên tiếp nên luôn có ít nhất một số chia hết cho $3$, một số chia hết cho $4$ và một số chẵn khác nữa, suy ra $A$ luôn chia hết cho $3 \\times 8 = 24$ với mọi $n \\in \\mathbb{Z}$.",
      techniqueNote: "Tích $4$ số nguyên liên tiếp $n(n+1)(n+2)(n+3)$ luôn chia hết cho $4! = 24$."
    },

    // === 2. BIẾN ĐỔI BIỂU THỨC HỮU TỈ & RÚT GỌN NÂNG CAO (13 bài) ===
    {
      id: "adv-huuti-01", topicId: "huu-ti", level: 1,
      title: "Rút gọn phân thức bằng phương pháp tách ghép",
      question: "Rút gọn biểu thức $A = \\frac{x^3 - x^2 - x + 1}{x^3 + x^2 - x - 1}$ (với $x \\neq \\pm 1$).",
      hint: "Phân tích tử và mẫu bằng cách nhóm hạng tử.",
      solution: "Tử $= (x-1)^2(x+1)$, Mẫu $= (x+1)^2(x-1)$. Do đó $A = \\frac{x-1}{x+1}$.",
      techniqueNote: "Nhóm 2 hạng tử đầu và 2 hạng tử sau."
    },
    {
      id: "adv-huuti-02", topicId: "huu-ti", level: 1,
      title: "Tổng dây chuyền phân thức (Telescoping)",
      question: "Tính tổng $S = \\frac{1}{x(x+1)} + \\frac{1}{(x+1)(x+2)} + \\frac{1}{(x+2)(x+3)}$.",
      hint: "Dùng tách $\\frac{1}{k(k+1)} = \\frac{1}{k} - \\frac{1}{k+1}$.",
      solution: "$S = \\left(\\frac{1}{x} - \\frac{1}{x+1}\\right) + \\left(\\frac{1}{x+1} - \\frac{1}{x+2}\\right) + \\left(\\frac{1}{x+2} - \\frac{1}{x+3}\\right) = \\frac{1}{x} - \\frac{1}{x+3} = \\frac{3}{x(x+3)}$.",
      techniqueNote: "Kỹ thuật sai phân (khử liên tiếp) giúp cộng hàng trăm phân thức cùng quy luật."
    },
    {
      id: "adv-huuti-03", topicId: "huu-ti", level: 2,
      title: "Tìm $x$ nguyên để biểu thức nhận giá trị nguyên",
      question: "Tìm các số nguyên $x$ để $B = \\frac{2x^2 - 3x + 5}{2x - 1}$ nhận giá trị nguyên.",
      hint: "Chia đa thức tử cho $2x - 1$ hoặc nhân $2$ để khử mẫu.",
      solution: "Chia tử cho mẫu: $2x^2 - 3x + 5 = (2x - 1)(x - 1) + 4$, nên $B = x - 1 + \\frac{4}{2x - 1}$. Để $B \\in \\mathbb{Z}$ thì $2x - 1$ phải là ước của $4$, tức $2x - 1 \\in \\{\\pm 1; \\pm 2; \\pm 4\\}$. Vì $2x - 1$ là số lẻ nên $2x - 1 \\in \\{-1; 1\\}$, suy ra $x \\in \\{0; 1\\}$. Thử lại: $x = 0 \\Rightarrow B = -5$; $x = 1 \\Rightarrow B = 4$.",
      techniqueNote: "Nếu mẫu là $2x-1$ (luôn lẻ với $x \\in \\mathbb{Z}$) thì chỉ nhận các ước lẻ!"
    },
    {
      id: "adv-huuti-04", topicId: "huu-ti", level: 2,
      title: "Tính giá trị biểu thức với điều kiện $abc = 1$",
      question: "Cho $abc = 1$. Tính $M = \\frac{1}{1+a+ab} + \\frac{1}{1+b+bc} + \\frac{1}{1+c+ca}$.",
      hint: "Thay $1 = abc$ hoặc nhân cả tử và mẫu của phân thức thứ hai với $a$, thứ ba với $ab$.",
      solution: "Nhân tử và mẫu phân thức 2 với $a$: $\\frac{a}{a+ab+abc} = \\frac{a}{a+ab+1}$. Phân thức 3 thay $c = \\frac{1}{ab}$: $\\frac{ab}{ab+1+a}$. Cộng lại tử bằng mẫu $\\Rightarrow M = 1$.",
      techniqueNote: "Kỹ thuật đồng nhất mẫu thức bằng điều kiện $abc = 1$."
    },
    {
      id: "adv-huuti-05", topicId: "huu-ti", level: 3,
      title: "Biểu thức đối xứng với $a + b + c = 0$",
      question: "Cho $a + b + c = 0$ ($a, b, c \\neq 0$). Tính $P = \\frac{a^2}{a^2-b^2-c^2} + \\frac{b^2}{b^2-c^2-a^2} + \\frac{c^2}{c^2-a^2-b^2}$.",
      hint: "Từ $b + c = -a \\Rightarrow b^2 + c^2 + 2bc = a^2 \\Rightarrow a^2 - b^2 - c^2 = 2bc$.",
      solution: "Biến đổi các mẫu thành $2bc, 2ca, 2ab$. Khi đó $P = \\frac{a^3+b^3+c^3}{2abc} = \\frac{3abc}{2abc} = \\frac{3}{2}$.",
      techniqueNote: "Kết hợp bình phương hai vế của $b+c=-a$ với $a^3+b^3+c^3=3abc$."
    },
    {
      id: "adv-huuti-06", topicId: "huu-ti", level: 3,
      title: "Rút gọn tổng phân thức nghịch đảo",
      question: "Cho $x + y + z = 0$ và $x, y, z \\neq 0$. Rút gọn $Q = \\frac{xy}{x^2+y^2-z^2} + \\frac{yz}{y^2+z^2-x^2} + \\frac{zx}{z^2+x^2-y^2}$.",
      hint: "Từ $x + y = -z \\Rightarrow x^2 + y^2 - z^2 = -2xy$.",
      solution: "Mỗi phân thức đều rút gọn bằng $-\\frac{1}{2}$. Do đó $Q = -\\frac{1}{2} - \\frac{1}{2} - \\frac{1}{2} = -\\frac{3}{2}$.",
      techniqueNote: "Biến đổi mẫu về tích $2xy$."
    },
    {
      id: "adv-huuti-07", topicId: "huu-ti", level: 3,
      title: "Tính giá trị phân thức khi $x^2 - 3x + 1 = 0$",
      question: "Cho $x^2 - 3x + 1 = 0$. Tính giá trị $A = x^2 + \\frac{1}{x^2}$ và $B = x^3 + \\frac{1}{x^3}$.",
      hint: "Chia hai vế của $x^2 - 3x + 1 = 0$ cho $x \\neq 0$ để tìm $x + \\frac{1}{x}$.",
      solution: "$x + \\frac{1}{x} = 3 \\Rightarrow A = \\left(x+\\frac{1}{x}\\right)^2 - 2 = 7$. $B = \\left(x+\\frac{1}{x}\\right)^3 - 3\\left(x+\\frac{1}{x}\\right) = 27 - 9 = 18$.",
      techniqueNote: "Kỹ thuật chia cho $x$ tạo cặp nghịch đảo $x + \\frac{1}{x}$."
    },
    {
      id: "adv-huuti-08", topicId: "huu-ti", level: 4,
      title: "Điều kiện $\\frac{1}{a} + \\frac{1}{b} + \\frac{1}{c} = \\frac{1}{a+b+c}$",
      question: "Chứng minh rằng nếu $\\frac{1}{a} + \\frac{1}{b} + \\frac{1}{c} = \\frac{1}{a+b+c}$ thì trong 3 số $a, b, c$ có ít nhất hai số đối nhau.",
      hint: "Quy đồng $\\frac{1}{a} + \\frac{1}{b} = \\frac{1}{a+b+c} - \\frac{1}{c}$.",
      solution: "$\\frac{a+b}{ab} = \\frac{-(a+b)}{c(a+b+c)} \\Leftrightarrow (a+b)(c^2 + ac + bc + ab) = 0 \\Leftrightarrow (a+b)(b+c)(c+a) = 0$. Vậy có ít nhất 2 số đối nhau.",
      techniqueNote: "Đẳng thức kinh điển: $\\frac{1}{a}+\\frac{1}{b}+\\frac{1}{c}=\\frac{1}{a+b+c} \\Leftrightarrow (a+b)(b+c)(c+a)=0$."
    },
    {
      id: "adv-huuti-09", topicId: "huu-ti", level: 4,
      title: "Tích vô hạn hữu hạn bước",
      question: "Rút gọn tích $P = \\left(1 - \\frac{1}{2^2}\\right)\\left(1 - \\frac{1}{3^2}\\right)\\cdots\\left(1 - \\frac{1}{n^2}\\right)$ ($n \\ge 2$).",
      hint: "Dùng $1 - \\frac{1}{k^2} = \\frac{(k-1)(k+1)}{k^2}$.",
      solution: "$P = \\frac{1\\cdot 3}{2^2} \\cdot \\frac{2\\cdot 4}{3^2} \\cdots \\frac{(n-1)(n+1)}{n^2} = \\frac{1}{2} \\cdot \\frac{n+1}{n} = \\frac{n+1}{2n}$.",
      techniqueNote: "Tách mỗi nhân tử thành tích hai phân số liên tiếp để triệt tiêu chéo."
    },
    {
      id: "adv-huuti-10", topicId: "huu-ti", level: 4,
      title: "Chứng minh biểu thức không phụ thuộc biến",
      question: "Chứng minh $K = \\frac{x^2+y^2}{x^2-y^2}$ biết $\\frac{x^2+y^2}{x^2-y^2} + \\frac{x^2-y^2}{x^2+y^2} = k$ (hằng số) thì $\\frac{x^4+y^4}{x^4-y^4}$ cũng là hằng số.",
      hint: "Đặt $t = \\frac{x^2+y^2}{x^2-y^2}$ và bình phương.",
      solution: "Ta có $\\frac{x^2+y^2}{x^2-y^2} + \\frac{x^2-y^2}{x^2+y^2} = \\frac{(x^2+y^2)^2 + (x^2-y^2)^2}{(x^2-y^2)(x^2+y^2)} = \\frac{2(x^4+y^4)}{x^4-y^4} = k$. Suy ra $\\frac{x^4+y^4}{x^4-y^4} = \\frac{k}{2}$ (là hằng số, không đổi).",
      techniqueNote: "Dùng hằng đẳng thức $(A+B)^2 + (A-B)^2 = 2(A^2+B^2)$."
    },
    {
      id: "adv-huuti-11", topicId: "huu-ti", level: 5,
      title: "Bài toán nội suy Lagrange sơ cấp",
      question: "Cho $a, b, c$ đôi một khác nhau. Tính $S = \\frac{a^2}{(a-b)(a-c)} + \\frac{b^2}{(b-c)(b-a)} + \\frac{c^2}{(c-a)(c-b)}$.",
      hint: "Quy đồng mẫu chung $(a-b)(b-c)(c-a)$.",
      solution: "Tử số sau khi quy đồng là $-a^2(b-c) - b^2(c-a) - c^2(a-b) = (a-b)(b-c)(c-a)$. Vậy $S = 1$.",
      techniqueNote: "Tổng dạng $\\sum \\frac{a^k}{(a-b)(a-c)}$ bằng $0$ với $k=0,1$ và bằng $1$ với $k=2$."
    },
    {
      id: "adv-huuti-12", topicId: "huu-ti", level: 5,
      title: "Rút gọn phân thức với điều kiện đối xứng",
      question: "Cho $\\frac{x}{a} + \\frac{y}{b} + \\frac{z}{c} = 1$ và $\\frac{a}{x} + \\frac{b}{y} + \\frac{c}{z} = 0$. Tính $T = \\frac{x^2}{a^2} + \\frac{y^2}{b^2} + \\frac{z^2}{c^2}$.",
      hint: "Bình phương biểu thức thứ nhất và sử dụng biểu thức thứ hai để khử tích chéo.",
      solution: "$1 = \\left(\\frac{x}{a}+\\frac{y}{b}+\\frac{z}{c}\\right)^2 = T + 2\\frac{xyz}{abc}\\left(\\frac{a}{x}+\\frac{b}{y}+\\frac{c}{z}\\right) = T + 0 \\Rightarrow T = 1$.",
      techniqueNote: "Đặt ẩn phụ $u = x/a, v = y/b, w = z/c$ để bài toán trở nên trong sáng."
    },
    {
      id: "adv-huuti-13", topicId: "huu-ti", level: 2,
      title: "Rút gọn biểu thức chứa căn bậc hai số học đơn giản",
      question: "Rút gọn phân thức $M = \\frac{x^4 + x^2 + 1}{x^2 + x + 1}$.",
      hint: "Phân tích $x^4 + x^2 + 1 = (x^2+1)^2 - x^2$.",
      solution: "$x^4 + x^2 + 1 = (x^2+x+1)(x^2-x+1) \\Rightarrow M = x^2 - x + 1$.",
      techniqueNote: "Hằng đẳng thức $a^4 + a^2 + 1 = (a^2+a+1)(a^2-a+1)$."
    },

    // === 3. PHƯƠNG TRÌNH NGHIỆM NGUYÊN & PT BẬC CAO (13 bài) ===
    {
      id: "adv-nn-01", topicId: "nghiem-nguyen", level: 1,
      title: "PT bậc cao quy về phương trình tích",
      question: "Giải phương trình $x^3 - 3x^2 + 2x = 0$.",
      hint: "Đặt $x$ làm nhân tử chung.",
      answerCheck: "0, 1, 2",
      solution: "$x(x^2 - 3x + 2) = 0 \\Leftrightarrow x(x-1)(x-2) = 0 \\Leftrightarrow x \\in \\{0; 1; 2\\}$.",
      techniqueNote: "Luôn kiểm tra nhân tử chung trước khi khai triển."
    },
    {
      id: "adv-nn-02", topicId: "nghiem-nguyen", level: 2,
      title: "PT nghiệm nguyên đưa về phương trình ước số",
      question: "Tìm các cặp số nguyên $(x, y)$ thỏa mãn $xy - 2x - 3y = 1$.",
      hint: "Nhóm $x(y-2) - 3(y-2) = 7$.",
      solution: "$(x-3)(y-2) = 7$. Lập bảng ước của $7$: $(x-3, y-2) \\in \\{(1,7), (7,1), (-1,-7), (-7,-1)\\} \\Rightarrow (x,y) \\in \\{(4,9), (10,3), (2,-5), (-4,1)\\}$.",
      techniqueNote: "Kỹ thuật thêm hằng số để phân tích $axy + bx + cy = d$ thành $(ax+c)(ay+b) = ad+bc$."
    },
    {
      id: "adv-nn-03", topicId: "nghiem-nguyen", level: 2,
      title: "PT bậc 4 trùng phương",
      question: "Giải phương trình $x^4 - 5x^2 + 4 = 0$.",
      hint: "Đặt $t = x^2 \\ge 0$.",
      answerCheck: "-2, -1, 1, 2",
      solution: "$t^2 - 5t + 4 = 0 \\Leftrightarrow (t-1)(t-4) = 0 \\Rightarrow x^2 = 1$ hoặc $x^2 = 4 \\Rightarrow x \\in \\{\\pm 1; \\pm 2\\}$.",
      techniqueNote: "Phương trình trùng phương $ax^4 + bx^2 + c = 0$."
    },
    {
      id: "adv-nn-04", topicId: "nghiem-nguyen", level: 3,
      title: "PT nghiệm nguyên dạng tổng bình phương",
      question: "Tìm nghiệm nguyên $(x, y)$ của $x^2 + y^2 - 4x + 6y + 13 = 0$.",
      hint: "Nhóm thành tổng hai bình phương bằng $0$.",
      solution: "$(x-2)^2 + (y+3)^2 = 0 \\Leftrightarrow x = 2, y = -3$.",
      techniqueNote: "Nếu $A^2 + B^2 = 0$ thì $A = 0$ và $B = 0$."
    },
    {
      id: "adv-nn-05", topicId: "nghiem-nguyen", level: 3,
      title: "PT bậc 4 dạng $(x+a)(x+b)(x+c)(x+d) = m$",
      question: "Giải phương trình $(x+1)(x+2)(x+3)(x+4) = 24$.",
      hint: "Ghép $(x+1)(x+4)$ và $(x+2)(x+3)$, đặt $t = x^2 + 5x + 5$.",
      solution: "$(t-1)(t+1) = 24 \\Leftrightarrow t^2 = 25 \\Leftrightarrow t = 5$ hoặc $t = -5$. Với $t=5$: $x^2+5x=0 \\Rightarrow x=0, x=-5$. Với $t=-5$: $x^2+5x+10=0$ (vô nghiệm vì $(x+2{,}5)^2 + 3{,}75 > 0$). Vậy $S = \\{0; -5\\}$.",
      techniqueNote: "Đặt $t$ là trung bình cộng của hai nhân tử bậc hai để khử bậc nhất theo $t$."
    },
    {
      id: "adv-nn-06", topicId: "nghiem-nguyen", level: 3,
      title: "PT nghiệm nguyên dùng phương pháp kẹp miền",
      question: "Tìm nghiệm nguyên dương của phương trình $\\frac{1}{x} + \\frac{1}{y} = \\frac{1}{2}$.",
      hint: "Giả sử $x \\le y$, khi đó $\\frac{1}{2} = \\frac{1}{x} + \\frac{1}{y} \\le \\frac{2}{x} \\Rightarrow x \\le 4$.",
      solution: "Không mất tính tổng quát giả sử $1 \\le x \\le y$. Suy ra $\\frac{2}{x} \\ge \\frac{1}{2} \\Rightarrow x \\le 4$. Vì $\\frac{1}{x} < \\frac{1}{2} \\Rightarrow x > 2$. Vậy $x \\in \\{3, 4\\}$. Thử được $(3,6), (6,3), (4,4)$.",
      techniqueNote: "Sắp thứ tự ẩn $x \\le y$ để thu hẹp khoảng giá trị cần thử."
    },
    {
      id: "adv-nn-07", topicId: "nghiem-nguyen", level: 4,
      title: "PT đối xứng bậc 4 (PT hồi quy)",
      question: "Giải phương trình $x^4 - 4x^3 + 5x^2 - 4x + 1 = 0$.",
      hint: "Nhận thấy $x=0$ không là nghiệm, chia hai vế cho $x^2$ rồi đặt $t = x + \\frac{1}{x}$.",
      solution: "Chia $x^2$: $(x^2+\\frac{1}{x^2}) - 4(x+\\frac{1}{x}) + 5 = 0 \\Leftrightarrow t^2 - 4t + 3 = 0 \\Leftrightarrow t=1$ (loại vì $|t|\\ge 2$) hoặc $t=3$. Với $x+\\frac{1}{x}=3 \\Rightarrow x^2-3x+1=0 \\Rightarrow x = \\frac{3\\pm\\sqrt{5}}{2}$.",
      techniqueNote: "Với PT hồi quy bậc 4, chia cho $x^2$ và chú ý điều kiện $|x + 1/x| \\ge 2$."
    },
    {
      id: "adv-nn-08", topicId: "nghiem-nguyen", level: 4,
      title: "PT nghiệm nguyên dùng tính chất chia hết",
      question: "Tìm nghiệm nguyên của phương trình $x^2 - 4y^2 = 7$.",
      hint: "Phân tích $(x - 2y)(x + 2y) = 7$.",
      solution: "Phương trình tương đương $(x - 2y)(x + 2y) = 7$. Ta nhận thấy $(x + 2y) - (x - 2y) = 4y$ luôn chia hết cho $4$. Xét các cặp ước của $7$: $(1; 7)$, $(7; 1)$, $(-1; -7)$, $(-7; -1)$ đều có hiệu bằng $\\pm 6$, không chia hết cho $4$. Vậy phương trình vô nghiệm nguyên.",
      techniqueNote: "Kiểm tra đồng dư (mod 4) giúp kết luận vô nghiệm cực nhanh: $x^2 \\equiv 0,1 \\pmod 4$, $-4y^2 \\equiv 0 \\pmod 4$, trong khi $7 \\equiv 3 \\pmod 4$!"
    },
    {
      id: "adv-nn-09", topicId: "nghiem-nguyen", level: 4,
      title: "PT chứa dấu giá trị tuyệt đối",
      question: "Giải phương trình $|x - 1| + |x - 5| = 4$.",
      hint: "Áp dụng BĐT $|A| + |B| \\ge |A + B|$.",
      solution: "$|x-1| + |5-x| \\ge |(x-1)+(5-x)| = 4$. Dấu '=' xảy ra khi $(x-1)(5-x) \\ge 0 \\Leftrightarrow 1 \\le x \\le 5$.",
      techniqueNote: "Dùng BĐT giá trị tuyệt đối tránh phải chia nhiều khoảng xét dấu."
    },
    {
      id: "adv-nn-10", topicId: "nghiem-nguyen", level: 4,
      title: "PT nghiệm nguyên bằng phương pháp kẹp giữa hai số chính phương",
      question: "Tìm $x \\in \\mathbb{Z}$ để $x^2 + x + 6$ là số chính phương.",
      hint: "Đặt $x^2 + x + 6 = k^2$, nhân $4$ hai vế được $(2x+1)^2 + 23 = (2k)^2$.",
      solution: "$(2k)^2 - (2x+1)^2 = 23 \\Leftrightarrow (2k-2x-1)(2k+2x+1) = 23$. Giải ước của $23$ (với $k \\ge 0$) được $2k+2x+1 = 23, 2k-2x-1=1$ (hoặc hoán đổi) $\\Rightarrow x = 5$ hoặc $x = -6$.",
      techniqueNote: "Nhân $4$ để đưa $x^2 + x$ thành $(2x+1)^2 - 1$ là kỹ thuật kinh điển."
    },
    {
      id: "adv-nn-11", topicId: "nghiem-nguyen", level: 5,
      title: "PT nghiệm nguyên bậc 3 (x^3 + y^3 + z^3)",
      question: "Tìm nghiệm nguyên dương của $x^2 + y^2 + z^2 = x^2 y^2$.",
      hint: "Xét tính chẵn lẻ (mod 4) của $x, y, z$.",
      solution: "Nếu $x, y$ đều lẻ thì $VT \\equiv 1+1+z^2 \\equiv 2$ hoặc $3 \\pmod 4$, còn $VP \\equiv 1 \\pmod 4$ (loại). Nếu 1 chẵn 1 lẻ, $VP \\equiv 0 \\pmod 4$, suy ra $z^2 \\equiv 3 \\pmod 4$ (vô lí). Vậy $x, y$ cùng chẵn $\\Rightarrow z$ chẵn. Đặt $x=2x_1, y=2y_1, z=2z_1$, suy ra $x_1^2+y_1^2+z_1^2 = 4x_1^2 y_1^2$. Lập luận lùi vô hạn suy ra $x=y=z=0$ (không có nghiệm nguyên dương).",
      techniqueNote: "Phương pháp xuống thang (lùi vô hạn) của Fermat kết hợp đồng dư mod 4."
    },
    {
      id: "adv-nn-12", topicId: "nghiem-nguyen", level: 5,
      title: "PT vô tỉ quy về tổng bình phương",
      question: "Giải phương trình $x^2 + 4x + 5 = 2\\sqrt{2x+3}$ (với $x \\ge -\\frac{3}{2}$).",
      hint: "Đưa về dạng $(x+1)^2 + (\\sqrt{2x+3}-1)^2 = 0$.",
      solution: "Chuyển vế: $(x^2 + 2x + 1) + [(2x+3) - 2\\sqrt{2x+3} + 1] = 0 \\Leftrightarrow (x+1)^2 + (\\sqrt{2x+3}-1)^2 = 0 \\Leftrightarrow x = -1$ (thỏa mãn).",
      techniqueNote: "Tách hạng tử tạo tổng các bình phương không âm."
    },
    {
      id: "adv-nn-13", topicId: "nghiem-nguyen", level: 3,
      title: "PT nghiệm nguyên $x + y + xy = 7$",
      question: "Tìm tất cả các cặp số nguyên $(x, y)$ thỏa mãn $x + y + xy = 7$.",
      hint: "Cộng $1$ vào hai vế để phân tích nhân tử.",
      solution: "$(x+1)(y+1) = 8$. Xét các ước của $8$: $(1,8), (2,4), (4,2), (8,1), (-1,-8), (-2,-4), (-4,-2), (-8,-1)$, tìm được 8 cặp nghiệm $(x,y)$.",
      techniqueNote: "Luôn nhớ các ước âm khi đề bài yêu cầu nghiệm nguyên (khác với nguyên dương)."
    },

    // === 4. BẤT ĐẲNG THỨC (13 bài) ===
    {
      id: "adv-bdt-01", topicId: "bdt", level: 1,
      title: "BĐT cơ bản từ bình phương một hiệu",
      question: "Chứng minh $a^2 + b^2 \\ge 2ab$ và $a^2 + b^2 + c^2 \\ge ab + bc + ca$ với mọi $a, b, c \\in \\mathbb{R}$.",
      hint: "Xét hiệu hoặc nhân $2$ hai vế.",
      solution: "$2(a^2+b^2+c^2 - ab - bc - ca) = (a-b)^2 + (b-c)^2 + (c-a)^2 \\ge 0$. Dấu '=' $\\Leftrightarrow a = b = c$.",
      techniqueNote: "Đây là BĐT nền tảng bậc nhất trong đại số."
    },
    {
      id: "adv-bdt-02", topicId: "bdt", level: 2,
      title: "BĐT $(a+b)(\\frac{1}{a}+\\frac{1}{b}) \\ge 4$",
      question: "Cho $a, b > 0$. Chứng minh $\\frac{1}{a} + \\frac{1}{b} \\ge \\frac{4}{a+b}$.",
      hint: "Quy đồng hoặc dùng Cauchy cho $a+b$ và $\\frac{1}{a}+\\frac{1}{b}$.",
      solution: "$(a+b)\\left(\\frac{1}{a}+\\frac{1}{b}\\right) \\ge 2\\sqrt{ab} \\cdot 2\\sqrt{\\frac{1}{ab}} = 4 \\Rightarrow \\frac{1}{a}+\\frac{1}{b} \\ge \\frac{4}{a+b}$.",
      techniqueNote: "BĐT cộng mẫu $2$ số, rất hay dùng trong bài toán tìm GTNN."
    },
    {
      id: "adv-bdt-03", topicId: "bdt", level: 2,
      title: "Kỹ thuật chọn điểm rơi BĐT Cauchy đơn giản",
      question: "Cho $x > 0$. Chứng minh $x + \\frac{4}{x} \\ge 4$.",
      hint: "Áp dụng AM-GM cho 2 số dương $x$ và $\\frac{4}{x}$.",
      solution: "$x + \\frac{4}{x} \\ge 2\\sqrt{x \\cdot \\frac{4}{x}} = 4$. Dấu '=' xảy ra khi $x = \\frac{4}{x} \\Leftrightarrow x = 2$.",
      techniqueNote: "Cân bằng hai số trong AM-GM để khử biến."
    },
    {
      id: "adv-bdt-04", topicId: "bdt", level: 3,
      title: "Chọn điểm rơi khi $x \\ge 2$",
      question: "Cho $x \\ge 2$. Chứng minh $P = x + \\frac{1}{x} \\ge \\frac{5}{2}$.",
      hint: "Dự đoán dấu '=' tại biên $x = 2$. Khi đó $\\frac{1}{x} = \\frac{1}{2}$, nên tách $x = \\frac{x}{4} + \\frac{3x}{4}$.",
      solution: "$P = \\left(\\frac{x}{4} + \\frac{1}{x}\\right) + \\frac{3x}{4} \\ge 2\\sqrt{\\frac{x}{4}\\cdot\\frac{1}{x}} + \\frac{3\\cdot 2}{4} = 1 + \\frac{3}{2} = \\frac{5}{2}$. Dấu '=' tại $x = 2$.",
      techniqueNote: "Kỹ thuật tách hệ số theo điểm rơi: chọn $k$ sao cho $kx = \\frac{1}{x}$ tại $x=2 \\Rightarrow k = \\frac{1}{4}$."
    },
    {
      id: "adv-bdt-05", topicId: "bdt", level: 3,
      title: "Kỹ thuật ghép cặp AM-GM 3 biến",
      question: "Cho $a, b, c > 0$. Chứng minh $\\frac{a^2}{b} + \\frac{b^2}{c} + \\frac{c^2}{a} \\ge a + b + c$.",
      hint: "Áp dụng AM-GM cho $\\frac{a^2}{b}$ và $b$.",
      solution: "$\\frac{a^2}{b} + b \\ge 2a$. Tương tự với $b, c$ rồi cộng lại, triệt tiêu $a+b+c$ hai vế ta được ĐPCM.",
      techniqueNote: "Kỹ thuật 'mượn biến' ở mẫu để hạ bậc tử."
    },
    {
      id: "adv-bdt-06", topicId: "bdt", level: 3,
      title: "Ứng dụng BĐT Bunhiacopxki",
      question: "Cho $a + b = 2$. Chứng minh $a^2 + b^2 \\ge 2$ và $a^4 + b^4 \\ge 2$.",
      hint: "Áp dụng Bunhiacopxki: $(1^2 + 1^2)(a^2 + b^2) \\ge (a + b)^2$.",
      solution: "$2(a^2+b^2) \\ge (a+b)^2 = 4 \\Rightarrow a^2+b^2 \\ge 2$. Tương tự $2(a^4+b^4) \\ge (a^2+b^2)^2 \\ge 4 \\Rightarrow a^4+b^4 \\ge 2$.",
      techniqueNote: "Bunhiacopxki cực kỳ gọn khi biết tổng các biến."
    },
    {
      id: "adv-bdt-07", topicId: "bdt", level: 4,
      title: "BĐT Nesbitt 3 biến",
      question: "Cho $a, b, c > 0$. Chứng minh $\\frac{a}{b+c} + \\frac{b}{c+a} + \\frac{c}{a+b} \\ge \\frac{3}{2}$.",
      hint: "Đặt $x = b+c, y = c+a, z = a+b$ hoặc cộng thêm $1$ vào mỗi phân thức.",
      solution: "Cộng $3$ vào hai vế: $(a+b+c)\\left(\\frac{1}{b+c}+\\frac{1}{c+a}+\\frac{1}{a+b}\\right) \\ge \\frac{9}{2}$. Theo cộng mẫu, $[(b+c)+(c+a)+(a+b)]\\sum\\frac{1}{b+c} \\ge 9 \\Rightarrow$ ĐPCM.",
      techniqueNote: "BĐT Nesbitt là bài toán kinh điển của học sinh giỏi THCS."
    },
    {
      id: "adv-bdt-08", topicId: "bdt", level: 4,
      title: "Kỹ thuật Cô-si ngược dấu",
      question: "Cho $a, b, c > 0$ và $a + b + c = 3$. Chứng minh $\\frac{a}{1+b^2} + \\frac{b}{1+c^2} + \\frac{c}{1+a^2} \\ge \\frac{3}{2}$.",
      hint: "Viết $\\frac{a}{1+b^2} = a - \\frac{ab^2}{1+b^2}$ rồi dùng AM-GM cho $1+b^2 \\ge 2b$.",
      solution: "$\\frac{a}{1+b^2} = a - \\frac{ab^2}{1+b^2} \\ge a - \\frac{ab^2}{2b} = a - \\frac{ab}{2}$. Cộng 3 BĐT: $VT \\ge (a+b+c) - \\frac{ab+bc+ca}{2} \\ge 3 - \\frac{(a+b+c)^2}{6} = 3 - \\frac{3}{2} = \\frac{3}{2}$.",
      techniqueNote: "Kỹ thuật Cô-si ngược dấu dùng khi mẫu có dạng $1 + b^2$ và tử có bậc thấp hơn."
    },
    {
      id: "adv-bdt-09", topicId: "bdt", level: 4,
      title: "BĐT với điều kiện $abc = 1$",
      question: "Cho $a, b, c > 0$ và $abc = 1$. Chứng minh $\\frac{1}{a^3(b+c)} + \\frac{1}{b^3(c+a)} + \\frac{1}{c^3(a+b)} \\ge \\frac{3}{2}$.",
      hint: "Đổi biến $x = \\frac{1}{a}, y = \\frac{1}{b}, z = \\frac{1}{c}$ với $xyz = 1$.",
      solution: "Đặt $x=1/a, y=1/b, z=1/c$, phân thức đầu thành $\\frac{x^2}{y+z}$. Áp dụng cộng mẫu hoặc AM-GM: $\\frac{x^2}{y+z} + \\frac{y+z}{4} \\ge x$. Cộng lại và dùng $x+y+z \\ge 3\\sqrt[3]{xyz} = 3$ suy ra ĐPCM.",
      techniqueNote: "Đổi biến nghịch đảo khi tích $abc = 1$."
    },
    {
      id: "adv-bdt-10", topicId: "bdt", level: 5,
      title: "BĐT hoán vị vòng quanh có điều kiện",
      question: "Cho $a, b, c > 0$ thỏa mãn $ab + bc + ca = 3$. Chứng minh $\\frac{1}{1+a^2} + \\frac{1}{1+b^2} + \\frac{1}{1+c^2} \\ge \\frac{3}{2}$.",
      hint: "Vì $ab+bc+ca=3$ nên tồn tại hai số có tích $\\ge 1$, giả sử $ab \\ge 1$; dùng $\\frac{1}{1+a^2} + \\frac{1}{1+b^2} \\ge \\frac{2}{1+ab}$.",
      solution: "Vì $ab + bc + ca = 3$ nên không thể có cả $ab, bc, ca < 1$; giả sử $ab \\ge 1$ (đặt $t = ab$, suy ra $1 \\le t < 3$). Ta có $\\frac{1}{1+a^2} + \\frac{1}{1+b^2} - \\frac{2}{1+ab} = \\frac{(ab-1)(a-b)^2}{(1+a^2)(1+b^2)(1+ab)} \\ge 0 \\Rightarrow \\frac{1}{1+a^2} + \\frac{1}{1+b^2} \\ge \\frac{2}{1+t}$. Mặt khác $c(a+b) = 3 - t$ và $a+b \\ge 2\\sqrt{t}$ nên $c \\le \\frac{3-t}{2\\sqrt{t}} \\Rightarrow \\frac{1}{1+c^2} \\ge \\frac{4t}{t^2 - 2t + 9}$. Khi đó $\\frac{2}{1+t} + \\frac{4t}{t^2 - 2t + 9} - \\frac{3}{2} = \\frac{3(t-1)^2(3-t)}{2(1+t)(t^2 - 2t + 9)} \\ge 0$. Vậy BĐT được chứng minh, dấu '=' xảy ra khi $a = b = c = 1$.",
      techniqueNote: "Kiểm tra điều kiện biên trước khi áp dụng BĐT phụ."
    },
    {
      id: "adv-bdt-11", topicId: "bdt", level: 5,
      title: "BĐT Schur bậc 3 sơ cấp",
      question: "Cho $a, b, c \\ge 0$. Chứng minh $a^3 + b^3 + c^3 + 3abc \\ge ab(a+b) + bc(b+c) + ca(c+a)$.",
      hint: "Giả sử $a \\ge b \\ge c$ rồi nhóm $a(a-b)(a-c) + b(b-c)(b-a) + c(c-a)(c-b) \\ge 0$.",
      solution: "Giả sử $a \\ge b \\ge c \\ge 0$. Khi đó $(a-b)[a(a-c) - b(b-c)] + c(a-c)(b-c) = (a-b)^2(a+b-c) + c(a-c)(b-c) \\ge 0$.",
      techniqueNote: "BĐT Schur bậc 3 là vũ khí tối thượng cho các BĐT đối xứng 3 biến."
    },
    {
      id: "adv-bdt-12", topicId: "bdt", level: 1,
      title: "So sánh hai số bằng hiệu",
      question: "Chứng minh $\\frac{a^2 + 2}{\\sqrt{a^2 + 1}} \\ge 2$ với mọi $a \\in \\mathbb{R}$.",
      hint: "Tách $a^2 + 2 = (a^2 + 1) + 1$.",
      solution: "$VT = \\sqrt{a^2+1} + \\frac{1}{\\sqrt{a^2+1}} \\ge 2$ theo AM-GM. Dấu '=' $\\Leftrightarrow a = 0$.",
      techniqueNote: "Tách tử theo mẫu để tạo $t + \\frac{1}{t} \\ge 2$."
    },
    {
      id: "adv-bdt-13", topicId: "bdt", level: 2,
      title: "BĐT chứa phân số đơn giản",
      question: "Cho $a, b, c > 0$. Chứng minh $(a+b)(b+c)(c+a) \\ge 8abc$.",
      hint: "Áp dụng $a+b \\ge 2\\sqrt{ab}$ cho từng ngoặc rồi nhân lại.",
      solution: "Nhân 3 BĐT $a+b \\ge 2\\sqrt{ab}$, $b+c \\ge 2\\sqrt{bc}$, $c+a \\ge 2\\sqrt{ca}$ (đều dương) ta được ĐPCM.",
      techniqueNote: "Chỉ được nhân vế với vế các BĐT cùng chiều khi hai vế đều không âm."
    },

    // === 5. CỰC TRỊ ĐẠI SỐ & HÌNH HỌC (13 bài) ===
    {
      id: "adv-ct-01", topicId: "cuc-tri", level: 1,
      title: "GTNN của tam thức bậc hai",
      question: "Tìm giá trị nhỏ nhất của $A = 2x^2 - 8x + 15$.",
      hint: "Đặt $2$ ra ngoài rồi hoàn thành bình phương.",
      answerCheck: "7",
      solution: "$A = 2(x^2 - 4x + 4) + 7 = 2(x-2)^2 + 7 \\ge 7$. Min $A = 7$ tại $x = 2$.",
      techniqueNote: "Luôn ghi rõ giá trị của biến tại dấu '='."
    },
    {
      id: "adv-ct-02", topicId: "cuc-tri", level: 2,
      title: "GTLN của biểu thức bậc hai",
      question: "Tìm giá trị lớn nhất của $B = -x^2 + 6x - 4$.",
      hint: "Đặt dấu trừ ra ngoài: $-(x^2 - 6x + 9) + 5$.",
      answerCheck: "5",
      solution: "$B = -(x-3)^2 + 5 \\le 5$. Max $B = 5$ tại $x = 3$.",
      techniqueNote: "Với hệ số $a < 0$, biểu thức đạt GTLN."
    },
    {
      id: "adv-ct-03", topicId: "cuc-tri", level: 2,
      title: "Cực trị phân thức tử hằng số",
      question: "Tìm GTLN của $C = \\frac{10}{x^2 - 4x + 9}$.",
      hint: "Mẫu dương đạt GTNN khi nào?",
      answerCheck: "2",
      solution: "Mẫu $= (x-2)^2 + 5 \\ge 5 \\Rightarrow C \\le \\frac{10}{5} = 2$. Max $C = 2$ tại $x = 2$.",
      techniqueNote: "Phân số tử dương, mẫu dương đạt GTLN khi mẫu đạt GTNN."
    },
    {
      id: "adv-ct-04", topicId: "cuc-tri", level: 3,
      title: "Cực trị đa thức 2 biến",
      question: "Tìm GTNN của $D = x^2 + 2y^2 + 2xy - 4x - 6y + 10$.",
      hint: "Gom $x^2 + 2x(y-2)$ trước hoặc tách thành $(x+y-2)^2 + (y-1)^2 + \\dots$.",
      answerCheck: "5",
      solution: "$D = (x^2 + 2xy + y^2 - 4x - 4y + 4) + (y^2 - 2y + 1) + 5 = (x+y-2)^2 + (y-1)^2 + 5 \\ge 5$. Min $D = 5$ khi $y=1, x=1$.",
      techniqueNote: "Kỹ thuật nhóm bình phương liên tiếp theo từng biến."
    },
    {
      id: "adv-ct-05", topicId: "cuc-tri", level: 3,
      title: "Cực trị phân thức bằng miền giá trị",
      question: "Tìm GTNN và GTLN của $E = \\frac{x^2 + x + 1}{x^2 + 1}$.",
      hint: "Tách $E = 1 + \\frac{x}{x^2+1}$ hoặc xét $\\Delta$ của $E(x^2+1) = x^2+x+1$.",
      solution: "$E - \\frac{1}{2} = \\frac{x^2+2x+1}{2(x^2+1)} = \\frac{(x+1)^2}{2(x^2+1)} \\ge 0 \\Rightarrow \\min E = \\frac{1}{2}$ tại $x=-1$. $\\frac{3}{2} - E = \\frac{(x-1)^2}{2(x^2+1)} \\ge 0 \\Rightarrow \\max E = \\frac{3}{2}$ tại $x=1$.",
      techniqueNote: "So sánh với $1 \\pm \\frac{1}{2}$ vì $x^2 + 1 \\ge 2|x|$."
    },
    {
      id: "adv-ct-06", topicId: "cuc-tri", level: 4,
      title: "Cực trị hình học: Diện tích hình chữ nhật nội tiếp tam giác",
      question: "Cho $\\triangle ABC$ có đáy $BC = a$, chiều cao $AH = h$. Một hình chữ nhật $MNPQ$ nội tiếp tam giác ($M \\in AB, N \\in AC, P, Q \\in BC$). Tìm diện tích lớn nhất của $MNPQ$.",
      hint: "Gọi chiều cao hình chữ nhật là $x$, dùng Ta-lét tìm cạnh $MN = a\\frac{h-x}{h}$.",
      solution: "$S = x \\cdot a\\frac{h-x}{h} = \\frac{a}{h} x(h-x) \\le \\frac{a}{h} \\left(\\frac{x+h-x}{2}\\right)^2 = \\frac{ah}{4} = \\frac{1}{2} S_{ABC}$. Dấu '=' khi $x = h/2$ ($MN$ là đường trung bình).",
      techniqueNote: "Bài toán cực trị hình học kinh điển kết hợp Ta-lét và AM-GM."
    },
    {
      id: "adv-ct-07", topicId: "cuc-tri", level: 4,
      title: "Cực trị hình học: Tổng khoảng cách nhỏ nhất",
      question: "Cho đường thẳng $d$ và hai điểm $A, B$ nằm cùng phía đối với $d$. Tìm điểm $M \\in d$ sao cho $MA + MB$ nhỏ nhất.",
      hint: "Lấy $A'$ đối xứng với $A$ qua $d$.",
      solution: "Với $A'$ đối xứng $A$ qua $d$, ta có $MA = MA'$. Do đó $MA + MB = MA' + MB \\ge A'B$. Dấu '=' xảy ra khi $M$ là giao điểm của $A'B$ và $d$.",
      techniqueNote: "Phép đối xứng trục biến bài toán tổng khoảng cách về bất đẳng thức tam giác."
    },
    {
      id: "adv-ct-08", topicId: "cuc-tri", level: 4,
      title: "Cực trị có điều kiện $x + y = 1$",
      question: "Cho $x, y > 0$ và $x + y = 1$. Tìm GTNN của $F = \\frac{1}{x^2+y^2} + \\frac{2}{xy}$.",
      hint: "Tách $\\frac{2}{xy} = \\frac{1}{2xy} + \\frac{3}{2xy}$, dùng cộng mẫu cho $\\frac{1}{x^2+y^2} + \\frac{1}{2xy}$.",
      solution: "$F = \\left(\\frac{1}{x^2+y^2} + \\frac{1}{2xy}\\right) + \\frac{3}{2xy} \\ge \\frac{4}{(x+y)^2} + \\frac{3}{2 \\cdot (1/4)} = 4 + 6 = 10$. Dấu '=' khi $x=y=1/2$.",
      techniqueNote: "Tách phân thức theo đúng tỉ lệ điểm rơi $x=y=1/2$."
    },
    {
      id: "adv-ct-09", topicId: "cuc-tri", level: 5,
      title: "GTNN biểu thức đối xứng 3 biến",
      question: "Cho $a, b, c > 0$ và $a + b + c = 3$. Tìm GTNN của $P = a^2 + b^2 + c^2 + \\frac{3}{abc}$.",
      hint: "Dùng đánh giá $a^2+b^2+c^2 \\ge \\frac{(a+b+c)^2}{3}$ và $abc \\le \\left(\\frac{a+b+c}{3}\\right)^3$.",
      solution: "Vì $a+b+c=3 \\Rightarrow a^2+b^2+c^2 \\ge \\frac{(a+b+c)^2}{3} = 3$ và $abc \\le \\left(\\frac{a+b+c}{3}\\right)^3 = 1 \\Rightarrow \\frac{3}{abc} \\ge 3$. Vậy $P \\ge 6$, dấu '=' tại $a=b=c=1$.",
      techniqueNote: "Đánh giá độc lập từng thành phần cùng đạt dấu '=' tại $a=b=c=1$."
    },
    {
      id: "adv-ct-10", topicId: "cuc-tri", level: 5,
      title: "Cực trị hình học trên hình vuông",
      question: "Cho hình vuông $ABCD$ cạnh $a$. Điểm $M$ di động trên $BC$, $N$ trên $CD$ sao cho $\\widehat{MAN} = 45^\\circ$. Tìm GTNN của diện tích $\\triangle AMN$.",
      hint: "Trên tia đối $CB$ lấy $E$ sao cho $BE = DN$, chứng minh $\\triangle ABE = \\triangle ADN$ và $\\triangle AEM = \\triangle ANM$.",
      solution: "Trên tia đối của tia $CB$ lấy điểm $E$ sao cho $BE = DN$. Xét $\\triangle ABE$ và $\\triangle ADN$ có $AB = AD$, $\\widehat{ABE} = \\widehat{ADN} = 90^\\circ$, $BE = DN \\Rightarrow \\triangle ABE = \\triangle ADN$ (c.g.c), suy ra $AE = AN$ và $\\widehat{BAE} = \\widehat{DAN}$. Do đó $\\widehat{EAM} = \\widehat{EAB} + \\widehat{BAM} = \\widehat{DAN} + \\widehat{BAM} = 90^\\circ - 45^\\circ = 45^\\circ = \\widehat{NAM}$. Suy ra $\\triangle AEM = \\triangle ANM$ (c.g.c), nên $MN = EM = BM + DN$ và $S_{AMN} = S_{AEM} = \\frac{1}{2}a \\cdot MN$. Đặt $CM = x, CN = y$ ($0 < x, y < a$), ta có $MN = BM + DN = 2a - (x+y)$ và $MN^2 = x^2 + y^2 \\ge \\frac{(x+y)^2}{2} = \\frac{(2a - MN)^2}{2} \\Rightarrow MN\\sqrt{2} \\ge 2a - MN \\Rightarrow MN \\ge 2(\\sqrt{2}-1)a$. Vậy $\\min S_{AMN} = \\frac{1}{2}a \\cdot 2(\\sqrt{2}-1)a = (\\sqrt{2}-1)a^2$, đạt được khi $BM = DN = (\\sqrt{2}-1)a$.",
      techniqueNote: "Kỹ thuật quay hình (dựng tam giác phụ bằng nhau) biến đổi góc $45^\\circ$."
    },
    {
      id: "adv-ct-11", topicId: "cuc-tri", level: 1,
      title: "GTNN của biểu thức chứa giá trị tuyệt đối",
      question: "Tìm GTNN của $G = |x - 2| + |x - 8|$.",
      hint: "Áp dụng $|x-2| + |8-x| \\ge |6|$.",
      answerCheck: "6",
      solution: "$G = |x-2| + |8-x| \\ge |x-2+8-x| = 6$. Min $G = 6$ khi $2 \\le x \\le 8$.",
      techniqueNote: "Tổng $|x-a|+|x-b|$ ($a<b$) đạt GTNN bằng $b-a$ trên đoạn $[a,b]$."
    },
    {
      id: "adv-ct-12", topicId: "cuc-tri", level: 2,
      title: "GTLN của tích hai số có tổng không đổi",
      question: "Một sợi dây dài $20\\text{ m}$ uốn thành hình chữ nhật. Diện tích lớn nhất của hình chữ nhật đó là bao nhiêu?",
      hint: "Nửa chu vi $a + b = 10$. Tìm GTLN của $ab$.",
      answerCheck: "25",
      solution: "$S = ab \\le \\left(\\frac{a+b}{2}\\right)^2 = 5^2 = 25\\text{ m}^2$. Dấu '=' khi $a=b=5\\text{ m}$ (hình vuông).",
      techniqueNote: "Trong các hình chữ nhật cùng chu vi, hình vuông có diện tích lớn nhất."
    },
    {
      id: "adv-ct-13", topicId: "cuc-tri", level: 3,
      title: "Cực trị phân thức bậc 2 trên bậc 2",
      question: "Tìm GTLN của $H = \\frac{x}{(x + 1)^2}$ với $x > 0$.",
      hint: "Nghịch đảo hoặc dùng $(x+1)^2 \\ge 4x$.",
      solution: "Vì $(x+1)^2 \\ge 4x > 0$ nên $H \\le \\frac{x}{4x} = \\frac{1}{4}$. Max $H = \\frac{1}{4}$ tại $x = 1$.",
      techniqueNote: "Sử dụng $(x+1)^2 \\ge 4x$ trực tiếp và gọn nhẹ."
    },

    // === 6. SỐ HỌC (13 bài) ===
    {
      id: "adv-sh-01", topicId: "so-hoc", level: 1,
      title: "Chứng minh chia hết bằng tích số nguyên liên tiếp",
      question: "Chứng minh $n^3 - n$ chia hết cho $6$ với mọi $n \\in \\mathbb{Z}$.",
      hint: "Phân tích $n^3 - n = (n-1)n(n+1)$.",
      solution: "$(n-1)n(n+1)$ là tích 3 số nguyên liên tiếp nên chia hết cho $2$ và $3$. Vì $\\gcd(2,3)=1$ nên chia hết cho $6$.",
      techniqueNote: "Tích $k$ số nguyên liên tiếp luôn chia hết cho $k!$."
    },
    {
      id: "adv-sh-02", topicId: "so-hoc", level: 2,
      title: "Chứng minh chia hết cho 24",
      question: "Chứng minh rằng với mọi số nguyên lẻ $n$, biểu thức $n^2 - 1$ luôn chia hết cho $8$.",
      hint: "Đặt $n = 2k + 1$, suy ra $n^2 - 1 = 4k(k+1)$.",
      solution: "$(2k+1)^2 - 1 = 4k(k+1)$. Vì $k(k+1)$ là tích 2 số nguyên liên tiếp nên chia hết cho $2 \\Rightarrow 4k(k+1) \\vdots 8$.",
      techniqueNote: "Bình phương của mọi số lẻ luôn đồng dư $1 \\pmod 8$."
    },
    {
      id: "adv-sh-03", topicId: "so-hoc", level: 2,
      title: "Tìm chữ số tận cùng bằng đồng dư",
      question: "Tìm chữ số tận cùng của $2^{2026}$.",
      hint: "Nhận xét $2^4 = 16 \\equiv 6 \\pmod{10}$ và $6^k \\equiv 6 \\pmod{10}$.",
      answerCheck: "4",
      solution: "$2026 = 4 \\cdot 506 + 2 \\Rightarrow 2^{2026} = (2^4)^{506} \\cdot 2^2 \\equiv 6 \\cdot 4 = 24 \\equiv 4 \\pmod{10}$. Tận cùng là $4$.",
      techniqueNote: "Tìm chu kỳ lặp của chữ số tận cùng (chu kỳ $4$)."
    },
    {
      id: "adv-sh-04", topicId: "so-hoc", level: 3,
      title: "Số nguyên tố dạng $p$ và $p+2, p+4$",
      question: "Tìm tất cả các số nguyên tố $p$ sao cho $p+2$ và $p+4$ cũng là số nguyên tố.",
      hint: "Xét số dư của $p$ khi chia cho $3$.",
      answerCheck: "3",
      solution: "Với $p=3$: $3, 5, 7$ đều nguyên tố (nhận). Nếu $p > 3$ thì $p$ chia $3$ dư $1$ hoặc $2$. Nếu $p \\equiv 1 \\pmod 3 \\Rightarrow p+2 \\vdots 3$ (hợp số). Nếu $p \\equiv 2 \\pmod 3 \\Rightarrow p+4 \\vdots 3$ (hợp số). Vậy $p = 3$ duy nhất.",
      techniqueNote: "Xét mod $3$ là chiêu kinh điển cho bộ 3 số nguyên tố."
    },
    {
      id: "adv-sh-05", topicId: "so-hoc", level: 3,
      title: "Chứng minh số chính phương",
      question: "Chứng minh $A = 11\\dots 1$ ($2n$ chữ số $1$) trừ đi $22\\dots 2$ ($n$ chữ số $2$) là số chính phương.",
      hint: "Đặt $a = 11\\dots 1$ ($n$ chữ số $1$), khi đó $10^n = 9a + 1$.",
      solution: "$A = a \\cdot 10^n + a - 2a = a(10^n - 1) = a \\cdot 9a = (3a)^2 = (33\\dots 3)^2$ (là số chính phương).",
      techniqueNote: "Biểu diễn số nhiều chữ số giống nhau qua $10^n - 1 = 9a$."
    },
    {
      id: "adv-sh-06", topicId: "so-hoc", level: 3,
      title: "Chia hết cho 30",
      question: "Chứng minh $n^5 - n$ chia hết cho $30$ với mọi $n \\in \\mathbb{Z}$.",
      hint: "Phân tích $n^5 - n = n(n-1)(n+1)(n^2+1)$.",
      solution: "$n(n-1)(n+1)$ chia hết cho $6$. Xét mod $5$: nếu $n \\equiv \\pm 2 \\pmod 5$ thì $n^2+1 \\equiv 0 \\pmod 5$. Các trường hợp còn lại $n(n-1)(n+1) \\vdots 5$. Vậy chia hết cho $5 \\cdot 6 = 30$.",
      techniqueNote: "Kết hợp định lí Fermat nhỏ: $n^5 \\equiv n \\pmod 5$."
    },
    {
      id: "adv-sh-07", topicId: "so-hoc", level: 4,
      title: "Tìm $n$ để $n^2 + 2026$ là số chính phương",
      question: "Tìm số nguyên không âm $n$ để $n^2 + 2026$ là số chính phương? (Gợi ý: xét mod 4).",
      hint: "Số chính phương chia $4$ chỉ dư $0$ hoặc $1$. Còn $2026 \\equiv 2 \\pmod 4$.",
      solution: "$n^2 \\equiv 0, 1 \\pmod 4 \\Rightarrow n^2 + 2026 \\equiv 2, 3 \\pmod 4$. Do đó $n^2 + 2026$ KHÔNG BAO GIỜ là số chính phương!",
      techniqueNote: "Kiểm tra đồng dư mod $4$ hoặc mod $3$ giúp loại trừ nhanh."
    },
    {
      id: "adv-sh-08", topicId: "so-hoc", level: 4,
      title: "Cấu tạo số có 4 chữ số chính phương",
      question: "Tìm số chính phương có 4 chữ số dạng $\\overline{aabb}$.",
      hint: "$\\overline{aabb} = 1100a + 11b = 11(100a + b)$.",
      answerCheck: "7744",
      solution: "Vì $\\overline{aabb}$ chia hết cho $11$ và là số chính phương nên chia hết cho $121 \\Rightarrow 100a + b \\vdots 11 \\Rightarrow a + b \\vdots 11$. Do $1 \\le a \\le 9, 0 \\le b \\le 9$ nên $a+b=11$. Thử $b \\in \\{0,1,4,5,6,9\\}$ được $a=7, b=4 \\Rightarrow 7744 = 88^2$.",
      techniqueNote: "Số chính phương chia hết cho số nguyên tố $p$ thì phải chia hết cho $p^2$."
    },
    {
      id: "adv-sh-09", topicId: "so-hoc", level: 4,
      title: "Đồng dư thức với lũy thừa lớn",
      question: "Tìm số dư khi chia $3^{100}$ cho $7$.",
      hint: "Tính $3^3 = 27 \\equiv -1 \\pmod 7$ hoặc $3^6 \\equiv 1 \\pmod 7$.",
      answerCheck: "4",
      solution: "$3^{100} = (3^3)^{33} \\cdot 3 \\equiv (-1)^{33} \\cdot 3 = -3 \\equiv 4 \\pmod 7$. Số dư là $4$.",
      techniqueNote: "Tìm lũy thừa nhỏ đồng dư $\\pm 1 \\pmod m$."
    },
    {
      id: "adv-sh-10", topicId: "so-hoc", level: 5,
      title: "Nguyên tố cùng nhau & Phân số tối giản",
      question: "Chứng minh phân số $\\frac{2n+1}{3n+2}$ tối giản với mọi $n \\in \\mathbb{Z}$.",
      hint: "Gọi $d = \\gcd(2n+1, 3n+2)$, khử $n$ bằng tổ hợp tuyến tính.",
      solution: "$3(2n+1) - 2(3n+2) = -1 \\vdots d \\Rightarrow d = 1$. Vậy phân số tối giản.",
      techniqueNote: "Thuật toán Euclid thu gọn: $aA + bB$ để khử biến $n$."
    },
    {
      id: "adv-sh-11", topicId: "so-hoc", level: 5,
      title: "Bất đẳng thức số học cho số chính phương",
      question: "Chứng minh không tồn tại số nguyên $n$ để $n^2 + 3n + 5$ chia hết cho $121$.",
      hint: "Nhân $4$: $4(n^2+3n+5) = (2n+3)^2 + 11$.",
      solution: "Nếu $n^2+3n+5 \\vdots 121$ thì $(2n+3)^2 + 11 \\vdots 11 \\Rightarrow (2n+3)^2 \\vdots 11 \\Rightarrow (2n+3)^2 \\vdots 121$. Khi đó $11 \\vdots 121$ (vô lí!).",
      techniqueNote: "Đưa về $(an+b)^2 + p$ với $p$ nguyên tố để suy ra mâu thuẫn $p \\vdots p^2$."
    },
    {
      id: "adv-sh-12", topicId: "so-hoc", level: 1,
      title: "Tìm ước chung lớn nhất bằng phân tích",
      question: "Tìm $n \\in \\mathbb{N}$ để $n + 7$ chia hết cho $n + 2$.",
      hint: "Tách $n + 7 = (n + 2) + 5$.",
      answerCheck: "3",
      solution: "$5 \\vdots (n+2)$. Vì $n \\ge 0 \\Rightarrow n+2 \\ge 2 \\Rightarrow n+2 = 5 \\Rightarrow n = 3$.",
      techniqueNote: "Tách tử theo mẫu để đưa về bài toán ước số."
    },
    {
      id: "adv-sh-13", topicId: "so-hoc", level: 2,
      title: "Số nguyên tố và tính chẵn lẻ",
      question: "Tìm hai số nguyên tố $p, q$ sao cho $p^2 - 2q^2 = 1$.",
      hint: "Xét $q = 2$ và $q > 2$ (khi đó $p$ lẻ, xét mod 3 hoặc mod 8).",
      solution: "Với $q = 2 \\Rightarrow p^2 = 9 \\Rightarrow p = 3$ (nhận). Nếu $q \\neq 3$: $q^2 \\equiv 1 \\pmod 3 \\Rightarrow p^2 = 2q^2 + 1 \\equiv 0 \\pmod 3 \\Rightarrow p = 3 \\Rightarrow q = 2$. Nếu $q = 3 \\Rightarrow p^2 = 19$ (loại). Duy nhất $(p,q)=(3,2)$.",
      techniqueNote: "Xét số nguyên tố nhỏ nhất ($2, 3$) trước khi xét tổng quát."
    },

    // === 7. HÌNH HỌC PHẲNG CHUYÊN SÂU & QUỸ TÍCH (13 bài) ===
    {
      id: "adv-hh-01", topicId: "hinh-nang-cao", level: 1,
      title: "Đường trung bình & Hình bình hành",
      question: "Cho tứ giác $ABCD$. Chứng minh trung điểm 4 cạnh $AB, BC, CD, DA$ tạo thành một hình bình hành.",
      hint: "Dùng đường trung bình trong $\\triangle ABC$ và $\\triangle ADC$.",
      solution: "$MN \\parallel AC, MN = \\frac{1}{2}AC$ và $PQ \\parallel AC, PQ = \\frac{1}{2}AC \\Rightarrow MN \\parallel PQ, MN = PQ \\Rightarrow MNPQ$ là hình bình hành.",
      techniqueNote: "Định lí Varignon: Trung điểm 4 cạnh của tứ giác bất kỳ luôn lập thành hình bình hành."
    },
    {
      id: "adv-hh-02", topicId: "hinh-nang-cao", level: 2,
      title: "Chứng minh 3 điểm thẳng hàng qua hình bình hành",
      question: "Cho hình bình hành $ABCD$, $M$ là trung điểm $AB$, $N$ là trung điểm $CD$. Chứng minh $AN, CM$ chia đường chéo $BD$ thành 3 đoạn bằng nhau.",
      hint: "Chứng minh $AMCN$ là hình bình hành, rồi dùng đường trung bình trong $\\triangle ABP$ và $\\triangle CDQ$.",
      solution: "Gọi $E, F$ là giao của $AN, CM$ với $BD$. Vì $AMCN$ là HBH nên $AE \\parallel CF$. Trong $\\triangle ABF$, $M$ là trung điểm $AB$ và $ME \\parallel AF \\Rightarrow E$ là trung điểm $BF$. Tương tự $F$ là trung điểm $DE \\Rightarrow BE = EF = FD$.",
      techniqueNote: "Đường thẳng đi qua trung điểm 1 cạnh và song song cạnh thứ 2 thì đi qua trung điểm cạnh thứ 3."
    },
    {
      id: "adv-hh-03", topicId: "hinh-nang-cao", level: 2,
      title: "Tam giác vuông & Hình vuông dựng ngoài",
      question: "Cho $\\triangle ABC$ nhọn. Dựng ra phía ngoài các hình vuông $ABDE$ và $ACFG$. Chứng minh $BF = CE$ và $BF \\perp CE$.",
      hint: "Xét hai tam giác $\\triangle ABF$ và $\\triangle AEC$ bằng nhau (c.g.c).",
      solution: "$AB = AE, AF = AC$, $\\widehat{BAF} = \\widehat{EAC} = \\widehat{BAC} + 90^\\circ \\Rightarrow \\triangle ABF = \\triangle AEC$ (c.g.c) $\\Rightarrow BF = CE$ và góc giữa $BF, CE$ bằng $90^\\circ$.",
      techniqueNote: "Phép quay $90^\\circ$ quanh đỉnh $A$ biến $BF$ thành $EC$."
    },
    {
      id: "adv-hh-04", topicId: "hinh-nang-cao", level: 3,
      title: "Đẳng thức tích từ tam giác đồng dạng",
      question: "Cho $\\triangle ABC$ có 3 góc nhọn, các đường cao $AD, BE, CF$ cắt nhau tại $H$. Chứng minh $BH \\cdot BE + CH \\cdot CF = BC^2$.",
      hint: "Chứng minh $\\triangle BDH \\sim \\triangle BEC$ để có $BH \\cdot BE = BD \\cdot BC$.",
      solution: "$\\triangle BDH \\sim \\triangle BEC$ (g.g) $\\Rightarrow BH\\cdot BE = BD\\cdot BC$. Tương tự $CH\\cdot CF = CD\\cdot BC$. Cộng lại: $BC(BD+CD) = BC^2$.",
      techniqueNote: "Chiếu các tích $BH \\cdot BE$ lên cạnh $BC$ thông qua tam giác đồng dạng."
    },
    {
      id: "adv-hh-05", topicId: "hinh-nang-cao", level: 3,
      title: "Tính chất trực tâm và đường tròn ngoại tiếp (lớp 8)",
      question: "Trong $\\triangle ABC$ nhọn trực tâm $H$, các đường cao $AD, BE, CF$. Chứng minh $H$ là tâm đường tròn nội tiếp $\\triangle DEF$.",
      hint: "Chứng minh $\\triangle AEF \\sim \\triangle ABC$ (c.g.c) để suy ra góc bằng nhau, từ đó $DA$ là phân giác $\\widehat{FDE}$.",
      solution: "$\\triangle AEB \\sim \\triangle AFC \\Rightarrow \\frac{AE}{AF} = \\frac{AB}{AC} \\Rightarrow \\triangle AEF \\sim \\triangle ABC$ (c.g.c). Tương tự $\\triangle BDF \\sim \\triangle BAC$, $\\triangle CDE \\sim \\triangle CAB$. Suy ra $\\widehat{ADF} = \\widehat{ADE}$, hay $AD$ là phân giác $\\widehat{EDF}$. Tương tự cho $BE, CF$.",
      techniqueNote: "Tam giác $DEF$ gọi là tam giác trực tâm; cặp tam giác đồng dạng $\\triangle AEF \\sim \\triangle ABC$ cực kỳ quan trọng."
    },
    {
      id: "adv-hh-06", topicId: "hinh-nang-cao", level: 4,
      title: "Định lí Ta-lét & Bổ đề hình thang",
      question: "Cho hình thang $ABCD$ ($AB \\parallel CD$). Hai đường chéo $AC, BD$ cắt nhau tại $O$. Đường thẳng qua $O$ song song $AB$ cắt $AD, BC$ tại $M, N$. Chứng minh $\\frac{1}{AB} + \\frac{1}{CD} = \\frac{2}{MN}$.",
      hint: "Áp dụng hệ quả Ta-lét cho $\\triangle ADC$ và $\\triangle BCD$.",
      solution: "$\\frac{OM}{AB} = \\frac{OD}{BD}$, $\\frac{OM}{CD} = \\frac{AO}{AC}$. Vì $AB \\parallel CD$ nên $\\frac{OD}{BD} + \\frac{AO}{AC} = \\frac{OD}{BD} + \\frac{BO}{BD} = 1$. Do đó $\\frac{OM}{AB} + \\frac{OM}{CD} = 1$. Tương tự với $ON \\Rightarrow OM = ON = \\frac{MN}{2} \\Rightarrow \\frac{1}{AB} + \\frac{1}{CD} = \\frac{2}{MN}$.",
      techniqueNote: "Bổ đề hình thang: $MN$ là trung bình điều hòa của hai đáy."
    },
    {
      id: "adv-hh-07", topicId: "hinh-nang-cao", level: 4,
      title: "Quỹ tích điểm chia đoạn theo tỉ số không đổi",
      question: "Cho điểm $A$ cố định và đường thẳng $d$ cố định không qua $A$. Điểm $B$ di động trên $d$. Tìm quỹ tích trung điểm $M$ của đoạn $AB$.",
      hint: "Hạ $AH \\perp d$, $MK \\perp d$. Tính độ dài $MK$ không đổi.",
      solution: "$MK$ là đường trung bình của $\\triangle ABH$ nên $MK = \\frac{1}{2}AH$ (không đổi). Vậy $M$ nằm trên đường thẳng $d'$ song song với $d$ và cách $d$ một khoảng $\\frac{1}{2}AH$ (về phía $A$).",
      techniqueNote: "Tìm quỹ tích gồm 2 phần: phần thuận (chứng minh $M$ thuộc hình $\\mathcal{H}$) và phần đảo."
    },
    {
      id: "adv-hh-08", topicId: "hinh-nang-cao", level: 4,
      title: "Đường thẳng Euler sơ cấp",
      question: "Cho $\\triangle ABC$ nhọn, trực tâm $H$, trọng tâm $G$, giao điểm 3 đường trung trực là $O$. Chứng minh $O, G, H$ thẳng hàng và $GH = 2GO$.",
      hint: "Gọi $M$ là trung điểm $BC$, $A'$ đối xứng $A$ qua $O$ (hoặc dùng trung điểm $N$ của $AC$ và $OM \\parallel AH$).",
      solution: "Gọi $M, N$ lần lượt là trung điểm của $BC, AC$. Do $OM \\perp BC$ và $AH \\perp BC$ nên $OM \\parallel AH$; tương tự $ON \\parallel BH$. Lấy $P, Q$ là trung điểm của $AH, BH$ thì $PQ$ là đường trung bình của $\\triangle HAB$ nên $PQ \\parallel AB$ và $PQ = \\frac{1}{2}AB$. Mặt khác $MN$ là đường trung bình của $\\triangle CAB$ nên $MN \\parallel AB$ và $MN = \\frac{1}{2}AB$, suy ra $\\triangle PQH = \\triangle MNO$ (g.c.g) $\\Rightarrow PH = OM \\Rightarrow AH = 2OM$. Xét $\\triangle AHG$ và $\\triangle MOG$ có $\\widehat{HAG} = \\widehat{OMG}$ (so le trong do $AH \\parallel OM$) và $\\frac{AG}{GM} = 2 = \\frac{AH}{OM}$, suy ra $\\triangle AHG \\sim \\triangle MOG$ (c.g.c). Do đó $\\widehat{AGH} = \\widehat{MGO}$, suy ra $H, G, O$ thẳng hàng và $GH = 2GO$.",
      techniqueNote: "Đường thẳng Euler đi qua $O, G, H$ với tỉ lệ vàng $GH = 2GO$."
    },
    {
      id: "adv-hh-09", topicId: "hinh-nang-cao", level: 5,
      title: "Ứng dụng định lí Menelaus",
      question: "Cho $\\triangle ABC$, $M$ là trung điểm $BC$, $N$ trên $AC$ sao cho $AN = 2NC$. Gọi $P$ là giao điểm của $AM$ và $BN$. Tính tỉ số $\\frac{PA}{PM}$.",
      hint: "Áp dụng định lí Menelaus cho $\\triangle AMC$ với cát tuyến $B-P-N$ (hoặc kẻ đường song song $BN$ qua $M$).",
      solution: "Kẻ $MK \\parallel BN$ ($K \\in AC$). Vì $M$ trung điểm $BC$ nên $K$ trung điểm $NC \\Rightarrow NK = KC = \\frac{1}{2}NC$. Mà $AN = 2NC \\Rightarrow \\frac{PA}{PM} = \\frac{AN}{NK} = \\frac{2NC}{0{,}5NC} = 4$.",
      techniqueNote: "Kẻ đường phụ song song giúp chứng minh nhanh mọi bài toán tỉ số không cần nhớ Menelaus."
    },
    {
      id: "adv-hh-10", topicId: "hinh-nang-cao", level: 5,
      title: "Dựng hình bằng phương pháp đối xứng / vị tự",
      question: "Cho $\\triangle ABC$ nhọn. Hãy nêu cách dựng hình vuông $MNPQ$ nội tiếp $\\triangle ABC$ sao cho $M \\in AB, N \\in AC, P, Q \\in BC$.",
      hint: "Dựng hình vuông $M'N'P'Q'$ bất kỳ có $P', Q' \\in BC, M' \\in AB$, rồi dùng tia $BN'$ cắt $AC$ tại $N$ (phép vị tự tâm $B$).",
      solution: "Lấy $M' \\in AB$, hạ $M'Q' \\perp BC$, dựng hình vuông $M'N'P'Q'$ (cùng phía $A$). Nối $BN'$ cắt $AC$ tại $N$. Từ $N$ kẻ $NM \\parallel BC$ ($M \\in AB$), hạ $NP, MQ \\perp BC$. Theo Ta-lét, $MNPQ$ là hình vuông cần dựng.",
      techniqueNote: "Phương pháp vị tự: bỏ bớt 1 điều kiện để dựng hình phụ đồng dạng rồi phóng to/thu nhỏ."
    },
    {
      id: "adv-hh-11", topicId: "hinh-nang-cao", level: 3,
      title: "Bài toán hình thoi & góc $60^\\circ$",
      question: "Cho hình thoi $ABCD$ có $\\widehat{A} = 60^\\circ$. Đường thẳng qua $C$ cắt tia đối $BA, DA$ tại $M, N$. Chứng minh $BM \\cdot DN = AB^2$.",
      hint: "Chứng minh $\\triangle MBC \\sim \\triangle CDN$ (g.g).",
      solution: "Vì $\\widehat{A}=60^\\circ$ nên $\\widehat{ABC} = \\widehat{ADC} = 120^\\circ \\Rightarrow \\widehat{MBC} = \\widehat{CDN} = 60^\\circ$. Lại có $BC \\parallel AN \\Rightarrow \\widehat{MCB} = \\widehat{CND}$. Vậy $\\triangle MBC \\sim \\triangle CDN \\Rightarrow \\frac{BM}{CD} = \\frac{BC}{DN} \\Rightarrow BM \\cdot DN = BC \\cdot CD = AB^2$.",
      techniqueNote: "Khai thác góc kề bù $60^\\circ$ trong hình thoi."
    },
    {
      id: "adv-hh-12", topicId: "hinh-nang-cao", level: 2,
      title: "Tỉ số diện tích hai tam giác chung chiều cao",
      question: "Cho $\\triangle ABC$ diện tích $60\\text{ cm}^2$. Trên $BC$ lấy $D$ sao cho $BD = 2DC$, trên $AD$ lấy $E$ là trung điểm. Tính diện tích $\\triangle ABE$.",
      hint: "So sánh $S_{ABD}$ với $S_{ABC}$, rồi $S_{ABE}$ với $S_{ABD}$.",
      answerCheck: "20",
      solution: "$S_{ABD} = \\frac{2}{3} S_{ABC} = 40\\text{ cm}^2$. Vì $E$ trung điểm $AD$ nên $S_{ABE} = \\frac{1}{2} S_{ABD} = 20\\text{ cm}^2$.",
      techniqueNote: "Hai tam giác chung chiều cao thì tỉ số diện tích bằng tỉ số hai đáy."
    },
    {
      id: "adv-hh-13", topicId: "hinh-nang-cao", level: 1,
      title: "Tính góc trong hình thang cân",
      question: "Cho hình thang cân $ABCD$ ($AB \\parallel CD$) có $AB = AD = BC$ và $\\widehat{D} = 60^\\circ$. Tính tỉ số $\\frac{CD}{AB}$.",
      hint: "Kẻ $AE \\parallel BC$ ($E \\in CD$) để tạo tam giác đều $ADE$ và hình bình hành $ABCE$.",
      answerCheck: "2",
      solution: "$\\triangle ADE$ có $AD = AE$ và $\\widehat{D}=60^\\circ$ nên là tam giác đều $\\Rightarrow DE = AB$. $ABCE$ là HBH $\\Rightarrow EC = AB$. Vậy $CD = 2AB \\Rightarrow \\frac{CD}{AB} = 2$.",
      techniqueNote: "Kẻ đường song song cạnh bên là cách xử lý chuẩn cho hình thang."
    },

    // === 8. TỔ HỢP – XÁC SUẤT NÂNG CAO & TOÁN THỰC TẾ (13 bài) ===
    {
      id: "adv-th-01", topicId: "to-hop-thuc-te", level: 1,
      title: "Đếm số đoạn thẳng & đường chéo đa giác",
      question: "Một đa giác lồi có $10$ cạnh. Hỏi đa giác đó có bao nhiêu đường chéo?",
      hint: "Công thức số đường chéo đa giác $n$ cạnh: $\\frac{n(n-3)}{2}$.",
      answerCheck: "35",
      solution: "Mỗi đỉnh nối với $10-3=7$ đỉnh khác tạo đường chéo. Tổng số đường chéo là $\\frac{10 \\cdot 7}{2} = 35$.",
      techniqueNote: "Trừ đi chính đỉnh đó và 2 đỉnh kề là cạnh của đa giác."
    },
    {
      id: "adv-th-02", topicId: "to-hop-thuc-te", level: 2,
      title: "Nguyên lí Dirichlet cơ bản",
      question: "Trong một lớp học có $37$ học sinh. Chứng minh rằng có ít nhất $4$ học sinh sinh cùng một tháng.",
      hint: "Có $12$ tháng (12 chuồng) và $37$ học sinh (37 thỏ).",
      solution: "$37 = 12 \\cdot 3 + 1$. Theo nguyên lí Dirichlet, tồn tại ít nhất một tháng có từ $3 + 1 = 4$ học sinh sinh cùng tháng.",
      techniqueNote: "Nếu nhốt $kn + 1$ thỏ vào $n$ chuồng thì có ít nhất 1 chuồng chứa $\\ge k+1$ thỏ."
    },
    {
      id: "adv-th-03", topicId: "to-hop-thuc-te", level: 2,
      title: "Xác suất tung 2 con xúc xắc",
      question: "Tung đồng thời 2 con xúc xắc cân đối. Tính xác suất để tổng số chấm trên hai mặt bằng $7$.",
      hint: "Tổng số kết quả là $6 \\times 6 = 36$. Liệt kê các cặp $(a,b)$ có $a+b=7$.",
      solution: "Các cặp thuận lợi: $(1,6),(2,5),(3,4),(4,3),(5,2),(6,1)$ (6 cặp). Xác suất là $\\frac{6}{36} = \\frac{1}{6}$.",
      techniqueNote: "Phân biệt rõ cặp $(1,6)$ và $(6,1)$ là 2 kết quả khác nhau."
    },
    {
      id: "adv-th-04", topicId: "to-hop-thuc-te", level: 3,
      title: "Dirichlet với chia hết",
      question: "Chứng minh rằng trong $n + 1$ số nguyên bất kỳ luôn tồn tại $2$ số có hiệu chia hết cho $n$.",
      hint: "Xét số dư khi chia cho $n$ (có $n$ số dư từ $0$ đến $n-1$).",
      solution: "Có $n+1$ số mà chỉ có $n$ số dư khi chia cho $n$. Theo Dirichlet, có ít nhất 2 số cùng số dư khi chia cho $n$, hiệu của chúng chia hết cho $n$.",
      techniqueNote: "Chuồng là tập các số dư modulo $n$."
    },
    {
      id: "adv-th-05", topicId: "to-hop-thuc-te", level: 3,
      title: "Bài toán thực tế mô hình hóa năng suất",
      question: "Hai đội công nhân cùng làm một công việc thì xong trong $12$ giờ. Nếu đội 1 làm một mình $4$ giờ rồi nghỉ, đội 2 làm tiếp $14$ giờ thì xong việc. Hỏi mỗi đội làm một mình mất bao lâu?",
      hint: "Gọi năng suất mỗi giờ là $x, y$: $12(x+y)=1$ và $4x+14y=1$.",
      solution: "Từ $4x + 14y = 1$ và $12x + 12y = 1 \\Rightarrow 12x + 42y = 3 \\Rightarrow 30y = 2 \\Rightarrow y = \\frac{1}{15}$. Suy ra $x = \\frac{1}{12} - \\frac{1}{15} = \\frac{1}{60}$. Đội 1 mất $60\\text{ giờ}$, đội 2 mất $15\\text{ giờ}$.",
      techniqueNote: "Quy về năng suất 1 giờ giúp bài toán làm chung – làm riêng trở thành hệ bậc nhất."
    },
    {
      id: "adv-th-06", topicId: "to-hop-thuc-te", level: 4,
      title: "Nguyên lí cực hạn (Lát gạch / Bảng số)",
      question: "Trên bảng viết $n$ số sao cho mỗi số bằng trung bình cộng của tất cả các số còn lại. Chứng minh tất cả các số trên bảng bằng nhau.",
      hint: "Xét số lớn nhất $M$ trên bảng.",
      solution: "Gọi $M$ là số lớn nhất. Vì $M$ bằng trung bình cộng của $n-1$ số còn lại (mỗi số $\\le M$) nên tất cả $n-1$ số kia đều phải bằng $M$.",
      techniqueNote: "Nguyên lí cực hạn: Xét phần tử lớn nhất hoặc nhỏ nhất để ép các phần tử khác bằng nó."
    },
    {
      id: "adv-th-07", topicId: "to-hop-thuc-te", level: 4,
      title: "Bất biến trong trò chơi xóa số",
      question: "Trên bảng viết các số từ $1$ đến $2025$. Mỗi lần xóa 2 số $a, b$ bất kỳ và viết lên số $|a - b|$. Sau $2024$ lần còn lại 1 số. Số đó là chẵn hay lẻ?",
      hint: "Tính tổng các số trên bảng và xét tính chẵn lẻ sau mỗi bước.",
      solution: "Mỗi bước tổng thay đổi một lượng $(a+b) - |a-b| = 2\\min(a,b)$ (số chẵn). Vậy tính chẵn lẻ của tổng là bất biến. Tổng ban đầu $\\frac{2025\\cdot 2026}{2} = 2025 \\cdot 1013$ là số LẺ. Vậy số cuối cùng là số LẺ.",
      techniqueNote: "Tìm đại lượng bất biến (tổng hoặc tổng mod 2) qua mỗi phép biến đổi."
    },
    {
      id: "adv-th-08", topicId: "to-hop-thuc-te", level: 4,
      title: "Xác suất với biến cố đối",
      question: "Chọn ngẫu nhiên 1 số tự nhiên có 2 chữ số. Tính xác suất để số đó có ít nhất một chữ số $5$.",
      hint: "Đếm số có 2 chữ số không chứa chữ số $5$ rồi dùng $P(A) = 1 - P(\\overline{A})$.",
      solution: "Tổng số có 2 chữ số: $90$. Số không có chữ số $5$: hàng chục chọn $8$ cách (bỏ $0,5$), hàng đơn vị chọn $9$ cách (bỏ $5$) $\\Rightarrow 72$ số. Số thuận lợi: $90 - 72 = 18$. Xác suất: $\\frac{18}{90} = 0{,}2$.",
      techniqueNote: "Khi gặp từ khóa 'ít nhất một', hãy nghĩ ngay đến biến cố đối!"
    },
    {
      id: "adv-th-09", topicId: "to-hop-thuc-te", level: 5,
      title: "Tô màu bàn cờ (Bất biến hình học)",
      question: "Một bàn cờ $8 \\times 8$ bị cắt bỏ 2 ô vuông ở hai góc đối diện. Có thể phủ kín $62$ ô còn lại bằng $31$ quân Domino $1 \\times 2$ không?",
      hint: "Tô màu bàn cờ đen trắng xen kẽ: hai góc đối diện cùng màu!",
      solution: "Mỗi quân Domino phủ đúng 1 ô đen và 1 ô trắng. Hai góc đối diện có cùng màu (ví dụ cùng màu trắng), nên phần còn lại có $32$ ô đen và $30$ ô trắng. Không thể phủ kín bằng 31 quân Domino!",
      techniqueNote: "Tô màu xen kẽ là công cụ kinh điển cho bài toán lát gạch."
    },
    {
      id: "adv-th-10", topicId: "to-hop-thuc-te", level: 5,
      title: "Dirichlet hình học (Điểm trong hình vuông)",
      question: "Trong hình vuông cạnh $1$ đặt $5$ điểm bất kỳ. Chứng minh tồn tại $2$ điểm có khoảng cách không vượt quá $\\frac{\\sqrt{2}}{2}$.",
      hint: "Chia hình vuông thành $4$ hình vuông nhỏ cạnh $\\frac{1}{2}$.",
      solution: "Có $5$ điểm đặt vào $4$ hình vuông nhỏ cạnh $0{,}5$. Theo Dirichlet, có ít nhất 2 điểm nằm trong cùng một hình vuông nhỏ. Khoảng cách tối đa giữa chúng là đường chéo hình vuông nhỏ: $\\sqrt{0{,}5^2 + 0{,}5^2} = \\frac{\\sqrt{2}}{2}$.",
      techniqueNote: "Chia hình lớn thành các hình con bằng nhau để áp dụng Dirichlet."
    },
    {
      id: "adv-th-11", topicId: "to-hop-thuc-te", level: 1,
      title: "Bài toán thực tế lãi suất & phần trăm",
      question: "Một cửa hàng giảm giá $20\\%$ một chiếc cặp, sau đó giảm tiếp $10\\%$ trên giá đã giảm. Hỏi tổng cộng chiếc cặp đã giảm bao nhiêu phần trăm so với giá ban đầu?",
      hint: "Giá sau lần 1 là $80\\%$, lần 2 còn $90\\%$ của $80\\%$.",
      answerCheck: "28",
      solution: "Giá cuối bằng $0{,}8 \\cdot 0{,}9 = 0{,}72 = 72\\%$ giá ban đầu. Vậy đã giảm $100\\% - 72\\% = 28\\%$.",
      techniqueNote: "Giảm liên tiếp $20\\%$ và $10\\%$ KHÔNG phải là giảm $30\\%$!"
    },
    {
      id: "adv-th-12", topicId: "to-hop-thuc-te", level: 2,
      title: "Đếm hình tam giác trong mạng lưới",
      question: "Trên đường thẳng $d$ lấy $5$ điểm phân biệt, ngoài $d$ lấy $1$ điểm $A$. Hỏi có bao nhiêu tam giác có đỉnh là $3$ trong $6$ điểm đó?",
      hint: "Mỗi tam giác cần đỉnh $A$ và $2$ điểm trên $d$.",
      answerCheck: "10",
      solution: "Số cách chọn 2 điểm trên $d$ là $\\frac{5 \\cdot 4}{2} = 10$. Vậy có $10$ tam giác.",
      techniqueNote: "3 điểm thẳng hàng trên $d$ không tạo thành tam giác."
    },
    {
      id: "adv-th-13", topicId: "to-hop-thuc-te", level: 3,
      title: "Bài toán tối ưu hóa thực tế (Hộp không nắp)",
      question: "Từ tấm bìa hình vuông cạnh $12\\text{ cm}$, cắt ở 4 góc 4 hình vuông bằng nhau cạnh $x$ rồi gập thành hộp không nắp. Với $x = 2\\text{ cm}$, thể tích hộp là bao nhiêu?",
      hint: "Đáy hộp là hình vuông cạnh $12 - 2x$, chiều cao là $x$.",
      answerCheck: "128",
      solution: "Cạnh đáy là $12 - 2\\cdot 2 = 8\\text{ cm}$, chiều cao $2\\text{ cm}$. Thể tích $V = 8^2 \\cdot 2 = 128\\text{ cm}^3$.",
      techniqueNote: "Mô hình hóa thể tích $V(x) = x(12-2x)^2$."
    }
  ]
};
