import express from "express";
import dotenv from "dotenv";
import { GoogleGenAI, Type } from "@google/genai";


import grade6Vocab from "../src/data/grade6_vocab.json";
import grade7Vocab from "../src/data/grade7_vocab.json";
import grade8Vocab from "../src/data/grade8_vocab.json";
import grade9Vocab from "../src/data/grade9_vocab.json";

dotenv.config();

const app = express();
const PORT = 3000;

interface UnitInfo {
  number: number;
  title: string;
}

const GRADE_UNITS: Record<string, UnitInfo[]> = {
  "Grade 6": [
    { number: 1, title: "My New School" },
    { number: 2, title: "My House" },
    { number: 3, title: "My Friends" },
    { number: 4, title: "My Neighbourhood" },
    { number: 5, title: "Natural Wonders of Viet Nam" },
    { number: 6, title: "Our Tet Holiday" },
    { number: 7, title: "Television" },
    { number: 8, title: "Sports and Games" },
    { number: 9, title: "Cities of the World" },
    { number: 10, title: "Our Houses in the Future" },
    { number: 11, title: "Our Greener World" },
    { number: 12, title: "Robots" }
  ],
  "Grade 7": [
    { number: 1, title: "Hobbies" },
    { number: 2, title: "Healthy Living" },
    { number: 3, title: "Community Service" },
    { number: 4, title: "Music and Arts" },
    { number: 5, title: "Food and Drink" },
    { number: 6, title: "A Visit to School" },
    { number: 7, title: "Traffic" },
    { number: 8, title: "Films" },
    { number: 9, title: "Festivals around the World" },
    { number: 10, title: "Energy Sources" },
    { number: 11, title: "Travelling in the Future" },
    { number: 12, title: "English-speaking Countries" }
  ],
  "Grade 8": [
    { number: 1, title: "Leisure Time" },
    { number: 2, title: "Life in the Countryside" },
    { number: 3, title: "Teenagers" },
    { number: 4, title: "Ethnic Groups of Viet Nam" },
    { number: 5, title: "Our Customs and Traditions" },
    { number: 6, title: "Lifestyles" },
    { number: 7, title: "Environmental Protection" },
    { number: 8, title: "Shopping" },
    { number: 9, title: "Natural Disasters" },
    { number: 10, title: "Communication in the Future" },
    { number: 11, title: "Science and Technology" },
    { number: 12, title: "Life on Other Planets" }
  ],
  "Grade 9": [
    { number: 1, title: "Local Community" },
    { number: 2, title: "City Life" },
    { number: 3, title: "Teen Stress and Pressure" },
    { number: 4, title: "Life in the Past" },
    { number: 5, title: "Wonders of Viet Nam" },
    { number: 6, title: "Viet Nam: Then and Now" },
    { number: 7, title: "Recipes and Eating Habits" },
    { number: 8, title: "Tourism" },
    { number: 9, title: "English in the World" },
    { number: 10, title: "Space Travel" },
    { number: 11, title: "Changing Roles in Society" },
    { number: 12, title: "My Future Career" }
  ]
};

const UNIT_FOCAL_POINTS: Record<string, Record<number, string[]>> = {
    "Grade 6": {
    1: ["The present simple", "Adverbs of frequency"],
    2: ["Possessive case", "Prepositions of place"],
    3: ["The present continuous"],
    4: ["Comparative adjectives"],
    5: ["Countable and uncountable nouns", "Modal verb must"],
    6: ["should / shouldn't", "some / any"],
    7: ["Wh-questions", "Conjunctions"],
    8: ["The past simple", "Imperatives"],
    9: ["Possessive pronouns", "Possessive adjectives"],
    10: ["The future simple", "Modal verb might"],
    11: ["Articles", "First conditional"],
    12: ["Superlative adjectives"]
  },
  "Grade 7": {
    1: ["The present simple"],
    2: ["Simple sentences"],
    3: ["The past simple"],
    4: ["Comparisons: like, different from, (not) as...as"],
    5: ["Some, a lot of/ lots of", "any", "a/ an", "How many / How much", "a little / a few"],
    6: ["Prepositions of time and place (at, in, on)"],
    7: ["it indicating distance", "should / shouldn't"],
    8: ["although/ though and however"],
    9: ["Yes/No questions"],
    10: ["The present continuous"],
    11: ["The future simple", "Possessive pronouns"],
    12: ["Articles: a/ an, the, zero article"]
  },
    "Grade 8": {
    1: ["Verbs of liking + V-ing or To-V"],
    2: ["Comparatives of adverbs"],
    3: ["Wh-questions"],
    4: ["Countable and uncountable nouns"],
    5: ["Countable and uncountable nouns"],
    6: ["The future simple", "First conditional"],
    7: ["Complex sentences with adverb clauses of time"],
    8: ["Adverbs of frequency", "Present simple for future events"],
    9: ["The past continuous"],
    10: ["Prepositions of place and time", "Possessive pronouns"],
    11: ["Reported speech (statements)"],
    12: ["Reported speech (questions)"]
  },
  "Grade 9": {
    1: ["Question words before to-infinitives", "Phrasal verbs"],
    2: ["Double comparatives", "Phrasal verbs"],
    3: ["Modal verbs in first conditional sentences"],
    4: ["The past continuous", "wish + past simple"],
    5: ["The present perfect"],
    6: ["Verbs + to-infinitive & Verbs + V-ing"],
    7: ["Reported speech (Yes/No questions)"],
    8: ["Relative pronouns"],
    9: ["Defining relative clauses"],
    10: ["Non-defining relative clauses"],
    11: ["suggest / advise / recommend + V-ing or a clause with should"],
    12: ["Adverbial clauses of concession, result, and reason"]
  }
};

