export interface AnswerExplanation {
  analysis: string;     // Phân tích ngữ cảnh / ngữ pháp
  explanation: string;  // Giải thích đáp án đúng
  distractors: string;  // Giải thích lý do loại các phương án gây nhiễu
  translation: string;  // Dịch nghĩa song ngữ Việt - Anh
}

export interface ListeningQuestion {
  id: string;
  type: 'multiple_choice' | 'gap_fill';
  questionText: string;
  options?: string[]; // 4 options A, B, C, D
  correctAnswer: string;
  explanation?: AnswerExplanation;
}

export interface ListeningSection {
  title: string;
  task1Title: string;
  task1Instruction: string;
  task1Questions: ListeningQuestion[]; // 5 questions
  task2Title: string;
  task2Instruction: string;
  task2Questions: ListeningQuestion[]; // 5 questions
  task3Title?: string;
  task3Instruction?: string;
  task3Questions?: ListeningQuestion[]; // 5 questions (True/False)
  audioScript1?: string;
  audioScript2?: string;
  audioScript3?: string;
  estimatedDurationSecs1?: number; // e.g., 50 (seconds)
  estimatedDurationSecs2?: number; // e.g., 60 (seconds)
  estimatedDurationSecs3?: number; // e.g., 70 (seconds)
}

export interface ReadingMCQuestion {
  id: string;
  questionText: string;
  options: string[]; // 4 options A, B, C, D
  correctAnswer: string;
  explanation?: AnswerExplanation;
}

export interface ReadingTFQuestion {
  id: string;
  statement: string;
  correctAnswer: 'True' | 'False';
  explanation?: AnswerExplanation;
}

export interface ReadingSection {
  title: string;
  task1Title: string;
  task1Instruction: string;
  passage1: string;
  task1Questions: ReadingMCQuestion[]; // 5 questions
  task2Title: string;
  task2Instruction: string;
  passage2: string;
  task2Questions: ReadingTFQuestion[]; // 5 questions
  wordCount1?: number; // Word count for display
  wordCount2?: number; // Word count for display
}

export interface MatchingQuestion {
  id: string;
  word: string;
  meaningOrHint: string;
  imagePrompt?: string; // e.g. "compass", "calculator"
  explanation?: AnswerExplanation;
}

export interface VocabFillQuestion {
  id: string;
  sentenceText: string;
  options: string[]; // 4 options A, B, C, D
  correctAnswer: string;
  explanation?: AnswerExplanation;
}

export interface ClozeQuestion {
  id: string; // e.g. "1", "2", "3", "4", "5"
  options: string[]; // 4 options A, B, C, D
  correctAnswer: string;
  explanation?: AnswerExplanation;
}

export interface ClozePassage {
  title: string; // e.g. "Harry Potter - A Magical Adventure"
  textType: string; // e.g. "poster", "blog", "email", "notice", "leaflet", "advertisement"
  passageText: string; // e.g. "You should (1) ______ Harry Potter if you (2) _____ exciting..."
  questions: ClozeQuestion[]; // exactly 5 questions
}

export interface VocabularySection {
  title: string;
  task1Title: string;
  task1Instruction: string;
  clozePassage?: ClozePassage;
  matchingQuestions?: MatchingQuestion[]; // kept optional for safety
  task2Title: string;
  task2Instruction: string;
  clozePassage2?: ClozePassage;
  task3Title?: string;
  task3Instruction?: string;
  fillQuestions: VocabFillQuestion[]; // 10 questions
}

export interface CommunicationUtterance {
  id: string; // 'a', 'b', 'c', 'd'
  speaker: string;
  text: string;
}

export interface CommunicationQuestion {
  id: string; // Question index (e.g. "Q31")
  dialogueLines: CommunicationUtterance[]; // Scrambled 4 lines (a, b, c, d)
  options: string[]; // scrambled orders, e.g. ["A. a-b-c-d", "B. b-a-c-d", "C. a-c-b-d", "D. d-b-a-c"]
  correctAnswer: string; // e.g., "B. b-a-c-d" (The selected option)
  explanation?: AnswerExplanation;
}

export interface CommunicationSection {
  title: string;
  instruction: string;
  questions: CommunicationQuestion[]; // exactly 5 questions
}

export interface SentenceTransformQuestion {
  id: string;
  originalSentence: string;
  startWords?: string; // e.g. "Because Duy has..."
  correctAnswer: string;
  explanation?: AnswerExplanation;
}

export interface UnscrambleQuestion {
  id: string;
  scrambledWords?: string[]; // e.g. ["We have", "English lessons", "on Mondays", "."] -> Grouped, capitalize starting word, 3-4 parts
  sentenceText?: string;
  correctAnswer: string;
  explanation?: AnswerExplanation;
}

export interface ParagraphWritingPrompt {
  promptText: string;
  hintBox: string[];
  maxWords: number;
  sampleAnswers?: string[];
}

export interface ErrorIdentificationQuestion {
  id: string;
  sentenceText: string; // e.g. "School finish at 4.30 p.m. every day."
  partA: string; // e.g. "finish"
  partB: string; // e.g. "at"
  partC: string; // e.g. "every day"
  partD: string; // e.g. "every day" (or some other option)
  correctAnswer: "A" | "B" | "C" | "D";
  explanation?: AnswerExplanation;
}

export interface WritingSection {
  title: string;
  task1Title: string;
  task1Instruction: string;
  transformQuestions: SentenceTransformQuestion[]; // 5 questions
  task2Title: string;
  task2Instruction: string;
  unscrambleQuestions: UnscrambleQuestion[]; // 5 questions
  task3Title: string;
  task3Instruction: string;
  paragraphWriting: ParagraphWritingPrompt;
  task4Title?: string;
  task4Instruction?: string;
  errorQuestions?: ErrorIdentificationQuestion[]; // 5 questions
}

export interface WorksheetData {
  grade: string; // e.g. "Grade 6", "Grade 7", "Grade 8", "Grade 9"
  unit: string; // e.g. "Unit 1", "Review"
  unitTitle: string; // e.g. "My New School"
  lesson: string; // e.g. "Lesson 1"
  lessonTitle: string; // e.g. "Getting Started"
  part1_listening: ListeningSection;
  part2_reading: ReadingSection;
  part3_vocabulary: VocabularySection;
  part5_communication?: CommunicationSection;
  part4_writing: WritingSection;
}
