window.MATH8_DATA = window.MATH8_DATA || {};

window.MATH8_DATA.exams = {
  coreExams: [
    {
      id: "exam-15p",
      title: "Kiểm tra 15 phút – Hằng đẳng thức & Phân thức",
      mode: "15p",
      durationMin: 15,
      level: "Trung bình",
      description: "Đề kiểm tra nhanh 15 phút gồm 6 câu trắc nghiệm + điền đáp số về Hằng đẳng thức và Phân thức đại số.",
      questions: [
        {
          id: "e15-1", type: "mcq", topicKey: "dai-so", points: 2,
          question: "Khai triển $(x - 5)^2$ bằng:",
          options: ["$x^2 - 10x + 25$", "$x^2 - 5x + 25$", "$x^2 + 10x + 25$", "$x^2 - 25$"],
          answer: 0,
          solution: "$(x-5)^2 = x^2 - 2\\cdot x\\cdot 5 + 5^2 = x^2 - 10x + 25$."
        },
        {
          id: "e15-2", type: "mcq", topicKey: "dai-so", points: 2,
          question: "Phân tích $x^2 - 9y^2$ thành nhân tử:",
          options: ["$(x - 3y)(x + 3y)$", "$(x - 9y)(x + 9y)$", "$(x - 3y)^2$", "$(x + 3y)^2$"],
          answer: 0,
          solution: "$x^2 - (3y)^2 = (x-3y)(x+3y)$."
        },
        {
          id: "e15-3", type: "mcq", topicKey: "phan-thuc", points: 2,
          question: "Điều kiện xác định của $\\frac{x}{x^2 - 9}$ là:",
          options: ["$x \\neq \\pm 3$", "$x \\neq 3$", "$x \\neq -3$", "$x \\neq 0$"],
          answer: 0,
          solution: "$x^2 - 9 \\neq 0 \\Leftrightarrow x \\neq 3$ và $x \\neq -3$."
        },
        {
          id: "e15-4", type: "mcq", topicKey: "phan-thuc", points: 2,
          question: "Rút gọn phân thức $\\frac{x^2 + 2x}{x + 2}$ (với $x \\neq -2$) ta được:",
          options: ["$x$", "$x + 2$", "$2x$", "$1$"],
          answer: 0,
          solution: "$\\frac{x(x+2)}{x+2} = x$."
        },
        {
          id: "e15-5", type: "fill", topicKey: "dai-so", points: 2,
          question: "Giá trị của biểu thức $x^2 + 4x + 4$ tại $x = 98$ là:",
          accepts: ["10000", "10.000"],
          solution: "$(x+2)^2 = (98+2)^2 = 100^2 = 10000$."
        }
      ]
    },
    {
      id: "exam-45p",
      title: "Kiểm tra 45 phút – Phương trình, BPT & Hình học",
      mode: "45p",
      durationMin: 45,
      level: "Trung bình - Khá",
      description: "Đề kiểm tra 1 tiết gồm trắc nghiệm, bài toán thực tế và bài chứng minh hình học.",
      questions: [
        {
          id: "e45-1", type: "mcq", topicKey: "phuong-trinh", points: 1.5,
          question: "Nghiệm của phương trình $5x - 15 = 0$ là:",
          options: ["$x = 3$", "$x = -3$", "$x = 5$", "$x = 10$"],
          answer: 0,
          solution: "$5x = 15 \\Leftrightarrow x = 3$."
        },
        {
          id: "e45-2", type: "mcq", topicKey: "bat-phuong-trinh", points: 1.5,
          question: "Bất phương trình $6 - 2x \\le 0$ có nghiệm là:",
          options: ["$x \\ge 3$", "$x \\le 3$", "$x \\ge -3$", "$x \\le -3$"],
          answer: 0,
          solution: "$-2x \\le -6 \\Leftrightarrow x \\ge 3$."
        },
        {
          id: "e45-3", type: "mcq", topicKey: "hinh-hoc", points: 1.5,
          question: "Tổng bốn góc của một tứ giác bằng:",
          options: ["$360^\\circ$", "$180^\\circ$", "$270^\\circ$", "$90^\\circ$"],
          answer: 0,
          solution: "Định lí tổng các góc của tứ giác bằng $360^\\circ$."
        },
        {
          id: "e45-4", type: "mcq", topicKey: "ta-let-dong-dang", points: 1.5,
          question: "Cho $\\triangle ABC$, $MN \\parallel BC$ ($M \\in AB, N \\in AC$), $AM=4, MB=2, AN=6$. Độ dài $NC$ là:",
          options: ["$3$", "$4$", "$2$", "$6$"],
          answer: 0,
          solution: "$\\frac{4}{2} = \\frac{6}{NC} \\Rightarrow NC = 3$."
        },
        {
          id: "e45-5", type: "fill", topicKey: "phuong-trinh", points: 2,
          question: "Bài toán thực tế: Một người đi xe đạp từ A đến B với vận tốc $15\\text{ km/h}$ mất $2$ giờ. Lúc về đi với vận tốc $10\\text{ km/h}$ thì mất ____ giờ.",
          accepts: ["3", "3 giờ", "3h"],
          solution: "Quãng đường $AB = 15 \\cdot 2 = 30\\text{ km}$. Thời gian về: $30 : 10 = 3\\text{ giờ}$."
        },
        {
          id: "e45-6", type: "essay", topicKey: "ta-let-dong-dang", points: 2,
          question: "Tự luận chứng minh: Cho $\\triangle ABC$ vuông tại $A$, đường cao $AH$. Chứng minh $\\triangle HBA \\sim \\triangle ABC$ và suy ra $AB^2 = BH \\cdot BC$.",
          rubric: [
            "Nêu đúng $\\widehat{BHA} = \\widehat{BAC} = 90^\\circ$ (0.5 điểm).",
            "Chỉ ra $\\widehat{B}$ chung $\\Rightarrow \\triangle HBA \\sim \\triangle ABC$ (g.g) (0.75 điểm).",
            "Lập đúng tỉ lệ $\\frac{HB}{AB} = \\frac{AB}{BC} \\Rightarrow AB^2 = BH \\cdot BC$ (0.75 điểm)."
          ],
          solution: "Xét $\\triangle HBA$ và $\\triangle ABC$ có $\\widehat{BHA} = \\widehat{BAC} = 90^\\circ$ và $\\widehat{B}$ chung $\\Rightarrow \\triangle HBA \\sim \\triangle ABC$ (g.g) $\\Rightarrow \\frac{HB}{AB} = \\frac{AB}{BC} \\Rightarrow AB^2 = BH \\cdot BC$."
        }
      ]
    },
    {
      id: "exam-chuong",
      title: "Đề ôn tập Chương 5 & 6 – Hình học tổng hợp",
      mode: "chapter",
      durationMin: 30,
      level: "Khá",
      description: "Ôn tập trọng tâm Tứ giác, Định lí Ta-lét và Tam giác đồng dạng.",
      questions: [
        {
          id: "ec-1", type: "mcq", topicKey: "hinh-hoc", points: 2,
          question: "Hình thang có hai cạnh bên song song là:",
          options: ["Hình bình hành", "Hình thang cân", "Hình thoi", "Hình chữ nhật"],
          answer: 0,
          solution: "Hình thang đã có 2 đáy song song, thêm 2 cạnh bên song song thì thành hình bình hành."
        },
        {
          id: "ec-2", type: "mcq", topicKey: "hinh-hoc", points: 2,
          question: "Độ dài đường chéo hình vuông cạnh $4\\text{ cm}$ là:",
          options: ["$4\\sqrt{2}\\text{ cm}$", "$8\\text{ cm}$", "$4\\text{ cm}$", "$2\\sqrt{2}\\text{ cm}$"],
          answer: 0,
          solution: "Theo Pythagore: $d = \\sqrt{4^2 + 4^2} = 4\\sqrt{2}\\text{ cm}$."
        },
        {
          id: "ec-3", type: "mcq", topicKey: "ta-let-dong-dang", points: 2,
          question: "Hai tam giác đồng dạng theo tỉ số $k = \\frac{1}{2}$. Tỉ số diện tích của chúng là:",
          options: ["$\\frac{1}{4}$", "$\\frac{1}{2}$", "$2$", "$4$"],
          answer: 0,
          solution: "Tỉ số diện tích bằng $k^2 = \\frac{1}{4}$."
        },
        {
          id: "ec-4", type: "fill", topicKey: "hinh-hoc", points: 2,
          question: "Hình thoi có hai đường chéo là $12\\text{ cm}$ và $16\\text{ cm}$. Diện tích hình thoi là ____ $\\text{cm}^2$.",
          accepts: ["96"],
          solution: "$S = \\frac{1}{2} \\cdot 12 \\cdot 16 = 96\\text{ cm}^2$."
        },
        {
          id: "ec-5", type: "essay", topicKey: "hinh-hoc", points: 2,
          question: "Tự luận: Cho $\\triangle ABC$ cân tại $A$, $M$ là trung điểm $BC$. Lấy $D$ đối xứng $A$ qua $M$. Chứng minh $ABDC$ là hình thoi.",
          rubric: [
            "Chỉ ra $M$ là trung điểm của hai đường chéo $BC$ và $AD$ $\\Rightarrow ABDC$ là hình bình hành (1 điểm).",
            "Chỉ ra $AB = AC$ (cân tại $A$) $\\Rightarrow ABDC$ là hình thoi (1 điểm)."
          ],
          solution: "Tứ giác $ABDC$ có hai đường chéo $BC, AD$ cắt nhau tại trung điểm $M$ của mỗi đường nên là hình bình hành. Lại có $AB = AC$ nên $ABDC$ là hình thoi."
        }
      ]
    },
    {
      id: "exam-final",
      title: "Đề Ôn Thi Tổng Hợp Hết Môn Toán Lớp 8 (90 phút)",
      mode: "final",
      durationMin: 90,
      level: "Tổng hợp chuẩn",
      description: "Đề thi học kỳ tổng hợp bao phủ đầy đủ Đại số, Phân thức, Phương trình, Hình học, Không gian và Thống kê – Xác suất.",
      questions: [
        {
          id: "ef-1", type: "mcq", topicKey: "dai-so", points: 1,
          question: "Kết quả của phép nhân $(x + 2)(x^2 - 2x + 4)$ là:",
          options: ["$x^3 + 8$", "$x^3 - 8$", "$(x + 2)^3$", "$x^3 + 4$"],
          answer: 0,
          solution: "Áp dụng hằng đẳng thức $A^3 + B^3 = (A+B)(A^2-AB+B^2)$ với $A=x, B=2$."
        },
        {
          id: "ef-2", type: "mcq", topicKey: "phan-thuc", points: 1,
          question: "Tổng $\\frac{x}{x+1} + \\frac{1}{x+1}$ (với $x \\neq -1$) bằng:",
          options: ["$1$", "$\\frac{x}{x+1}$", "$\\frac{2}{x+1}$", "$0$"],
          answer: 0,
          solution: "$\\frac{x+1}{x+1} = 1$."
        },
        {
          id: "ef-3", type: "mcq", topicKey: "phuong-trinh", points: 1,
          question: "Tập nghiệm của phương trình $x(x - 5) = 0$ là:",
          options: ["$\\{0; 5\\}$", "$\\{5\\}$", "$\\{0; -5\\}$", "$\\{-5\\}$"],
          answer: 0,
          solution: "$x = 0$ hoặc $x = 5$."
        },
        {
          id: "ef-4", type: "mcq", topicKey: "hinh-khong-gian", points: 1,
          question: "Thể tích hình chóp tam giác đều có diện tích đáy $12\\text{ cm}^2$, chiều cao $5\\text{ cm}$ là:",
          options: ["$20\\text{ cm}^3$", "$60\\text{ cm}^3$", "$30\\text{ cm}^3$", "$15\\text{ cm}^3$"],
          answer: 0,
          solution: "$V = \\frac{1}{3} \\cdot 12 \\cdot 5 = 20\\text{ cm}^3$."
        },
        {
          id: "ef-5", type: "mcq", topicKey: "thong-ke", points: 1,
          question: "Trong hộp có 4 bi xanh và 6 bi đỏ. Lấy ngẫu nhiên 1 bi, xác suất lấy được bi xanh là:",
          options: ["$0{,}4$", "$0{,}6$", "$0{,}25$", "$0{,}5$"],
          answer: 0,
          solution: "$P = \\frac{4}{4+6} = 0{,}4$."
        },
        {
          id: "ef-6", type: "fill", topicKey: "phuong-trinh", points: 1.5,
          question: "Bài toán thực tế: Một đội xe dự định chở $120$ tấn hàng. Thực tế mỗi ngày chở được nhiều hơn dự định $5$ tấn nên xong sớm hơn $2$ ngày. Nếu gọi số ngày dự định là $x$, ta giải được $x =$ ____ ngày.",
          accepts: ["8", "8 ngày"],
          solution: "Phương trình $\\frac{120}{x-2} - \\frac{120}{x} = 5 \\Rightarrow 240 = 5x(x-2) \\Rightarrow x^2 - 2x - 48 = 0 \\Rightarrow x = 8$ (nhận)."
        },
        {
          id: "ef-7", type: "essay", topicKey: "phan-thuc", points: 1.5,
          question: "Tự luận Đại số: Cho $P = \\left(\\frac{1}{x-1} - \\frac{1}{x+1}\\right) : \\frac{2}{x^2-1}$ ($x \\neq \\pm 1$). Rút gọn $P$.",
          rubric: [
            "Quy đồng đúng trong ngoặc được $\\frac{2}{x^2-1}$ (1 điểm).",
            "Chia cho $\\frac{2}{x^2-1}$ được kết quả $P = 1$ (0.5 điểm)."
          ],
          solution: "$P = \\frac{x+1-(x-1)}{(x-1)(x+1)} \\cdot \\frac{x^2-1}{2} = \\frac{2}{x^2-1} \\cdot \\frac{x^2-1}{2} = 1$."
        },
        {
          id: "ef-8", type: "essay", topicKey: "ta-let-dong-dang", points: 2,
          question: "Tự luận Hình học: Cho $\\triangle ABC$ nhọn có hai đường cao $BD$ và $CE$. Chứng minh $\\triangle ABD \\sim \\triangle ACE$ và $AD \\cdot AC = AE \\cdot AB$.",
          rubric: [
            "Chứng minh $\\triangle ABD \\sim \\triangle ACE$ (g.g) (1 điểm).",
            "Suy ra tỉ lệ $\\frac{AD}{AE} = \\frac{AB}{AC} \\Rightarrow AD \\cdot AC = AE \\cdot AB$ (1 điểm)."
          ],
          solution: "$\\triangle ABD$ và $\\triangle ACE$ có $\\widehat{A}$ chung và $\\widehat{ADB} = \\widehat{AEC} = 90^\\circ$ nên đồng dạng (g.g) $\\Rightarrow \\frac{AD}{AE} = \\frac{AB}{AC} \\Rightarrow AD \\cdot AC = AE \\cdot AB$."
        }
      ]
    }
  ],

  hsgExams: [
    {
      id: "hsg-cap1",
      level: 1,
      title: "Đề HSG Cấp 1 – Nền tảng nâng cao",
      durationMin: 60,
      totalPoints: 20,
      matrix: "Đại số (10đ) • Phân thức (5đ) • Hình học (5đ)",
      questions: [
        {
          id: "h1-1", points: 5, topic: "Phân tích đa thức",
          question: "Phân tích đa thức $A = x^4 + 4y^4$ thành nhân tử.",
          solution: "$A = (x^2 + 2y^2)^2 - 4x^2y^2 = (x^2 - 2xy + 2y^2)(x^2 + 2xy + 2y^2)$.",
          techniqueNote: "Thêm bớt $4x^2y^2$ (kỹ thuật Sophie Germain)."
        },
        {
          id: "h1-2", points: 5, topic: "Cực trị đại số",
          question: "Tìm GTNN của $M = x^2 - 6x + y^2 + 4y + 20$.",
          solution: "$M = (x-3)^2 + (y+2)^2 + 7 \\ge 7$. Min $M = 7$ khi $x=3, y=-2$.",
          techniqueNote: "Tách thành tổng các bình phương không âm."
        },
        {
          id: "h1-3", points: 5, topic: "Phân thức",
          question: "Tìm $x \\in \\mathbb{Z}$ để $P = \\frac{3x + 5}{x + 1}$ nhận giá trị nguyên.",
          solution: "$P = 3 + \\frac{2}{x+1}$. Vậy $x+1 \\in \\{\\pm 1, \\pm 2\\} \\Rightarrow x \\in \\{0, -2, 1, -3\\}$.",
          techniqueNote: "Tách phần nguyên."
        },
        {
          id: "h1-4", points: 5, topic: "Hình học",
          question: "Cho hình bình hành $ABCD$. Gọi $E, F$ lần lượt là trung điểm của $AB$ và $CD$. Chứng minh $DE = BF$ và $DE \\parallel BF$.",
          solution: "Vì $EB = DF$ và $EB \\parallel DF$ nên $EBFD$ là hình bình hành $\\Rightarrow DE = BF$ và $DE \\parallel BF$.",
          techniqueNote: "Dấu hiệu 1 cặp cạnh đối song song và bằng nhau."
        }
      ]
    },
    {
      id: "hsg-cap2",
      level: 2,
      title: "Đề HSG Cấp 2 – Mô phỏng Cấp Trường",
      durationMin: 90,
      totalPoints: 20,
      matrix: "Biến đổi đại số (6đ) • Phương trình (4đ) • Số học (4đ) • Hình học (6đ)",
      questions: [
        {
          id: "h2-1", points: 6, topic: "Biểu thức hữu tỉ",
          question: "Cho $a + b + c = 0$ ($a,b,c \\neq 0$). Tính $S = \\frac{a^2}{a^2-b^2-c^2} + \\frac{b^2}{b^2-c^2-a^2} + \\frac{c^2}{c^2-a^2-b^2}$.",
          solution: "Từ $b+c=-a \\Rightarrow a^2-b^2-c^2 = 2bc$. Tương tự các mẫu là $2ca, 2ab$. Vậy $S = \\frac{a^3+b^3+c^3}{2abc} = \\frac{3abc}{2abc} = \\frac{3}{2}$.",
          techniqueNote: "Dùng điều kiện $a+b+c=0 \\Rightarrow a^3+b^3+c^3=3abc$."
        },
        {
          id: "h2-2", points: 4, topic: "Phương trình bậc cao",
          question: "Giải phương trình $(x+1)(x+2)(x+3)(x+4) = 24$.",
          solution: "Ghép $(x^2+5x+4)(x^2+5x+6)=24$, đặt $t=x^2+5x+5 \\Rightarrow t^2=25 \\Rightarrow t=\\pm 5 \\Rightarrow x \\in \\{0; -5\\}$.",
          techniqueNote: "Ghép cặp có tổng hằng số bằng nhau."
        },
        {
          id: "h2-3", points: 4, topic: "Số học",
          question: "Chứng minh $n^3 + 5n$ chia hết cho $6$ với mọi $n \\in \\mathbb{Z}$.",
          solution: "$n^3 + 5n = (n^3 - n) + 6n = (n-1)n(n+1) + 6n$. Tích 3 số liên tiếp chia hết $6$, $6n \\vdots 6$.",
          techniqueNote: "Thêm bớt $n$ để tách thành tích 3 số nguyên liên tiếp."
        },
        {
          id: "h2-4", points: 6, topic: "Hình học",
          question: "Cho $\\triangle ABC$ nhọn, hai đường cao $BD, CE$. Chứng minh $\\triangle ADE \\sim \\triangle ABC$.",
          solution: "$\\triangle ABD \\sim \\triangle ACE$ (g.g) $\\Rightarrow \\frac{AD}{AB} = \\frac{AE}{AC}$. Kết hợp $\\widehat{A}$ chung $\\Rightarrow \\triangle ADE \\sim \\triangle ABC$ (c.g.c).",
          techniqueNote: "Cặp tam giác đồng dạng bắc cầu rất hay gặp ở lớp 8."
        }
      ]
    },
    {
      id: "hsg-cap3",
      level: 3,
      title: "Đề HSG Cấp 3 – Mô phỏng Cấp Quận / Huyện",
      durationMin: 120,
      totalPoints: 20,
      matrix: "PT Nghiệm nguyên (4đ) • BĐT & Cực trị (5đ) • Số học (4đ) • Hình học (7đ)",
      questions: [
        {
          id: "h3-1", points: 4, topic: "PT nghiệm nguyên",
          question: "Tìm nghiệm nguyên $(x, y)$ của $2xy - x - y = 3$.",
          solution: "Nhân $2$: $4xy - 2x - 2y = 6 \\Leftrightarrow (2x-1)(2y-1) = 7$. Giải ước của $7$ được $(x,y) \\in \\{(4,1), (1,4), (-3,0), (0,-3)\\}$.",
          techniqueNote: "Nhân $2$ (hoặc $a$) để tránh phân số khi phân tích nhân tử."
        },
        {
          id: "h3-2", points: 5, topic: "Bất đẳng thức",
          question: "Cho $a, b, c > 0$. Chứng minh $\\frac{a}{b+c} + \\frac{b}{c+a} + \\frac{c}{a+b} \\ge \\frac{3}{2}$.",
          solution: "Đặt $x=b+c, y=c+a, z=a+b$ hoặc cộng $3$ vào hai vế rồi dùng BĐT cộng mẫu $(x+y+z)(\\frac{1}{x}+\\frac{1}{y}+\\frac{1}{z}) \\ge 9$.",
          techniqueNote: "BĐT Nesbitt – nên trình bày cách cộng 3 hoặc đổi biến."
        },
        {
          id: "h3-3", points: 4, topic: "Số học",
          question: "Tìm số nguyên tố $p$ sao cho $p+2, p+6, p+8$ đều là số nguyên tố.",
          solution: "Xét $p$ mod $5$: Nếu $p > 5$, $p$ chia $5$ dư $1,2,3,4$ thì $p+8$ (dư 2), $p+2$ (dư 3), $p+6$ (dư 4), $p+1$? Kiểm tra: dư $1 \\Rightarrow p+4$ (k có), dư $2 \\Rightarrow p+8 \\vdots 5$, dư $3 \\Rightarrow p+2 \\vdots 5$, dư $4 \\Rightarrow p+6 \\vdots 5$, dư $1 \\Rightarrow$ thử $p=11$: $11, 13, 17, 19$ đều nguyên tố! Nếu $p=5$: $5,7,11,13$ đều nguyên tố! Vậy có nhiều hơn 1 giá trị ($p=5, 11,...$), bài toán tìm $p$ nhỏ nhất là $p=5$.",
          techniqueNote: "Kiểm tra kỹ đồng dư mod $5$ với từng số hạng."
        },
        {
          id: "h3-4", points: 7, topic: "Hình học phẳng",
          question: "Cho hình vuông $ABCD$, $M$ trên $BC$, $N$ trên $CD$ sao cho $\\widehat{MAN}=45^\\circ$. Đường chéo $BD$ cắt $AM, AN$ tại $P, Q$. Chứng minh $S_{APQ} = S_{BMQD}$? (Chứng minh $MN = BM + DN$ và chu vi $\\triangle CMN = 2AB$).",
          solution: "Trên tia đối $CB$ lấy $E$ sao cho $BE = DN$. Chứng minh $\\triangle ABE = \\triangle ADN$ (c.g.c) $\\Rightarrow AE = AN$, $\\widehat{EAM} = 45^\\circ = \\widehat{MAN} \\Rightarrow \\triangle AEM = \\triangle ANM$ (c.g.c) $\\Rightarrow MN = EM = BM + DN$. Chu vi $\\triangle CMN = CM + CN + MN = CM + BM + CN + DN = 2AB$.",
          techniqueNote: "Mô hình hình vuông góc $45^\\circ$ xuất hiện cực nhiều trong đề HSG Quận/Huyện."
        }
      ]
    },
    {
      id: "hsg-cap4",
      level: 4,
      title: "Đề HSG Cấp 4 – Mô phỏng Cấp Tỉnh / Thành phố",
      durationMin: 150,
      totalPoints: 20,
      matrix: "Đại số (5đ) • BĐT & Cực trị (5đ) • Số học (4đ) • Hình học (6đ)",
      questions: [
        {
          id: "h4-1", points: 5, topic: "Phương trình",
          question: "Giải phương trình $x^4 - 4x^3 + 5x^2 - 4x + 1 = 0$.",
          solution: "Chia $x^2$, đặt $t = x + \\frac{1}{x}$ ($|t| \\ge 2$): $t^2 - 4t + 3 = 0 \\Rightarrow t = 3 \\Rightarrow x = \\frac{3 \\pm \\sqrt{5}}{2}$.",
          techniqueNote: "Phương trình hồi quy bậc 4."
        },
        {
          id: "h4-2", points: 5, topic: "Bất đẳng thức",
          question: "Cho $x, y, z > 0$ và $x + y + z = 3$. Tìm GTNN của $P = \\frac{x}{1+y^2} + \\frac{y}{1+z^2} + \\frac{z}{1+x^2}$.",
          solution: "Cô-si ngược dấu: $\\frac{x}{1+y^2} = x - \\frac{xy^2}{1+y^2} \\ge x - \\frac{xy}{2}$. Cộng 3 BĐT: $P \\ge 3 - \\frac{xy+yz+zx}{2} \\ge 3 - \\frac{(x+y+z)^2}{6} = \\frac{3}{2}$.",
          techniqueNote: "Kỹ thuật Cô-si ngược dấu."
        },
        {
          id: "h4-3", points: 4, topic: "Số học",
          question: "Tìm số tự nhiên $n$ để $n^2 + 3n + 5$ chia hết cho $121$.",
          solution: "Chứng minh không tồn tại $n$ bằng cách nhân $4$: $(2n+3)^2 + 11 \\vdots 121 \\Rightarrow 11 \\vdots 121$ (vô lí).",
          techniqueNote: "Kỹ thuật nhân $4$ đưa về $A^2 + p$."
        },
        {
          id: "h4-4", points: 6, topic: "Hình học",
          question: "Cho $\\triangle ABC$ nhọn trực tâm $H$, trọng tâm $G$, tâm đường tròn ngoại tiếp $O$. Chứng minh $O, G, H$ thẳng hàng và $GH = 2GO$.",
          solution: "Dùng tính chất $AH = 2OM$ ($M$ trung điểm $BC$) và $\\triangle AHG \\sim \\triangle MOG$ (c.g.c).",
          techniqueNote: "Đường thẳng Euler."
        }
      ]
    },
    {
      id: "hsg-cap5",
      level: 5,
      title: "Đề HSG Cấp 5 – Olympic / Quốc gia & Quốc tế (Lớp 8)",
      durationMin: 150,
      totalPoints: 20,
      matrix: "Đa thức (4đ) • BĐT (5đ) • Số học (5đ) • Tổ hợp & Hình học (6đ)",
      questions: [
        {
          id: "h5-1", points: 4, topic: "Đa thức",
          question: "Cho $a, b, c$ đôi một khác nhau. Tính $S = \\frac{a^2}{(a-b)(a-c)} + \\frac{b^2}{(b-c)(b-a)} + \\frac{c^2}{(c-a)(c-b)}$.",
          solution: "Quy đồng mẫu chung $(a-b)(b-c)(c-a)$, thu gọn tử số bằng mẫu số nên $S = 1$.",
          techniqueNote: "Đa thức nội suy đối xứng."
        },
        {
          id: "h5-2", points: 5, topic: "Bất đẳng thức",
          question: "Cho $a, b, c > 0$ và $abc = 1$. Chứng minh $\\frac{1}{a^3(b+c)} + \\frac{1}{b^3(c+a)} + \\frac{1}{c^3(a+b)} \\ge \\frac{3}{2}$.",
          solution: "Đặt $x=1/a, y=1/b, z=1/c$ ($xyz=1$). Dùng $\\frac{x^2}{y+z} + \\frac{y+z}{4} \\ge x$ và $x+y+z \\ge 3$.",
          techniqueNote: "Đổi biến nghịch đảo + AM-GM."
        },
        {
          id: "h5-3", points: 5, topic: "Số học",
          question: "Tìm nghiệm nguyên dương của $x^2 + y^2 + z^2 = x^2 y^2$.",
          solution: "Xét mod $4$ suy ra $x, y, z$ cùng chẵn, áp dụng phương pháp xuống thang Fermat suy ra vô nghiệm nguyên dương.",
          techniqueNote: "Phương pháp xuống thang + đồng dư mod $4$."
        },
        {
          id: "h5-4", points: 6, topic: "Tổ hợp",
          question: "Trong hình vuông cạnh $1$ đặt $5$ điểm bất kỳ. Chứng minh có $2$ điểm khoảng cách $\\le \\frac{\\sqrt{2}}{2}$.",
          solution: "Chia hình vuông thành $4$ hình vuông nhỏ cạnh $0{,}5$, áp dụng Dirichlet.",
          techniqueNote: "Nguyên lí Dirichlet hình học."
        }
      ]
    }
  ]
};