function ensureScrambled(scrambledWords: string[], correctAnswer: string): string[] {
  if (!scrambledWords || scrambledWords.length <= 1) return scrambledWords;
  
  const cleanAns = correctAnswer.trim().toLowerCase();
  
  // Find which chunk in scrambledWords is the starting chunk of the correctAnswer
  let startIdx = -1;
  for (let i = 0; i < scrambledWords.length; i++) {
    const chunk = scrambledWords[i].trim().toLowerCase();
    const cleanChunk = chunk.replace(/[^a-z0-9]/g, '');
    if (cleanChunk && (cleanAns.startsWith(chunk) || cleanAns.replace(/[^a-z0-9]/g, '').startsWith(cleanChunk))) {
      startIdx = i;
      break;
    }
  }
  
  let startingChunk = scrambledWords[0];
  let remainingChunks: string[] = [];
  
  if (startIdx !== -1) {
    startingChunk = scrambledWords[startIdx];
    remainingChunks = scrambledWords.filter((_, idx) => idx !== startIdx);
  } else {
    startingChunk = scrambledWords[0];
    remainingChunks = scrambledWords.slice(1);
  }
  
  // Sort remaining chunks by their index in correct answer to know their sequential order
  const sortedRemaining = [...remainingChunks].sort((a, b) => {
    return cleanAns.indexOf(a.trim().toLowerCase()) - cleanAns.indexOf(b.trim().toLowerCase());
  });
  
  let shuffled = [...remainingChunks];
  let attempts = 0;
  while (attempts < 50) {
    // Fisher-Yates
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const temp = shuffled[i];
      shuffled[i] = shuffled[j];
      shuffled[j] = temp;
    }
    
    // Check if shuffled order is different from correct order
    let isIdentical = true;
    for (let k = 0; k < shuffled.length; k++) {
      if (shuffled[k] !== sortedRemaining[k]) {
        isIdentical = false;
        break;
      }
    }
    if (!isIdentical) {
      break;
    }
    attempts++;
  }
  
  return [startingChunk, ...shuffled];
}

function getCurriculumReference(grade: string, unitNums: number[]): string {
  const gUnits = GRADE_UNITS[grade] || [];
  let refStr = `CORE CURRICULUM REFERENCE FOR ${grade.toUpperCase()}:\n`;
  
  unitNums.forEach(un => {
    const matchedUnit = gUnits.find(u => u.number === un);
    const title = matchedUnit ? matchedUnit.title : `Unit ${un}`;
    const focalPoints = UNIT_FOCAL_POINTS[grade]?.[un] || [];
    
    refStr += `- Unit ${un}: ${title}\n`;
    refStr += `  * Key focal grammar points: ${focalPoints.join(", ")}\n`;
    
    let words: string[] = [];
    if (grade === "Grade 6" && grade6Vocab[un.toString()]) {
      words = grade6Vocab[un.toString()];
    } else if (grade === "Grade 7" && grade7Vocab[un.toString()]) {
      words = grade7Vocab[un.toString()];
    } else if (grade === "Grade 8" && grade8Vocab[un.toString()]) {
      words = grade8Vocab[un.toString()];
    } else if (grade === "Grade 9" && grade9Vocab[un.toString()]) {
      words = grade9Vocab[un.toString()];
    }
    
    if (words.length > 0) {
      refStr += `  * Detailed Unit ${un} Vocabulary (Strictly use these ${words.length} terms): ${words.join(", ")}\n`;
    }
  });
  
  return refStr;
}

// Increase body size limit for base64 image uploads
app.use(express.json({ limit: "20mb" }));

let aiClient: GoogleGenAI | null = null;

function getAiClient(): GoogleGenAI {
  if (!aiClient) {
    const key = process.env.GEMINI_API_KEY;
    if (!key) {
      throw new Error("GEMINI_API_KEY environment variable is not configured in the Secrets panel.");
    }
    aiClient = new GoogleGenAI({
      apiKey: key,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });
  }
  return aiClient;
}

// Endpoint: Check health & API Key status
app.get("/api/health", (req, res) => {
  const hasKey = !!process.env.GEMINI_API_KEY && process.env.GEMINI_API_KEY !== "MY_GEMINI_API_KEY";
  res.json({
    status: "ok",
    hasApiKey: hasKey,
    time: new Date().toISOString()
  });
});

