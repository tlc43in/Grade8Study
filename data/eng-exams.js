window.ENG8_DATA = window.ENG8_DATA || {};

window.ENG8_DATA.exams = {
  coreExams: [
    {
      id: "eng-15p",
      title: "Kiểm tra 15 phút – Phonetics, Vocabulary & Grammar (Unit 1–2)",
      mode: "15p",
      durationMin: 15,
      level: "Cơ bản",
      description: "Đề kiểm tra nhanh 15 phút gồm ngữ âm, từ vựng nông thôn/phong tục và so sánh trạng từ.",
      questions: [
        {
          id: "e15-1", type: "mcq", topicKey: "vocab-phonetics", points: 2,
          question: "Choose the word with a different stress pattern: A. peaceful  B. harvest  C. enjoy  D. custom",
          options: ["C. enjoy", "A. peaceful", "B. harvest", "D. custom"],
          answer: 0,
          solution: "'enjoy' là động từ 2 âm tiết nhấn âm 2; các từ còn lại nhấn âm 1."
        },
        {
          id: "e15-2", type: "mcq", topicKey: "vocab-phonetics", points: 2,
          question: "People in rural areas often work ____ during the harvest season.",
          options: ["harder", "more hardly", "hardliest", "hardest than"],
          answer: 0,
          solution: "So sánh hơn của trạng từ ngắn 'hard' là 'harder'."
        },
        {
          id: "e15-3", type: "mcq", topicKey: "vocab-phonetics", points: 2,
          question: "Do you fancy ____ kites with us in the paddy field this afternoon?",
          options: ["flying", "to fly", "fly", "flew"],
          answer: 0,
          solution: "Sau động từ 'fancy' dùng V-ing → flying."
        },
        {
          id: "e15-4", type: "fill", topicKey: "vocab-phonetics", points: 2,
          question: "Fill in the blank: The Tay people in northern Viet Nam often live in ____ houses (nhà sàn).",
          accepts: ["stilt"],
          solution: "stilt houses = nhà sàn."
        },
        {
          id: "e15-5", type: "fill", topicKey: "vocab-phonetics", points: 2,
          question: "Word form: Tet is a special occasion for family ____. (GATHER)",
          accepts: ["gatherings", "gathering"],
          solution: "gather → gatherings (cuộc sum họp)."
        }
      ]
    },
    {
      id: "eng-45p",
      title: "Kiểm tra 45 phút – Environment, Technology & Listening/Reading",
      mode: "45p",
      durationMin: 45,
      level: "Trung bình – Khá",
      description: "Đề kiểm tra 1 tiết gồm Nghe hiểu (có transcript), Ngữ pháp (Thì, Bị động, Điều kiện), Đọc hiểu và Viết.",
      questions: [
        {
          id: "e45-1", type: "mcq", topicKey: "skills-exam", points: 1.5,
          question: "[Listening – Audio/Transcript: 'Hi Mai, our Eco-Club clean-up starts at 7:30 a.m. this Saturday at Hoan Kiem Lake. Bring reusable gloves!'] What time does the clean-up start?",
          transcript: "Hi Mai, our Eco-Club clean-up starts at 7:30 a.m. this Saturday at Hoan Kiem Lake. Bring reusable gloves!",
          options: ["7:30 a.m.", "8:30 a.m.", "7:00 p.m.", "9:15 a.m."],
          answer: 0,
          solution: "Transcript nêu rõ: 'starts at 7:30 a.m.'."
        },
        {
          id: "e45-2", type: "mcq", topicKey: "grammar-core", points: 1.5,
          question: "We ____ dinner when the tornado suddenly hit the town.",
          options: ["were having", "had", "are having", "have"],
          answer: 0,
          solution: "Hành động đang diễn ra (were having) thì hành động khác xen vào (hit)."
        },
        {
          id: "e45-3", type: "mcq", topicKey: "grammar-core", points: 1.5,
          question: "If we ____ plastic waste, marine animals will be safer.",
          options: ["reduce", "reduced", "will reduce", "reducing"],
          answer: 0,
          solution: "Câu điều kiện loại 1: If + Hiện tại đơn (reduce), S + will + V."
        },
        {
          id: "e45-4", type: "mcq", topicKey: "grammar-core", points: 1.5,
          question: "Millions of messages ____ via smartphones every minute.",
          options: ["are sent", "sent", "are sending", "was sent"],
          answer: 0,
          solution: "Bị động Hiện tại đơn với chủ ngữ số nhiều: are sent."
        },
        {
          id: "e45-5", type: "fill", topicKey: "grammar-core", points: 2,
          question: "Rewrite: 'I will call you tomorrow,' Tom said. → Tom said he ____ call me the next day.",
          accepts: ["would"],
          solution: "Câu tường thuật lùi thì 'will' → 'would'."
        },
        {
          id: "e45-6", type: "essay", topicKey: "grammar-core", points: 2,
          question: "Write a short paragraph (4–5 sentences) about 2 practical ways teenagers can protect the environment.",
          rubric: [
            "Nêu được ít nhất 2 giải pháp cụ thể (e.g. reduce plastic, recycle, save energy, plant trees).",
            "Sử dụng đúng từ nối (First, Moreover, Finally) và ngữ pháp (should/can)."
          ],
          solution: "Sample: Teenagers can protect the environment in simple ways. First, we should use reusable bottles and cloth bags instead of plastic ones. Moreover, turning off unused lights and planting more trees at school helps save energy and clean the air."
        }
      ]
    },
    {
      id: "eng-chuong",
      title: "Đề ôn tập Chương 3 & 4 – Relative Clauses, Culture & Exam Skills",
      mode: "chapter",
      durationMin: 45,
      level: "Khá",
      description: "Tổng ôn Mệnh đề quan hệ, Động từ khuyết thiếu, Văn hóa các nước nói tiếng Anh và Viết lại câu.",
      questions: [
        {
          id: "ec-1", type: "mcq", topicKey: "skills-culture", points: 2,
          question: "The student ____ won the English speaking contest comes from Class 8A.",
          options: ["who", "which", "whose", "where"],
          answer: 0,
          solution: "Thay thế cho danh từ chỉ người làm chủ ngữ → 'who'."
        },
        {
          id: "ec-2", type: "mcq", topicKey: "skills-culture", points: 2,
          question: "The iconic Sydney Opera House is a famous landmark in ____.",
          options: ["Australia", "Canada", "New Zealand", "Scotland"],
          answer: 0,
          solution: "Nhà hát Con Sò (Sydney Opera House) là biểu tượng nổi tiếng của Australia."
        },
        {
          id: "ec-3", type: "mcq", topicKey: "skills-exam", points: 2,
          question: "Reading skill: 'Scanning' is best used when you want to ____.",
          options: ["find specific numbers, dates, or names quickly", "understand the whole story slowly", "translate every word", "memorize spelling"],
          answer: 0,
          solution: "Scanning dùng để tìm chi tiết cụ thể như số liệu, ngày tháng, tên riêng."
        },
        {
          id: "ec-4", type: "fill", topicKey: "skills-exam", points: 2,
          question: "Rewrite: 'Although it rained heavily, we went to school on time.' → Despite the heavy ____, we went to school on time.",
          accepts: ["rain"],
          solution: "Despite + Noun phrase → Despite the heavy rain."
        },
        {
          id: "ec-5", type: "essay", topicKey: "skills-culture", points: 2,
          question: "Write a short email (4 sentences) to an English-speaking friend recommending one interesting place in Viet Nam.",
          rubric: [
            "Đủ bố cục email ngắn (Lời chào, giới thiệu địa điểm, lí do hấp dẫn, lời kết).",
            "Dùng đúng thì và từ vựng miêu tả (famous, peaceful, delicious food)."
          ],
          solution: "Sample: Dear Emma, I'd love to recommend Hoi An Ancient Town in Viet Nam. It is famous for colourful lanterns, peaceful streets, and delicious local dishes. You will definitely enjoy taking boat rides on the Hoai River. Best wishes, Linh."
        }
      ]
    },
    {
      id: "eng-final",
      title: "Đề Thi Tổng Hợp Hết Môn Tiếng Anh Lớp 8",
      mode: "final",
      durationMin: 45,
      level: "Tổng hợp",
      description: "Đề thi cuối năm bao phủ Ngữ âm, Từ vựng, Ngữ pháp, Nghe hiểu, Đọc hiểu và Viết.",
      questions: [
        {
          id: "ef-1", type: "mcq", topicKey: "vocab-phonetics", points: 1,
          question: "Choose the word with a different stress pattern: A. national  B. physical  C. volunteer  D. tropical",
          options: ["C. volunteer", "A. national", "B. physical", "D. tropical"],
          answer: 0,
          solution: "'volunteer' nhấn âm 3; 'national, physical, tropical' nhấn âm 1."
        },
        {
          id: "ef-2", type: "mcq", topicKey: "grammar-core", points: 1,
          question: "If I ____ a million dollars, I would build a free library in my hometown.",
          options: ["had", "have", "will have", "having"],
          answer: 0,
          solution: "Điều kiện loại 2: If + V2/ed (had), S + would + V."
        },
        {
          id: "ef-3", type: "mcq", topicKey: "skills-culture", points: 1,
          question: "Ha Long Bay, ____ is a UNESCO World Heritage Site, attracts millions of visitors.",
          options: ["which", "that", "who", "whose"],
          answer: 0,
          solution: "Sau dấu phẩy chỉ vật/địa danh dùng 'which', không dùng 'that'."
        },
        {
          id: "ef-4", type: "mcq", topicKey: "skills-exam", points: 1,
          question: "[Listening Script: 'Flight VN240 to Singapore is delayed by 30 minutes due to heavy rain.'] Why is the flight delayed?",
          transcript: "Flight VN240 to Singapore is delayed by 30 minutes due to heavy rain.",
          options: ["Because of heavy rain", "Because of a technical fault", "Because it arrived early", "Because of snow"],
          answer: 0,
          solution: "Transcript nêu 'due to heavy rain'."
        },
        {
          id: "ef-5", type: "mcq", topicKey: "grammar-core", points: 1,
          question: "A new bridge ____ across the river next year.",
          options: ["will be built", "built", "was built", "is building"],
          answer: 0,
          solution: "'next year' + bị động → will be built."
        },
        {
          id: "ef-6", type: "mcq", topicKey: "skills-exam", points: 1,
          question: "Word form: She speaks English very ____ after living in London for two years. (FLUENT)",
          options: ["fluently", "fluent", "fluency", "influent"],
          answer: 0,
          solution: "Bổ nghĩa cho động từ 'speaks' dùng trạng từ 'fluently'."
        },
        {
          id: "ef-7", type: "fill", topicKey: "skills-exam", points: 2,
          question: "Rewrite: 'Lan started playing the piano 3 years ago.' → Lan has played the piano ____ 3 years.",
          accepts: ["for"],
          solution: "Khoảng thời gian '3 years' đi với giới từ 'for'."
        },
        {
          id: "ef-8", type: "essay", topicKey: "skills-exam", points: 2,
          question: "Write 4–5 sentences sharing your opinion on the benefits of learning English.",
          rubric: [
            "Nêu rõ quan điểm cá nhân (In my opinion...).",
            "Có ít nhất 2 lí do hợp lí và câu kết."
          ],
          solution: "Sample: In my opinion, learning English brings huge benefits to students. It allows us to read international books and communicate with people worldwide. Furthermore, English will help us get better jobs in the future."
        }
      ]
    }
  ],

  hsgExams: [
    {
      id: "hsg-lv1",
      level: 1,
      title: "Đề HSG Cấp 1 – Nền tảng nâng cao (Phonetics & Advanced Grammar)",
      durationMin: 45,
      matrix: "Ngữ âm (2đ) • Từ vựng/Collocations (3đ) • Ngữ pháp (3đ) • Viết câu (2đ)",
      questions: [
        {
          id: "hl1-1", type: "mcq", points: 2,
          question: "Choose the word with DIFFERENT stress: A. photography  B. biology  C. geography  D. engineer",
          options: ["D. engineer", "A. photography", "B. biology", "C. geography"],
          answer: 0,
          solution: "'engineer' nhấn âm 3 (/ˌendʒɪˈnɪə(r)/); các từ đuôi -phy/-gy nhấn âm 2 (âm thứ 3 từ cuối lên)."
        },
        {
          id: "hl1-2", type: "mcq", points: 2,
          question: "We should ____ an effort to preserve traditional crafts in our province.",
          options: ["make", "do", "take", "give"],
          answer: 0,
          solution: "Collocation chuẩn: make an effort (nỗ lực)."
        },
        {
          id: "hl1-3", type: "mcq", points: 2,
          question: "Hardly ____ the station when the train left.",
          options: ["had we reached", "we had reached", "did we reached", "we reached"],
          answer: 0,
          solution: "Đảo ngữ với 'Hardly + had + S + V3 + when + S + V2'."
        },
        {
          id: "hl1-4", type: "fill", points: 2,
          question: "Word form: Many species are in danger of ____ due to habitat loss. (EXTINCT)",
          accepts: ["extinction"],
          solution: "in danger of + Noun → extinction (sự tuyệt chủng)."
        },
        {
          id: "hl1-5", type: "fill", points: 2,
          question: "Rewrite: 'I regret not studying harder for the exam.' → I wish I ____ harder for the exam.",
          accepts: ["had studied"],
          solution: "Ước trái với quá khứ: Wish + S + had + V3 → had studied."
        }
      ]
    },
    {
      id: "hsg-lv2",
      level: 2,
      title: "Đề HSG Cấp 2 – Mô phỏng Thi Học Sinh Giỏi Cấp Trường",
      durationMin: 60,
      matrix: "Ngữ âm (2đ) • Word Form (2đ) • Ngữ pháp & Đọc hiểu (4đ) • Transformation (2đ)",
      questions: [
        {
          id: "hl2-1", type: "mcq", points: 2,
          question: "Which underlined '-ed' is pronounced /ɪd/? A. watched  B. played  C. celebrated  D. washed",
          options: ["C. celebrated", "A. watched", "B. played", "D. washed"],
          answer: 0,
          solution: "Động từ kết thúc bằng âm /t/ hoặc /d/ (celebrate) thêm -ed đọc là /ɪd/."
        },
        {
          id: "hl2-2", type: "fill", points: 2,
          question: "Word form: It is ____ to drive at high speed in a crowded street. (RESPONSIBLE)",
          accepts: ["irresponsible"],
          solution: "Mang nghĩa phủ định 'vô trách nhiệm' → irresponsible."
        },
        {
          id: "hl2-3", type: "mcq", points: 2,
          question: "It is high time the government ____ stricter laws against illegal logging.",
          options: ["passed", "passes", "will pass", "has passed"],
          answer: 0,
          solution: "Cấu trúc giả định: It's (high) time + S + V2/ed (quá khứ giả định)."
        },
        {
          id: "hl2-4", type: "mcq", points: 2,
          question: "Reading inference: 'Although online dictionaries are instant, learners who copy definitions blindly often misuse words in real contexts.' What does the author imply?",
          options: [
            "Learners need to understand how words are used in context, not just their literal meanings",
            "Online dictionaries are completely useless",
            "Paper dictionaries have no definitions",
            "Copying definitions guarantees fluency"
          ],
          answer: 0,
          solution: "Tác giả nhấn mạnh việc hiểu ngữ cảnh sử dụng từ thay vì chép nghĩa máy móc."
        },
        {
          id: "hl2-5", type: "fill", points: 2,
          question: "Rewrite: 'People say that Quang Trung was a brilliant military strategist.' → Quang Trung is said to ____ a brilliant military strategist.",
          accepts: ["have been"],
          solution: "Bị động kép lệch thì (is said ở hiện tại, was ở quá khứ) → to have been."
        }
      ]
    },
    {
      id: "hsg-lv3",
      level: 3,
      title: "Đề HSG Cấp 3 – Mô phỏng Thi Học Sinh Giỏi Cấp Quận/Huyện",
      durationMin: 90,
      matrix: "Collocations (2đ) • Word Form (2đ) • Đọc hiểu suy luận (2đ) • Transformation (2đ) • Viết luận (2đ)",
      questions: [
        {
          id: "hl3-1", type: "mcq", points: 2,
          question: "The new policy has ____ a positive effect on reducing plastic waste in urban schools.",
          options: ["had", "made", "done", "taken"],
          answer: 0,
          solution: "Collocation: have an effect / impact on something."
        },
        {
          id: "hl3-2", type: "fill", points: 2,
          question: "Word form: The rapid ____ of AI is transforming modern education. (DEVELOP)",
          accepts: ["development"],
          solution: "Sau tính từ 'rapid' cần danh từ: development."
        },
        {
          id: "hl3-3", type: "mcq", points: 2,
          question: "Not only ____ fluent in English, but she also won the national debate medal.",
          options: ["is she", "she is", "was she been", "does she"],
          answer: 0,
          solution: "Đảo ngữ 'Not only + trợ động từ/be + S + ..., but ... also ...' → is she."
        },
        {
          id: "hl3-4", type: "fill", points: 2,
          question: "Rewrite: 'I have never read such a fascinating novel before.' → This is the most fascinating novel I ____.",
          accepts: ["have ever read"],
          solution: "Cấu trúc: This is the + so sánh nhất + S + have/has ever + V3."
        },
        {
          id: "hl3-5", type: "essay", points: 2,
          question: "Write an argumentative paragraph (60–80 words): Should Grade 8 students use AI tools for homework?",
          rubric: [
            "Nêu rõ lập trường (cân bằng hoặc đồng ý có điều kiện).",
            "Dùng từ vựng học thuật (beneficial, over-reliance, critical thinking, responsible).",
            "Không sai cấu trúc câu phức."
          ],
          solution: "Sample: AI tools can be highly beneficial for Grade 8 students if used responsibly. On the one hand, they explain difficult grammar rules and offer instant feedback. However, over-reliance on AI may weaken students' critical thinking and creativity. Therefore, learners should treat AI as a supportive tutor rather than a shortcut to copy answers."
        }
      ]
    },
    {
      id: "hsg-lv4",
      level: 4,
      title: "Đề HSG Cấp 4 – Mô phỏng Thi Học Sinh Giỏi Cấp Tỉnh/Thành phố",
      durationMin: 90,
      matrix: "Listening nhanh (2đ) • Ngữ pháp đảo ngữ/giả định (2đ) • Reading suy luận (2đ) • Transformation (2đ) • Essay (2đ)",
      questions: [
        {
          id: "hl4-1", type: "mcq", points: 2,
          question: "[Listening Script (Fast): 'Despite initial funding cuts, the coastal mangrove restoration project exceeded its target by 15%, planting over 20,000 trees.'] How did the project perform?",
          transcript: "Despite initial funding cuts, the coastal mangrove restoration project exceeded its target by 15%, planting over 20,000 trees.",
          options: ["It surpassed its goal by 15%", "It failed due to funding cuts", "It planted fewer than 2,000 trees", "It was cancelled"],
          answer: 0,
          solution: "'exceeded its target by 15%' = 'surpassed its goal by 15%'."
        },
        {
          id: "hl4-2", type: "mcq", points: 2,
          question: "Had you taken my advice earlier, you ____ in such trouble now.",
          options: ["wouldn't be", "wouldn't have been", "won't be", "aren't"],
          answer: 0,
          solution: "Câu điều kiện hỗn hợp (đảo ngữ loại 3 ở vế If + kết quả hiện tại 'now' → wouldn't be)."
        },
        {
          id: "hl4-3", type: "fill", points: 2,
          question: "Word form: Without timely intervention, the flood damage could have been ____. (CATASTROPHE)",
          accepts: ["catastrophic"],
          solution: "Sau 'been' cần tính từ → catastrophic (thảm khốc)."
        },
        {
          id: "hl4-4", type: "fill", points: 2,
          question: "Rewrite: 'He didn't realize his mistake until he submitted the paper.' → Not until he submitted the paper ____ his mistake.",
          accepts: ["did he realize"],
          solution: "Đảo ngữ 'Not until + mệnh đề + did + S + V-inf' → did he realize."
        },
        {
          id: "hl4-5", type: "essay", points: 2,
          question: "Write a short essay (80–100 words) discussing how cultural heritage can be preserved in the digital age.",
          rubric: [
            "Mở bài rõ ràng, thân bài 2 luận điểm (digital archiving / VR museums + youth engagement), kết bài súc tích.",
            "Dùng ít nhất 2 cấu trúc nâng cao (Not only... but also, Passive, Relative clause)."
          ],
          solution: "Sample: Preserving cultural heritage in the digital age is both an urgent duty and a great opportunity. Firstly, museums and historians can digitize ancient manuscripts and create virtual 3D tours so that global audiences can explore them anytime. Moreover, social media platforms allow young people to share traditional music and festivals creatively. In conclusion, combining modern technology with community awareness ensures that precious traditions continue to thrive."
        }
      ]
    },
    {
      id: "hsg-lv5",
      level: 5,
      title: "Đề HSG Cấp 5 – Olympic, Cambridge PET/FCE & TOEFL Junior",
      durationMin: 90,
      matrix: "Academic Reading (2đ) • Idioms/Collocations (2đ) • Word Form (2đ) • Sentence Transformation (2đ) • Essay (2đ)",
      questions: [
        {
          id: "hl5-1", type: "mcq", points: 2,
          question: "She passed the Cambridge PET exam with ____, scoring 165 out of 170.",
          options: ["flying colours", "burning bridges", "cold feet", "silver linings"],
          answer: 0,
          solution: "Idiom: pass with flying colours = vượt qua kì thi với thành tích xuất sắc."
        },
        {
          id: "hl5-2", type: "mcq", points: 2,
          question: "Scarcely ____ the presentation when the projector went dead.",
          options: ["had he begun", "he had begun", "did he began", "has he begun"],
          answer: 0,
          solution: "Scarcely + had + S + V3 + when + S + V2."
        },
        {
          id: "hl5-3", type: "fill", points: 2,
          question: "Word form: The scientist's ____ research laid the foundation for clean energy. (GROUND)",
          accepts: ["groundbreaking"],
          solution: "Tính từ ghép học thuật: groundbreaking (mang tính đột phá)."
        },
        {
          id: "hl5-4", type: "fill", points: 2,
          question: "Rewrite using 'NO': 'It is strictly forbidden to bring mobile phones into the exam room.' → On no account ____ into the exam room.",
          accepts: ["must mobile phones be brought", "are mobile phones to be brought", "should mobile phones be brought"],
          solution: "Đảo ngữ 'On no account + modal/be + S + V' → On no account must mobile phones be brought..."
        },
        {
          id: "hl5-5", type: "essay", points: 2,
          question: "TOEFL Junior / FCE Task: Write a well-structured paragraph (80–100 words) on whether learning coding is as important as learning a foreign language.",
          rubric: [
            "Lập luận chặt chẽ, có so sánh và ví dụ thuyết phục.",
            "Từ vựng B1–B2 chính xác (essential, digital literacy, global communication, complement)."
          ],
          solution: "Sample: Both coding and foreign languages have become essential skills in the 21st century. While a foreign language such as English enables cross-cultural communication and international collaboration, coding develops logical thinking and problem-solving abilities. Rather than competing with each other, these two skills strongly complement one another. Therefore, students who master both will enjoy distinct advantages in modern academic and professional environments."
        }
      ]
    }
  ]
};
