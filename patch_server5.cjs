const fs = require('fs');
let content = fs.readFileSync('server.ts', 'utf8');

// Replace audio duration constraints
content = content.replace(
  '* Lớp 7 (Grade 7): Script nghe dài tầm 60-70 giây. Bài đọc dài khoảng 100-120 từ.',
  '* Lớp 7 (Grade 7): Script nghe dài tầm 70-80 giây. Bài đọc dài khoảng 100-120 từ.'
);
content = content.replace(
  '* Lớp 8 (Grade 8): Script nghe dài tầm 70-90 giây. Bài đọc dài khoảng 120-150 từ.',
  '* Lớp 8 (Grade 8): Script nghe dài tầm 90-100 giây. Bài đọc dài khoảng 120-150 từ.'
);
content = content.replace(
  '* Lớp 9 (Grade 9): Script nghe dài tầm 90-180 giây. Bài đọc dài khoảng 150-250 từ.',
  '* Lớp 9 (Grade 9): Script nghe dài tầm 120-130 giây. Bài đọc dài khoảng 150-250 từ.'
);

// Enhance constraints about answers
const oldDistConstraint = `- PHÂN PHỐI ĐÁP ÁN ĐỒNG ĐỀU VÀ NGẪU NHIÊN: Đảm bảo các đáp án đúng (A, B, C, D) được phân bổ hoàn toàn ngẫu nhiên và cực kỳ cân bằng trong đề thi (ví dụ: KHÔNG có tình trạng mặc định toàn đáp án A hoặc toàn đáp án B, C, D, hoặc có nhiều câu liên tiếp có cùng một đáp án đúng). Hãy đan xen đủ các đáp án A, B, C, D rải đều cho các câu hỏi trắc nghiệm của toàn đề (mỗi đáp án chiếm khoảng 25%).`;
const newDistConstraint = `- PHÂN PHỐI ĐÁP ÁN ĐỒNG ĐỀU VÀ NGẪU NHIÊN: Đảm bảo các đáp án đúng (A, B, C, D) được phân bổ hoàn toàn ngẫu nhiên và cực kỳ cân bằng trong đề thi (ví dụ: KHÔNG có tình trạng mặc định toàn đáp án A hoặc toàn đáp án B, C, D, hoặc có nhiều câu liên tiếp có cùng một đáp án đúng). Hãy đan xen đủ các đáp án A, B, C, D rải đều cho các câu hỏi trắc nghiệm của toàn đề (mỗi đáp án chiếm khoảng 25%). Tuyệt đối tránh ra đề mà toàn bộ đáp án liên tiếp của 5 câu đều là A.
      - VỚI BÀI TẬP COMMUNICATION (SẮP XẾP CÂU): Đối với bài tập sắp xếp đoạn hội thoại / email / đoạn văn, hãy xáo trộn ngẫu nhiên thứ tự các câu gợi ý (a, b, c, d). Tuyệt đối ĐỪNG xếp theo thứ tự đúng luôn là a-b-c-d. Đáp án đúng nên là một trật tự xáo trộn như c-a-d-b, b-d-a-c, v.v...`;
content = content.replace(oldDistConstraint, newDistConstraint);

// Add audioScript3 and estimatedDurationSecs3
const oldTask3 = `                task3Title: { type: Type.STRING, description: "Task 3: True/False Questions" },
                task3Instruction: { type: Type.STRING },
                task3Questions: { type: Type.ARRAY, items: listeningQuestionSchema } // exactly 5 questions`;
const newTask3 = `                task3Title: { type: Type.STRING, description: "Task 3: True/False Questions" },
                task3Instruction: { type: Type.STRING },
                audioScript3: { type: Type.STRING, description: "Full audio transcript for task 3" },
                estimatedDurationSecs3: { type: Type.INTEGER, description: "e.g. 55" },
                task3Questions: { type: Type.ARRAY, items: listeningQuestionSchema } // exactly 5 questions`;
content = content.replace(oldTask3, newTask3);

const oldRequired = `              required: ["title", "task1Title", "task1Instruction", "audioScript1", "estimatedDurationSecs1", "task1Questions", "task2Title", "task2Instruction", "audioScript2", "estimatedDurationSecs2", "task2Questions", "task3Title", "task3Instruction", "task3Questions"]`;
const newRequired = `              required: ["title", "task1Title", "task1Instruction", "audioScript1", "estimatedDurationSecs1", "task1Questions", "task2Title", "task2Instruction", "audioScript2", "estimatedDurationSecs2", "task2Questions", "task3Title", "task3Instruction", "audioScript3", "estimatedDurationSecs3", "task3Questions"]`;
content = content.replace(oldRequired, newRequired);

fs.writeFileSync('server.ts', content, 'utf8');
console.log("Patched server.ts with constraints and schemas.");