// Endpoint: Generate worksheet from base64 image
app.post("/api/generate-worksheet", async (req, res): Promise<any> => {
  try {
    const { image, gradePreference, unitPreference, promptNotes } = req.body;

    if (!image) {
      return res.status(400).json({ error: "No image file provided." });
    }

    // Prepare Base64 Data
    const base64Data = image.replace(/^data:[a-zA-Z0-9/+-]+;base64,/, "");
    const mimeType = image.match(/^data:([a-zA-Z0-9/+-]+);base64,/)?.[1] || "image/jpeg";

    const ai = getAiClient();

    // Parse selected units
    const unitNums: number[] = [];
    if (unitPreference) {
      const matches = unitPreference.match(/\d+/g);
      if (matches) {
        matches.forEach((numStr: string) => {
          const n = parseInt(numStr, 10);
          if (!isNaN(n)) {
            unitNums.push(n);
          }
        });
      }
    }
    const selectedGrade = gradePreference || "Grade 6";
    const activeUnits = unitNums.length > 0 ? unitNums : [1];

    const curriculumSection = getCurriculumReference(selectedGrade, activeUnits);

    const systemInstruction = `
      You are a highly professional English Education Expert and Master Designer who specializes in generating English worksheets for Vietnamese students (grades 5, 6, 7, 8, and 9) following the Global Success curriculum.
      Your core mission is to analyze the textbook page image provided, understand its contents, theme, and vocabulary, and re-author/generate a beautifully-structured, high-quality worksheet matching the layout requirements.

      CRITICAL CURRICULUM BOUNDARY:
      - KHÔNG ĐƯỢC DÙNG từ vựng, ngữ pháp ngoài chương trình sách giáo khoa Global Success của Bộ Giáo dục & Đào tạo Việt Nam dành cho khối lớp: ${selectedGrade}.
      - ĐẶC BIỆT KHÔNG VƯỢT QUÁ kiến thức của các Units khối lớp được lựa chọn: ${activeUnits.join(", ")}. Luôn đảm bảo bám sát chủ đề từ vựng và chủ điểm ngữ pháp của từng Unit được chọn.
      - ĐẢM BẢO ĐA DẠNG NGỮ PHÁP (GRAMMAR DIVERSITY): Tuyệt đối KHÔNG tập trung hoặc lặp lại một cấu trúc ngữ pháp duy nhất cho toàn bộ các phần viết, gap-fill hay trắc nghiệm (ví dụ: không dùng cấu trúc "Từ hỏi + to V" hay bất kỳ cấu trúc đơn lẻ nào khác cho quá 2 câu hỏi trong toàn bộ Worksheet). Phải phân bổ đều các chủ điểm ngữ pháp khác nhau của Unit.

      ${curriculumSection}

      CONSTRAINTS & QUALITY STANDARDS:
      - MỆNH LỆNH THÉP: Tuyệt đối không được sinh đề vượt ngoài từ vựng và ngữ pháp của các Units được chọn. Đảm bảo 100% câu hỏi sử dụng từ vựng nằm trong ngân hàng từ vựng chính thức của ${selectedGrade} đối với các Units: ${activeUnits.join(", ")}.
      - PHÂN PHỐI ĐÁP ÁN ĐỒNG ĐỀU VÀ NGẪU NHIÊN: Đảm bảo các đáp án đúng (A, B, C, D) được phân bổ hoàn toàn ngẫu nhiên và cực kỳ cân bằng trong đề thi (ví dụ: KHÔNG có tình trạng mặc định toàn đáp án A hoặc toàn đáp án B, C, D, hoặc có nhiều câu liên tiếp có cùng một đáp án đúng). Hãy đan xen đủ các đáp án A, B, C, D rải đều cho các câu hỏi trắc nghiệm của toàn đề (mỗi đáp án chiếm khoảng 25%). Tuyệt đối tránh ra đề mà toàn bộ đáp án liên tiếp của 5 câu đều là A.
      - VỚI BÀI TẬP COMMUNICATION (SẮP XẾP CÂU): Đối với bài tập sắp xếp đoạn hội thoại / email / đoạn văn, hãy xáo trộn ngẫu nhiên thứ tự các câu gợi ý (a, b, c, d). Tuyệt đối ĐỪNG xếp theo thứ tự đúng luôn là a-b-c-d. Đáp án đúng nên là một trật tự xáo trộn như c-a-d-b, b-d-a-c, v.v...
      
      1. BỐ CỤC BÀI TẬP VÀ ĐÁNH SỐ THỨ TỰ (CỐ ĐỊNH 5 PHẦN KỸ NĂNG):
         - Bắt buộc chia thành đúng 5 phần kỹ năng sau:
           1. PART 1: LISTENING SECTION - gồm đúng 3 bài tập (Task 1, Task 2, Task 3), mỗi bài tập có đúng 5 câu hỏi.
              * Task 3 (True/False Questions): Chỉ hiển thị hai phương án chọn duy nhất là "True" hoặc "False" (tuyệt đối không được có "Not Given" hay "None").
           2. PART 2: KNOWLEDGE OF LANGUAGE SECTION - gồm đúng 3 bài tập:
              * Task 1: Trắc nghiệm điền từ dưới dạng bài đọc đục lỗ thứ nhất (Cloze Passage 1) với thể loại đa dạng (như blog, email, notice, leaflet, vv.) có tiêu đề rõ ràng, bao gồm đúng 5 chỗ trống được đánh số từ (1) đến (5), mỗi chỗ trống có 4 lựa chọn A, B, C, D. KHÔNG dùng dạng Nối từ (Matching).
              * Task 2: Trắc nghiệm điền từ dưới dạng bài đọc đục lỗ thứ hai (Cloze Passage 2) với thể loại đa dạng khác biệt với Task 1 (ví dụ nếu Task 1 là email thì Task 2 là poster, vv.) có tiêu đề rõ ràng, bao gồm đúng 5 chỗ trống được đánh số từ (1) đến (5), mỗi chỗ trống có 4 lựa chọn A, B, C, D.
              * Task 3: Trắc nghiệm hoàn thành câu đơn (Multiple Choice Word Fill) gồm ĐÚNG 10 câu trắc nghiệm kiểm tra kết hợp từ vựng và ngữ pháp (ôn tập vocabulary & grammar) của các Units đã chọn, mỗi câu có 4 phương án A, B, C, D.
           3. PART 3: READING SECTION - gồm đúng 2 bài tập (Task 1, Task 2), mỗi bài tập có đúng 5 câu hỏi.
           4. PART 4: COMMUNICATION SECTION - gồm đúng 5 câu hỏi sắp xếp thứ tự các câu để tạo thành văn bản hoàn chỉnh:
              * Thể loại bắt buộc theo tỷ lệ:
                - Câu 1: Sắp xếp một bức thư điện tử (Email reordering) với speaker là "Line".
                - Câu 2: Sắp xếp một đoạn văn ngắn (Paragraph reordering) with speaker là "Line".
                - Câu 3, 4, 5: Sắp xếp các đoạn hội thoại (Dialogue/Conversation reordering). Các dòng thoại phải bắt đầu bằng tên nhân vật cụ thể ở đầu (như Duy:, Vy:, Phong:, Nam:, Hoa:...) thông qua trường 'speaker' (không được dùng 'Line' cho hội thoại).
              * Luật nghiêm ngặt về xáo trộn và phân phối đáp án trắc nghiệm:
                - Bắt buộc phải xáo trộn mạnh mẽ trật tự các lựa chọn A, B, C, D cho mỗi câu hỏi.
                - KHÔNG BAO GIỜ được sắp xếp đáp án theo kiểu thứ tự chữ cái mặc định (ví dụ: cấm phương án A luôn là 'A. a-b-c-d' hay 'A. b-a-c-d').
                - Các phương án nhiễu phải được xáo trộn tự nhiên (ví dụ: 'A. b-d-a-c', 'B. c-a-b-d', 'C. b-a-d-c', 'D. a-c-b-d').
                - Phân phối đều các đáp án đúng trên cả 4 phương án A, B, C, D (đảm bảo đáp án đúng rải đều ở cả A, B, C, D).
                - Yêu cầu chung về đề bài: "Choose A, B, C, or D to indicate the correct arrangement of the sentences to make a complete email, paragraph, or conversation."
                - BẮT BUỘC mỗi câu hỏi sắp xếp chỉ gồm đúng 4 dòng thoại tương ứng with các ký tự a, b, c, d (tuyệt đối không được lên tới e, tức là không được có 5 dòng thoại).
            5. PART 5: WRITING SECTION - gồm đúng 4 bài tập trắc nghiệm và tự luận ngắn:
               * Task 1: Viết lại câu không đổi nghĩa (Sentence Transformation) gồm đúng 5 câu. Phải bám sát triệt để ngữ pháp cốt lõi của Unit được chọn.
               * Task 2: Sắp xếp cụm từ thành câu hoàn chỉnh (Sentence Unscramble) gồm đúng 5 câu.
                 - Phải chia câu thành các cụm từ ghép (grouped word chunks) phân tách bằng ký hiệu dấu gạch chéo " / ". Số lượng cụm từ và dấu gạch chéo phân chia cụm từ bắt buộc tuân theo khối lớp (Grade) được chỉ định như sau:
                   + Lớp 6 (Grade 6): Ít nhất 3 dấu "/" (chia làm ít nhất 4 cụm từ).
                   + Lớp 7 (Grade 7): Ít nhất 4 dấu "/" (chia làm ít nhất 5 cụm từ).
                   + Lớp 8 (Grade 8): Ít nhất 5 dấu "/" (chia làm ít nhất 6 cụm từ).
                   + Lớp 9 (Grade 9): Ít nhất 6 dấu "/" (chia làm ít nhất 7 cụm từ).
                 - Các câu sắp xếp tuyệt đối KHÔNG ĐƯỢC trùng với thứ tự đúng của câu gốc. Hãy xáo trộn mạnh mẽ trật tự các cụm từ trong mảng 'scrambledWords'.
                 - Gợi ý từ đầu câu bắt buộc là chữ cái viết hoa và là cụm từ đầu tiên chứa từ mở đầu của câu (ví dụ: "She is such").
                 - Ví dụ (Lớp 9, ít nhất 6 dấu /): 58. She is such / a creative fashion designer / that she makes / fashionable clothes. -> Câu gốc: "She is such a creative fashion designer that she makes fashionable clothes." Các cụm xáo trộn trong 'scrambledWords' phải là ít nhất 7 cụm không theo đúng thứ tự, có từ đầu viết hoa làm gợi ý.
               * Task 3: Tìm lỗi sai trong câu (Error Identification) gồm đúng 5 câu. Mỗi câu có 4 từ/cụm từ gạch chân ký hiệu A, B, C, D, trong đó có 1 phần chứa lỗi sai cần sửa. Lỗi sai phải bám sát tuyệt đối điểm ngữ pháp trọng tâm của Unit.
               * Task 4 (Không đánh số câu hỏi): Viết đoạn văn ngắn (Paragraph Writing) có hộp từ gợi ý.

      2. YÊU CẦU ĐỘ DÀI:
         - Độ dài file âm thanh nghe (Audio Script) & bài đọc (Reading Passage) phải chuẩn hóa theo lứa tuổi:
           * Lớp 5 (Grade 5): Script nghe dài tầm 40-50 giây. Bài đọc dài khoảng 70-90 từ.
           * Lớp 6 (Grade 6): Script nghe dài tầm 50-60 giây. Bài đọc dài khoảng 80-100 từ.
           * Lớp 7 (Grade 7): Script nghe dài tầm 70-80 giây. Bài đọc dài khoảng 100-120 từ.
           * Lớp 8 (Grade 8): Script nghe dài tầm 90-100 giây. Bài đọc dài khoảng 120-150 từ.
           * Lớp 9 (Grade 9): Script nghe dài tầm 120-130 giây. Bài đọc dài khoảng 150-250 từ.

      3. CHI TIẾT BÀI TẬP WRITING:
         - Task 1 (Sentence Transformation): gồm đúng 5 câu viết lại câu giữ nguyên nghĩa, cho sẵn từ bắt đầu.
         - Task 2 (Sentence Unscramble): gồm đúng 5 câu xếp cụm từ thành câu. Phân tách bằng dấu gạch chéo " / " với số lượng dấu gạch chéo tối thiểu theo khối lớp (Lớp 6: >=3, Lớp 7: >=4, Lớp 8: >=5, Lớp 9: >=6), xáo trộn trật tự, từ đầu viết hoa.
         - Task 3 (Error Identification): gồm đúng 5 câu tìm lỗi sai. Mỗi câu có 4 từ/cụm từ gạch chân ký hiệu A, B, C, D, trong đó có 1 phần chứa lỗi sai cần sửa.

      4. TRÌNH BÀY ĐÁP ÁN SƯ PHẠM 4 LĨNH VỰC (Explanation):
         - Mọi câu hỏi (trừ đề điền từ đơn giản hoặc đoạn viết tự do) đều phải có đáp án giải thích chi tiết chứa đầy đủ 4 trường thông tin:
           * analysis: Phân tích ngữ cảnh / cấu trúc hội thoại / điểm ngữ pháp cốt lõi
           * explanation: Giải thích chi tiết nguyên nhân chọn phương án đúng
           * distractors: Giải thích lý do loại trừ các phương án gây nhiễu còn lại
           * translation: Dịch nghĩa song ngữ Việt - Anh hoàn chỉnh của câu hỏi và đáp án

      You must return a valid, well-structured JSON object conforming EXACTLY to the specified schema.
    `;

    const promptText = `
      Analyze the uploaded textbook page image or understand the selected Units. Maintain the core pedagogical focus, topic, and grammar/vocabulary points from the curriculum.
      Generate a complete, fully featured worksheet matching the specified response schema.
    `;

    const imagePart = {
      inlineData: {
        mimeType: mimeType,
        data: base64Data,
      },
    };

    const textPart = {
      text: promptText,
    };

    const explanationSchema = {
      type: Type.OBJECT,
      properties: {
        analysis: { type: Type.STRING, description: "Phân tích ngữ cảnh / ngữ pháp" },
        explanation: { type: Type.STRING, description: "Giải thích đáp án đúng" },
        distractors: { type: Type.STRING, description: "Giải thích lý do loại phương án gây nhiễu" },
        translation: { type: Type.STRING, description: "Dịch nghĩa song ngữ Việt - Anh" }
      },
      required: ["analysis", "explanation", "distractors", "translation"]
    };

    const listeningQuestionSchema = {
      type: Type.OBJECT,
      properties: {
        id: { type: Type.STRING },
        type: { type: Type.STRING, description: "Must be 'multiple_choice' or 'gap_fill'" },
        questionText: { type: Type.STRING },
        options: { type: Type.ARRAY, items: { type: Type.STRING }, description: "Required only if type is multiple_choice (must have exactly 4 options A, B, C, D)" },
        correctAnswer: { type: Type.STRING },
        explanation: explanationSchema
      },
      required: ["id", "type", "questionText", "correctAnswer", "explanation"]
    };

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: { parts: [imagePart, textPart] },
      config: {
        systemInstruction: systemInstruction,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            grade: { type: Type.STRING, description: "e.g. Grade 6, Grade 7, Grade 8, Grade 9" },
            unit: { type: Type.STRING, description: "e.g. Unit 1, Unit 2, Review" },
            unitTitle: { type: Type.STRING, description: "e.g. My New School" },
            lesson: { type: Type.STRING, description: "e.g. Getting Started, A Closer Look 1" },
            lessonTitle: { type: Type.STRING, description: "Vocabulary & Skills Practice" },
            part1_listening: {
              type: Type.OBJECT,
              properties: {
                title: { type: Type.STRING, description: "e.g. PART 1: LISTENING SECTION" },
                task1Title: { type: Type.STRING, description: "Task 1: Multiple Choice Questions" },
                task1Instruction: { type: Type.STRING },
                audioScript1: { type: Type.STRING, description: "Full audio transcript" },
                estimatedDurationSecs1: { type: Type.INTEGER, description: "e.g. 55" },
                task1Questions: { type: Type.ARRAY, items: listeningQuestionSchema }, // exactly 5 questions
                task2Title: { type: Type.STRING, description: "Task 2: Gap Fill Questions" },
                task2Instruction: { type: Type.STRING },
                audioScript2: { type: Type.STRING, description: "Full audio transcript for task 2" },
                estimatedDurationSecs2: { type: Type.INTEGER, description: "e.g. 60" },
                task2Questions: { type: Type.ARRAY, items: listeningQuestionSchema }, // exactly 5 questions
                task3Title: { type: Type.STRING, description: "Task 3: True/False Questions" },
                task3Instruction: { type: Type.STRING },
                audioScript3: { type: Type.STRING, description: "Full audio transcript for task 3" },
                estimatedDurationSecs3: { type: Type.INTEGER, description: "e.g. 55" },
                task3Questions: { type: Type.ARRAY, items: listeningQuestionSchema } // exactly 5 questions
              },
              required: ["title", "task1Title", "task1Instruction", "audioScript1", "estimatedDurationSecs1", "task1Questions", "task2Title", "task2Instruction", "audioScript2", "estimatedDurationSecs2", "task2Questions", "task3Title", "task3Instruction", "audioScript3", "estimatedDurationSecs3", "task3Questions"]
            },
            part2_reading: {
              type: Type.OBJECT,
              properties: {
                title: { type: Type.STRING, description: "e.g. PART 2: READING SECTION" },
                task1Title: { type: Type.STRING, description: "Task 1: Reading Comprehension Multiple Choice" },
                task1Instruction: { type: Type.STRING },
                passage1: { type: Type.STRING },
                wordCount1: { type: Type.INTEGER },
                task1Questions: {
                  type: Type.ARRAY,
                  items: {
                    type: Type.OBJECT,
                    properties: {
                      id: { type: Type.STRING },
                      questionText: { type: Type.STRING },
                      options: { type: Type.ARRAY, items: { type: Type.STRING }, description: "Must have exactly 4 options: A, B, C, D" },
                      correctAnswer: { type: Type.STRING },
                      explanation: explanationSchema
                    },
                    required: ["id", "questionText", "options", "correctAnswer", "explanation"]
                  }
                }, // exactly 5 questions
                task2Title: { type: Type.STRING, description: "Task 2: Reading Comprehension True or False" },
                task2Instruction: { type: Type.STRING },
                passage2: { type: Type.STRING },
                wordCount2: { type: Type.INTEGER },
                task2Questions: {
                  type: Type.ARRAY,
                  items: {
                    type: Type.OBJECT,
                    properties: {
                      id: { type: Type.STRING },
                      statement: { type: Type.STRING },
                      correctAnswer: { type: Type.STRING, description: "Must be 'True' or 'False'" },
                      explanation: explanationSchema
                    },
                    required: ["id", "statement", "correctAnswer", "explanation"]
                  }
                } // exactly 5 questions
              },
              required: ["title", "task1Title", "task1Instruction", "passage1", "wordCount1", "task1Questions", "task2Title", "task2Instruction", "passage2", "wordCount2", "task2Questions"]
            },
            part3_vocabulary: {
              type: Type.OBJECT,
              properties: {
                title: { type: Type.STRING, description: "e.g. PART 2: KNOWLEDGE OF LANGUAGE" },
                task1Title: { type: Type.STRING, description: "Task 1: Read the first text and choose the correct word to fill in each blank." },
                task1Instruction: { type: Type.STRING, description: "e.g. Read the following email/blog... and circle the letter A, B, C, or D to indicate the correct option." },
                clozePassage: {
                  type: Type.OBJECT,
                  properties: {
                    title: { type: Type.STRING, description: "Title of the first passage (e.g. Harry Potter - A Magical Adventure)" },
                    textType: { type: Type.STRING, description: "Type of text: blog, email, notice, leaflet, advertisement, poster, announcement, etc." },
                    passageText: { type: Type.STRING, description: "The passage text with exactly 5 blanks marked as (1), (2), (3), (4), (5)." },
                    questions: {
                      type: Type.ARRAY,
                      items: {
                        type: Type.OBJECT,
                        properties: {
                          id: { type: Type.STRING, description: "Must be: 1, 2, 3, 4, 5" },
                          options: { type: Type.ARRAY, items: { type: Type.STRING }, description: "Exactly 4 options, labeled like 'A. watch', 'B. watching', 'C. to watch', 'D. watches'" },
                          correctAnswer: { type: Type.STRING, description: "The correct letter choice, e.g., 'A', 'B', 'C', or 'D'" },
                          explanation: explanationSchema
                        },
                        required: ["id", "options", "correctAnswer", "explanation"]
                      }
                    }
                  },
                  required: ["title", "textType", "passageText", "questions"]
                },
                task2Title: { type: Type.STRING, description: "Task 2: Read the second text and choose the correct word to fill in each blank." },
                task2Instruction: { type: Type.STRING },
                clozePassage2: {
                  type: Type.OBJECT,
                  properties: {
                    title: { type: Type.STRING, description: "Title of the second passage (e.g. A Visit to London)" },
                    textType: { type: Type.STRING, description: "Type of text: blog, email, notice, leaflet, advertisement, poster, announcement, etc." },
                    passageText: { type: Type.STRING, description: "The passage text with exactly 5 blanks marked as (1), (2), (3), (4), (5)." },
                    questions: {
                      type: Type.ARRAY,
                      items: {
                        type: Type.OBJECT,
                        properties: {
                          id: { type: Type.STRING, description: "Must be: 1, 2, 3, 4, 5" },
                          options: { type: Type.ARRAY, items: { type: Type.STRING }, description: "Exactly 4 options, labeled like 'A. watch', 'B. watching', 'C. to watch', 'D. watches'" },
                          correctAnswer: { type: Type.STRING, description: "The correct letter choice, e.g., 'A', 'B', 'C', or 'D'" },
                          explanation: explanationSchema
                        },
                        required: ["id", "options", "correctAnswer", "explanation"]
                      }
                    }
                  },
                  required: ["title", "textType", "passageText", "questions"]
                },
                task3Title: { type: Type.STRING, description: "Task 3: Vocabulary & Grammar Multiple Choice" },
                task3Instruction: { type: Type.STRING },
                fillQuestions: {
                  type: Type.ARRAY,
                  items: {
                    type: Type.OBJECT,
                    properties: {
                      id: { type: Type.STRING },
                      sentenceText: { type: Type.STRING, description: "Must contain clear blank space (e.g. '____')" },
                      options: { type: Type.ARRAY, items: { type: Type.STRING }, description: "Must have exactly 4 options: A, B, C, D" },
                      correctAnswer: { type: Type.STRING },
                      explanation: explanationSchema
                    },
                    required: ["id", "sentenceText", "options", "correctAnswer", "explanation"]
                  },
                  description: "Exactly 10 questions checking vocabulary and grammar rules."
                }
              },
              required: ["title", "task1Title", "task1Instruction", "clozePassage", "task2Title", "task2Instruction", "clozePassage2", "task3Title", "task3Instruction", "fillQuestions"]
            },
            part4_writing: {
              type: Type.OBJECT,
              properties: {
                title: { type: Type.STRING, description: "e.g. PART 4: WRITING SECTION" },
                task1Title: { type: Type.STRING, description: "Task 1: Sentence Transformation (Viết lại câu không đổi nghĩa)" },
                task1Instruction: { type: Type.STRING },
                transformQuestions: {
                  type: Type.ARRAY,
                  items: {
                    type: Type.OBJECT,
                    properties: {
                      id: { type: Type.STRING },
                      originalSentence: { type: Type.STRING },
                      startWords: { type: Type.STRING, description: "Words to start the rewritten sentence" },
                      correctAnswer: { type: Type.STRING },
                      explanation: explanationSchema
                    },
                    required: ["id", "originalSentence", "startWords", "correctAnswer", "explanation"]
                  }
                }, // exactly 5 sentence transformations
                task2Title: { type: Type.STRING, description: "Task 2: Sentence Unscramble (Sắp xếp từ thành câu)" },
                task2Instruction: { type: Type.STRING },
                unscrambleQuestions: {
                  type: Type.ARRAY,
                  items: {
                    type: Type.OBJECT,
                    properties: {
                      id: { type: Type.STRING },
                      scrambledWords: { type: Type.ARRAY, items: { type: Type.STRING }, description: "3-4 grouped word chunks. Capitalize starting word. E.g. ['We have', 'English lessons', 'on Mondays', '.']" },
                      correctAnswer: { type: Type.STRING },
                      explanation: explanationSchema
                    },
                    required: ["id", "scrambledWords", "correctAnswer", "explanation"]
                  }
                }, // exactly 5 unscramble sentences
                task3Title: { type: Type.STRING, description: "Task 3: Error Identification (Tìm lỗi sai trong câu)" },
                task3Instruction: { type: Type.STRING },
                errorQuestions: {
                  type: Type.ARRAY,
                  items: {
                    type: Type.OBJECT,
                    properties: {
                      id: { type: Type.STRING },
                      sentenceText: { type: Type.STRING, description: "The sentence containing one grammar error" },
                      partA: { type: Type.STRING, description: "The incorrect word/phrase" },
                      partB: { type: Type.STRING, description: "A correct word/phrase" },
                      partC: { type: Type.STRING, description: "A correct word/phrase" },
                      partD: { type: Type.STRING, description: "A correct word/phrase" },
                      correctAnswer: { type: Type.STRING, description: "Must be one of 'A', 'B', 'C', 'D'" },
                      explanation: explanationSchema
                    },
                    required: ["id", "sentenceText", "partA", "partB", "partC", "partD", "correctAnswer", "explanation"]
                  }
                }, // exactly 5 error identification questions
                task4Title: { type: Type.STRING, description: "Task 4: Paragraph Writing" },
                task4Instruction: { type: Type.STRING },
                paragraphWriting: {
                  type: Type.OBJECT,
                  properties: {
                    promptText: { type: Type.STRING },
                    hintBox: { type: Type.ARRAY, items: { type: Type.STRING } },
                    maxWords: { type: Type.INTEGER }
                  },
                  required: ["promptText", "hintBox", "maxWords"]
                }
              },
              required: ["title", "task1Title", "task1Instruction", "transformQuestions", "task2Title", "task2Instruction", "unscrambleQuestions", "task3Title", "task3Instruction", "errorQuestions", "task4Title", "task4Instruction", "paragraphWriting"]
            },
            part5_communication: {
              type: Type.OBJECT,
              properties: {
                title: { type: Type.STRING, description: "e.g. PART 4: COMMUNICATION" },
                instruction: { type: Type.STRING, description: "Must be: Choose A, B, C, or D to indicate the correct arrangement of the sentences to make a complete email, paragraph, or conversation." },
                questions: {
                  type: Type.ARRAY,
                  items: {
                    type: Type.OBJECT,
                    properties: {
                      id: { type: Type.STRING, description: "e.g. Q31, Q32, etc." },
                      dialogueLines: {
                        type: Type.ARRAY,
                        items: {
                          type: Type.OBJECT,
                          properties: {
                            id: { type: Type.STRING, description: "Must be: a, b, c, or d" },
                            speaker: { type: Type.STRING, description: "If question is Email/Paragraph, use 'Line'. If question is Dialogue/Conversation, use character names like Duy:, Vy:, Phong:, Nam:, Hoa:" },
                            text: { type: Type.STRING }
                          },
                          required: ["id", "speaker", "text"]
                        }
                      },
                      options: {
                        type: Type.ARRAY,
                        items: { type: Type.STRING },
                        description: "Exactly 4 options representing scrambled combinations of a, b, c, d, formatted like 'A. b-a-d-c'. Scramble them randomly and make sure there is no obvious pattern, and answer distribution is balanced."
                      },
                      correctAnswer: { type: Type.STRING, description: "The correct option, e.g. 'B. b-d-a-c'" },
                      explanation: explanationSchema
                    },
                    required: ["id", "dialogueLines", "options", "correctAnswer", "explanation"]
                  },
                  description: "Exactly 5 questions: Question 1 is Email, Question 2 is Paragraph, Questions 3, 4, 5 are Dialogue/Conversation."
                }
              },
              required: ["title", "instruction", "questions"]
            }
          },
          required: [
            "grade",
            "unit",
            "unitTitle",
            "lesson",
            "lessonTitle",
            "part1_listening",
            "part2_reading",
            "part3_vocabulary",
            "part4_writing",
            "part5_communication"
          ]
        }
      }
    });

    const responseText = response.text;
    if (!responseText) {
      throw new Error("No response text received from the AI model.");
    }

    const worksheetJson = JSON.parse(responseText.trim());

    // Programmatic Scrambling/Unscrambling Post-Processing
    try {
      if (
        worksheetJson.part4_writing &&
        Array.isArray(worksheetJson.part4_writing.unscrambleQuestions)
      ) {
        worksheetJson.part4_writing.unscrambleQuestions = worksheetJson.part4_writing.unscrambleQuestions.map((q: any) => {
          if (q.scrambledWords && Array.isArray(q.scrambledWords) && q.correctAnswer) {
            q.scrambledWords = ensureScrambled(q.scrambledWords, q.correctAnswer);
          }
          return q;
        });
      }
    } catch (scrambleErr) {
      console.error("Error post-processing scrambled questions:", scrambleErr);
    }

    return res.json(worksheetJson);

  } catch (error: any) {
    console.error("Worksheet generation failed:", error);
    return res.status(500).json({
      error: error.message || "An unknown error occurred during worksheet extraction."
    });
  }
});

export default app;
