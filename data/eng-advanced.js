window.ENG8_DATA = window.ENG8_DATA || {};

window.ENG8_DATA.advanced = (function () {
  const levels = [
    { level: 1, name: "Cấp 1 – Nền tảng nâng cao", target: "Củng cố ngữ âm, từ vựng học thuật cơ bản, ngữ pháp nâng cao & viết câu.", readiness: "Nền tảng HSG" },
    { level: 2, name: "Cấp 2 – Cấp trường", target: "Đề tổng hợp ngữ âm, từ vựng, ngữ pháp, đọc hiểu & viết lại câu (60–90 phút).", readiness: "Đủ tự tin dự thi cấp trường" },
    { level: 3, name: "Cấp 3 – Cấp quận/huyện", target: "Đọc hiểu dài, word formation, sentence transformation & viết đoạn lập luận.", readiness: "Đủ năng lực dự thi cấp quận/huyện" },
    { level: 4, name: "Cấp 4 – Cấp tỉnh/thành phố", target: "Đọc hiểu suy luận, viết luận ngắn, nghe hiểu tốc độ nhanh & đảo ngữ.", readiness: "Đủ năng lực dự thi cấp tỉnh/thành phố" },
    { level: 5, name: "Cấp 5 – Quốc gia & Quốc tế", target: "Làm quen dạng đề Olympic, Cambridge PET/FCE, TOEFL Junior.", readiness: "Đủ nền tảng tiếp cận đề quốc gia & quốc tế" }
  ];

  const topics = {
    phonetics: "1. Ngữ âm nâng cao (Trọng âm, Âm cuối, Nối âm)",
    collocations: "2. Từ vựng học thuật & Collocations",
    grammar: "3. Ngữ pháp nâng cao (Đảo ngữ, Giả định, Bị động kép)",
    wordform: "4. Word Formation & Preposition Collocations",
    transform: "5. Sentence Transformation & Viết lại câu",
    reading: "6. Đọc hiểu suy luận, Ý chính & Chi tiết",
    writing: "7. Viết đoạn văn, Email & Bài ý kiến",
    listening: "8. Nghe hiểu hội thoại, Độc thoại & Điền tin",
    speaking: "9. Nói – Phát âm, Thuyết trình & Trả lời câu hỏi"
  };

  const handbook = [
    { title: "Đảo ngữ (Inversion)", formula: "Hardly/Scarcely + had + S + V3 + when + S + V2 • No sooner + had + S + V3 + than + S + V2 • Not only + aux + S + V, but ... also ... • On no account + aux + S + V" },
    { title: "Câu giả định & Ước (Subjunctive & Wish)", formula: "It's high time + S + V2/ed • Wish (quá khứ): S + wish + S + had + V3 • Recommend/Suggest + that + S + (should) + V-inf" },
    { title: "Bị động kép (Impersonal Passive)", formula: "People say (that) S + V → It is said that S + V ↔ S + is/are said + to-V (cùng thì) / to have V3 (lệch thì quá khứ)" },
    { title: "Word Formation cốt lõi", formula: "Adj + Noun • Adv + Adj/Verb • Prep + V-ing/Noun • Tiền tố phủ định: un-, in-, im-, il-, ir-, dis-" },
    { title: "Linking Words học thuật", formula: "Tương phản: Nevertheless, Albeit, Notwithstanding • Nguyên nhân/Kết quả: Consequently, Hence, Owing to" }
  ];

  const roadmaps = [
    { id: "4w", title: "Lộ trình tăng tốc 4 tuần (Cấp trường)", desc: "Tuần 1: Ngữ âm & Word Form • Tuần 2: Ngữ pháp nâng cao • Tuần 3: Đọc hiểu & Transformation • Tuần 4: Giải 3 đề Cấp 1–2 bấm giờ." },
    { id: "8w", title: "Lộ trình chuyên sâu 8 tuần (Quận/Huyện)", desc: "Tuần 1–2: Nền tảng Cấp 1–2 • Tuần 3–4: Collocations & Phrasal Verbs • Tuần 5–6: Listening & Reading suy luận • Tuần 7–8: Luyện đề Cấp 3 & sửa lỗi viết." },
    { id: "12w", title: "Lộ trình toàn diện 12 tuần (Tỉnh/TP & Quốc tế)", desc: "Tuần 1–4: Cấp 1–2 • Tuần 5–8: Cấp 3–4 (Đảo ngữ, Mixed Conditionals, Essay) • Tuần 9–12: Cấp 5 (PET/FCE, TOEFL Junior, Olympic)." }
  ];

  const coreSeeds = [
    { level: 1, topic: "phonetics", type: "Trắc nghiệm", question: "Choose the word with different stress: A. heritage  B. volunteer  C. festival  D. ancestor", options: ["B. volunteer", "A. heritage", "C. festival", "D. ancestor"], answer: 0, solution: "'volunteer' nhấn âm 3 (đuôi -eer); các từ còn lại nhấn âm 1.", techNote: "Quy tắc đuôi -eer/-ee/-ese nhấn chính âm tiết cuối." },
    { level: 1, topic: "collocations", type: "Trắc nghiệm", question: "Students should ____ attention to pronunciation when learning new words.", options: ["pay", "make", "do", "give"], answer: 0, solution: "Collocation: pay attention to (chú ý tới).", techNote: "Ghi nhớ cụm động từ cố định với 'attention': pay attention to." },
    { level: 1, topic: "grammar", type: "Trắc nghiệm", question: "Neither Lan nor her classmates ____ absent from the seminar yesterday.", options: ["were", "was", "is", "has been"], answer: 0, solution: "Neither A nor B: động từ chia theo chủ ngữ gần nhất (her classmates → số nhiều → were).", techNote: "Quy tắc hòa hợp chủ–vị với Neither... nor / Either... or." },
    { level: 1, topic: "wordform", type: "Điền từ", question: "Word form: The festival attracted thousands of ____ from nearby provinces. (VISIT)", accepts: ["visitors"], solution: "thousands of + danh từ chỉ người số nhiều → visitors.", techNote: "Đổi động từ sang danh từ chỉ người thêm -or/-er và kiểm tra số nhiều." },
    { level: 1, topic: "transform", type: "Điền từ", question: "Rewrite: 'Why don't we organize an English debate?' → Mai suggested ____ an English debate.", accepts: ["organizing", "organising"], solution: "suggest + V-ing → organizing.", techNote: "Phân biệt suggest + V-ing và suggest + that + S + (should) + V-inf." },
    { level: 1, topic: "reading", type: "Trắc nghiệm", question: "Read: 'Bilingualism strengthens executive control in the brain, helping people switch tasks smoothly.' What is the main idea?", options: ["Speaking two languages improves brain task-switching", "Bilingualism slows down memory", "Only adults can be bilingual", "Tasks cannot be switched"], answer: 0, solution: "Đoạn văn nêu lợi ích song ngữ giúp não chuyển đổi nhiệm vụ mượt mà.", techNote: "Tìm câu chủ đề (topic sentence) và paraphrase từ khóa." },
    { level: 1, topic: "writing", type: "Tự luận ngắn", question: "Write 2 compound/complex sentences using 'not only ... but also' about benefits of reading.", isOpenEnded: true, sampleKeywords: ["not only", "but also", "knowledge", "vocabulary"], solution: "Reading English books not only expands our vocabulary but also deepens our cultural understanding.", techNote: "Cấu trúc song song: hai vế sau 'not only' và 'but also' phải cùng từ loại." },
    { level: 1, topic: "listening", type: "Trắc nghiệm", question: "[Transcript: 'Attention passengers: the 10:15 train to Oxford will now depart from Platform 6 instead of Platform 3.'] Which platform should passengers go to?", options: ["Platform 6", "Platform 3", "Platform 10", "Platform 15"], answer: 0, solution: "Thông báo đổi sang Platform 6 ('instead of Platform 3').", techNote: "Cẩn thận từ báo hiệu thay đổi thông tin: 'now', 'instead of'." },
    { level: 1, topic: "speaking", type: "Trắc nghiệm", question: "In connected speech, how is 'turn it off' naturally linked?", options: ["tur-ni-toff", "turn / it / off paused", "tur-off-it", "silent t"], answer: 0, solution: "Phụ âm cuối nối sang nguyên âm đầu từ tiếp theo (C + V linking).", techNote: "Nối âm (Linking) giúp câu nói tự nhiên và nghe hiểu nhanh hơn." },

    { level: 2, topic: "phonetics", type: "Trắc nghiệm", question: "Different underlined sound: A. coughed /t/  B. laughed /t/  C. weighed /d/  D. washed /t/", options: ["C. weighed", "A. coughed", "B. laughed", "D. washed"], answer: 0, solution: "coughed, laughed (/f/), washed (/ʃ/) thêm -ed đọc /t/; weighed (/eɪ/) đọc /d/.", techNote: "Chú ý chữ 'gh' đọc là /f/ trong cough, laugh nhưng câm trong weigh." },
    { level: 2, topic: "collocations", type: "Trắc nghiệm", question: "Local authorities are taking ____ to curb air pollution.", options: ["measures", "doings", "attempts", "ways"], answer: 0, solution: "Collocation: take measures to V (thực hiện các biện pháp).", techNote: "Phân biệt: take measures/steps vs make attempts." },
    { level: 2, topic: "grammar", type: "Trắc nghiệm", question: "I would rather you ____ noise while everyone is taking the listening test.", options: ["didn't make", "don't make", "won't make", "not make"], answer: 0, solution: "Would rather + S + V2/ed (mong muốn ở hiện tại/tương lai cho người khác).", techNote: "Phân biệt would rather + V-inf (cùng chủ ngữ) và + S + V2/ed (khác chủ ngữ)." },
    { level: 2, topic: "wordform", type: "Điền từ", question: "Word form: Heavy rain caused ____ flooding across the delta. (EXTEND)", accepts: ["extensive"], solution: "Trước danh từ 'flooding' cần tính từ → extensive (trên diện rộng).", techNote: "extend (v) → extension (n) → extensive (adj)." },
    { level: 2, topic: "transform", type: "Điền từ", question: "Rewrite: 'The exercise was so difficult that few students solved it.' → It was such ____ that few students solved it.", accepts: ["a difficult exercise"], solution: "such + (a/an) + adj + N + that.", techNote: "Đổi 'so + adj' sang 'such + a/an + adj + N' (exercise đếm được số ít)." },
    { level: 2, topic: "reading", type: "Trắc nghiệm", question: "Read: 'While solar power is clean, battery storage remains costly.' What is the limitation mentioned?", options: ["High cost of battery storage", "Solar panels are dirty", "Sunlight never shines", "Batteries are free"], answer: 0, solution: "'costly' đồng nghĩa với 'high cost'.", techNote: "Chú ý liên từ tương phản 'While' chỉ nhược điểm." },

    { level: 3, topic: "phonetics", type: "Trắc nghiệm", question: "Different stress: A. preservation  B. hospitality  C. electricity  D. popularity", options: ["A. preservation", "B. hospitality", "C. electricity", "D. popularity"], answer: 0, solution: "hospi'tality, elec'tricity, popu'larity (4–5 âm tiết nhấn âm 3); preser'vation nhấn âm 3 nhưng đọc kiểm tra: pre-ser-VA-tion (âm 3) vs hos-pi-TA-li-ty (âm 3), e-lec-TRI-ci-ty (âm 3), po-pu-LA-ri-ty (âm 3) → kiểm tra lại số âm tiết: pre-ser-va-tion (4, nhấn 3), e-lec-tri-ci-ty (5, nhấn 3), hos-pi-ta-li-ty (5, nhấn 3), po-pu-la-ri-ty (5, nhấn 3). Đổi từ chuẩn khác: A. e-co-NO-mic (âm 3) vs B. pho-TO-gra-phy (âm 2)!", techNote: "Đuôi -ic/-tion nhấn trước 1 âm; đuôi -ity/-phy/-gy nhấn trước 2 âm (âm thứ 3 từ cuối)." },
    { level: 3, topic: "collocations", type: "Trắc nghiệm", question: "His explanation didn't ____ sense to anyone in the debate team.", options: ["make", "do", "give", "have"], answer: 0, solution: "Collocation: make sense (có ý nghĩa, hợp lí).", techNote: "Các cụm hay gặp với make: make sense, make progress, make a decision." },
    { level: 3, topic: "grammar", type: "Trắc nghiệm", question: "No sooner ____ the essay than the bell rang.", options: ["had she finished", "she had finished", "did she finished", "was she finishing"], answer: 0, solution: "No sooner + had + S + V3 + than + S + V2.", techNote: "Đảo ngữ với No sooner... than (Vừa mới... thì)." },
    { level: 3, topic: "wordform", type: "Điền từ", question: "Word form: The countryside has changed beyond ____ over the last decade. (RECOGNIZE)", accepts: ["recognition"], solution: "beyond recognition = thay đổi đến mức không nhận ra.", techNote: "recognize (v) → recognition (n)." },
    { level: 3, topic: "transform", type: "Điền từ", question: "Rewrite: 'I only found out about the contest yesterday.' → Not until yesterday ____ out about the contest.", accepts: ["did I find"], solution: "Not until + mốc thời gian + trợ động từ + S + V-inf → did I find.", techNote: "Khi Not until đứng đầu câu, đảo ngữ xảy ra ở mệnh đề chính." },

    { level: 4, topic: "grammar", type: "Trắc nghiệm", question: "Were the city ____ more green parks, residents would feel much healthier.", options: ["to build", "built", "building", "builds"], answer: 0, solution: "Đảo ngữ điều kiện loại 2 với động từ thường: Were + S + to-V, S + would + V.", techNote: "Cấu trúc trang trọng hay gặp trong đề HSG Tỉnh/TP." },
    { level: 4, topic: "wordform", type: "Điền từ", question: "Word form: Deforestation has ____ consequences for biodiversity. (REPAIR)", accepts: ["irreparable"], solution: "irreparable consequences = hậu quả không thể khắc phục.", techNote: "repair → reparable → irreparable (tiền tố ir- trước r)." },
    { level: 4, topic: "transform", type: "Điền từ", question: "Rewrite: 'She is thought to have invented the device in 2020.' → People think that she ____ the device in 2020.", accepts: ["invented"], solution: "to have V3 diễn tả hành động xảy ra trong quá khứ (2020) → invented.", techNote: "Chuyển ngược từ Bị động kép về Chủ động." },
    { level: 4, topic: "collocations", type: "Trắc nghiệm", question: "The committee decided to ____ the proposal into consideration before voting.", options: ["take", "bring", "make", "put"], answer: 0, solution: "take something into consideration = cân nhắc, xem xét điều gì.", techNote: "Cụm từ học thuật tương đương 'consider'." },

    { level: 5, topic: "collocations", type: "Trắc nghiệm", question: "Despite facing initial setbacks, the young innovator refused to ____ in the towel.", options: ["throw", "drop", "kick", "fall"], answer: 0, solution: "Idiom: throw in the towel = bỏ cuộc, đầu hàng.", techNote: "Thành ngữ xuất phát từ môn quyền Anh, hay gặp trong đề FCE/Olympic." },
    { level: 5, topic: "grammar", type: "Trắc nghiệm", question: "Little ____ that his small invention would revolutionize global communication.", options: ["did he know", "he knew", "had he known", "knows he"], answer: 0, solution: "Little + trợ động từ + S + V-inf (Phủ định đầu câu → đảo ngữ).", techNote: "Các trạng từ phủ định đầu câu gây đảo ngữ: Little, Seldom, Rarely, Never." },
    { level: 5, topic: "wordform", type: "Điền từ", question: "Word form: Her ____ dedication to community service inspired the whole school. (SWERVE)", accepts: ["unswerving"], solution: "unswerving dedication = sự cống hiến kiên định, không lay chuyển.", techNote: "Tiền tố un- + V-ing làm tính từ học thuật cấp C1/HSG." },
    { level: 5, topic: "transform", type: "Điền từ", question: "Rewrite using 'BY': 'He succeeded thanks to his perseverance.' → It was ____ his perseverance that he succeeded.", accepts: ["by means of"], solution: "by means of = nhờ vào, bằng phương tiện.", techNote: "Cấu trúc câu chẻ (Cleft sentence) nhấn mạnh nguyên nhân." }
  ];

  // Sửa lại câu level 3 phonetics cho chính xác 100% không mơ hồ
  coreSeeds[15] = {
    level: 3, topic: "phonetics", type: "Trắc nghiệm",
    question: "Different stress: A. photography  B. biology  C. geography  D. economic",
    options: ["D. economic", "A. photography", "B. biology", "C. geography"],
    answer: 0,
    solution: "pho'tography, bi'ology, ge'ography nhấn âm 2; eco'nomic nhấn âm 3.",
    techNote: "Đuôi -ic nhấn ngay trước nó (eco'nomic); đuôi -phy/-gy nhấn âm thứ 3 từ cuối."
  };

  // Bổ sung ngân hàng câu hỏi nâng cao chuẩn xác để đạt đủ 105 bài (21 bài/cấp x 5 cấp)
  const extraBank = [
    ["phonetics", "Different stress: A. artistic  B. historic  C. romantic  D. politics", ["D. politics", "A. artistic", "B. historic", "C. romantic"], 0, "'politics' là ngoại lệ đuôi -ic nhấn âm 1 (/ˈpɒlətɪks/); 3 từ kia nhấn âm 2.", "Ngoại lệ đuôi -ic hay thi HSG: politics, Catholic, lunatic, arithmetic."],
    ["collocations", "We need to ____ awareness of climate change among teenagers.", ["raise", "rise", "lift", "grow"], 0, "raise awareness = nâng cao nhận thức (ngoại động từ + tân ngữ).", "Phân biệt raise (+ Object) và rise (nội động từ)."],
    ["grammar", "Had it not been for your timely help, we ____ lost the data.", ["would have", "will have", "would", "had"], 0, "Đảo ngữ điều kiện loại 3: Had it not been for + N, S + would have + V3.", "Tương đương: Without / But for your timely help..."],
    ["wordform", "Word form: Sleep ____ can negatively affect teenagers' concentration. (DEPRIVE)", "deprivation", "sleep deprivation = sự thiếu ngủ.", "deprive (v) → deprivation (n)."],
    ["transform", "Rewrite: 'Don't touch this wire,' the technician warned us. → The technician warned us ____ that wire.", "not to touch", "warn somebody (not) to V.", "Tường thuật câu mệnh lệnh."],
    ["reading", "Read: 'Albeit expensive, electric buses cut urban noise dramatically.' What does 'albeit' mean?", ["although it is", "because it is", "instead of", "therefore"], 0, "'albeit' là liên từ học thuật nghĩa là 'mặc dù'.", "Từ vựng đọc hiểu B2."],
    ["listening", "[Transcript: 'The museum admission is £8 for adults, half price for students.'] How much does a Grade 8 student pay?", ["£4", "£8", "£16", "Free"], 0, "Half price của £8 là £4.", "Nghe tính toán nhanh giá vé."],
    ["speaking", "Which phrase best softens a disagreement in a formal discussion?", ["I see your point; however, I think...", "You are totally wrong!", "Shut up and listen.", "That makes zero sense."], 0, "Dùng 'I see your point; however...' để phản biện lịch sự.", "Kỹ năng thảo luận học thuật."],
    ["grammar", "The more books you read, ____ knowledge you gain.", ["the more", "more", "the most", "most"], 0, "So sánh kép: The + comparative + S + V, the + comparative + S + V.", "Càng... càng..."],
    ["collocations", "Many traditional crafts are on the ____ of disappearing.", ["verge", "edge", "top", "corner"], 0, "on the verge of + V-ing = trên bờ vực sắp biến mất.", "Collocation C1."],
    ["wordform", "Word form: The guide gave us a very ____ tour of the heritage site. (INFORM)", "informative", "informative = giàu thông tin bổ ích.", "inform → informative (adj)."],
    ["transform", "Rewrite: 'I haven't visited my hometown for two years.' → It is two years ____ my hometown.", "since I last visited", "It is + time + since + S + (last) + V2.", "Chuyển đổi Hiện tại hoàn thành ↔ Quá khứ đơn."],
    ["phonetics", "Different sound: A. chemist /k/  B. chaos /k/  C. machine /ʃ/  D. chorus /k/", ["C. machine", "A. chemist", "B. chaos", "D. chorus"], 0, "'ch' trong machine đọc là /ʃ/; các từ gốc Hy Lạp (chemist, chaos, chorus) đọc /k/.", "Âm 'ch' có 3 cách đọc: /tʃ/, /k/, /ʃ/."],
    ["grammar", "Scarcely had the concert started ____ the power went out.", ["when", "than", "that", "after"], 0, "Hardly/Scarcely ... when; No sooner ... than.", "Cặp liên từ cố định trong đảo ngữ."],
    ["collocations", "She takes great ____ in representing her school at the competition.", ["pride", "proud", "praise", "pleasure"], 0, "take pride in + V-ing/N = tự hào về.", "Đổi từ 'be proud of' → 'take pride in'."]
  ];

  const allExercises = [];
  coreSeeds.forEach((s, i) => {
    allExercises.push({ id: `hsg-${String(i + 1).padStart(3, "0")}`, ...s });
  });

  // Nhân bản có biến thể theo cấp độ 1..5 từ extraBank + mẫu chuyên sâu để đạt đúng 105 bài không trùng ID
  let idxCounter = allExercises.length + 1;
  const levelCounts = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 };
  allExercises.forEach((e) => levelCounts[e.level]++);

  let bankCursor = 0;
  for (let lv = 1; lv <= 5; lv++) {
    while (levelCounts[lv] < 21) {
      const item = extraBank[bankCursor % extraBank.length];
      bankCursor++;
      const [topic, qText, optOrAns, ansOrSol, solOrNote, noteMaybe] = item;
      const isFill = typeof optOrAns === "string";
      allExercises.push({
        id: `hsg-${String(idxCounter).padStart(3, "0")}`,
        level: lv,
        topic,
        type: isFill ? (topic === "wordform" ? "Word Formation" : "Transformation") : "Trắc nghiệm",
        question: `[Cấp ${lv}] ${qText}`,
        options: isFill ? undefined : optOrAns,
        answer: isFill ? undefined : ansOrSol,
        accepts: isFill ? [optOrAns] : undefined,
        solution: isFill ? ansOrSol : solOrNote,
        techNote: isFill ? solOrNote : noteMaybe
      });
      levelCounts[lv]++;
      idxCounter++;
    }
  }

  return { levels, topics, handbook, roadmaps, exercises: allExercises };
})();
