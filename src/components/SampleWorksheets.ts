import { WorksheetData } from '../types';

export const SAMPLE_WORKSHEETS: { [key: string]: WorksheetData } = {
  grade6_unit1: {
    grade: "Grade 6",
    unit: "Unit 1",
    unitTitle: "My New School",
    lesson: "Getting Started & A Closer Look",
    lessonTitle: "Vocabulary & Skills Practice",
    part1_listening: {
      title: "PART 1: LISTENING SECTION",
      task1Title: "Task 1: Multiple Choice Questions",
      task1Instruction: "Listen to the conversation between Vy and Phong about their first day at school. Choose the correct answer A, B, C, or D.",
      audioScript1: "Phong: Hi Vy! Are you ready for our first day at school?\nVy: Yes, Phong. I have all my new school things in my heavy bag.\nPhong: Look! Is that Duy? He is wearing our new school uniform.\nVy: Yes, he looks very smart. Let's walk to school together.\nPhong: That sounds great! It's a sunny morning. Let's go!",
      estimatedDurationSecs1: 55,
      task1Questions: [
        {
          id: "L1_1",
          type: "multiple_choice",
          questionText: "What are Phong and Vy talking about?",
          options: ["A. Their summer holiday activities", "B. Their new English teacher", "C. Their first day at school", "D. Buying new toys at the shop"],
          correctAnswer: "C. Their first day at school",
          explanation: {
            analysis: "Ngữ cảnh cuộc trò chuyện diễn ra vào sáng ngày đầu tiên đi học lại.",
            explanation: "Vy hỏi Phong 'ready for our first day at school' (sẵn sàng cho ngày đầu tiên đi học chưa) và Phong trả lời có.",
            distractors: "A sai vì họ không nói về kỳ nghỉ hè; B sai vì chưa có thông tin giáo viên; D sai vì họ nói về đồ dùng học tập đã mua chứ không phải đi mua đồ chơi.",
            translation: "Phong: Chào Vy! Bạn đã sẵn sàng cho ngày đầu tiên đi học chưa? / Vy: Rồi Phong. Mình có tất cả đồ dùng học tập mới trong chiếc cặp nặng này."
          }
        },
        {
          id: "L1_2",
          type: "multiple_choice",
          questionText: "How does Vy describe her school bag?",
          options: ["A. It is very light", "B. It is quite heavy", "C. It has a blue color", "D. It is small and old"],
          correctAnswer: "B. It is quite heavy",
          explanation: {
            analysis: "Tính từ mô tả trạng thái của chiếc cặp sách học sinh.",
            explanation: "Vy nói: 'I have all my new school things in my heavy bag' (tất cả đồ dùng mới trong chiếc cặp nặng).",
            distractors: "A trái ngược hoàn toàn; C và D không được nhắc đến trong bài nghe.",
            translation: "Vy: Đúng thế, Phong. Mình có tất cả đồ dùng học tập mới trong chiếc cặp nặng này."
          }
        },
        {
          id: "L1_3",
          type: "multiple_choice",
          questionText: "What is Duy wearing today?",
          options: ["A. A blue jacket", "B. A sports uniform", "C. The new school uniform", "D. Casual clothes and shoes"],
          correctAnswer: "C. The new school uniform",
          explanation: {
            analysis: "Trang phục của học sinh ngày tựu trường.",
            explanation: "Phong reo lên: 'He is wearing our new school uniform' (Cậu ấy đang mặc đồng phục trường mới của chúng ta).",
            distractors: "A, B, D là thông tin suy đoán sai, không có trong hội thoại.",
            translation: "Phong: Nhìn kìa! Đó có phải Duy không? Cậu ấy đang mặc đồng phục trường mới của chúng ta."
          }
        },
        {
          id: "L1_4",
          type: "multiple_choice",
          questionText: "How does Duy look in his uniform?",
          options: ["A. Very smart", "B. Extremely tired", "C. Quite tall", "D. A bit funny"],
          correctAnswer: "A. Very smart",
          explanation: {
            analysis: "Từ vựng khen ngợi ngoại hình, tác phong 'smart' (bảnh bao, gọn gàng).",
            explanation: "Vy nhận xét: 'Yes, he looks very smart' (Đúng vậy, trông cậu ấy rất bảnh bao).",
            distractors: "B, C, D đều là tính từ mô tả không khớp hoặc không được đề cập.",
            translation: "Vy: Đúng vậy, trông cậu ấy rất bảnh bao. Chúng ta cùng đi bộ đến trường nào."
          }
        },
        {
          id: "L1_5",
          type: "multiple_choice",
          questionText: "How are they going to school today?",
          options: ["A. By school bus", "B. On foot (walking)", "C. By bicycle", "D. Driven by parents"],
          correctAnswer: "B. On foot (walking)",
          explanation: {
            analysis: "Phương thức di chuyển đến trường thông qua cụm từ động từ.",
            explanation: "Vy rủ: 'Let's walk to school together' (Chúng ta cùng đi bộ đến trường nhé), walk tương ứng với 'On foot'.",
            distractors: "A, C, D là các phương tiện khác không khớp với từ 'walk' trong audio script.",
            translation: "Vy: Chúng ta cùng đi bộ đến trường nào. / Phong: Nghe hay đấy! Trời sáng nắng đẹp. Đi thôi!"
          }
        }
      ],
      task2Title: "Task 2: Gap Fill Questions",
      task2Instruction: "Listen to the class rules explanation by the teacher. Fill in each blank with ONE suitable word from the audio.",
      audioScript2: "Teacher: Good morning class! Welcome to Grade 6. Let me tell you some class rules. First, you must wear your neat uniform on Mondays. Second, please bring your dictionary to our English class. Third, do your homework carefully before coming. Fourth, remember to keep our classroom clean. Finally, be friendly to your new classmates. Let's study hard!",
      estimatedDurationSecs2: 58,
      task2Questions: [
        {
          id: "L2_1",
          type: "gap_fill",
          questionText: "Students must wear their neat school _________ on Mondays.",
          correctAnswer: "uniform",
          explanation: {
            analysis: "Danh từ chỉ đồng phục học sinh bắt buộc ngày đầu tuần.",
            explanation: "Từ khóa nghe được rõ ràng là 'uniform' trong câu 'you must wear your neat uniform'.",
            distractors: "Không có phương án nhiễu vì đây là bài điền từ, từ khóa bắt buộc phải khớp 100%.",
            translation: "Giáo viên: Trước hết, các em phải mặc đồng phục gọn gàng vào các ngày Thứ Hai."
          }
        },
        {
          id: "L2_2",
          type: "gap_fill",
          questionText: "Remember to bring your _________ to the English lessons.",
          correctAnswer: "dictionary",
          explanation: {
            analysis: "Đồ dùng học tập bổ trợ học ngoại ngữ.",
            explanation: "Giáo viên yêu cầu: 'please bring your dictionary to our English class'.",
            distractors: "Không có.",
            translation: "Giáo viên: Thứ hai, hãy mang từ điển đến lớp học Tiếng Anh của chúng ta."
          }
        },
        {
          id: "L2_3",
          type: "gap_fill",
          questionText: "You must complete your _________ carefully before the class.",
          correctAnswer: "homework",
          explanation: {
            analysis: "Nhiệm vụ tự học ở nhà trước giờ lên lớp.",
            explanation: "Giáo viên dặn: 'do your homework carefully before coming'. Homework là từ cần điền.",
            distractors: "Không có.",
            translation: "Giáo viên: Thứ ba, hãy làm bài tập về nhà thật cẩn thận trước khi đến lớp."
          }
        },
        {
          id: "L2_4",
          type: "gap_fill",
          questionText: "Always try to keep the _________ tidy and clean.",
          correctAnswer: "classroom",
          explanation: {
            analysis: "Danh từ chỉ phòng học tập chung.",
            explanation: "Đoạn ghi âm có câu: 'remember to keep our classroom clean'.",
            distractors: "Không có.",
            translation: "Giáo viên: Thứ tư, hãy nhớ giữ gìn lớp học của chúng ta sạch sẽ."
          }
        },
        {
          id: "L2_5",
          type: "gap_fill",
          questionText: "Be polite and _________ to your new classmates in school.",
          correctAnswer: "friendly",
          explanation: {
            analysis: "Tính từ chỉ phẩm chất, thái độ hòa đồng với bạn bè.",
            explanation: "Giáo viên khuyên: 'be friendly to your new classmates'. Từ khóa là 'friendly'.",
            distractors: "Không có.",
            translation: "Giáo viên: Cuối cùng, hãy thân thiện với các bạn học mới của em. Hãy học tập chăm chỉ nhé!"
          }
        }
      ],
      task3Title: "Task 3: True/False Questions (Nghe thông tin Đúng/Sai)",
      task3Instruction: "Listen to the announcement about the upcoming School Club Fair. Write True or False for each statement.",
      audioScript3: "Speaker: Good morning students! Here is an announcement about our School Club Fair. This Friday morning, from 8:00 to 11:30, we are holding a big club fair on the school sports field. There are ten active clubs for you to join, including the popular Science Club, English Club, and Arts Club. Entrance is completely free for all Grade 6 pupils. Please bring a small notebook to write down club activities. See you all there!",
      estimatedDurationSecs3: 75,
      task3Questions: [
        {
          id: "L3_1",
          type: "multiple_choice",
          questionText: "The School Club Fair will be held on Friday afternoon.",
          options: ["A. True", "B. False"],
          correctAnswer: "B. False",
          explanation: {
            analysis: "Nghe thời gian diễn ra hội chợ câu lạc bộ.",
            explanation: "Thông báo nêu: 'This Friday morning' (Sáng thứ Sáu này). Do đó thông tin Friday afternoon là sai.",
            distractors: "True là thông tin sai lệch thời gian.",
            translation: "Hội chợ Câu lạc bộ Trường học sẽ được tổ chức vào chiều thứ Sáu. -> False (sẽ diễn ra vào sáng thứ Sáu)."
          }
        },
        {
          id: "L3_2",
          type: "multiple_choice",
          questionText: "The club fair takes place on the school sports field.",
          options: ["A. True", "B. False"],
          correctAnswer: "A. True",
          explanation: {
            analysis: "Địa điểm tổ chức hội chợ câu lạc bộ.",
            explanation: "Thông báo có câu: 'holding a big club fair on the school sports field' (tổ chức trên sân thể thao trường).",
            distractors: "False là sai với địa điểm trong bài.",
            translation: "Hội chợ câu lạc bộ diễn ra trên sân thể thao của trường. -> True."
          }
        },
        {
          id: "L3_3",
          type: "multiple_choice",
          questionText: "There are twelve clubs participating in the fair today.",
          options: ["A. True", "B. False"],
          correctAnswer: "B. False",
          explanation: {
            analysis: "Số lượng câu lạc bộ tham gia.",
            explanation: "Thông báo nói rõ: 'There are ten active clubs' (Có 10 câu lạc bộ hoạt động), không phải 12.",
            distractors: "True là sai số lượng.",
            translation: "Có mười hai câu lạc bộ tham gia hội chợ ngày hôm nay. -> False (chỉ có mười)."
          }
        },
        {
          id: "L3_4",
          type: "multiple_choice",
          questionText: "Grade 6 students do not have to pay any money to enter.",
          options: ["A. True", "B. False"],
          correctAnswer: "A. True",
          explanation: {
            analysis: "Phí vào cổng dành cho học sinh khối 6.",
            explanation: "Thông báo khẳng định: 'Entrance is completely free for all Grade 6 pupils' (Vào cửa hoàn toàn miễn phí cho tất cả học sinh lớp 6).",
            distractors: "False là sai với tính chất miễn phí.",
            translation: "Học sinh Lớp 6 không phải trả bất kỳ khoản tiền nào để vào cổng. -> True."
          }
        },
        {
          id: "L3_5",
          type: "multiple_choice",
          questionText: "Students should bring a small notebook to the fair.",
          options: ["A. True", "B. False"],
          correctAnswer: "A. True",
          explanation: {
            analysis: "Đồ dùng học sinh được khuyên mang theo.",
            explanation: "Thông báo dặn: 'Please bring a small notebook to write down club activities' (Hãy mang theo một cuốn sổ ghi chép nhỏ để ghi lại các hoạt động của câu lạc bộ).",
            distractors: "False là sai lời khuyên.",
            translation: "Học sinh nên mang theo một cuốn sổ tay nhỏ đến hội chợ. -> True."
          }
        }
      ]
    },
    part2_reading: {
      title: "PART 2: READING SECTION",
      task1Title: "Task 1: Reading Comprehension Multiple Choice",
      task1Instruction: "Read the passage about Duy's school life. Choose the best answer A, B, C, or D for each question.",
      passage1: "My name is Duy and I am in Grade 6 at Sunflower Boarding School. My school is very big and it has modern facilities. There are twenty-five classrooms, a large library, and a computer room with thirty smart screens. We study many interesting subjects here, but my favorite subject is English because I can practice speaking with foreign teachers. In the afternoon, I join the sports club. I usually play football with my classmates or do judo in the gym. I feel very happy and enthusiastic every school day.",
      wordCount1: 96,
      task1Questions: [
        {
          id: "R1_1",
          questionText: "What grade is Duy studying in?",
          options: ["A. Grade 7", "B. Grade 6", "C. Grade 8", "D. Grade 9"],
          correctAnswer: "B. Grade 6",
          explanation: {
            analysis: "Xác định thông tin khối lớp của nhân vật chính.",
            explanation: "Câu đầu tiên ghi rõ: 'I am in Grade 6 at Sunflower Boarding School'.",
            distractors: "A, C, D là các khối lớp khác không chính xác.",
            translation: "Tên tôi là Duy và tôi đang học lớp 6 tại trường nội trú Hoa Hướng Dương."
          }
        },
        {
          id: "R1_2",
          questionText: "How many computer smart screens are there in the computer room?",
          options: ["A. Fifteen screens", "B. Twenty screens", "C. Thirty screens", "D. Forty screens"],
          correctAnswer: "C. Thirty screens",
          explanation: {
            analysis: "Số lượng thiết bị công nghệ lớp học.",
            explanation: "Đoạn văn viết: 'a computer room with thirty smart screens' (phòng máy tính với 30 màn hình thông minh).",
            distractors: "A (15), B (20), D (40) không đúng số liệu 30 trong văn bản.",
            translation: "...và một phòng máy tính có ba mươi màn hình thông minh."
          }
        },
        {
          id: "R1_3",
          questionText: "Why does Duy love English best?",
          options: ["A. Because it is an easy exam", "B. Because he can practice speaking with foreign teachers", "C. Because he wants to watch films", "D. Because he does not have homework"],
          correctAnswer: "B. Because he can practice speaking with foreign teachers",
          explanation: {
            analysis: "Xác định nguyên nhân yêu thích môn học.",
            explanation: "Duy chia sẻ: 'my favorite subject is English because I can practice speaking with foreign teachers'.",
            distractors: "A, C, D là các lý do giả định không xuất hiện trong bài đọc.",
            translation: "...nhưng môn học yêu thích của tôi là tiếng Anh vì tôi có thể luyện nói với các giáo viên nước ngoài."
          }
        },
        {
          id: "R1_4",
          questionText: "What sport does Duy do inside the gym?",
          options: ["A. Football with friends", "B. Table tennis match", "C. Basketball team", "D. Judo practice"],
          correctAnswer: "D. Judo practice",
          explanation: {
            analysis: "Phân biệt địa điểm chơi thể thao: sân cỏ vs phòng thể chất.",
            explanation: "Bài đọc nêu: 'or do judo in the gym' (hoặc tập judo trong phòng tập).",
            distractors: "A sai vì bóng đá chơi ở sân ngoài (field/outside); B và C không có trong văn bản.",
            translation: "Tôi thường chơi bóng đá với bạn cùng lớp hoặc tập võ judo trong phòng thể chất."
          }
        },
        {
          id: "R1_5",
          questionText: "How does Duy feel about his school days?",
          options: ["A. Board and sleepy", "B. Tired and nervous", "C. Happy and enthusiastic", "D. Lazy and lonely"],
          correctAnswer: "C. Happy and enthusiastic",
          explanation: {
            analysis: "Cảm xúc chung của học sinh đối với việc học tập tại trường.",
            explanation: "Duy kết luận: 'I feel very happy and enthusiastic every school day'.",
            distractors: "A, B, D là các cảm xúc tiêu cực trái ngược hoàn toàn thái độ tích cực của Duy.",
            translation: "Tôi cảm thấy rất hạnh phúc và nhiệt huyết mỗi ngày đến trường."
          }
        }
      ],
      task2Title: "Task 2: Reading Comprehension True or False",
      task2Instruction: "Read the article about An's school environment. Decide if the statements below are True (T) or False (F).",
      passage2: "An's school is a green school in the countryside. It is surrounded by green fields and big trees. The school has a small playground, but it is very clean. There are ten classes with nearly three hundred students. All students ride bicycles to school every morning. They love keeping their school green by planting small flowers and picking up plastic bottles during break time. An loves his classmates because they are friendly and share their school things.",
      wordCount2: 81,
      task2Questions: [
        {
          id: "R2_1",
          statement: "An's school is located in a noisy city center.",
          correctAnswer: "False",
          explanation: {
            analysis: "Xác định vị trí địa lý của ngôi trường.",
            explanation: "Đoạn văn ghi rõ: 'An's school is a green school in the countryside' (ở vùng nông thôn), không phải trung tâm thành phố.",
            distractors: "Nếu chọn True là sai vì trái với thông tin 'countryside' trong bài.",
            translation: "Trường học của An là một ngôi trường xanh ở vùng nông thôn."
          }
        },
        {
          id: "R2_2",
          statement: "The playground in An's school is small but clean.",
          correctAnswer: "True",
          explanation: {
            analysis: "Đặc điểm cơ sở vật chất sân chơi của trường.",
            explanation: "Bài đọc có câu: 'The school has a small playground, but it is very clean'.",
            distractors: "Nếu chọn False là sai vì thông tin bài đọc trùng khớp.",
            translation: "Trường học có một sân chơi nhỏ nhưng rất sạch sẽ."
          }
        },
        {
          id: "R2_3",
          statement: "There are fifty classes inside An's school.",
          correctAnswer: "False",
          explanation: {
            analysis: "Số lượng lớp học thực tế.",
            explanation: "Đoạn văn ghi: 'There are ten classes' (chỉ có 10 lớp học), không phải 50 classes.",
            distractors: "Sai số liệu lớn (10 vs 50).",
            translation: "Có mười lớp học với gần ba trăm học sinh."
          }
        },
        {
          id: "R2_4",
          statement: "Students walk to school because they do not have bicycles.",
          correctAnswer: "False",
          explanation: {
            analysis: "Phương tiện học sinh sử dụng đi học hằng ngày.",
            explanation: "Văn bản chỉ ra: 'All students ride bicycles to school every morning' (Tất cả học sinh đạp xe đến trường).",
            distractors: "Trái ngược thông tin đi bộ 'walk' với đạp xe 'ride bicycles'.",
            translation: "Tất cả học sinh đều đi xe đạp đến trường mỗi sáng."
          }
        },
        {
          id: "R2_5",
          statement: "Students plant flowers and pick up plastic bottles to keep the school green.",
          correctAnswer: "True",
          explanation: {
            analysis: "Hành động bảo vệ môi trường học đường xanh sạch đẹp.",
            explanation: "Văn bản chỉ rõ: 'They love keeping their school green by planting small flowers and picking up plastic bottles'.",
            distractors: "Thông tin hoàn toàn đúng với văn bản.",
            translation: "Chúng thích giữ trường xanh bằng cách trồng hoa nhỏ và nhặt chai nhựa trong giờ giải lao."
          }
        }
      ]
    },
    part3_vocabulary: {
      title: "PART 3: VOCABULARY SECTION",
      task1Title: "Part 1: Read the following poster and circle the letter A, B, C, or D to indicate the correct option.",
      task1Instruction: "Choose the best answer to fill in each blank in the movie advertisement.",
      clozePassage: {
        title: "Harry Potter - A Magical Adventure",
        textType: "poster",
        passageText: "You should (1) ______ Harry Potter if you (2) _____ exciting, magical, and thrilling films. With wonderful characters and (3) ______ visuals, this movie will transport you to a world full of wonder. Don’t miss out! You (4) _____ skip this epic journey of friendship and adventure. A must-see for (5) ______!",
        questions: [
          {
            id: "V_C1",
            options: ["A. watch", "B. watching", "C. to watch", "D. watches"],
            correctAnswer: "A. watch",
            explanation: {
              analysis: "Cấu trúc động từ sau động từ khuyết thiếu 'should'.",
              explanation: "Sau 'should' luôn là động từ nguyên mẫu không to. Chọn 'watch'.",
              distractors: "B là V-ing, C là to-V, D là V-s/es đều không hợp ngữ pháp.",
              translation: "Bạn nên xem Harry Potter nếu bạn thích những bộ phim hấp dẫn, kỳ ảo và ly kỳ."
            }
          },
          {
            id: "V_C2",
            options: ["A. dislike", "B. enjoy", "C. prefer", "D. hate"],
            correctAnswer: "B. enjoy",
            explanation: {
              analysis: "Lựa chọn từ vựng dựa trên ngữ cảnh khẳng định, khen ngợi phim.",
              explanation: "Bộ phim được mô tả hấp dẫn nên người xem phải là người 'enjoy' (yêu thích) những bộ phim như vậy.",
              distractors: "A (ghét), C (thích hơn), D (ghét) trái ngược hoàn toàn nghĩa tích cực của poster.",
              translation: "Nếu bạn yêu thích những bộ phim thú vị, kỳ ảo và ly kỳ."
            }
          },
          {
            id: "V_C3",
            options: ["A. amaze", "B. amazement", "C. amazed", "D. amazing"],
            correctAnswer: "D. amazing",
            explanation: {
              analysis: "Sử dụng tính từ chủ động đứng trước danh từ để miêu tả đặc điểm của vật.",
              explanation: "Đứng trước danh từ 'visuals' cần một tính từ miêu tả đặc tính của hình ảnh: 'amazing' (tuyệt vời, kinh ngạc).",
              distractors: "A là động từ, B là danh từ, C là tính từ bị động chỉ cảm xúc của con người.",
              translation: "Với những nhân vật tuyệt vời và hình ảnh ngoạn mục..."
            }
          },
          {
            id: "V_C4",
            options: ["A. isn't able to", "B. should not", "C. not should", "D. not are able to"],
            correctAnswer: "B. should not",
            explanation: {
              analysis: "Cấu trúc lời khuyên phủ định.",
              explanation: "Khuyên bảo ai đó không nên làm gì dùng 'should not' + động từ nguyên mẫu.",
              distractors: "A và D sai hòa hợp chủ ngữ 'You'; C sai trật tự từ.",
              translation: "Đừng bỏ lỡ! Bạn không nên bỏ qua hành trình hoành tráng này."
            }
          },
          {
            id: "V_C5",
            options: ["A. fantasy lover", "B. fantastic lovers", "C. fantasy lovers", "D. romantic lovers"],
            correctAnswer: "C. fantasy lovers",
            explanation: {
              analysis: "Danh từ ghép chỉ người hâm mộ thể loại giả tưởng.",
              explanation: "Sau 'for' chỉ đối tượng chung số nhiều là 'fantasy lovers' (những người yêu thích phim/truyện giả tưởng).",
              distractors: "A là số ít không có mạo từ, B là tính từ fantastic mang nghĩa khác, D sai thể loại phim.",
              translation: "Một tác phẩm phải xem dành cho những người yêu thích thể loại giả tưởng!"
            }
          }
        ]
      },
      task2Title: "Task 2: Multiple Choice Word Fill",
      task2Instruction: "Choose the correct option A, B, C, or D to complete each sentence about school activities.",
      fillQuestions: [
        {
          id: "V_F1",
          sentenceText: "We always put on our neat school _________ before entering the assembly hall.",
          options: ["A. calculator", "B. compass", "C. uniform", "D. textbook"],
          correctAnswer: "C. uniform",
          explanation: {
            analysis: "Cụm động từ 'put on' (mặc vào) đòi hỏi tân ngữ chỉ quần áo.",
            explanation: "Mặc đồng phục là 'put on school uniform' hợp lý nhất.",
            distractors: "A, B, D là dụng cụ học tập cầm tay, không thể dùng với động từ mặc 'put on'.",
            translation: "Chúng tôi luôn mặc đồng phục học sinh gọn gàng trước khi vào hội trường."
          }
        },
        {
          id: "V_F2",
          sentenceText: "Duy needs a _________ to draw circular diagrams for his geometry test.",
          options: ["A. compass", "B. sharpener", "C. uniform", "D. rubber"],
          correctAnswer: "A. compass",
          explanation: {
            analysis: "Dụng cụ hình học vẽ đường tròn 'draw circular diagrams'.",
            explanation: "Compass là com-pa là dụng cụ thích hợp nhất.",
            distractors: "B (gọt bút), C (đồng phục), D (tẩy) không có công năng vẽ hình tròn.",
            translation: "Duy cần một chiếc com-pa để vẽ các sơ đồ hình tròn cho bài kiểm tra hình học của mình."
          }
        },
        {
          id: "V_F3",
          sentenceText: "Our English teacher is very _________ and always guides us with deep care.",
          options: ["A. strict", "B. friendly", "C. lazy", "D. angry"],
          correctAnswer: "B. friendly",
          explanation: {
            analysis: "Tính từ tích cực mô tả tính cách giáo viên tận tụy.",
            explanation: "Friendly (thân thiện) phù hợp với ngữ cảnh chỉ bảo tận tâm 'guides us with deep care'.",
            distractors: "A (nghiêm khắc), C (lười), D (tức giận) mang sắc thái phủ định hoặc không ăn nhập.",
            translation: "Giáo viên tiếng Anh của chúng tôi rất thân thiện và luôn hướng dẫn chúng tôi với sự quan tâm sâu sắc."
          }
        },
        {
          id: "V_F4",
          sentenceText: "Students love to solve difficult math questions using a digital _________.",
          options: ["A. rubber", "B. school bag", "C. pencil case", "D. calculator"],
          correctAnswer: "D. calculator",
          explanation: {
            analysis: "Thiết bị giải toán số học 'solve math questions'.",
            explanation: "Calculator (máy tính) hỗ trợ tính toán nhanh.",
            distractors: "A (tẩy), B (cặp), C (hộp bút) không dùng để tính toán.",
            translation: "Học sinh thích giải các câu hỏi toán khó bằng máy tính kỹ thuật số."
          }
        },
        {
          id: "V_F5",
          sentenceText: "Every morning, we read useful articles from our English _________.",
          options: ["A. uniform", "B. textbook", "C. compass", "D. sharpener"],
          correctAnswer: "B. textbook",
          explanation: {
            analysis: "Hành động đọc tài liệu 'read useful articles'.",
            explanation: "Textbook (sách giáo khoa) là nguồn tài liệu đọc hữu ích ở trường.",
            distractors: "A, C, D là các danh từ không thể thực hiện hành động đọc sách.",
            translation: "Mỗi sáng, chúng tôi đọc các bài báo hữu ích từ sách giáo khoa tiếng Anh của mình."
          }
        },
        {
          id: "V_F6",
          sentenceText: "In the afternoon, Phong and Duy play _________ in the large school playground.",
          options: ["A. football", "B. physics", "C. history", "D. homework"],
          correctAnswer: "A. football",
          explanation: {
            analysis: "Môn thể thao chơi trên sân chơi của trường 'play ... in the playground'.",
            explanation: "'play football' là cụm từ kết hợp tự nhiên chính xác nhất cho hoạt động thể thao ngoài trời.",
            distractors: "B, C là môn học; D là bài tập về nhà, không thể chơi 'play'.",
            translation: "Vào buổi chiều, Phong và Duy chơi bóng đá trên sân chơi lớn của trường."
          }
        },
        {
          id: "V_F7",
          sentenceText: "Our new school has a very modern _________ with thousands of exciting books.",
          options: ["A. calculator", "B. library", "C. uniform", "D. compass"],
          correctAnswer: "B. library",
          explanation: {
            analysis: "Nơi lưu trữ sách đọc ở trường học.",
            explanation: "Nơi có hàng ngàn cuốn sách ('thousands of exciting books') là thư viện ('library').",
            distractors: "A, C, D không liên quan đến sách.",
            translation: "Ngôi trường mới của chúng tôi có một thư viện rất hiện đại với hàng ngàn cuốn sách thú vị."
          }
        },
        {
          id: "V_F8",
          sentenceText: "Duy always prepares his _________ carefully before going to class.",
          options: ["A. schoolbag", "B. homework", "C. assembly", "D. playground"],
          correctAnswer: "B. homework",
          explanation: {
            analysis: "Nhiệm vụ chuẩn bị chu đáo trước khi đến lớp.",
            explanation: "Học sinh chuẩn bị bài tập về nhà 'prepares his homework' trước khi tới lớp.",
            distractors: "A là cặp sách (thường đi với pack); C là buổi chào cờ; D là sân chơi.",
            translation: "Duy luôn chuẩn bị bài tập về nhà cẩn thận trước khi đến lớp."
          }
        },
        {
          id: "V_F9",
          sentenceText: "Students are very excited because the teachers at An Son School are extremely _________.",
          options: ["A. friendly", "B. heavy", "C. strict", "D. lazy"],
          correctAnswer: "A. friendly",
          explanation: {
            analysis: "Mô tả thái độ tích cực của giáo viên làm học sinh hào hứng.",
            explanation: "'friendly' (thân thiện) đem lại không khí tích cực cho học sinh.",
            distractors: "B (nặng), C (nghiêm khắc), D (lười) không đem lại cảm giác hào hứng vui vẻ.",
            translation: "Học sinh rất hào hứng vì các giáo viên ở trường An Sơn cực kỳ thân thiện."
          }
        },
        {
          id: "V_F10",
          sentenceText: "Make sure you pack your _________ with books and notebooks before leaving for school.",
          options: ["A. calculator", "B. pencil case", "C. schoolbag", "D. uniform"],
          correctAnswer: "C. schoolbag",
          explanation: {
            analysis: "Vật dụng dùng để chứa đựng sách vở 'pack ... with books'.",
            explanation: "Chúng ta sắp xếp sách vở vào cặp sách 'schoolbag' trước khi đi học.",
            distractors: "A (máy tính), B (hộp bút - quá nhỏ để đựng nhiều sách), D (đồng phục) đều không phù hợp.",
            translation: "Hãy chắc chắn rằng bạn đã xếp sách và vở vào cặp sách trước khi đến trường."
          }
        }
      ]
    },
    part5_communication: {
      title: "PART 4: COMMUNICATION & SPEAKING",
      instruction: "Choose A, B, C, or D to indicate the correct arrangement of the sentences to make a meaningful email, paragraph, or conversation.",
      questions: [
        {
          id: "Q31",
          dialogueLines: [
            { id: "a", speaker: "Line", text: "I am writing to invite you to my house-warming party this Sunday." },
            { id: "b", speaker: "Line", text: "Dear Phong," },
            { id: "c", speaker: "Line", text: "Please let me know if you can come. Hope to see you soon!" },
            { id: "d", speaker: "Line", text: "My new house is near our school, and it has a beautiful garden." }
          ],
          options: ["A. b-a-d-c", "B. b-d-a-c", "C. a-b-d-c", "D. b-c-a-d"],
          correctAnswer: "A. b-a-d-c",
          explanation: {
            analysis: "Sắp xếp các câu thành một email mời tiệc tân gia hoàn chỉnh.",
            explanation: "Bắt đầu bằng lời chào 'Dear Phong,' (b), tiếp theo nêu lý do viết email 'I am writing to invite you...' (a), mô tả thêm về ngôi nhà mới (d), và kết thúc bằng lời nhắn hẹn gặp lại (c). Trình tự đúng: b - a - d - c.",
            distractors: "Các phương án khác sắp xếp sai lời chào mở đầu hoặc đảo lộn lời chào kết thúc email lên trước.",
            translation: "Email: / b. Phong thân mến, / a. Mình viết thư này để mời bạn đến bữa tiệc tân gia của mình vào Chủ Nhật này. / d. Ngôi nhà mới của mình ở gần trường chúng ta, và nó có một khu vườn rất đẹp. / c. Hãy cho mình biết nếu bạn có thể đến nhé. Hy vọng sớm gặp lại bạn!"
          }
        },
        {
          id: "Q32",
          dialogueLines: [
            { id: "a", speaker: "Line", text: "First, we have a big breakfast together in the kitchen." },
            { id: "b", speaker: "Line", text: "My Sunday morning usually starts quite early but very relaxing." },
            { id: "c", speaker: "Line", text: "Finally, we go to the park near my house to play badminton." },
            { id: "d", speaker: "Line", text: "After that, my father cleans the garden while my mother washes the dishes." }
          ],
          options: ["A. b-d-a-c", "B. a-b-d-c", "C. b-a-d-c", "D. c-a-b-d"],
          correctAnswer: "C. b-a-d-c",
          explanation: {
            analysis: "Sắp xếp các câu thành một đoạn văn mô tả các hoạt động sáng Chủ Nhật theo trình tự thời gian.",
            explanation: "Câu chủ đề giới thiệu ngày Chủ Nhật 'My Sunday morning...' (b) luôn đứng đầu. Tiếp theo là hành động đầu tiên dùng liên từ 'First' (a), hành động tiếp theo dùng 'After that' (d), và hành động cuối cùng dùng 'Finally' (c). Trật tự đúng: b - a - d - c.",
            distractors: "Các phương án khác làm đảo lộn trật tự thời gian (ví dụ: Finally đứng trước First) hoặc đưa câu chủ đề ra sau cùng.",
            translation: "Đoạn văn: / b. Buổi sáng Chủ Nhật của tôi thường bắt đầu khá sớm nhưng rất thư giãn. / a. Đầu tiên, chúng tôi ăn một bữa sáng thịnh soạn cùng nhau trong bếp. / d. Sau đó, bố tôi dọn dẹp vườn trong khi mẹ tôi rửa bát đĩa. / c. Cuối cùng, chúng tôi đến công viên gần nhà để chơi cầu lông."
          }
        },
        {
          id: "Q33",
          dialogueLines: [
            { id: "a", speaker: "Phong", text: "Great! Let's walk to school together." },
            { id: "b", speaker: "Duy", text: "Yes, I am. I have my new uniform and school things." },
            { id: "c", speaker: "Phong", text: "Hi, Duy. Are you ready for the first day of school?" },
            { id: "d", speaker: "Duy", text: "That sounds good. Let's go!" }
          ],
          options: ["A. a-b-c-d", "B. c-b-a-d", "C. b-a-c-d", "D. c-a-b-d"],
          correctAnswer: "B. c-b-a-d",
          explanation: {
            analysis: "Sắp xếp đoạn hội thoại hỏi thăm chuẩn bị ngày đầu đi học.",
            explanation: "Phong mở lời hỏi thăm chào Duy (c). Duy trả lời đã chuẩn bị xong (b). Phong rủ đi học chung (a). Duy vui vẻ đồng ý (d). Trình tự đúng: c - b - a - d.",
            distractors: "Các phương án khác đưa câu trả lời của Duy lên trước câu hỏi của Phong hoặc đảo lời hẹn đi chung lên trước.",
            translation: "Phong: Chào Duy. Bạn đã sẵn sàng cho ngày đầu tiên đi học chưa? / Duy: Rồi, mình có đồng phục mới và đồ dùng học tập rồi. / Phong: Tuyệt! Cùng đi bộ đến trường nhé. / Duy: Nghe hay đấy. Đi thôi!"
          }
        },
        {
          id: "Q34",
          dialogueLines: [
            { id: "a", speaker: "Vy", text: "I prefer science because it is very interesting and fun." },
            { id: "b", speaker: "Hoa", text: "Oh, I think science is difficult but we can do cool experiments." },
            { id: "c", speaker: "Vy", text: "What is your favorite subject at school, Hoa?" },
            { id: "d", speaker: "Hoa", text: "I like English best because I love reading English stories. What about you?" }
          ],
          options: ["A. a-c-b-d", "B. c-d-a-b", "C. b-a-c-d", "D. c-a-b-d"],
          correctAnswer: "B. c-d-a-b",
          explanation: {
            analysis: "Hội thoại hỏi đáp về môn học yêu thích giữa Vy và Hoa.",
            explanation: "Vy mở đầu bằng câu hỏi (c). Hoa trả lời English và hỏi ngược lại (d). Vy trả lời thích khoa học (a). Hoa đồng tình nhận xét về khoa học (b). Trình tự đúng: c - d - a - b.",
            distractors: "A, C, D phá vỡ trình tự hỏi đáp phản hồi liên tục giữa hai nhân vật.",
            translation: "Vy: Môn học yêu thích của bạn là gì vậy Hoa? / Hoa: Mình thích Tiếng Anh nhất vì mình yêu thích đọc truyện tiếng Anh. Còn bạn? / Vy: Mình thích khoa học hơn vì nó rất thú vị và vui vẻ. / Hoa: Ồ, mình nghĩ khoa học khó nhưng chúng ta có thể làm nhiều thí nghiệm tuyệt vời."
          }
        },
        {
          id: "Q35",
          dialogueLines: [
            { id: "a", speaker: "Hoa", text: "What sports are you playing this afternoon, Vy?" },
            { id: "b", speaker: "Vy", text: "I am going to play badminton with Lan in the school gym." },
            { id: "c", speaker: "Hoa", text: "That is great! Can I join the game with you guys?" },
            { id: "d", speaker: "Vy", text: "Sure, the more the merrier! Let's meet at 4:30 PM." }
          ],
          options: ["A. b-c-d-a", "B. c-b-a-d", "C. a-b-c-d", "D. d-a-b-c"],
          correctAnswer: "C. a-b-c-d",
          explanation: {
            analysis: "Hội thoại rủ rê chơi cầu lông buổi chiều giữa Hoa và Vy.",
            explanation: "Hoa hỏi Vy về môn thể thao chơi chiều nay (a). Vy trả lời sẽ chơi cầu lông với Lan ở phòng thể chất (b). Hoa thấy hay và ngỏ ý muốn tham gia cùng (c). Vy vui vẻ đồng ý và hẹn giờ gặp (d). Trình tự đúng: a - b - c - d.",
            distractors: "Các phương án khác phá vỡ mạch đối thoại tự nhiên, đặt lời đồng ý hẹn giờ lên trước câu hỏi của Hoa.",
            translation: "Hoa: Chiều nay bạn chơi môn thể thao gì thế Vy? / Vy: Mình định chơi cầu lông với Lan ở phòng thể chất trường. / Hoa: Tuyệt quá! Mình tham gia cùng các bạn được không? / Vy: Chắc chắn rồi, càng đông càng vui! Hãy gặp nhau lúc 4:30 chiều nhé."
          }
        }
      ]
    },
    part4_writing: {
      title: "PART 5: WRITING SECTION",
      task1Title: "Task 1: Sentence Transformation (Viết lại câu không đổi nghĩa)",
      task1Instruction: "Rewrite each of the following sentences so that it means exactly the same as the original sentence, using the cues provided.",
      transformQuestions: [
        {
          id: "W1_1",
          originalSentence: "My new school has twenty-five modern classrooms.",
          startWords: "There are",
          correctAnswer: "There are twenty-five modern classrooms in my new school.",
          explanation: {
            analysis: "Chuyển đổi cấu trúc sở hữu 'Subject + has + Object' thành cấu trúc tồn tại 'There is/are + Object + in + Subject'.",
            explanation: "Chủ ngữ số nhiều 'twenty-five modern classrooms' đi với 'There are' và giới từ chỉ địa điểm 'in my new school'.",
            distractors: "Tránh viết nhầm giới từ thành 'at' hoặc quên mạo từ/tính từ.",
            translation: "Trường mới của tôi có 25 phòng học hiện đại. -> Có 25 phòng học hiện đại trong trường mới của tôi."
          }
        },
        {
          id: "W1_2",
          originalSentence: "Duy walks to school every weekday morning.",
          startWords: "Duy goes",
          correctAnswer: "Duy goes to school on foot every weekday morning.",
          explanation: {
            analysis: "Chuyển đổi động từ hành động di chuyển 'walk to somewhere' sang cụm từ 'go to somewhere on foot'.",
            explanation: "Động từ chia ngôi số ít 'goes to school' kết hợp trạng từ phương thức 'on foot' chỉ đi bộ.",
            distractors: "Sai lầm phổ biến là dùng 'by foot' hoặc chia sai động từ 'go'.",
            translation: "Duy đi bộ đến trường mỗi sáng ngày trong tuần. -> Duy đi đến trường bằng chân (đi bộ) mỗi sáng ngày trong tuần."
          }
        },
        {
          id: "W1_3",
          originalSentence: "No student in my class is more friendly than Vy.",
          startWords: "Vy is",
          correctAnswer: "Vy is the most friendly student in my class.",
          explanation: {
            analysis: "Chuyển đổi so sánh hơn phủ định 'No student + is + comparative' thành so sánh nhất 'Subject + is + the superlative'.",
            explanation: "Vy là nhất, tính từ 'friendly' dạng so sánh nhất là 'the most friendly' (hoặc 'the friendliest').",
            distractors: "Tránh viết thiếu mạo từ 'the' hoặc giữ nguyên từ 'than'.",
            translation: "Không học sinh nào trong lớp tôi thân thiện hơn Vy. -> Vy là học sinh thân thiện nhất trong lớp tôi."
          }
        },
        {
          id: "W1_4",
          originalSentence: "We are required to wear our uniforms on Mondays.",
          startWords: "We must",
          correctAnswer: "We must wear our uniforms on Mondays.",
          explanation: {
            analysis: "Chuyển cấu trúc bắt buộc khách quan 'be required to + V' sang động từ khuyết thiếu bắt buộc chủ quan 'must + V'.",
            explanation: "Sau động từ khuyết thiếu 'must' là động từ nguyên mẫu không 'to' là 'wear'.",
            distractors: "Lỗi phổ biến là viết 'must to wear' hoặc giữ lại 'required'.",
            translation: "Chúng tôi được yêu cầu mặc đồng phục vào các ngày Thứ Hai. -> Chúng tôi phải mặc đồng phục vào các ngày Thứ Hai."
          }
        },
        {
          id: "W1_5",
          originalSentence: "It is a good idea for us to do homework before class.",
          startWords: "We should",
          correctAnswer: "We should do homework before class.",
          explanation: {
            analysis: "Chuyển cấu trúc khuyên bảo 'It is a good idea for somebody to do something' thành 'somebody + should + V'.",
            explanation: "Động từ khuyết thiếu chỉ lời khuyên 'should' đi kèm động từ nguyên mẫu 'do homework'.",
            distractors: "Lỗi dùng 'should to do' hoặc giữ nguyên cụm 'good idea'.",
            translation: "Thật là một ý kiến hay nếu chúng ta làm bài tập trước lớp. -> Chúng ta nên làm bài tập trước lớp."
          }
        }
      ],
      task2Title: "Task 2: Sentence Unscramble (Sắp xếp từ thành câu)",
      task2Instruction: "Rearrange the given grouped word chunks to form grammatically correct and meaningful sentences. (First word is capitalized).",
      unscrambleQuestions: [
        {
          id: "W2_1",
          scrambledWords: ["on Mondays", "English lessons", "We have", "."],
          correctAnswer: "We have English lessons on Mondays.",
          explanation: {
            analysis: "Trật tự câu cơ bản: S + V + O + Trạng từ chỉ thời gian.",
            explanation: "Chủ ngữ 'We', động từ 'have', tân ngữ 'English lessons', và cụm từ chỉ thời gian 'on Mondays'.",
            distractors: "Tránh đảo ngược cụm từ ghép đã được nhóm sẵn như 'on Mondays' hay 'English lessons'.",
            translation: "Chúng tôi có các bài học Tiếng Anh vào các ngày Thứ Hai."
          }
        },
        {
          id: "W2_2",
          scrambledWords: ["sports field", "has a big", "Our school", "."],
          correctAnswer: "Our school has a big sports field.",
          explanation: {
            analysis: "Cấu trúc miêu tả cơ sở vật chất sở hữu S + has + Adj + N.",
            explanation: "Chủ ngữ 'Our school', động từ sở hữu 'has', cụm danh từ làm tân ngữ 'a big sports field'.",
            distractors: "Tránh sắp xếp ngược 'sports big field'.",
            translation: "Trường của chúng tôi có một sân thể thao lớn."
          }
        },
        {
          id: "W2_3",
          scrambledWords: ["neat uniforms", "every morning", "Students wear", "."],
          correctAnswer: "Students wear neat uniforms every morning.",
          explanation: {
            analysis: "Thì hiện tại đơn diễn tả thói quen lặp lại thường xuyên.",
            explanation: "'Students' (S) + 'wear' (V) + 'neat uniforms' (O) + 'every morning' (Trạng từ chỉ tần suất).",
            distractors: "Lỗi đặt cụm thời gian 'every morning' chèn giữa động từ và tân ngữ.",
            translation: "Học sinh mặc đồng phục gọn gàng mỗi buổi sáng."
          }
        },
        {
          id: "W2_4",
          scrambledWords: ["his classmates", "football with", "Duy plays", "."],
          correctAnswer: "Duy plays football with his classmates.",
          explanation: {
            analysis: "Cấu trúc động từ đi kèm giới từ phối hợp 'play something with somebody'.",
            explanation: "'Duy plays' đi kèm môn thể thao 'football' và giới từ đồng hành 'with his classmates'.",
            distractors: "Không đặt 'his classmates' trước 'football'.",
            translation: "Duy chơi bóng đá với các bạn học của mình."
          }
        },
        {
          id: "W2_5",
          scrambledWords: ["and helpful", "The teachers", "are friendly", "."],
          correctAnswer: "The teachers are friendly and helpful.",
          explanation: {
            analysis: "Cấu trúc tính từ kép đi sau động từ nối Be 'S + be + Adj1 and Adj2'.",
            explanation: "Chủ ngữ số nhiều 'The teachers' đi với 'are', liên kết hai tính từ tích cực 'friendly and helpful'.",
            distractors: "Lỗi đảo ngược liên từ thành 'friendly helpful and'.",
            translation: "Các giáo viên thì thân thiện và giúp đỡ nhiệt tình."
          }
        }
      ],
      task3Title: "Task 3: Error Identification (Tìm lỗi sai trong câu)",
      task3Instruction: "Identify the underlined part A, B, C, or D that contains a grammatical error.",
      errorQuestions: [
        {
          id: "W3_1",
          sentenceText: "School finish at 4.30 p.m. every day.",
          partA: "finish",
          partB: "at",
          partC: "4.30 p.m.",
          partD: "every day",
          correctAnswer: "A",
          explanation: {
            analysis: "Sự hòa hợp giữa chủ ngữ và động từ ở thì hiện tại đơn.",
            explanation: "Chủ ngữ 'School' là danh từ số ít, do đó động từ 'finish' phải chia ở số ít thành 'finishes'.",
            distractors: "B, C, D đều đúng ngữ pháp: giới từ chỉ giờ 'at', trạng từ tần suất 'every day'.",
            translation: "Trường học kết thúc lúc 4h30 chiều mỗi ngày. -> 'finish' chuyển thành 'finishes'."
          }
        },
        {
          id: "W3_2",
          sentenceText: "There is twenty-five modern classrooms in my new school.",
          partA: "is",
          partB: "twenty-five",
          partC: "modern",
          partD: "in",
          correctAnswer: "A",
          explanation: {
            analysis: "Sự hòa hợp số ít/số nhiều với cấu trúc There is/are.",
            explanation: "Danh từ đứng sau là 'twenty-five modern classrooms' ở số nhiều, vì vậy động từ tobe phải chia là 'are' thay vì 'is'.",
            distractors: "B đúng từ chỉ số lượng; C đúng tính từ; D đúng giới từ chỉ nơi chốn.",
            translation: "Có 25 phòng học hiện đại trong trường mới của tôi. -> 'is' chuyển thành 'are'."
          }
        },
        {
          id: "W3_3",
          sentenceText: "Duy goes to school by foot every weekday morning.",
          partA: "goes",
          partB: "by",
          partC: "every",
          partD: "weekday",
          correctAnswer: "B",
          explanation: {
            analysis: "Cụm từ cố định chỉ phương thức di chuyển đi bộ.",
            explanation: "Đi bộ bằng chân là cụm từ 'on foot', không dùng 'by foot' như các phương tiện cơ giới.",
            distractors: "A chia đúng ngôi số ít; C và D đúng cụm trạng ngữ chỉ thời gian.",
            translation: "Duy đi bộ đến trường mỗi sáng ngày trong tuần. -> 'by' chuyển thành 'on'."
          }
        },
        {
          id: "W3_4",
          sentenceText: "We must to wear our uniforms on Mondays.",
          partA: "must",
          partB: "to wear",
          partC: "our",
          partD: "on",
          correctAnswer: "B",
          explanation: {
            analysis: "Cấu trúc ngữ pháp sau động từ khuyết thiếu 'must'.",
            explanation: "Sau động từ khuyết thiếu 'must' là động từ nguyên mẫu không 'to' (bare infinitive). Vì vậy 'to wear' sai, sửa thành 'wear'.",
            distractors: "A đúng động từ khuyết thiếu; C đúng tính từ sở hữu; D đúng giới từ đi với thứ trong tuần.",
            translation: "Chúng tôi phải mặc đồng phục vào các ngày Thứ Hai. -> 'to wear' chuyển thành 'wear'."
          }
        },
        {
          id: "W3_5",
          sentenceText: "Vy likes reading books on our modern library.",
          partA: "likes",
          partB: "reading",
          partC: "on",
          partD: "library",
          correctAnswer: "C",
          explanation: {
            analysis: "Cách dùng giới từ chỉ vị trí bên trong không gian.",
            explanation: "Thư viện là không gian khép kín, ta dùng giới từ 'in' (trong thư viện), không dùng 'on' (trên bề mặt).",
            distractors: "A chia đúng chủ ngữ Vy; B đúng động từ V-ing sau 'like'; D đúng danh từ.",
            translation: "Vy thích đọc sách trong thư viện hiện đại của chúng tôi. -> 'on' chuyển thành 'in'."
          }
        }
      ],
      task4Title: "Task 4: Paragraph Writing",
      task4Instruction: "Write a short paragraph (50-60 words) about your favorite room in your school. Mention its facilities and why you like it.",
      paragraphWriting: {
        promptText: "Write about your favorite school room, such as the library, computer room, or classroom. Mention its features and what you do there.",
        hintBox: ["clean and big", "many colorful textbooks", "smart computer screens", "practice speaking", "study peacefully", "feel happy", "helpful classmates"],
        maxWords: 60,
        sampleAnswers: [
          "My favorite room in my school is the library. It is clean, big, and has many colorful textbooks. I often go there with my friends in the afternoon to study peacefully. The librarian is very kind and helpful. I always feel happy and comfortable when reading books in this wonderful room.",
          "I love our school's computer room the most. It is modern and cool with twenty smart computer screens. During IT classes, my helpful classmates and I practice speaking English and play educational games here. It is an amazing place that makes learning very exciting and fun for everyone."
        ]
      }
    }
  }
};
