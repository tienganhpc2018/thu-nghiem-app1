import React, { useState, useRef, useEffect } from 'react';
import { 
  Upload, 
  Printer, 
  Eye, 
  EyeOff, 
  BookOpen, 
  Sparkles, 
  Phone, 
  Volume2, 
  Book, 
  FileText, 
  Edit, 
  RotateCcw, 
  Check, 
  AlertCircle,
  HelpCircle,
  GraduationCap,
  Calendar,
  Layers,
  FileCheck,
  CheckSquare,
  RefreshCw,
  XCircle,
  Info,
  ChevronDown,
  ChevronUp,
  MessageSquare,
  Plus
} from 'lucide-react';
import { SAMPLE_WORKSHEETS } from './components/SampleWorksheets';
import { WorksheetData, ListeningQuestion, ReadingMCQuestion, ReadingTFQuestion, MatchingQuestion, VocabFillQuestion, UnscrambleQuestion, CommunicationSection, CommunicationUtterance } from './types';

// Standard 12 Units for each of Grade 6 to Grade 9 (Global Success)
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

// Comprehensive list of key focal grammar and vocabulary points mapping to selected Units of Grades 6-9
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

const WordCountBar = ({ text }: { text: string }) => {
  const count = text ? text.trim().split(/\s+/).filter(Boolean).length : 0;
  const milestones = [100, 120, 150, 200, 250];
  const percentage = Math.min(100, (count / 250) * 100);
  return (
    <div className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3.5 mt-1 mb-4 print:hidden">
      <div className="flex justify-between items-center text-[10px] text-slate-500 font-bold mb-1.5">
        <span className="flex items-center gap-1">📏 Độ dài bài đọc: <strong className="text-emerald-700 text-xs">{count} từ</strong></span>
        {count < 100 ? (
          <span className="text-rose-600 font-black bg-rose-50 px-1.5 py-0.5 rounded border border-rose-100">⚠️ Hơi ngắn</span>
        ) : count < 150 ? (
          <span className="text-amber-600 font-black bg-amber-50 px-1.5 py-0.5 rounded border border-amber-100">✅ Đạt chuẩn cơ bản</span>
        ) : (
          <span className="text-emerald-600 font-black bg-emerald-50 px-1.5 py-0.5 rounded border border-emerald-100">🌟 Độ dài tối ưu</span>
        )}
      </div>
      <div className="relative w-full h-2.5 bg-slate-200 rounded-full mt-2.5 mb-1.5">
        <div 
          className="absolute top-0 left-0 h-full bg-gradient-to-r from-emerald-400 to-emerald-600 rounded-full transition-all duration-500"
          style={{ width: `${percentage}%` }}
        />
        {milestones.map((m) => {
          const leftPercent = (m / 250) * 100;
          const isActive = count >= m;
          return (
            <div 
              key={m} 
              className="absolute top-1/2 -translate-y-1/2 flex flex-col items-center"
              style={{ left: `${leftPercent}%` }}
            >
              <div className={`w-2 h-2 rounded-full border border-white transition-all ${isActive ? 'bg-emerald-600 scale-110' : 'bg-slate-400'}`} />
              <span className={`text-[8px] font-black mt-3 -translate-x-1/2 ${isActive ? 'text-emerald-800' : 'text-slate-400'}`}>
                {m}
              </span>
            </div>
          );
        })}
      </div>
      <div className="h-3" />
    </div>
  );
};

const SchoolSvg = () => (
  <svg viewBox="0 0 100 100" className="w-14 h-14 text-amber-500 print:text-amber-600 shrink-0 select-none">
    {/* Golden/Amber Apricot Blossom (Hoa Mai) design */}
    <g transform="translate(50, 50)">
      {/* 5 Petals */}
      {[0, 72, 144, 216, 288].map((angle, index) => (
        <path
          key={index}
          d="M 0 0 C -15 -35, 15 -35, 0 0"
          transform={`rotate(${angle})`}
          fill="#fbbf24"
          stroke="#f59e0b"
          strokeWidth="1.5"
          opacity="0.95"
        />
      ))}
      {/* Inner Petals accent */}
      {[0, 72, 144, 216, 288].map((angle, index) => (
        <path
          key={index}
          d="M 0 0 C -8 -20, 8 -20, 0 0"
          transform={`rotate(${angle})`}
          fill="#f59e0b"
          opacity="0.4"
        />
      ))}
      {/* Flower Center */}
      <circle cx="0" cy="0" r="10" fill="#eab308" stroke="#ca8a04" strokeWidth="1.5" />
      <circle cx="0" cy="0" r="6" fill="#fef08a" />
      {/* Flower Pistils */}
      {[0, 36, 72, 108, 144, 180, 216, 252, 288, 324].map((angle, index) => (
        <line
          key={index}
          x1="0"
          y1="0"
          x2="0"
          y2="-10"
          transform={`rotate(${angle})`}
          stroke="#ca8a04"
          strokeWidth="1"
          strokeLinecap="round"
        />
      ))}
    </g>
  </svg>
);

const StudentIllustSrv = ({ className = "w-14 h-14" }) => (
  <svg viewBox="0 0 100 100" className={`${className} text-purple-500`}>
    <circle cx="50" cy="35" r="18" fill="currentColor" opacity="0.3" stroke="currentColor" strokeWidth="2" />
    <path d="M20 80 C 20 60, 80 60, 80 80 Z" fill="currentColor" opacity="0.4" stroke="currentColor" strokeWidth="2" />
    <rect x="40" y="70" width="20" height="20" rx="2" fill="currentColor" opacity="0.8" />
    <circle cx="50" cy="30" r="3" fill="currentColor" />
    <path d="M35 32 Q 40 42 50 32" fill="none" stroke="currentColor" strokeWidth="2" />
  </svg>
);

const MatchingIllustSvg = ({ type }: { type?: string }) => {
  const baseClasses = "w-12 h-12 stroke-current text-blue-500";
  const safeType = type || "";
  switch (safeType.toLowerCase()) {
    case 'compass':
      return (
        <svg viewBox="0 0 24 24" className={baseClasses} fill="none" strokeWidth="1.5">
          <path d="M12 2v4M12 22v-2M8 12h8M10 6l-2 8h8l-2-8" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="12" cy="18" r="1.5" />
        </svg>
      );
    case 'calculator':
      return (
        <svg viewBox="0 0 24 24" className={baseClasses} fill="none" strokeWidth="1.5">
          <rect x="4" y="2" width="16" height="20" rx="2" strokeLinecap="round" strokeLinejoin="round" />
          <rect x="7" y="5" width="10" height="4" rx="1" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="8" cy="13" r="1" />
          <circle cx="12" cy="13" r="1" />
          <circle cx="16" cy="13" r="1" />
          <circle cx="8" cy="17" r="1" />
          <circle cx="12" cy="17" r="1" />
          <circle cx="16" cy="17" r="1" />
        </svg>
      );
    case 'pencil_sharpener':
    case 'sharpener':
      return (
        <svg viewBox="0 0 24 24" className={baseClasses} fill="none" strokeWidth="1.5">
          <rect x="5" y="5" width="14" height="14" rx="2" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="12" cy="12" r="3" />
          <line x1="12" y1="5" x2="12" y2="19" />
        </svg>
      );
    case 'book':
    case 'textbook':
      return (
        <svg viewBox="0 0 24 24" className={baseClasses} fill="none" strokeWidth="1.5">
          <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'sun':
    case 'sunburn':
      return (
        <svg viewBox="0 0 24 24" className={baseClasses} fill="none" strokeWidth="1.5">
          <circle cx="12" cy="12" r="5" />
          <path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42" strokeLinecap="round" />
        </svg>
      );
    case 'face':
    case 'acne':
      return (
        <svg viewBox="0 0 24 24" className={baseClasses} fill="none" strokeWidth="1.5">
          <circle cx="12" cy="12" r="10" />
          <path d="M8 14s1.5 2 4 2 4-2 4-2" strokeLinecap="round" />
          <line x1="9" y1="9" x2="9.01" y2="9" strokeWidth="2" strokeLinecap="round" />
          <line x1="15" y1="9" x2="15.01" y2="9" strokeWidth="2" strokeLinecap="round" />
          <circle cx="7" cy="12" r="1.5" fill="currentColor" />
          <circle cx="17" cy="11" r="1" fill="currentColor" />
        </svg>
      );
    case 'sneeze':
    case 'allergy':
      return (
        <svg viewBox="0 0 24 24" className={baseClasses} fill="none" strokeWidth="1.5">
          <path d="M20 16.2A4.5 4.5 0 0 0 17.5 8h-1.8A7 7 0 1 0 4 14.9" strokeLinecap="round" />
          <path d="M12 12v6M9 15l3 3 3-3" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'running':
    case 'active':
      return (
        <svg viewBox="0 0 24 24" className={baseClasses} fill="none" strokeWidth="1.5">
          <path d="M18 8a2 2 0 1 0 0-4 2 2 0 0 0 0 4zm-4 3l-1.5-3-3 2.5v5h2v-4l2-1.5" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M14 17l-4 4-2-2 4-4" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 24 24" className={baseClasses} fill="none" strokeWidth="1.5">
          <circle cx="12" cy="12" r="10" />
          <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" />
          <line x1="12" y1="17" x2="12.01" y2="17" strokeWidth="2" />
        </svg>
      );
  }
};

const WritingIllustSvg = ({ className = "w-14 h-14" }) => (
  <svg viewBox="0 0 100 100" className={`${className} text-orange-500`}>
    <rect x="20" y="20" width="60" height="65" rx="4" fill="currentColor" opacity="0.1" stroke="currentColor" strokeWidth="2" />
    <path d="M20 35 L80 35" stroke="currentColor" strokeWidth="2" opacity="0.5" />
    <path d="M20 50 L80 50" stroke="currentColor" strokeWidth="2" opacity="0.3" strokeDasharray="2" />
    <path d="M20 65 L80 65" stroke="currentColor" strokeWidth="2" opacity="0.3" strokeDasharray="2" />
    <path d="M55 25 L85 55 L75 65 L45 35 Z" fill="currentColor" opacity="0.5" stroke="currentColor" strokeWidth="1.5" />
    <circle cx="35" cy="70" r="5" fill="#f97316" />
  </svg>
);

const CustomQrCode = () => (
  <svg viewBox="0 0 100 100" className="w-16 h-16 text-slate-800 print:text-black">
    <rect x="5" y="5" width="90" height="90" fill="none" stroke="currentColor" strokeWidth="3" />
    <rect x="12" y="12" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="4" />
    <rect x="18" y="18" width="12" height="12" fill="currentColor" />
    <rect x="64" y="12" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="4" />
    <rect x="70" y="18" width="12" height="12" fill="currentColor" />
    <rect x="12" y="64" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="4" />
    <rect x="18" y="70" width="12" height="12" fill="currentColor" />
    <rect x="42" y="42" width="16" height="16" fill="currentColor" opacity="0.84" />
    <rect x="48" y="12" width="8" height="24" fill="currentColor" />
    <rect x="12" y="48" width="24" height="8" fill="currentColor" />
    <rect x="64" y="48" width="20" height="8" fill="currentColor" />
    <rect x="48" y="64" width="8" height="20" fill="currentColor" />
    <rect x="70" y="70" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" />
    <rect x="74" y="74" width="6" height="6" fill="currentColor" />
    <circle cx="50" cy="50" r="4.5" fill="#e11d48" />
  </svg>
);

// Dynamic 5-part worksheet template generator supporting multi-unit compilation
function generateCurriculumTemplate(grade: string, unitNumbers: number[], activeLessonPart: string): WorksheetData {
  const primaryUnitNum = unitNumbers[0] || 1;
  const gradeUnits = GRADE_UNITS[grade] || [];
  
  // Aggregate titles
  let titleString = "";
  let descriptionTitle = "";
  
  if (unitNumbers.length === 1) {
    const matched = gradeUnits.find(u => u.number === primaryUnitNum) || { title: "My New School" };
    titleString = matched.title;
    descriptionTitle = `Unit ${primaryUnitNum}: ${matched.title}`;
  } else {
    const titles = unitNumbers.map(n => {
      const matched = gradeUnits.find(u => n === u.number);
      return matched ? `U${n} (${matched.title})` : `Unit ${n}`;
    });
    titleString = "Revision & Midterm Review";
    descriptionTitle = `Revision: ${titles.join(" & ")}`;
  }

  if (grade === "NEVER_MATCH_GRADE_5") {
    return {
      grade: "Grade 5",
      unit: unitNumbers.length === 1 ? `Unit ${primaryUnitNum}` : `Review`,
      unitTitle: titleString,
      lesson: `Lesson – ${activeLessonPart}`,
      lessonTitle: "Vocabulary & Practice Tasks",
      part1_listening: {
        title: "PART 1: LISTENING SECTION",
        task1Title: "Task 1: Multiple Choice Questions",
        task1Instruction: "Listen and choose the correct answer A, B, C, or D.",
        audioScript1: "Hi, I am Nam. I am ten years old. I live in a beautiful house in Hanoi with my family. My favourite subject is English. I usually read books and play sports with my friends after school. On weekends, we go to the park to fly kites.",
        estimatedDurationSecs1: 40,
        task1Questions: [
          {
            id: "L1_1",
            type: "multiple_choice",
            questionText: "How old is Nam?",
            options: ["A. Nine", "B. Ten", "C. Eleven", "D. Twelve"],
            correctAnswer: "B. Ten",
            explanation: {
              analysis: "Hỏi tuổi của Nam.",
              explanation: "Bài nghe nói: 'I am ten years old.'",
              distractors: "A, C, D không đúng tuổi Nam.",
              translation: "Nam bao nhiêu tuổi? - B. Mười tuổi."
            }
          },
          {
            id: "L1_2",
            type: "multiple_choice",
            questionText: "Where does Nam live?",
            options: ["A. Hanoi", "B. Hue", "C. Danang", "D. Saigon"],
            correctAnswer: "A. Hanoi",
            explanation: {
              analysis: "Hỏi nơi ở của Nam.",
              explanation: "Bài nghe nói: 'I live in a beautiful house in Hanoi.'",
              distractors: "Các phương án khác là thành phố khác.",
              translation: "Nam sống ở đâu? - A. Hà Nội."
            }
          },
          {
            id: "L1_3",
            type: "multiple_choice",
            questionText: "What is Nam's favourite subject?",
            options: ["A. Maths", "B. Science", "C. English", "D. Art"],
            correctAnswer: "C. English",
            explanation: {
              analysis: "Hỏi môn học yêu thích.",
              explanation: "Bài nghe nói: 'My favourite subject is English.'",
              distractors: "A, B, D không được chọn làm môn yêu thích.",
              translation: "Môn học yêu thích của Nam là gì? - C. Tiếng Anh."
            }
          },
          {
            id: "L1_4",
            type: "multiple_choice",
            questionText: "Who does Nam play sports with after school?",
            options: ["A. His brother", "B. His teacher", "C. His parents", "D. His friends"],
            correctAnswer: "D. His friends",
            explanation: {
              analysis: "Hỏi bạn chơi cùng thể thao.",
              explanation: "Bài nghe nói: 'play sports with my friends after school.'",
              distractors: "A, B, C không đúng nhân vật chơi cùng.",
              translation: "Nam chơi thể thao cùng ai sau giờ học? - D. Bạn của cậu ấy."
            }
          },
          {
            id: "L1_5",
            type: "multiple_choice",
            questionText: "What do they do on weekends in the park?",
            options: ["A. Fly kites", "B. Play football", "C. Ride bikes", "D. Run around"],
            correctAnswer: "A. Fly kites",
            explanation: {
              analysis: "Hoạt động công viên cuối tuần.",
              explanation: "Bài nghe nói: 'On weekends, we go to the park to fly kites.'",
              distractors: "B, C, D không phải hoạt động Nam kể.",
              translation: "Họ làm gì ở công viên vào cuối tuần? - A. Thả diều."
            }
          }
        ],
        task2Title: "Task 2: Gap Fill Questions",
        task2Instruction: "Listen and fill in each blank with ONE word.",
        audioScript2: "This is my school. It has a big garden with many green trees. We have English lessons on Tuesdays and Thursdays. In the afternoon, we study in the library or play games on the school computer.",
        estimatedDurationSecs2: 35,
        task2Questions: [
          {
            id: "L2_1",
            type: "gap_fill",
            questionText: "Nam's school has a big ________ with green trees.",
            correctAnswer: "garden",
            explanation: {
              analysis: "Từ chỉ bộ phận của trường học.",
              explanation: "Nghe thấy: 'It has a big garden...'",
              distractors: "Không.",
              translation: "Trường học của Nam có một khu vườn lớn."
            }
          },
          {
            id: "L2_2",
            type: "gap_fill",
            questionText: "The trees in the school garden are ________.",
            correctAnswer: "green",
            explanation: {
              analysis: "Màu sắc của cây cối.",
              explanation: "Nghe thấy: 'many green trees.'",
              distractors: "Không.",
              translation: "Cây cối trong vườn trường màu xanh."
            }
          },
          {
            id: "L2_3",
            type: "gap_fill",
            questionText: "Nam has English lessons on Tuesdays and ________.",
            correctAnswer: "Thursdays",
            explanation: {
              analysis: "Thứ trong tuần có môn học.",
              explanation: "Nghe thấy: 'on Tuesdays and Thursdays.'",
              distractors: "Không.",
              translation: "Nam có tiết tiếng Anh vào thứ Ba và thứ Năm."
            }
          },
          {
            id: "L2_4",
            type: "gap_fill",
            questionText: "In the afternoon, they study in the ________.",
            correctAnswer: "library",
            explanation: {
              analysis: "Nơi học sinh tự học buổi chiều.",
              explanation: "Nghe thấy: 'study in the library...'",
              distractors: "Không.",
              translation: "Vào buổi chiều, họ học tập trong thư viện."
            }
          },
          {
            id: "L2_5",
            type: "gap_fill",
            questionText: "They play games on the school ________.",
            correctAnswer: "computer",
            explanation: {
              analysis: "Dụng cụ dùng chơi game.",
              explanation: "Nghe thấy: 'play games on the school computer.'",
              distractors: "Không.",
              translation: "Họ chơi trò chơi trên máy tính của trường."
            }
          }
        ]
      },
      part2_reading: {
        title: "PART 2: READING SECTION",
        task1Title: "Task 1: Reading Comprehension Multiple Choice",
        task1Instruction: "Read the story of Hoa and choose the best option.",
        passage1: "Hoa is a student in class 5A. Her family has four people: her parents, her brother, and her. Her father is a teacher. Her mother is a doctor. They live in a small town. Hoa likes cooking and reading books. She wants to be a writer in the future because she loves writing stories.",
        wordCount1: 65,
        task1Questions: [
          {
            id: "R1_1",
            questionText: "What class is Hoa in?",
            options: ["A. Class 5A", "B. Class 5B", "C. Class 6A", "D. Class 6B"],
            correctAnswer: "A. Class 5A",
            explanation: {
              analysis: "Hỏi lớp học của Hoa.",
              explanation: "Hoa is a student in class 5A.",
              distractors: "Các phương án khác sai tên lớp.",
              translation: "Hoa học lớp nào? - A. Lớp 5A."
            }
          },
          {
            id: "R1_2",
            questionText: "How many people are there in Hoa's family?",
            options: ["A. Three", "B. Four", "C. Five", "D. Six"],
            correctAnswer: "B. Four",
            explanation: {
              analysis: "Hỏi số thành viên gia đình.",
              explanation: "Her family has four people.",
              distractors: "A, C, D sai số lượng.",
              translation: "Gia đình Hoa có bao nhiêu người? - B. Bốn người."
            }
          },
          {
            id: "R1_3",
            questionText: "What does Hoa's mother do?",
            options: ["A. Teacher", "B. Nurse", "C. Doctor", "D. Writer"],
            correctAnswer: "C. Doctor",
            explanation: {
              analysis: "Nghề nghiệp của mẹ Hoa.",
              explanation: "Her mother is a doctor.",
              distractors: "A là nghề của bố; B, D không đúng.",
              translation: "Mẹ của Hoa làm nghề gì? - C. Bác sĩ."
            }
          },
          {
            id: "R1_4",
            questionText: "What does Hoa like doing?",
            options: ["A. Playing sports", "B. Singing songs", "C. Cooking & reading", "D. Flying kites"],
            correctAnswer: "C. Cooking & reading",
            explanation: {
              analysis: "Sở thích của Hoa.",
              explanation: "Hoa likes cooking and reading books.",
              distractors: "A, B, D không được nói đến.",
              translation: "Hoa thích làm gì? - C. Nấu ăn và đọc sách."
            }
          },
          {
            id: "R1_5",
            questionText: "Why does Hoa want to be a writer?",
            options: ["A. She loves drawing", "B. She loves writing stories", "C. She wants to help people", "D. She wants to teach"],
            correctAnswer: "B. She loves writing stories",
            explanation: {
              analysis: "Lý do muốn làm nhà văn.",
              explanation: "because she loves writing stories.",
              distractors: "A, C, D không đúng lý do trong bài.",
              translation: "Tại sao Hoa muốn trở thành nhà văn? - B. Vì cô ấy thích viết truyện."
            }
          }
        ],
        task2Title: "Task 2: Reading Comprehension True/False",
        task2Instruction: "Read the story of Hoa again. Write True or False for each statement.",
        passage2: "Hoa is a student in class 5A. Her family has four people: her parents, her brother, and her. Her father is a teacher. Her mother is a doctor. They live in a small town. Hoa likes cooking and reading books. She wants to be a writer in the future because she loves writing stories.",
        task2Questions: [
          {
            id: "R2_1",
            statement: "Hoa is in Class 5A.",
            correctAnswer: "True",
            explanation: {
              analysis: "Kiểm tra lớp học.",
              explanation: "Đúng theo câu 'Hoa is a student in class 5A.'",
              distractors: "Không.",
              translation: "Hoa học lớp 5A. - True."
            }
          },
          {
            id: "R2_2",
            statement: "Hoa's family has five people.",
            correctAnswer: "False",
            explanation: {
              analysis: "Kiểm tra số người.",
              explanation: "Bài đọc nói: 'Her family has four people'.",
              distractors: "Không.",
              translation: "Gia đình Hoa có 5 người. - False."
            }
          },
          {
            id: "R2_3",
            statement: "Hoa's father is a teacher.",
            correctAnswer: "True",
            explanation: {
              analysis: "Kiểm tra nghề nghiệp của bố.",
              explanation: "Bài đọc nói: 'Her father is a teacher.'",
              distractors: "Không.",
              translation: "Bố Hoa là giáo viên. - True."
            }
          },
          {
            id: "R2_4",
            statement: "Hoa lives in a big city.",
            correctAnswer: "False",
            explanation: {
              analysis: "Kiểm tra nơi ở.",
              explanation: "Bài đọc nói: 'They live in a small town.'",
              distractors: "Không.",
              translation: "Hoa sống ở thành phố lớn. - False."
            }
          },
          {
            id: "R2_5",
            statement: "Hoa wants to be a writer in the future.",
            correctAnswer: "True",
            explanation: {
              analysis: "Kiểm tra ước mơ tương lai.",
              explanation: "Bài đọc nói: 'She wants to be a writer in the future.'",
              distractors: "Không.",
              translation: "Hoa muốn trở thành nhà văn trong tương lai. - True."
            }
          }
        ]
      },
      part3_vocabulary: {
        title: "PART 3: VOCABULARY SECTION",
        task1Title: "Task 1: Matching Vocabulary",
        task1Instruction: "Match the words on the left with their correct descriptive hints on the right.",
        matchingQuestions: [
          {
            id: "V1_1",
            word: "Hobby",
            meaningOrHint: "An activity you enjoy doing in your free time.",
            explanation: {
              analysis: "Định nghĩa sở thích.",
              explanation: "Sở thích ('Hobby') là hoạt động làm lúc rảnh rỗi.",
              distractors: "Phân biệt với môn học.",
              translation: "Hobby - Sở thích."
            }
          },
          {
            id: "V1_2",
            word: "Picnic",
            meaningOrHint: "An outdoor meal where you sit on a blanket.",
            explanation: {
              analysis: "Định nghĩa bữa dã ngoại.",
              explanation: "Dã ngoại ('Picnic') là bữa ăn ngoài trời.",
              distractors: "Phân biệt với lớp học.",
              translation: "Picnic - Bữa dã ngoại ngoài trời."
            }
          },
          {
            id: "V1_3",
            word: "Fairytale",
            meaningOrHint: "An old traditional story with magic and characters.",
            explanation: {
              analysis: "Định nghĩa truyện cổ tích.",
              explanation: "Truyện cổ tích ('Fairytale') chứa các yếu tố phép thuật.",
              distractors: "Không phải sách khoa học.",
              translation: "Fairytale - Truyện cổ tích."
            }
          },
          {
            id: "V1_4",
            word: "Festival",
            meaningOrHint: "A traditional celebration with special events and food.",
            explanation: {
              analysis: "Định nghĩa lễ hội.",
              explanation: "Lễ hội ('Festival') là sự kiện kỷ niệm truyền thống.",
              distractors: "Phân biệt với ngày đi học.",
              translation: "Festival - Lễ hội."
            }
          },
          {
            id: "V1_5",
            word: "Dream",
            meaningOrHint: "Something you hope to achieve or have in the future.",
            explanation: {
              analysis: "Định nghĩa ước mơ.",
              explanation: "Ước mơ ('Dream') là mong muốn đạt được trong tương lai.",
              distractors: "Không phải quá khứ.",
              translation: "Dream - Ước mơ."
            }
          }
        ],
        task2Title: "Task 2: Multiple Choice Word Fill",
        task2Instruction: "Choose the correct word A, B, C, or D to complete each sentence.",
        fillQuestions: [
          {
            id: "V2_1",
            sentenceText: "I usually go to school by ________ because my house is near.",
            options: ["A. plane", "B. bicycle", "C. boat", "D. helicopter"],
            correctAnswer: "B. bicycle",
            explanation: {
              analysis: "Phương tiện đi lại phù hợp cho học sinh.",
              explanation: "Đi học gần nhà bằng 'bicycle' (xe đạp) là phù hợp nhất.",
              distractors: "A, C, D không thực tế với việc đi học hàng ngày.",
              translation: "Tôi thường đến trường bằng xe đạp vì nhà tôi ở gần."
            }
          },
          {
            id: "V2_2",
            sentenceText: "My future job is to be a ________ because I want to teach kids.",
            options: ["A. teacher", "B. pilot", "C. cook", "D. farmer"],
            correctAnswer: "A. teacher",
            explanation: {
              analysis: "Từ vựng chỉ nghề dạy học.",
              explanation: "Muốn dạy trẻ em ('teach kids') thì nghề phù hợp là 'teacher' (giáo viên).",
              distractors: "B, C, D không có nhiệm vụ dạy học sinh.",
              translation: "Công việc tương lai của tôi là giáo viên vì tôi muốn dạy học."
            }
          },
          {
            id: "V2_3",
            sentenceText: "We always decorate our house with flowers before the ________ festival.",
            options: ["A. homework", "B. class", "C. Tet", "D. uniform"],
            correctAnswer: "C. Tet",
            explanation: {
              analysis: "Lễ hội truyền thống của Việt Nam.",
              explanation: "Trang trí nhà cửa bằng hoa trước ngày Tết ('Tet').",
              distractors: "A, B, D không phải lễ hội.",
              translation: "Chúng tôi luôn trang trí nhà cửa bằng hoa trước lễ hội Tết."
            }
          },
          {
            id: "V2_4",
            sentenceText: "On Sundays, we love going to the park to ________ beautiful kites.",
            options: ["A. swim", "B. fly", "C. sing", "D. draw"],
            correctAnswer: "B. fly",
            explanation: {
              analysis: "Sự kết hợp động từ đi với diều 'kites'.",
              explanation: "Hành động phù hợp với diều là 'fly' (thả diều).",
              distractors: "A, C, D không đi với từ 'kites'.",
              translation: "Vào các ngày Chủ Nhật, chúng tôi thích đến công viên thả diều."
            }
          },
          {
            id: "V2_5",
            sentenceText: "My brother enjoys reading storybooks about ________ and magic.",
            options: ["A. homework", "B. lessons", "C. princes", "D. computers"],
            correctAnswer: "C. princes",
            explanation: {
              analysis: "Nhân vật trong truyện cổ tích.",
              explanation: "Truyện cổ tích kỳ diệu ('magic') thường có hoàng tử ('princes').",
              distractors: "A, B, D không liên quan truyện cổ tích.",
              translation: "Anh trai tôi thích đọc truyện về hoàng tử và phép thuật."
            }
          }
        ]
      },
      part5_communication: {
        title: "PART 4: COMMUNICATION & SPEAKING",
        instruction: "Choose A, B, C, or D to indicate the correct arrangement of the sentences to make a complete email, paragraph, or conversation.",
        questions: [
          {
            id: "Q31",
            dialogueLines: [
              { id: "a", speaker: "", text: "I hope you can come to my party." },
              { id: "b", speaker: "", text: "Dear Hoa," },
              { id: "c", speaker: "", text: "It starts at 6 PM on Sunday." },
              { id: "d", speaker: "", text: "I am having a small birthday party at my house." }
            ],
            options: ["A. b-d-c-a", "B. b-c-d-a", "C. d-b-c-a", "D. b-a-d-c"],
            correctAnswer: "A. b-d-c-a",
            explanation: {
              analysis: "Arranging sentences to form a birthday invitation email.",
              explanation: "Starts with greeting 'Dear Hoa,' (b), state the main purpose 'I am having a small birthday...' (d), mention the time (c), and end with hope (a). Correct order: b - d - c - a.",
              distractors: "Other options start with body text or put the greeting in the middle.",
              translation: "Thư mời: / b. Hoa thân mến, / d. Mình đang tổ chức một bữa tiệc sinh nhật nhỏ tại nhà. / c. Nó bắt đầu lúc 6 giờ tối Chủ Nhật. / a. Mình hy vọng bạn có thể đến dự tiệc."
            }
          },
          {
            id: "Q32",
            dialogueLines: [
              { id: "a", speaker: "", text: "First, we pack some sandwiches and water." },
              { id: "b", speaker: "", text: "We always enjoy our school picnics very much." },
              { id: "c", speaker: "", text: "Finally, we play games and sing songs under the trees." },
              { id: "d", speaker: "", text: "Then, we travel to the green forest by school bus." }
            ],
            options: ["A. b-a-d-c", "B. a-b-d-c", "C. b-c-a-d", "D. d-a-b-c"],
            correctAnswer: "A. b-a-d-c",
            explanation: {
              analysis: "Arranging paragraph sentences describing a school picnic sequentially.",
              explanation: "Introduction sentence 'We always enjoy our...' (b), first step 'First,...' (a), next step 'Then,...' (d), and final step 'Finally,...' (c). Correct order: b - a - d - c.",
              distractors: "Other options break the temporal sequencing adverbs.",
              translation: "Đoạn văn: / b. Chúng tôi luôn rất thích các buổi dã ngoại của trường. / a. Đầu tiên, chúng tôi chuẩn bị bánh mì kẹp và nước uống. / d. Sau đó, chúng tôi di chuyển đến khu rừng xanh bằng xe buýt trường học. / c. Cuối cùng, chúng tôi chơi trò chơi và hát dưới tán cây."
            }
          },
          {
            id: "Q33",
            dialogueLines: [
              { id: "a", speaker: "Duy", text: "I want to be a teacher because I love teaching kids." },
              { id: "b", speaker: "Nam", text: "What is your future dream job, Duy?" },
              { id: "c", speaker: "Duy", text: "That is a great job. I hope your dream comes true." },
              { id: "d", speaker: "Nam", text: "I want to be a doctor to help sick people." }
            ],
            options: ["A. b-a-d-c", "B. b-d-a-c", "C. a-b-d-c", "D. b-c-a-d"],
            correctAnswer: "A. b-a-d-c",
            explanation: {
              analysis: "Arranging a dialogue between Nam and Duy about dream jobs.",
              explanation: "Nam asks Duy about dream job (b), Duy answers (a), Nam shares his own dream (d), Duy congratulates and encourages Nam (c). Correct order: b - a - d - c.",
              distractors: "Other options put replies before questions.",
              translation: "Duy & Nam: / Nam: Công việc mơ ước tương lai của bạn là gì, Duy? / Duy: Mình muốn trở thành giáo viên vì mình yêu thích dạy học. Còn bạn? / Nam: Mình muốn làm bác sĩ để giúp đỡ người ốm. / Duy: Đó là một công việc tuyệt vời. Hy vọng ước mơ của bạn thành sự thật."
            }
          },
          {
            id: "Q34",
            dialogueLines: [
              { id: "a", speaker: "Hoa", text: "My favorite story is Cinderella. The main character is very kind." },
              { id: "b", speaker: "Lan", text: "I like that story too. She has a beautiful dress." },
              { id: "c", speaker: "Hoa", text: "Lan, what is your favorite fairy tale?" },
              { id: "d", speaker: "Lan", text: "I love reading Snow White. What about you, Hoa?" }
            ],
            options: ["A. c-d-a-b", "B. c-a-d-b", "C. a-b-c-d", "D. d-c-a-b"],
            correctAnswer: "A. c-d-a-b",
            explanation: {
              analysis: "Arranging a dialogue about favorite fairytales.",
              explanation: "Hoa asks Lan (c), Lan answers and asks back (d), Hoa shares (a), Lan agrees and comments (b). Correct order: c - d - a - b.",
              distractors: "Other options disrupt the response flow.",
              translation: "Hoa & Lan: / Hoa: Lan ơi, truyện cổ tích yêu thích của bạn là gì? / Lan: Mình thích đọc truyện Bạch Tuyết. Còn bạn thì sao, Hoa? / Hoa: Truyện yêu thích của mình là Lọ Lem. Nhân vật chính rất nhân hậu. / Lan: Mình cũng thích truyện đó. Cô ấy có bộ váy rất đẹp."
            }
          }
        ]
      },
      part4_writing: {
        title: "PART 5: WRITING SECTION",
        task1Title: "Task 1: Sentence Transformation",
        task1Instruction: "Rewrite the sentences so that they have the same meaning.",
        transformQuestions: [
          {
            id: "W1_1",
            originalSentence: "My house has four rooms.",
            correctAnswer: "There are four rooms in my house.",
            explanation: {
              analysis: "Cấu trúc tương đương giữa 'S + have/has' và 'There is/are'.",
              explanation: "Chuyển 'has four rooms' thành 'There are four rooms in...'.",
              distractors: "Không.",
              translation: "Nhà tôi có 4 phòng. -> Có 4 phòng trong nhà tôi."
            }
          },
          {
            id: "W1_2",
            originalSentence: "Nam likes reading fairy tales best.",
            correctAnswer: "Nam's favourite books are fairy tales.",
            explanation: {
              analysis: "Mối liên hệ giữa sở thích 'like best' và tính từ sở hữu 'favourite'.",
              explanation: "Chuyển từ động từ 'likes ... best' thành tính từ 'favourite'.",
              distractors: "Không.",
              translation: "Nam thích đọc truyện cổ tích nhất. -> Sách yêu thích của Nam là truyện cổ tích."
            }
          },
          {
            id: "W1_3",
            originalSentence: "She wants to be a doctor because she wants to help people.",
            correctAnswer: "She wants to help people, so she wants to be a doctor.",
            explanation: {
              analysis: "Liên từ chỉ nguyên nhân kết quả 'because' và 'so'.",
              explanation: "Chuyển vế nguyên nhân đứng sau 'because' lên trước làm chủ đề, kết hợp liên từ kết quả 'so'.",
              distractors: "Không.",
              translation: "Cô ấy muốn làm bác sĩ vì muốn giúp người. -> Cô ấy muốn giúp người, nên cô ấy muốn làm bác sĩ."
            }
          },
          {
            id: "W1_4",
            originalSentence: "Let's go to the school library to read books.",
            correctAnswer: "How about going to the school library to read books?",
            explanation: {
              analysis: "Cấu trúc đề xuất đề nghị gợi ý tương đương.",
              explanation: "Chuyển 'Let's + V' thành 'How about + V-ing'.",
              distractors: "Không.",
              translation: "Chúng ta hãy đến thư viện trường đọc sách. -> Thế còn việc đến thư viện trường đọc sách thì sao?"
            }
          },
          {
            id: "W1_5",
            originalSentence: "My school has a big garden with many green trees.",
            correctAnswer: "There is a big garden with many green trees in my school.",
            explanation: {
              analysis: "Cấu trúc biến đổi 'S + has' thành 'There is/are'.",
              explanation: "Chuyển 'My school has a big garden' thành 'There is a big garden ... in my school'.",
              distractors: "Không.",
              translation: "Trường tôi có một khu vườn lớn nhiều cây xanh. -> Có một khu vườn lớn nhiều cây xanh ở trường tôi."
            }
          }
        ],
        task2Title: "Task 2: Sentence Unscramble",
        task2Instruction: "Arrange the chunks to form correct sentences.",
        unscrambleQuestions: [
          {
            id: "W2_1",
            sentenceText: "My future / dream job / is to be / a famous teacher .",
            correctAnswer: "My future dream job is to be a famous teacher.",
            explanation: {
              analysis: "Sắp xếp cấu trúc ước mơ nghề nghiệp.",
              explanation: "Chủ ngữ là 'My future dream job', động từ 'is', bổ ngữ 'to be a famous teacher'.",
              distractors: "Không.",
              translation: "Công việc mơ ước tương lai của tôi là trở thành giáo viên nổi tiếng."
            }
          },
          {
            id: "W2_2",
            sentenceText: "We always / play football / in the park / on Sundays .",
            correctAnswer: "We always play football in the park on Sundays.",
            explanation: {
              analysis: "Sắp xếp câu hiện tại đơn với trạng từ tần suất.",
              explanation: "Chủ ngữ 'We', trạng từ 'always', động từ 'play', tân ngữ 'football', trạng ngữ nơi chốn 'in the park', trạng ngữ thời gian 'on Sundays'.",
              distractors: "Không.",
              translation: "Chúng tôi luôn chơi bóng đá trong công viên vào các ngày Chủ Nhật."
            }
          },
          {
            id: "W2_3",
            sentenceText: "There are / many green trees / in our / beautiful school garden .",
            correctAnswer: "There are many green trees in our beautiful school garden.",
            explanation: {
              analysis: "Sắp xếp câu tồn tại 'There are'.",
              explanation: "Cấu trúc 'There are' + danh từ số nhiều 'many green trees' + giới từ 'in' + cụm danh từ 'our beautiful school garden'.",
              distractors: "Không.",
              translation: "Có nhiều cây xanh trong khu vườn trường đẹp đẽ của chúng tôi."
            }
          },
          {
            id: "W2_4",
            sentenceText: "Hoa wants / to be a writer / because she loves / writing stories .",
            correctAnswer: "Hoa wants to be a writer because she loves writing stories.",
            explanation: {
              analysis: "Sắp xếp câu ghép chỉ nguyên nhân.",
              explanation: "Mệnh đề chính 'Hoa wants to be a writer', liên từ 'because', mệnh đề chỉ nguyên nhân 'she loves writing stories'.",
              distractors: "Không.",
              translation: "Hoa muốn trở thành nhà văn vì cô ấy thích viết truyện."
            }
          },
          {
            id: "W2_5",
            sentenceText: "Let's pack / some sandwiches / and water / for our school picnic .",
            correctAnswer: "Let's pack some sandwiches and water for our school picnic.",
            explanation: {
              analysis: "Sắp xếp câu đề nghị dùng 'Let's'.",
              explanation: "Bắt đầu bằng 'Let's', động từ 'pack', tân ngữ 'some sandwiches and water', mục đích 'for our school picnic'.",
              distractors: "Không.",
              translation: "Chúng ta hãy chuẩn bị một ít bánh mì kẹp và nước uống cho buổi dã ngoại của trường."
            }
          }
        ],
        task3Title: "Task 3: Paragraph Writing",
        task3Instruction: "Write a short paragraph (40-50 words) about your dream job in the future.",
        paragraphWriting: {
          promptText: "Write a short paragraph about your future dream job. Use these questions as suggestions: What job is it? Why do you like it? What will you do to make it come true?",
          hintBox: ["dream job (công việc mơ ước)", "because I want to (bởi vì tôi muốn)", "teach children (dạy trẻ em)", "help sick people (giúp người ốm)", "study hard (học tập chăm chỉ)"],
          maxWords: 50
        }
      }
    };
  }

  // Use a fallback template structure when no sample worksheet is matching.
  // It has exactly 2 tasks per section, 5 questions per task, and complete answer explanations.
  return {
    grade: grade,
    unit: unitNumbers.length === 1 ? `Unit ${primaryUnitNum}` : `Review`,
    unitTitle: titleString,
    lesson: `Lesson – ${activeLessonPart}`,
    lessonTitle: "Vocabulary & Skills Practice",
    part1_listening: {
      title: "PART 1: LISTENING SECTION",
      task1Title: "Task 1: Multiple Choice Questions",
      task1Instruction: "Listen to the talk about school habits. Choose the correct answer A, B, C, or D.",
      audioScript1: "Teacher: Welcome to our school talk. Students in our school participate in many active lessons. Duy usually prepares his homework early in the evening. Vy likes reading books in our modern library, while Phong enjoys playing football with classmates in the large playground. They all look very smart in their clean school uniforms.",
      estimatedDurationSecs1: 65,
      task1Questions: [
        {
          id: "L1_1",
          type: "multiple_choice",
          questionText: "What is the main topic of the school talk?",
          options: ["A. School sports Day", "B. Buying school things", "C. Daily school habits", "D. Summer holiday plans"],
          correctAnswer: "C. Daily school habits",
          explanation: {
            analysis: "Chủ đề hội thoại giới thiệu thói quen học tập hàng ngày.",
            explanation: "Người nói đề cập đến các hoạt động chuẩn bị bài học, đọc sách của học sinh.",
            distractors: "A, B, D không được nói tới trong nội dung hội thoại chính.",
            translation: "Chủ đề chính của bài nói là gì? - C. Thói quen trường lớp hàng ngày."
          }
        },
        {
          id: "L1_2",
          type: "multiple_choice",
          questionText: "When does Duy usually prepare his homework?",
          options: ["A. Late at night", "B. Early in the evening", "C. In the morning", "D. During school breaks"],
          correctAnswer: "B. Early in the evening",
          explanation: {
            analysis: "Trạng ngữ chỉ thời gian làm bài tập của Duy.",
            explanation: "Lời nghe: 'Duy usually prepares his homework early in the evening'.",
            distractors: "A, C, D sai lệch mốc thời gian so với lời thoại nghe được.",
            translation: "Duy thường chuẩn bị bài tập khi nào? - B. Sớm vào buổi tối."
          }
        },
        {
          id: "L1_3",
          type: "multiple_choice",
          questionText: "Where does Vy like reading books?",
          options: ["A. In the classroom", "B. At her cozy house", "C. In the modern library", "D. On the playground"],
          correctAnswer: "C. In the modern library",
          explanation: {
            analysis: "Địa điểm Vy thích đọc sách trong khuôn viên trường.",
            explanation: "Lời nghe: 'Vy likes reading books in our modern library'.",
            distractors: "A, B, D là thông tin nhiễu không đúng sự thật.",
            translation: "Vy thích đọc sách ở đâu? - C. Trong thư viện hiện đại."
          }
        },
        {
          id: "L1_4",
          type: "multiple_choice",
          questionText: "Who does Phong enjoy playing football with?",
          options: ["A. Friendly teachers", "B. His classmates", "C. His older brother", "D. Neighborhood friends"],
          correctAnswer: "B. His classmates",
          explanation: {
            analysis: "Đối tượng tham gia hoạt động thể thao cùng Phong.",
            explanation: "Lời nghe: 'Phong enjoys playing football with classmates'.",
            distractors: "A, C, D không đúng với đối tượng được đề cập.",
            translation: "Phong thích chơi bóng đá với ai? - B. Các bạn cùng lớp."
          }
        },
        {
          id: "L1_5",
          type: "multiple_choice",
          questionText: "How do the students look in their uniforms?",
          options: ["A. Very smart", "B. Quite tired", "C. Extremely tall", "D. Highly active"],
          correctAnswer: "A. Very smart",
          explanation: {
            analysis: "Tính từ miêu tả diện mạo học sinh khi mặc đồng phục.",
            explanation: "Lời nghe: 'They all look very smart in their clean school uniforms'.",
            distractors: "B, C, D sai lệch tính từ mô tả trong văn bản.",
            translation: "Học sinh trông như thế nào trong bộ đồng phục? - A. Rất bảnh bao."
          }
        }
      ],
      task2Title: "Task 2: Gap Fill Questions",
      task2Instruction: "Listen to the guidance about school equipment. Fill in each blank with ONE suitable word.",
      audioScript2: "Instructor: Make sure you pack your bag with essential things. First, carry your blue calculator for Math. Second, remember your sharpener to keep pencils ready. Third, bring your small compass for drawing. Fourth, put your new textbook in your bag. Finally, have your ruler on your desk.",
      estimatedDurationSecs2: 60,
      task2Questions: [
        {
          id: "L2_1",
          type: "gap_fill",
          questionText: "Carry your blue _________ to help with Math class equations.",
          correctAnswer: "calculator",
          explanation: {
            analysis: "Đồ dùng học tập dùng cho môn Toán.",
            explanation: "Nghe được: 'carry your blue calculator for Math'.",
            distractors: "Không có vì là câu điền từ thực tế.",
            translation: "Mang theo máy tính màu xanh để làm bài tập Toán."
          }
        },
        {
          id: "L2_2",
          type: "gap_fill",
          questionText: "Remember your _________ to keep your writing pencils sharp.",
          correctAnswer: "sharpener",
          explanation: {
            analysis: "Đồ gọt bút chì dùng giữ ngòi chì sắc bén.",
            explanation: "Nghe được: 'remember your sharpener to keep pencils ready'.",
            distractors: "Không có.",
            translation: "Nhớ mang theo gọt bút chì để giữ ngòi bút luôn sẵn sàng."
          }
        },
        {
          id: "L2_3",
          type: "gap_fill",
          questionText: "Bring your small _________ for drawing accurate geometric circles.",
          correctAnswer: "compass",
          explanation: {
            analysis: "Dụng cụ vẽ hình tròn hoặc đo góc.",
            explanation: "Nghe được: 'bring your small compass for drawing'.",
            distractors: "Không có.",
            translation: "Mang theo chiếc la bàn/com-pa nhỏ của bạn để vẽ hình."
          }
        },
        {
          id: "L2_4",
          type: "gap_fill",
          questionText: "Put your new _________ in your bag to follow classroom lessons.",
          correctAnswer: "textbook",
          explanation: {
            analysis: "Sách giáo khoa bài học.",
            explanation: "Nghe được: 'put your new textbook in your bag'.",
            distractors: "Không có.",
            translation: "Đặt cuốn sách giáo khoa mới vào cặp của bạn."
          }
        },
        {
          id: "L2_5",
          type: "gap_fill",
          questionText: "Have your helpful _________ ready on your desk for straight lines.",
          correctAnswer: "ruler",
          explanation: {
            analysis: "Thước kẻ học sinh vẽ đường thẳng.",
            explanation: "Nghe được: 'have your ruler on your desk'.",
            distractors: "Không có.",
            translation: "Đặt cây thước kẻ của bạn sẵn sàng trên bàn."
          }
        }
      ]
    },
    part2_reading: {
      title: "PART 2: READING SECTION",
      task1Title: "Task 1: Multiple Choice Questions",
      task1Instruction: "Read about An Son Junior High School. Choose the correct option A, B, C, or D.",
      passage1: "An Son is a large and friendly junior high school in the countryside. The school has beautiful modern facilities, including twenty large classrooms, a smart computer room, and a big library with thousands of textbooks. Students here are very active. They do many interesting sports and activities on the green playground after class hours. Teachers are helpful and always encourage students to practice English and cooperate in team projects daily.",
      wordCount1: 82,
      task1Questions: [
        {
          id: "R1_1",
          questionText: "Where is An Son Junior High School located?",
          options: ["A. In the busy city center", "B. Near a quiet mountain", "C. In the beautiful countryside", "D. In a small coastal town"],
          correctAnswer: "C. In the beautiful countryside",
          explanation: {
            analysis: "Xác định vị trí địa lý của trường học.",
            explanation: "Văn bản nêu: 'An Son is a large and friendly junior high school in the countryside'.",
            distractors: "A, B, D không được nói đến trong bài đọc.",
            translation: "Trường THCS An Sơn nằm ở đâu? - C. Ở vùng nông thôn xinh đẹp."
          }
        },
        {
          id: "R1_2",
          questionText: "How many classrooms does the school have?",
          options: ["A. Ten classrooms", "B. Twelve classrooms", "C. Fifteen classrooms", "D. Twenty classrooms"],
          correctAnswer: "D. Twenty classrooms",
          explanation: {
            analysis: "Số lượng phòng học của trường.",
            explanation: "Văn bản viết: 'including twenty large classrooms'.",
            distractors: "A, B, C sai số liệu so với bài khóa.",
            translation: "Trường có bao nhiêu phòng học? - D. Hai mươi phòng học."
          }
        },
        {
          id: "R1_3",
          questionText: "What can be found in the school library?",
          options: ["A. Lots of sports gear", "B. Thousands of textbooks", "C. Many interactive games", "D. Computers and screens"],
          correctAnswer: "B. Thousands of textbooks",
          explanation: {
            analysis: "Vật phẩm có trong thư viện.",
            explanation: "Bài khóa: 'a big library with thousands of textbooks'.",
            distractors: "A, C, D không khớp với vị trí của thư viện.",
            translation: "Có gì trong thư viện trường? - B. Hàng ngàn cuốn sách giáo khoa."
          }
        },
        {
          id: "R1_4",
          questionText: "What do active students do on the playground?",
          options: ["A. Write their diaries", "B. Practice English speakings", "C. Do interesting sports", "D. Study mathematics"],
          correctAnswer: "C. Do interesting sports",
          explanation: {
            analysis: "Hoạt động ngoài sân chơi sau giờ học.",
            explanation: "Bài khóa: 'They do many interesting sports and activities on the green playground'.",
            distractors: "A, B, D là thông tin không đúng vị trí hoặc sai hoạt động.",
            translation: "Học sinh năng động làm gì trên sân chơi? - C. Chơi các môn thể thao thú vị."
          }
        },
        {
          id: "R1_5",
          questionText: "How do teachers support team projects?",
          options: ["A. By giving extra homeworks", "B. By encouraging cooperation", "C. By testing them daily", "D. By organizing sports matches"],
          correctAnswer: "B. By encouraging cooperation",
          explanation: {
            analysis: "Sự giúp đỡ của giáo viên dành cho học sinh.",
            explanation: "Bài khóa: 'Teachers are helpful and always encourage students to... cooperate in team projects'.",
            distractors: "A, C, D sai hành động hỗ trợ dự án.",
            translation: "Các giáo viên hỗ trợ dự án nhóm như thế nào? - B. Bằng cách khuyến khích hợp tác."
          }
        }
      ],
      task2Title: "Task 2: True or False Statements",
      task2Instruction: "Read about the daily schedule of students. State if sentences are True (T) or False (F).",
      passage2: "Students at our school begin their exciting morning with a warm greeting at 7:30 AM. They study important subjects such as English, history, and science. During lunch break, they wear their neat uniforms and eat delicious food together in the school canteen. After school, most classmates stay to do creative drawings or play badminton together in the gym. They truly love their school because everyone is friendly.",
      wordCount2: 81,
      task2Questions: [
        {
          id: "R2_1",
          statement: "The exciting morning of students starts at 7:30 AM.",
          correctAnswer: "True",
          explanation: {
            analysis: "Xác định mốc thời gian bắt đầu ngày học.",
            explanation: "Bài đọc nêu rõ: 'begin their exciting morning with a warm greeting at 7:30 AM'.",
            distractors: "Không áp dụng cho True/False.",
            translation: "Buổi sáng thú vị của học sinh bắt đầu lúc 7:30 sáng. - True."
          }
        },
        {
          id: "R2_2",
          statement: "Students do not study English, history, or science.",
          correctAnswer: "False",
          explanation: {
            analysis: "Môn học của học sinh trong chương trình.",
            explanation: "Bài đọc nói: 'They study important subjects such as English, history, and science'. Câu phát biểu trái với thực tế.",
            distractors: "Không.",
            translation: "Học sinh không học tiếng Anh, Lịch sử hay Khoa học. - False."
          }
        },
        {
          id: "R2_3",
          statement: "classmates wear their uniforms during lunch break.",
          correctAnswer: "True",
          explanation: {
            analysis: "Đồng phục mặc trong giờ ăn trưa canteen.",
            explanation: "Văn bản: 'During lunch break, they wear their neat uniforms...'.",
            distractors: "Không.",
            translation: "Học sinh mặc đồng phục trong giờ nghỉ trưa. - True."
          }
        },
        {
          id: "R2_4",
          statement: "Most students leave immediately after class with no sports.",
          correctAnswer: "False",
          explanation: {
            analysis: "Hoạt động sau giờ học của các bạn học sinh.",
            explanation: "Văn bản nói: 'After school, most classmates stay to do creative drawings or play badminton together'.",
            distractors: "Không.",
            translation: "Hầu hết học sinh ra về ngay lập tức mà không chơi thể thao. - False."
          }
        },
        {
          id: "R2_5",
          statement: "Students love school because of unfriendly classmates.",
          correctAnswer: "False",
          explanation: {
            analysis: "Nguyên nhân học sinh yêu quý ngôi trường.",
            explanation: "Bài đọc ghi: 'They love school because everyone is friendly'. Câu phát biểu dùng từ ngược nghĩa 'unfriendly'.",
            distractors: "Không.",
            translation: "Học sinh yêu trường vì các bạn không thân thiện. - False."
          }
        }
      ]
    },
    part3_vocabulary: {
      title: "PART 3: VOCABULARY SECTION",
      task1Title: "Task 1: Matching Vocabulary",
      task1Instruction: "Match the words on the left with their correct descriptive hints on the right.",
      matchingQuestions: [
        {
          id: "V1_1",
          word: "Compass",
          meaningOrHint: "A small metal tool with a needle for drawing perfect circles.",
          imagePrompt: "compass",
          explanation: {
            analysis: "Định nghĩa công cụ com-pa học sinh.",
            explanation: "Com-pa là dụng cụ có kim nhọn dùng vẽ hình tròn trong môn hình học.",
            distractors: "Phân biệt với thước kẻ hay máy tính.",
            translation: "Compass - Com-pa: Dụng cụ vẽ hình tròn."
          }
        },
        {
          id: "V1_2",
          word: "Calculator",
          meaningOrHint: "A handy pocket device with buttons for doing math operations.",
          imagePrompt: "calculator",
          explanation: {
            analysis: "Định nghĩa máy tính bỏ túi.",
            explanation: "Máy tính cầm tay giúp học sinh tính toán các công thức số học nhanh chóng.",
            distractors: "Phân biệt với hộp bút.",
            translation: "Calculator - Máy tính bỏ túi."
          }
        },
        {
          id: "V1_3",
          word: "Textbook",
          meaningOrHint: "An official printed book containing grammar lessons and exercises.",
          imagePrompt: "book",
          explanation: {
            analysis: "Định nghĩa sách giáo khoa môn học.",
            explanation: "Sách in ấn chính thức dùng cho giảng dạy học thuật tại trường.",
            distractors: "Không phải truyện tranh.",
            translation: "Textbook - Sách giáo khoa."
          }
        },
        {
          id: "V1_4",
          word: "Sharpener",
          meaningOrHint: "A helpful little tool to keep your wooden pencil tips pointed.",
          imagePrompt: "sharpener",
          explanation: {
            analysis: "Định nghĩa đồ gọt bút chì.",
            explanation: "Dùng để gọt nhọn đầu bút chì gỗ để viết chữ sắc nét.",
            distractors: "Phân biệt với tẩy.",
            translation: "Sharpener - Gọt bút chì."
          }
        },
        {
          id: "V1_5",
          word: "Active",
          meaningOrHint: "Being very energetic and always ready to participate in sports.",
          imagePrompt: "running",
          explanation: {
            analysis: "Định nghĩa tính từ năng động.",
            explanation: "Chỉ trạng thái nhiều năng lượng, hăng hái tham gia hoạt động thể chất.",
            distractors: "Trái nghĩa với lười biếng.",
            translation: "Active - Năng động, hăng hái."
          }
        }
      ],
      task2Title: "Task 2: Multiple Choice Word Fill",
      task2Instruction: "Choose the correct word A, B, C, or D to complete each sentence.",
      fillQuestions: [
        {
          id: "V2_1",
          sentenceText: "Pupils must wear their tidy school _________ every Monday morning.",
          options: ["A. notebooks", "B. uniforms", "C. schoolbags", "D. calculators"],
          correctAnswer: "B. uniforms",
          explanation: {
            analysis: "Sự hòa hợp từ vựng chỉ trang phục học sinh bắt buộc.",
            explanation: "Từ phù hợp nhất với hành động 'wear' (mặc) và ngữ cảnh trường lớp là 'uniforms' (đồng phục).",
            distractors: "A, C, D đều là đồ dùng học tập mang theo, không mặc trên người.",
            translation: "Học sinh phải mặc đồng phục gọn gàng vào mỗi sáng thứ Hai."
          }
        },
        {
          id: "V2_2",
          sentenceText: "My close friend gave me a small _________ to draw circles in math.",
          options: ["A. compass", "B. rubber", "C. sharpener", "D. dictionary"],
          correctAnswer: "A. compass",
          explanation: {
            analysis: "Dụng cụ Toán học chuyên biệt dùng để vẽ đường tròn.",
            explanation: "Chỉ có com-pa ('compass') mới có chức năng vẽ hình tròn.",
            distractors: "B là cục tẩy; C là đồ gọt; D là từ điển. Tất cả đều sai chức năng.",
            translation: "Bạn thân của tôi đã tặng tôi một chiếc com-pa nhỏ để vẽ hình tròn."
          }
        },
        {
          id: "V2_3",
          sentenceText: "The classroom at our school is very _________ with smart devices.",
          options: ["A. heavy", "B. dynamic", "C. modern", "D. healthy"],
          correctAnswer: "C. modern",
          explanation: {
            analysis: "Tính từ miêu tả cơ sở vật chất tiên tiến.",
            explanation: "Thiết bị thông minh ('smart devices') bổ nghĩa và chỉ ra phòng học rất 'modern' (hiện đại).",
            distractors: "A nghĩa là nặng; B nghĩa là năng động; D nghĩa là khỏe mạnh. Không phù hợp bối cảnh phòng học.",
            translation: "Phòng học ở trường chúng tôi rất hiện đại với các thiết bị thông minh."
          }
        },
        {
          id: "V2_4",
          sentenceText: "We should study hard and be _________ to all new classmates.",
          options: ["A. excited", "B. friendly", "C. strict", "D. tired"],
          correctAnswer: "B. friendly",
          explanation: {
            analysis: "Thái độ ứng xử tích cực đối với bạn bè cùng lớp.",
            explanation: "Tính từ 'friendly' (thân thiện) mô tả tính cách hòa đồng cần có.",
            distractors: "A là hào hứng; C là nghiêm khắc; D là mệt mỏi. Không phù hợp đạo đức học đường.",
            translation: "Chúng ta nên học tập chăm chỉ và thân thiện với tất cả bạn học mới."
          }
        },
        {
          id: "V2_5",
          sentenceText: "Vy usually borrows a dictionary because she loves studying _________.",
          options: ["A. science", "B. history", "C. English", "D. physics"],
          correctAnswer: "C. English",
          explanation: {
            analysis: "Sự liên kết từ vựng giữa công cụ tra cứu và môn học.",
            explanation: "Sử dụng từ điển ('dictionary') bổ trợ trực tiếp nhất cho môn học tiếng Anh ('English').",
            distractors: "A, B, D là các môn khoa học tự nhiên/xã hội ít phụ thuộc từ điển ngôn ngữ.",
            translation: "Vy thường mượn từ điển vì bạn ấy rất thích học tiếng Anh."
          }
        }
      ]
    },
    part5_communication: {
      title: "PART 4: COMMUNICATION & SPEAKING",
      instruction: "Choose A, B, C, or D to indicate the correct arrangement of the sentences to make a complete email, paragraph, or conversation.",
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
        }
      ]
    },
    part4_writing: {
      title: "PART 5: WRITING SECTION",
      task1Title: "Task 1: Sentence Transformation",
      task1Instruction: "Complete each second sentence so that it has a similar meaning to the first sentence.",
      transformQuestions: [
        {
          id: "W1_1",
          originalSentence: "An Son school has twenty modern classrooms.",
          startWords: "There are",
          correctAnswer: "There are twenty modern classrooms in An Son school.",
          explanation: {
            analysis: "Cấu trúc tương đương: S + has + O <-> There are/is + O + in + S.",
            explanation: "Để đổi cấu trúc mô tả sở hữu sang cấu trúc tồn tại, chuyển số lượng danh từ 'twenty modern classrooms' ra sau 'There are' và bổ sung 'in An Son school'.",
            distractors: "Không.",
            translation: "Trường An Sơn có 20 phòng học hiện đại. -> Có 20 phòng học hiện đại ở trường An Sơn."
          }
        },
        {
          id: "W1_2",
          originalSentence: "We walk to school together every morning.",
          startWords: "We go to school",
          correctAnswer: "We go to school on foot together every morning.",
          explanation: {
            analysis: "Cụm từ đồng nghĩa: walk <-> go on foot.",
            explanation: "Chuyển động từ hành động 'walk' thành cụm 'go to school on foot' để giữ nguyên nghĩa 'đi bộ'.",
            distractors: "Không.",
            translation: "Chúng tôi đi bộ đến trường cùng nhau mỗi sáng. -> Chúng tôi đến trường bằng chân cùng nhau mỗi sáng."
          }
        },
        {
          id: "W1_3",
          originalSentence: "My new class has active students.",
          startWords: "The students in",
          correctAnswer: "The students in my new class are active.",
          explanation: {
            analysis: "Đổi cấu trúc sở hữu: S + have + Adj + N <-> N + in + S + be + Adj.",
            explanation: "Đưa danh từ chủ ngữ 'The students in my new class' đi kèm với động từ tobe tương ứng 'are' và tính từ 'active'.",
            distractors: "Không.",
            translation: "Lớp học mới của tôi có những học sinh năng động. -> Những học sinh trong lớp mới của tôi thì năng động."
          }
        },
        {
          id: "W1_4",
          originalSentence: "Duy likes playing soccer in his free time.",
          startWords: "Duy's favorite",
          correctAnswer: "Duy's favorite sport to play in his free time is soccer.",
          explanation: {
            analysis: "Cấu trúc sở thích: S + like + V-ing <-> favorite activity/sport.",
            explanation: "Chuyển đổi sở thích bóng đá sang danh từ làm chủ ngữ 'Duy's favorite sport' bổ ngữ với động từ 'is soccer'.",
            distractors: "Không.",
            translation: "Duy thích chơi bóng đá khi rảnh rỗi. -> Môn thể thao yêu thích của Duy để chơi khi rảnh rỗi là bóng đá."
          }
        },
        {
          id: "W1_5",
          originalSentence: "Our English teacher is very friendly.",
          startWords: "We have a",
          correctAnswer: "We have a very friendly English teacher.",
          explanation: {
            analysis: "Chuyển đổi cấu trúc: S + be + Adj <-> S + have + a/an + Adj + N.",
            explanation: "Sử dụng 'We have a' kết hợp cụm danh từ 'very friendly English teacher' để tái tạo nghĩa.",
            distractors: "Không.",
            translation: "Giáo viên tiếng Anh của chúng tôi rất thân thiện. -> Chúng tôi có một giáo viên tiếng Anh rất thân thiện."
          }
        }
      ],
      task2Title: "Task 2: Sentence Unscramble",
      task2Instruction: "Reorder the grouped word chunks to form meaningful, grammatically correct sentences.",
      unscrambleQuestions: [
        {
          id: "W2_1",
          scrambledWords: ["on Mondays", "English lessons", "We have", "."],
          correctAnswer: "We have English lessons on Mondays.",
          explanation: {
            analysis: "Cấu trúc câu khẳng định cơ bản: Chủ ngữ + Động từ + Tân ngữ + Trạng từ chỉ thời gian.",
            explanation: "Chủ ngữ 'We have' kết hợp tân ngữ 'English lessons', sau đó đặt trạng ngữ 'on Mondays' cuối câu trước dấu chấm.",
            distractors: "Không.",
            translation: "Chúng tôi có các bài học tiếng Anh vào các ngày Thứ Hai."
          }
        },
        {
          id: "W2_2",
          scrambledWords: ["with textbooks", "is very heavy", "Our schoolbag", "."],
          correctAnswer: "Our schoolbag is very heavy with textbooks.",
          explanation: {
            analysis: "Cấu trúc chủ vị tính từ bổ ngữ: S + be + very + Adj + with + N.",
            explanation: "Ghép chủ ngữ 'Our schoolbag' đi kèm 'is very heavy' bổ trợ bởi 'with textbooks'.",
            distractors: "Không.",
            translation: "Cặp sách của chúng tôi rất nặng với những cuốn sách giáo khoa."
          }
        },
        {
          id: "W2_3",
          scrambledWords: ["to school", "walk together", "Duy and Phong", "."],
          correctAnswer: "Duy and Phong walk together to school.",
          explanation: {
            analysis: "Cấu trúc di chuyển đồng hành: S1 and S2 + walk together + to destination.",
            explanation: "Đặt chủ ngữ ghép 'Duy and Phong' đi cùng động từ trạng thái 'walk together' hướng tới 'to school'.",
            distractors: "Không.",
            translation: "Duy và Phong đi bộ cùng nhau đến trường."
          }
        },
        {
          id: "W2_4",
          scrambledWords: ["to everyone", "helpful and friendly", "Teachers are", "."],
          correctAnswer: "Teachers are helpful and friendly to everyone.",
          explanation: {
            analysis: "Tính từ kép bổ ngữ giới từ: S + be + Adj1 and Adj2 + to + O.",
            explanation: "Ghép 'Teachers are' cùng cặp tính từ 'helpful and friendly' liên kết qua giới từ 'to everyone'.",
            distractors: "Không.",
            translation: "Các thầy cô giáo thì giúp đỡ và thân thiện với tất cả mọi người."
          }
        },
        {
          id: "W2_5",
          scrambledWords: ["at school", "our exciting morning", "We love", "."],
          correctAnswer: "We love our exciting morning at school.",
          explanation: {
            analysis: "Mô tả trạng thái yêu thích: S + love + Adj + N + Place.",
            explanation: "Ghép 'We love' cùng cụm danh từ 'our exciting morning' định vị tại 'at school'.",
            distractors: "Không.",
            translation: "Chúng tôi yêu thích buổi sáng đầy hào hứng của mình tại trường học."
          }
        }
      ],
      task3Title: "Task 3: Paragraph Writing",
      task3Instruction: "Write a short paragraph (50-60 words) describing your new school and favorite classroom activities.",
      paragraphWriting: {
        promptText: "Write a paragraph about your typical school day, focusing on the equipment you use and how you cooperate with your classmates.",
        hintBox: ["wear uniform", "use calculator", "bring compass", "read in library", "cooperate in projects", "active playground", "friendly teachers"],
        maxWords: 60,
        sampleAnswers: [
          "My school day always starts with wearing our neat uniform proudly. In class, my classmates and I use modern tools like calculators and compasses to solve math problems. During recess, we read books together in the quiet library. We always cooperate nicely in group projects because our teachers are very friendly and encouraging.",
          "I enjoy every single day at my school. I usually wear my uniform, bring a compass for science class, and work with my friends. In the afternoon, we love to cooperate on exciting class projects together. After studying, we enjoy our active playground and talk happily with our extremely friendly teachers."
        ]
      }
    }
  };
}

export default function App() {
  const [activeGrade, setActiveGrade] = useState<string>("Grade 6");
  const [selectedUnits, setSelectedUnits] = useState<number[]>([1]);
  const [activeLessonPart, setActiveLessonPart] = useState<string>("A Closer Look 1");
  const [unitsCollapsed, setUnitsCollapsed] = useState<boolean>(true);

  // Custom teacher metadata (Inline Editable)
  const [teacherName, setTeacherName] = useState<string>("Mr Hai");
  const [teacherPhone, setTeacherPhone] = useState<string>("0384635199");

  // State to manage showing input field for editing teacher details directly on the sheet
  const [activeInlineEdit, setActiveInlineEdit] = useState<'none' | 'name' | 'phone'>('none');

  // Active compiled worksheet data
  const [worksheet, setWorksheet] = useState<WorksheetData>(() => {
    // Initial load: prefer sample if exists
    return SAMPLE_WORKSHEETS.grade6_unit1;
  });

  // Selected focal grammar/vocabulary checkpoints
  const [selectedFocalPoints, setSelectedFocalPoints] = useState<string[]>([]);
  
  // Configuration toggles
  const [isTeacherMode, setIsTeacherMode] = useState<boolean>(true);
  const [editMode, setEditMode] = useState<boolean>(false);
  const [showConfigParams, setShowConfigParams] = useState<boolean>(true);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [loadingStep, setLoadingStep] = useState<string>("");
  const [error, setError] = useState<string | null>(null);

  // Active parts selector checkboxes
  const [includeSections, setIncludeSections] = useState({
    listening: true,
    reading: true,
    vocabulary: true,
    communication: true,
    writing: true
  });

  const [subSectionConfigs, setSubSectionConfigs] = useState({
    listening: {
      task1: { enabled: true, count: 5, label: "Task 1: Trắc nghiệm điền từ (MCQ)" },
      task2: { enabled: true, count: 5, label: "Task 2: Điền từ vào chỗ trống (Gap-Fill)" },
      task3: { enabled: true, count: 5, label: "Task 3: Nghe hiểu Đúng/Sai (True/False)" }
    },
    vocabulary: {
      task1: { enabled: true, count: 5, label: "Task 1: Đoạn văn điền từ 1 (Cloze Passage 1)" },
      task2: { enabled: true, count: 5, label: "Task 2: Đoạn văn điền từ 2 (Cloze Passage 2)" },
      task3: { enabled: true, count: 10, label: "Task 3: Trắc nghiệm Từ vựng & Ngữ pháp (MCQ)" }
    },
    reading: {
      task1: { enabled: true, count: 5, label: "Task 1: Đọc hiểu Trắc nghiệm (MCQ Passage)" },
      task2: { enabled: true, count: 5, label: "Task 2: Đọc hiểu Đúng/Sai (True/False Passage)" }
    },
    communication: {
      task1: { enabled: true, count: 5, label: "Task 1: Sắp xếp Email, Đoạn văn & Hội thoại" }
    },
    writing: {
      task1: { enabled: true, count: 5, label: "Task 1: Viết lại câu (Sentence Transformation)" },
      task2: { enabled: true, count: 5, label: "Task 2: Sắp xếp từ xáo trộn thành câu (Unscramble)" },
      task3: { enabled: true, count: 5, label: "Task 3: Tìm lỗi sai và sửa lỗi (Error Identification)" },
      task4: { enabled: true, count: 1, label: "Task 4: Viết đoạn văn ngắn (Paragraph Writing)" }
    }
  });

  const [expandedSections, setExpandedSections] = useState({
    listening: false,
    vocabulary: false,
    reading: false,
    communication: false,
    writing: false
  });

  const replaceClozeBlanks = (text: string, startOffset: number): string => {
    if (!text) return "";
    let result = text;
    for (let i = 1; i <= 5; i++) {
      const targetNum = startOffset + i;
      const regex = new RegExp(`\\(\\s*${i}\\s*\\)`, 'g');
      result = result.replace(regex, `(${targetNum})`);
    }
    return result;
  };
  const [customIdeas, setCustomIdeas] = useState<string>("");

  // Hidden audio script view toggles for teacher
  const [showListeningScript, setShowListeningScript] = useState<boolean>(true);

  // Saved worksheets history
  const [worksheetHistory, setWorksheetHistory] = useState<WorksheetData[]>(() => {
    try {
      const saved = localStorage.getItem("GS_WORKSHEET_HISTORY");
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  // File uploads (PDF or Images)
  const [dragActive, setDragActive] = useState<boolean>(false);
  const [uploadedFile, setUploadedFile] = useState<{ name: string; size: string; type: string; base64: string } | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // API Check state
  const [apiCheck, setApiCheck] = useState<{ checked: boolean; hasKey: boolean }>({ checked: false, hasKey: false });

  // On mount check API key status
  useEffect(() => {
    fetch("/api/health")
      .then((res) => res.json())
      .then((data) => {
        setApiCheck({ checked: true, hasKey: data.hasApiKey });
      })
      .catch(() => {
        setApiCheck({ checked: true, hasKey: false });
      });
  }, []);

  // Sync selected focal points checklist whenever selectedUnits array changes
  useEffect(() => {
    // Collect all focal points of selected units
    const pts: string[] = [];
    selectedUnits.forEach(un => {
      const unitPoints = UNIT_FOCAL_POINTS[activeGrade]?.[un] || [];
      pts.push(...unitPoints);
    });
    // Remove duplicates
    const uniquePts = Array.from(new Set(pts));
    // Auto-select first two by default
    setSelectedFocalPoints(uniquePts.slice(0, 2));
  }, [selectedUnits, activeGrade]);

  // Handle grade change
  const handleGradeTabClick = (grade: string) => {
    setActiveGrade(grade);
    setSelectedUnits([1]);
    const matchedSample = `${grade.toLowerCase().replace(/\s/g, "")}_unit1`;
    if (SAMPLE_WORKSHEETS[matchedSample]) {
      setWorksheet(SAMPLE_WORKSHEETS[matchedSample]);
    } else {
      setWorksheet(generateCurriculumTemplate(grade, [1], activeLessonPart));
    }
    setError(null);
  };

  // Toggle unit selection
  const handleUnitToggle = (unitNum: number) => {
    let updated: number[] = [...selectedUnits];
    if (updated.includes(unitNum)) {
      if (updated.length > 1) {
        updated = updated.filter(u => u !== unitNum);
      }
    } else {
      if (updated.length >= 3) {
        // limit to 3 units simultaneously for best A4 fitting and AI accuracy
        updated.shift();
      }
      updated.push(unitNum);
    }
    setSelectedUnits(updated);

    // Regenerate locally immediately
    const key = `${activeGrade.toLowerCase().replace(/\s/g, "")}_unit${updated[0]}`;
    if (updated.length === 1 && SAMPLE_WORKSHEETS[key]) {
      setWorksheet(SAMPLE_WORKSHEETS[key]);
    } else {
      setWorksheet(generateCurriculumTemplate(activeGrade, updated, activeLessonPart));
    }
  };

  // Drag-and-drop file processing
  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const processFile = (file: File) => {
    if (!file.type.startsWith('image/')) {
      setError('Chỉ hỗ trợ file hình ảnh (JPG, PNG).');
      return;
    }

    // Compress image before setting to state to avoid Vercel 4.5MB limit
    const reader = new FileReader();
    reader.onload = (e) => {
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement('canvas');
        let width = img.width;
        let height = img.height;
        
        // Max dimension 1600px
        const MAX_DIM = 1600;
        if (width > height && width > MAX_DIM) {
          height *= MAX_DIM / width;
          width = MAX_DIM;
        } else if (height > MAX_DIM) {
          width *= MAX_DIM / height;
          height = MAX_DIM;
        }
        
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        if (ctx) {
          ctx.drawImage(img, 0, 0, width, height);
          // Compress to JPEG with 0.8 quality
          const compressedBase64 = canvas.toDataURL('image/jpeg', 0.8);
          
          // Calculate approx size
          const sizeInKb = Math.round((compressedBase64.length * 0.75) / 1024);
          
          setUploadedFile({
            name: file.name,
            size: `${sizeInKb} KB`,
            type: 'image/jpeg',
            base64: compressedBase64
          });
          setError(null);
        }
      };
      img.src = e.target?.result as string;
    };
    reader.readAsDataURL(file);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      processFile(e.dataTransfer.files[0]);
    }
  };

  const handleFileInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      processFile(e.target.files[0]);
    }
  };

  const triggerFileSelect = () => {
    fileInputRef.current?.click();
  };

  const clearUploadedFile = (e?: React.MouseEvent) => {
    if (e) {
      e.stopPropagation();
    }
    setUploadedFile(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const handlePrint = () => {
    window.print();
  };

  // Call API for AI Generation
  const handleGenerate = async () => {
    setIsLoading(true);
    setError(null);
    setLoadingStep("1. Đang nạp cấu hình lớp học và thông tin bài giảng...");

    const steps = [
      "2. Đang phân tích dữ liệu tệp đính kèm (Hình ảnh/PDF tài liệu)...",
      "3. Giải nén nội dung bài học & lập bản đồ ngữ pháp Global Success...",
      "4. Biên soạn câu hỏi Listening chuẩn kèm đáp án...",
      "5. Viết đoạn văn Reading bám sát chủ đề & thiết lập câu hỏi trắc nghiệm...",
      "6. Xây dựng bảng từ vựng thông minh kèm hình minh họa đề xuất...",
      "7. Định hình thử thách Communication: Sắp xếp đối thoại xen vai...",
      "8. Thiết lập cấu trúc câu hỏi Writing: Sắp xếp từ & viết đoạn...",
      "9. Đồng bộ hóa toàn bộ các phân vùng của phiếu bài tập A4..."
    ];

    let stepIndex = 0;
    const interval = setInterval(() => {
      if (stepIndex < steps.length) {
        setLoadingStep(steps[stepIndex]);
        stepIndex++;
      }
    }, 1500);

    try {
      const payloadFile = uploadedFile ? uploadedFile.base64 : "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNkYAAAAAYAAjCB0C8AAAAASUVORK5CYII="; 

      const targetPromptNotes = `
        Include specific parts on the final worksheet:
        - Lesson section: ${activeLessonPart}
        - Selected Units: ${selectedUnits.join(", ")}
        
        Detailed Section Inclusions & Question Counts:
        - Listening Section: ${includeSections.listening ? 'YES' : 'NO'}
          ${includeSections.listening ? `
          * Task 1 (Trắc nghiệm): ${subSectionConfigs.listening.task1.enabled ? `Include exactly ${subSectionConfigs.listening.task1.count} questions` : 'Exclude'}
          * Task 2 (Điền từ): ${subSectionConfigs.listening.task2.enabled ? `Include exactly ${subSectionConfigs.listening.task2.count} questions` : 'Exclude'}
          * Task 3 (True/False): ${subSectionConfigs.listening.task3.enabled ? `Include exactly ${subSectionConfigs.listening.task3.count} questions` : 'Exclude'}
          ` : ''}
        - Knowledge of Language Section: ${includeSections.vocabulary ? 'YES' : 'NO'}
          ${includeSections.vocabulary ? `
          * Task 1 (Cloze passage): ${subSectionConfigs.vocabulary.task1.enabled ? `Include exactly ${subSectionConfigs.vocabulary.task1.count} blank blanks in passage` : 'Exclude'}
          * Task 2 (Điền từ Part 1): ${subSectionConfigs.vocabulary.task2.enabled ? `Include exactly ${subSectionConfigs.vocabulary.task2.count} questions` : 'Exclude'}
          * Task 3 (Điền từ Part 2): ${subSectionConfigs.vocabulary.task3.enabled ? `Include exactly ${subSectionConfigs.vocabulary.task3.count} questions` : 'Exclude'}
          ` : ''}
        - Reading Section: ${includeSections.reading ? 'YES' : 'NO'}
          ${includeSections.reading ? `
          * Task 1 (MCQs): ${subSectionConfigs.reading.task1.enabled ? `Include exactly ${subSectionConfigs.reading.task1.count} questions` : 'Exclude'}
          * Task 2 (True/False): ${subSectionConfigs.reading.task2.enabled ? `Include exactly ${subSectionConfigs.reading.task2.count} questions` : 'Exclude'}
          ` : ''}
        - Communication Section: ${includeSections.communication ? 'YES' : 'NO'}
          ${includeSections.communication ? `
          * Task 1 (Sắp xếp): ${subSectionConfigs.communication.task1.enabled ? `Include exactly ${subSectionConfigs.communication.task1.count} questions` : 'Exclude'}
          ` : ''}
        - Writing Section: ${includeSections.writing ? 'YES' : 'NO'}
          ${includeSections.writing ? `
          * Task 1 (Viết lại câu): ${subSectionConfigs.writing.task1.enabled ? `Include exactly ${subSectionConfigs.writing.task1.count} questions` : 'Exclude'}
          * Task 2 (Sắp xếp từ): ${subSectionConfigs.writing.task2.enabled ? `Include exactly ${subSectionConfigs.writing.task2.count} questions` : 'Exclude'}
          * Task 3 (Lỗi sai): ${subSectionConfigs.writing.task3.enabled ? `Include exactly ${subSectionConfigs.writing.task3.count} questions` : 'Exclude'}
          * Task 4 (Viết đoạn): ${subSectionConfigs.writing.task4.enabled ? `Include exactly ${subSectionConfigs.writing.task4.count} paragraph writing task` : 'Exclude'}
          ` : ''}

        Target specific grammar/vocabulary focal points:
        ${selectedFocalPoints.map(f => `- ${f}`).join("\n")}

        Teacher customization:
        - Teacher Name: ${teacherName}
        - Phone: ${teacherPhone}

        Additional custom instructions:
        ${customIdeas}
      `;

      const response = await fetch("/api/generate-worksheet", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          image: payloadFile,
          gradePreference: activeGrade,
          unitPreference: `Units chosen: ${selectedUnits.join(", ")}`,
          promptNotes: targetPromptNotes,
        }),
      });

      clearInterval(interval);

      if (!response.ok) {
        const errData = await response.json();
        throw new Error(errData.error || "Không thể khởi tạo kết nối với máy chủ AI.");
      }

      const generatedData = await response.json();
      setWorksheet(generatedData);
      setEditMode(false);
      setError(null);
    } catch (err: any) {
      clearInterval(interval);
      console.error(err);
      setError(err.message || "Quá trình tạo Worksheet thất bại. Vui lòng kiểm tra API Key trong Secrets hoặc thử lại.");
    } finally {
      setIsLoading(false);
      setLoadingStep("");
    }
  };

  // Helper inline editing methods
  const updateTitleField = (field: 'grade' | 'unit' | 'unitTitle' | 'lesson' | 'lessonTitle', value: string) => {
    setWorksheet(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const updateListeningQuestion = (taskNum: 1 | 2 | 3, index: number, field: string, value: any) => {
    setWorksheet(prev => {
      const targetKey = taskNum === 1 ? 'task1Questions' : taskNum === 2 ? 'task2Questions' : 'task3Questions';
      const updatedQs = [...(prev.part1_listening[targetKey] || [])];
      updatedQs[index] = { ...updatedQs[index], [field]: value };
      return {
        ...prev,
        part1_listening: { ...prev.part1_listening, [targetKey]: updatedQs }
      };
    });
  };

  const updateListeningInstruction = (value: string) => {
    setWorksheet(prev => ({
      ...prev,
      part1_listening: { ...prev.part1_listening, instruction: value }
    }));
  };

  const updateReadingField = (taskNum: 1 | 2, field: 'instruction' | 'passage', value: string) => {
    setWorksheet(prev => {
      const isTask1 = taskNum === 1;
      const instructionKey = isTask1 ? 'task1Instruction' : 'task2Instruction';
      const passageKey = isTask1 ? 'passage1' : 'passage2';
      return {
        ...prev,
        part2_reading: {
          ...prev.part2_reading,
          [field === 'instruction' ? instructionKey : passageKey]: value
        }
      };
    });
  };

  const updateReadingQuestion = (taskNum: 1 | 2, index: number, field: string, value: any) => {
    setWorksheet(prev => {
      const targetKey = taskNum === 1 ? 'task1Questions' : 'task2Questions';
      const updatedQs = [...prev.part2_reading[targetKey]];
      updatedQs[index] = { ...updatedQs[index], [field]: value };
      return {
        ...prev,
        part2_reading: { ...prev.part2_reading, [targetKey]: updatedQs }
      };
    });
  };

  const updateMatchingQuestion = (index: number, field: string, value: string) => {
    setWorksheet(prev => {
      const updatedQs = [...prev.part3_vocabulary.matchingQuestions];
      updatedQs[index] = { ...updatedQs[index], [field]: value };
      return {
        ...prev,
        part3_vocabulary: { ...prev.part3_vocabulary, matchingQuestions: updatedQs }
      };
    });
  };

  const updateVocabFillQuestion = (index: number, field: string, value: any) => {
    setWorksheet(prev => {
      const updatedQs = [...prev.part3_vocabulary.fillQuestions];
      updatedQs[index] = { ...updatedQs[index], [field]: value };
      return {
        ...prev,
        part3_vocabulary: { ...prev.part3_vocabulary, fillQuestions: updatedQs }
      };
    });
  };

  const updateCommunicationDialogueLine = (qIdx: number, lineIdx: number, field: string, value: string) => {
    setWorksheet(prev => {
      if (!prev.part5_communication) return prev;
      const updatedQs = [...prev.part5_communication.questions];
      const targetQuestion = { ...updatedQs[qIdx] };
      const updatedLines = [...targetQuestion.dialogueLines];
      updatedLines[lineIdx] = { ...updatedLines[lineIdx], [field]: value };
      targetQuestion.dialogueLines = updatedLines;
      updatedQs[qIdx] = targetQuestion;
      return {
        ...prev,
        part5_communication: { ...prev.part5_communication, questions: updatedQs }
      };
    });
  };

  const updateCommunicationAnswer = (qIdx: number, value: string) => {
    setWorksheet(prev => {
      if (!prev.part5_communication) return prev;
      const updatedQs = [...prev.part5_communication.questions];
      updatedQs[qIdx] = { ...updatedQs[qIdx], correctAnswer: value };
      return {
        ...prev,
        part5_communication: { ...prev.part5_communication, questions: updatedQs }
      };
    });
  };

  const updateWritingTransform = (index: number, field: string, value: string) => {
    setWorksheet(prev => {
      const updatedQs = [...prev.part4_writing.transformQuestions];
      updatedQs[index] = { ...updatedQs[index], [field]: value };
      return {
        ...prev,
        part4_writing: { ...prev.part4_writing, transformQuestions: updatedQs }
      };
    });
  };

  const updateWritingUnscramble = (index: number, field: string, value: any) => {
    setWorksheet(prev => {
      const updatedQs = [...prev.part4_writing.unscrambleQuestions];
      updatedQs[index] = { ...updatedQs[index], [field]: value };
      return {
        ...prev,
        part4_writing: { ...prev.part4_writing, unscrambleQuestions: updatedQs }
      };
    });
  };

  const updateParagraphWriting = (field: string, value: any) => {
    setWorksheet(prev => ({
      ...prev,
      part4_writing: {
        ...prev.part4_writing,
        paragraphWriting: { ...prev.part4_writing.paragraphWriting, [field]: value }
      }
    }));
  };

  const defaultCloze1 = {
    title: "Harry Potter - A Magical Adventure",
    textType: "poster",
    passageText: "You should (1) ______ Harry Potter if you (2) _____ exciting, magical, and thrilling films. With wonderful characters and (3) ______ visuals, this movie will transport you to a world full of wonder. Don’t miss out! You (4) _____ skip this epic journey of friendship and adventure. A must-see for (5) ______!",
    questions: [
      { id: "1", options: ["A. watch", "B. watching", "C. to watch", "D. watches"], correctAnswer: "A" },
      { id: "2", options: ["A. dislike", "B. enjoy", "C. prefer", "D. hate"], correctAnswer: "B" },
      { id: "3", options: ["A. amaze", "B. amazement", "C. amazed", "D. amazing"], correctAnswer: "D" },
      { id: "4", options: ["A. isn't able to", "B. should not", "C. not should", "D. not are able to"], correctAnswer: "B" },
      { id: "5", options: ["A. fantasy lovers", "B. fantastic lovers", "C. fantasy", "D. movie"], correctAnswer: "A" }
    ]
  };

  const defaultCloze2 = {
    title: "Join the Green School Club!",
    textType: "email",
    passageText: "Dear students, We are happy to (1) ______ our new Green School Club. We will meet every Friday afternoon to (2) _____ up the school yard and plant new trees. This is a great (3) ______ for you to learn more about nature and make new friends. (4) _____ forget to bring your gloves and wear comfortable clothes. Let's make our school (5) ______ together!",
    questions: [
      { id: "1", options: ["A. announce", "B. announcement", "C. announcing", "D. announced"], correctAnswer: "A" },
      { id: "2", options: ["A. clean", "B. cleaning", "C. clean up", "D. to clean"], correctAnswer: "C" },
      { id: "3", options: ["A. chance", "B. trouble", "C. problem", "D. difficulty"], correctAnswer: "A" },
      { id: "4", options: ["A. Do", "B. Don't", "C. Please", "D. Let's"], correctAnswer: "B" },
      { id: "5", options: ["A. green", "B. greener", "C. greenest", "D. greenly"], correctAnswer: "B" }
    ]
  };

  const updateClozePassage = (field: string, value: any) => {
    setWorksheet(prev => {
      const cloze = prev.part3_vocabulary.clozePassage || defaultCloze1;
      return {
        ...prev,
        part3_vocabulary: {
          ...prev.part3_vocabulary,
          clozePassage: {
            ...cloze,
            [field]: value
          }
        }
      };
    });
  };

  const updateClozeQuestion = (index: number, field: string, value: any) => {
    setWorksheet(prev => {
      const cloze = prev.part3_vocabulary.clozePassage || defaultCloze1;
      const updatedQs = [...cloze.questions];
      updatedQs[index] = { ...updatedQs[index], [field]: value };
      return {
        ...prev,
        part3_vocabulary: {
          ...prev.part3_vocabulary,
          clozePassage: {
            ...cloze,
            questions: updatedQs
          }
        }
      };
    });
  };

  const updateClozePassage2 = (field: string, value: any) => {
    setWorksheet(prev => {
      const cloze = prev.part3_vocabulary.clozePassage2 || defaultCloze2;
      return {
        ...prev,
        part3_vocabulary: {
          ...prev.part3_vocabulary,
          clozePassage2: {
            ...cloze,
            [field]: value
          }
        }
      };
    });
  };

  const updateClozeQuestion2 = (index: number, field: string, value: any) => {
    setWorksheet(prev => {
      const cloze = prev.part3_vocabulary.clozePassage2 || defaultCloze2;
      const updatedQs = [...cloze.questions];
      updatedQs[index] = { ...updatedQs[index], [field]: value };
      return {
        ...prev,
        part3_vocabulary: {
          ...prev.part3_vocabulary,
          clozePassage2: {
            ...cloze,
            questions: updatedQs
          }
        }
      };
    });
  };

  const updateWritingErrorQuestion = (index: number, field: string, value: any) => {
    setWorksheet(prev => {
      const updatedQs = [...(prev.part4_writing.errorQuestions || [])];
      updatedQs[index] = { ...updatedQs[index], [field]: value };
      return {
        ...prev,
        part4_writing: {
          ...prev.part4_writing,
          errorQuestions: updatedQs
        }
      };
    });
  };

  // Save active worksheet to History
  const saveToHistory = () => {
    setWorksheetHistory(prev => {
      const isDuplicate = prev.some(item => 
        item.grade === worksheet.grade && 
        item.unit === worksheet.unit && 
        item.unitTitle === worksheet.unitTitle &&
        item.lesson === worksheet.lesson &&
        item.lessonTitle === worksheet.lessonTitle &&
        JSON.stringify(item.part1_listening) === JSON.stringify(worksheet.part1_listening)
      );
      if (isDuplicate) {
        alert("Phiếu bài tập này đã tồn tại trong lịch sử!");
        return prev;
      }
      const updated = [worksheet, ...prev].slice(0, 20); // Keep last 20 saved worksheets
      localStorage.setItem("GS_WORKSHEET_HISTORY", JSON.stringify(updated));
      alert("Đã lưu thiết kế phiếu bài tập này vào Lịch sử thành công!");
      return updated;
    });
  };

  // Delete history item
  const deleteHistoryItem = (idx: number, e: React.MouseEvent) => {
    e.stopPropagation();
    if (window.confirm("Thầy/Cô có chắc chắn muốn xóa phiếu bài tập này khỏi lịch sử không?")) {
      setWorksheetHistory(prev => {
        const updated = prev.filter((_, i) => i !== idx);
        localStorage.setItem("GS_WORKSHEET_HISTORY", JSON.stringify(updated));
        return updated;
      });
    }
  };

  // Calculate sequential continuous question numbers dynamically across all included sections
  const getQuestionOffsets = () => {
    let current = 0;
    const offsets = {
      listening1: 0,
      listening2: 0,
      listening3: 0,
      vocabulary1: 0,
      vocabulary2: 0,
      vocabulary3: 0,
      reading1: 0,
      reading2: 0,
      communication: 0,
      writing1: 0,
      writing2: 0,
      writing3: 0,
    };

    if (includeSections.listening) {
      offsets.listening1 = current;
      if (subSectionConfigs.listening.task1.enabled) {
        current += (worksheet.part1_listening.task1Questions || []).length;
      }
      offsets.listening2 = current;
      if (subSectionConfigs.listening.task2.enabled) {
        current += (worksheet.part1_listening.task2Questions || []).length;
      }
      offsets.listening3 = current;
      if (subSectionConfigs.listening.task3.enabled && worksheet.part1_listening.task3Questions) {
        current += (worksheet.part1_listening.task3Questions || []).length;
      }
    }
    if (includeSections.vocabulary) {
      offsets.vocabulary1 = current;
      if (subSectionConfigs.vocabulary.task1.enabled) {
        if (worksheet.part3_vocabulary.clozePassage) {
          current += (worksheet.part3_vocabulary.clozePassage.questions || []).length;
        } else if (worksheet.part3_vocabulary.matchingQuestions) {
          current += (worksheet.part3_vocabulary.matchingQuestions || []).length;
        }
      }
      offsets.vocabulary2 = current;
      if (subSectionConfigs.vocabulary.task2.enabled) {
        if (worksheet.part3_vocabulary.clozePassage2) {
          current += (worksheet.part3_vocabulary.clozePassage2.questions || []).length;
        }
      }
      offsets.vocabulary3 = current;
      if (subSectionConfigs.vocabulary.task3.enabled) {
        current += (worksheet.part3_vocabulary.fillQuestions || []).length;
      }
    }
    if (includeSections.reading) {
      offsets.reading1 = current;
      if (subSectionConfigs.reading.task1.enabled) {
        current += (worksheet.part2_reading.task1Questions || []).length;
      }
      offsets.reading2 = current;
      if (subSectionConfigs.reading.task2.enabled) {
        current += (worksheet.part2_reading.task2Questions || []).length;
      }
    }
    if (includeSections.communication) {
      offsets.communication = current;
      if (subSectionConfigs.communication.task1.enabled) {
        current += (worksheet.part5_communication?.questions || []).length;
      }
    }
    if (includeSections.writing) {
      offsets.writing1 = current;
      if (subSectionConfigs.writing.task1.enabled) {
        current += (worksheet.part4_writing.transformQuestions || []).length;
      }
      offsets.writing2 = current;
      if (subSectionConfigs.writing.task2.enabled) {
        current += (worksheet.part4_writing.unscrambleQuestions || []).length;
      }
      offsets.writing3 = current;
      if (subSectionConfigs.writing.task3.enabled && worksheet.part4_writing.errorQuestions) {
        current += (worksheet.part4_writing.errorQuestions || []).length;
      }
    }
    return offsets;
  };

  // Export to editable MS Word (.doc) without tables or container boxes
  const exportToWord = () => {
    const w = worksheet;
    const gradeLabel = w.grade;
    const unitLabel = w.unit;
    const lessonLabel = w.lesson;
    const offsets = getQuestionOffsets();

    let html = `
    <html xmlns:o='urn:schemas-microsoft-com:office:office' xmlns:w='urn:schemas-microsoft-com:office:word' xmlns='http://www.w3.org/TR/REC-html40'>
    <head>
      <title>${w.grade} - ${w.unit}</title>
      <meta charset="utf-8">
      <style>
        body {
          font-family: 'Times New Roman', Times, serif, Arial;
          font-size: 12pt;
          line-height: 1.3;
          margin: 1in;
        }
        h1, h2, h3, h4 {
          font-family: Arial, sans-serif;
          margin-top: 12pt;
          margin-bottom: 6pt;
        }
        .header-title {
          font-size: 16pt;
          font-weight: bold;
          text-align: center;
          text-transform: uppercase;
        }
        .header-subtitle {
          font-size: 12pt;
          font-weight: bold;
          text-align: center;
          color: #d97706;
          margin-bottom: 6pt;
        }
        .header-slogan {
          font-size: 11pt;
          font-style: italic;
          text-align: center;
          margin-bottom: 12pt;
          color: #b45309;
          font-weight: bold;
        }
        .student-info {
          margin-bottom: 18pt;
          font-weight: bold;
        }
        .section-title {
          font-size: 13pt;
          font-weight: bold;
          text-transform: uppercase;
          margin-top: 18pt;
          margin-bottom: 6pt;
          border-bottom: 1px solid #000;
          padding-bottom: 2px;
        }
        .task-title {
          font-size: 11pt;
          font-weight: bold;
          margin-top: 8pt;
          margin-bottom: 4pt;
        }
        .instruction {
          font-size: 11pt;
          font-style: italic;
          margin-bottom: 8pt;
        }
        .passage {
          font-size: 11pt;
          font-style: italic;
          text-align: justify;
          background-color: #f9fafb;
          border-left: 3px solid #ccc;
          padding: 8pt;
          margin-bottom: 10pt;
        }
        .question {
          margin-bottom: 8pt;
        }
        .question-text {
          font-weight: bold;
        }
        .options-row {
          margin-top: 2pt;
          margin-bottom: 4pt;
        }
        .answer-key-section {
          page-break-before: always;
          margin-top: 30pt;
        }
        .ans-q {
          margin-bottom: 12pt;
          border-bottom: 1px dashed #ddd;
          padding-bottom: 6pt;
        }
        .ans-field {
          font-size: 10pt;
          margin-left: 12pt;
        }
      </style>
    </head>
    <body>
      <div class="header-title">TRUNG TÂM HOA MAI MR HAI</div>
      <div class="header-subtitle">MR HAI ENGLISH ${w.grade.toUpperCase()} – ${w.unit.toUpperCase()}</div>
      <div class="header-subtitle" style="font-size:11pt; font-weight:normal; color:#475569;">${w.lesson} – ${w.lessonTitle}</div>
      <div class="header-slogan">"Học bản lĩnh – Thi xuất sắc – Tự hào Hoa Mai!"</div>
      
      <table class="student-info" style="width:100%; border:none; margin-top:12pt; margin-bottom:12pt;">
        <tr>
          <td style="width:50%; border:none;">Name: ...........................................................</td>
          <td style="width:25%; border:none;">Class: ....................</td>
          <td style="width:25%; border:none;">Date: ....../....../2026</td>
        </tr>
      </table>
    `;

    // Render sections
    if (includeSections.listening) {
      html += `<div class="section-title">PART ${parts.listening}: LISTENING SECTION</div>`;
      
      // Task 1
      html += `
        <div class="task-title">${w.part1_listening.task1Title}</div>
        <div class="instruction">${w.part1_listening.task1Instruction}</div>
      `;
      w.part1_listening.task1Questions.forEach((q, idx) => {
        html += `<div class="question">
          <span class="question-text">${offsets.listening1 + idx + 1}. ${q.questionText}</span>`;
        if (q.options && q.options.length > 0) {
          html += `<div class="options-row">`;
          q.options.forEach(opt => {
            html += `<span style="display:inline-block; width:23%; margin-right:2%; font-size:11pt;">${opt}</span>`;
          });
          html += `</div>`;
        }
        html += `</div>`;
      });

      // Task 2
      html += `
        <div class="task-title" style="margin-top:14pt;">${w.part1_listening.task2Title}</div>
        <div class="instruction">${w.part1_listening.task2Instruction}</div>
      `;
      w.part1_listening.task2Questions.forEach((q, idx) => {
        html += `<div class="question">
          <span class="question-text">${offsets.listening2 + idx + 1}. ${q.questionText}</span>
          <div style="margin-top: 4px; color: #777;">Answer: ...........................................................</div>
        </div>`;
      });

      // Task 3 (if exists)
      if (w.part1_listening.task3Questions && w.part1_listening.task3Questions.length > 0) {
        html += `
          <div class="task-title" style="margin-top:14pt;">${w.part1_listening.task3Title || "Task 3: Listening Comprehension (Part 3)"}</div>
          <div class="instruction">${w.part1_listening.task3Instruction || "Listen and choose the correct answer."}</div>
        `;
        w.part1_listening.task3Questions.forEach((q, idx) => {
          html += `<div class="question">
            <span class="question-text">${offsets.listening3 + idx + 1}. ${q.questionText}</span>`;
          if (q.options && q.options.length > 0) {
            html += `<div class="options-row">`;
            q.options.forEach(opt => {
              html += `<span style="display:inline-block; width:23%; margin-right:2%; font-size:11pt;">${opt}</span>`;
            });
            html += `</div>`;
          }
          html += `</div>`;
        });
      }
    }

    if (includeSections.vocabulary) {
      html += `<div class="section-title">PART ${parts.vocabulary}: KNOWLEDGE OF LANGUAGE</div>`;
      
      // Task 1
      html += `
        <div class="task-title">${w.part3_vocabulary.task1Title}</div>
        <div class="instruction">${w.part3_vocabulary.task1Instruction}</div>
      `;
      if (w.part3_vocabulary.clozePassage) {
        const cp = w.part3_vocabulary.clozePassage;
        html += `
          <div style="margin: 10px 0; padding: 10px; border: 1px solid #ccc; background-color: #f9f9f9;">
            <div style="text-align: center; font-weight: bold; font-size: 12pt; margin-bottom: 8px;">[${cp.textType.toUpperCase()}] ${cp.title}</div>
            <p style="font-style: italic; white-space: pre-wrap; margin-bottom: 15px;">${replaceClozeBlanks(cp.passageText, offsets.vocabulary1)}</p>
          </div>
        `;
        cp.questions.forEach((q, idx) => {
          html += `<div class="question" style="margin-bottom: 8px;">
            <span style="font-weight: bold;">Câu ${offsets.vocabulary1 + idx + 1}.</span> Chọn từ thích hợp điền vào vị trí (${offsets.vocabulary1 + idx + 1}):<br>
            <span style="margin-left: 15px;">${q.options.join(" &nbsp;&nbsp;&nbsp;&nbsp; ")}</span>
          </div>`;
        });
      } else if (w.part3_vocabulary.matchingQuestions) {
        w.part3_vocabulary.matchingQuestions.forEach((q, idx) => {
          html += `<div class="question" style="margin-bottom: 6px;">
            <span style="font-weight: bold;">${offsets.vocabulary1 + idx + 1}. ${q.word}</span> - <span>${q.meaningOrHint}</span>
            <span style="margin-left: 20px; color: #777;">Match: .....................</span>
          </div>`;
        });
      }

      // Task 2
      html += `
        <div class="task-title" style="margin-top:14pt;">${w.part3_vocabulary.task2Title || "Task 2: Vocabulary & Grammar Gap-Fill (Part 1)"}</div>
        <div class="instruction">${w.part3_vocabulary.task2Instruction || "Choose the correct word or phrase to complete each sentence."}</div>
      `;
      w.part3_vocabulary.fillQuestions.slice(0, 5).forEach((q, idx) => {
        html += `<div class="question">
          <span class="question-text">${offsets.vocabulary2 + idx + 1}. ${q.sentenceText}</span>`;
        if (q.options && q.options.length > 0) {
          html += `<div class="options-row">`;
          q.options.forEach(opt => {
            html += `<span style="display:inline-block; width:23%; margin-right:2%; font-size:11pt;">${opt}</span>`;
          });
          html += `</div>`;
        }
        html += `</div>`;
      });

      // Task 3
      if (w.part3_vocabulary.fillQuestions.length > 5) {
        html += `
          <div class="task-title" style="margin-top:14pt;">{"Task 3: Vocabulary & Grammar Gap-Fill (Part 2)"}</div>
          <div class="instruction">{"Complete the following sentences with the correct options."}</div>
        `;
        w.part3_vocabulary.fillQuestions.slice(5).forEach((q, idx) => {
          html += `<div class="question">
            <span class="question-text">${offsets.vocabulary3 + idx + 1}. ${q.sentenceText}</span>`;
          if (q.options && q.options.length > 0) {
            html += `<div class="options-row">`;
            q.options.forEach(opt => {
              html += `<span style="display:inline-block; width:23%; margin-right:2%; font-size:11pt;">${opt}</span>`;
            });
            html += `</div>`;
          }
          html += `</div>`;
        });
      }
    }

    if (includeSections.reading) {
      html += `<div class="section-title" style="page-break-before: always;">PART ${parts.reading}: READING SECTION</div>`;
      
      // Task 1
      html += `
        <div class="task-title">${w.part2_reading.task1Title}</div>
        <div class="instruction">${w.part2_reading.task1Instruction}</div>
        <div class="passage">${w.part2_reading.passage1}</div>
      `;
      w.part2_reading.task1Questions.forEach((q, idx) => {
        html += `<div class="question">
          <span class="question-text">${offsets.reading1 + idx + 1}. ${q.questionText}</span>`;
        if (q.options && q.options.length > 0) {
          html += `<div class="options-row">`;
          q.options.forEach(opt => {
            html += `<span style="display:inline-block; width:23%; margin-right:2%; font-size:11pt;">${opt}</span>`;
          });
          html += `</div>`;
        }
        html += `</div>`;
      });

      // Task 2
      html += `
        <div class="task-title" style="margin-top:14pt;">${w.part2_reading.task2Title}</div>
        <div class="instruction">${w.part2_reading.task2Instruction}</div>
        <div class="passage">${w.part2_reading.passage2}</div>
      `;
      w.part2_reading.task2Questions.forEach((q, idx) => {
        html += `<div class="question" style="margin-bottom: 8px;">
          <span class="question-text">${offsets.reading2 + idx + 1}. ${q.statement}</span>
          <span style="font-weight: bold; margin-left: 20px;">[ True / False ]</span>
        </div>`;
      });
    }

    if (includeSections.communication && w.part5_communication) {
      html += `<div class="section-title">PART ${parts.communication}: COMMUNICATION SECTION</div>`;
      html += `
        <div class="instruction">${w.part5_communication.instruction}</div>
      `;
      w.part5_communication.questions.forEach((q, idx) => {
        html += `<div class="question" style="margin-bottom: 12px; page-break-inside: avoid;">
          <span class="question-text" style="font-weight: bold;">${offsets.communication + idx + 1}.</span><br/>
          <div style="margin: 4px 0 8px 15px; font-style: italic; font-size: 10.5pt; line-height: 1.4;">`;
        q.dialogueLines.forEach(line => {
          if (line.speaker && line.speaker !== "Line" && line.speaker !== "line" && line.speaker !== "") {
            html += `<strong>${line.speaker}:</strong> ${line.text}<br/>`;
          } else {
            html += `(${line.id}) ${line.text}<br/>`;
          }
        });
        html += `</div>`;
        if (q.options && q.options.length > 0) {
          html += `<div class="options-row" style="margin-left: 15px;">`;
          q.options.forEach(opt => {
            html += `<span style="display:inline-block; width:23%; margin-right:2%; font-size:11pt;">${opt}</span>`;
          });
          html += `</div>`;
        }
        html += `</div>`;
      });
    }

    if (includeSections.writing) {
      html += `<div class="section-title">PART ${parts.writing}: WRITING SECTION</div>`;
      
      // Task 1
      html += `
        <div class="task-title">${w.part4_writing.task1Title}</div>
        <div class="instruction">${w.part4_writing.task1Instruction}</div>
      `;
      w.part4_writing.transformQuestions.forEach((q, idx) => {
        html += `<div class="question" style="margin-bottom: 10px;">
          <div class="question-text">${offsets.writing1 + idx + 1}. ${q.originalSentence}</div>
          <div style="margin-top:3px;">&rarr; ${q.startWords} ............................................................................................................</div>
        </div>`;
      });

      // Task 2
      html += `
        <div class="task-title" style="margin-top:14pt;">${w.part4_writing.task2Title}</div>
        <div class="instruction">${w.part4_writing.task2Instruction}</div>
      `;
      w.part4_writing.unscrambleQuestions.forEach((q, idx) => {
        html += `<div class="question" style="margin-bottom: 10px;">
          <div class="question-text">${offsets.writing2 + idx + 1}. ${q.scrambledWords.join(" / ")}</div>
          <div style="margin-top:3px; border-bottom: 1px dotted #ccc; height: 18px;">..........................................................................................................................................</div>
        </div>`;
      });

      // Task 3: Error Identification (if exists)
      if (w.part4_writing.errorQuestions && w.part4_writing.errorQuestions.length > 0) {
        html += `
          <div class="task-title" style="margin-top:14pt;">${w.part4_writing.task3Title || "Task 3: Error Identification"}</div>
          <div class="instruction">${w.part4_writing.task3Instruction || "Find and correct the mistake in each sentence."}</div>
        `;
        w.part4_writing.errorQuestions.forEach((q, idx) => {
          html += `<div class="question" style="margin-bottom: 10px;">
            <div class="question-text">${offsets.writing3 + idx + 1}. ${q.sentenceText}</div>
            <div style="margin-top:3px; color: #777;">Correction: ............................................................................................................</div>
          </div>`;
        });
      }

      // Task 4: Paragraph Writing
      html += `
        <div class="task-title" style="margin-top:14pt;">${w.part4_writing.paragraphWriting.title || "Task 4: Paragraph Writing"}</div>
        <div class="instruction">Write a short paragraph about the following topic.</div>
        <div style="font-weight:bold; margin-bottom:6px;">${w.part4_writing.paragraphWriting.promptText} (Max ${w.part4_writing.paragraphWriting.maxWords} words)</div>
        <div style="background-color:#fffbeb; border:1px solid #fef3c7; padding:6pt; font-size:10pt; margin-bottom:8pt;">
          <strong>Useful Word Bank:</strong> ${w.part4_writing.paragraphWriting.hintBox.join(" | ")}
        </div>
        <div style="border-bottom:1px dotted #aaa; height:24px; margin-top:10px;"></div>
        <div style="border-bottom:1px dotted #aaa; height:24px; margin-top:10px;"></div>
        <div style="border-bottom:1px dotted #aaa; height:24px; margin-top:10px;"></div>
        <div style="border-bottom:1px dotted #aaa; height:24px; margin-top:10px;"></div>
      `;
    }

    // TEACHER'S ANSWER KEY PAGE
    html += `
      <div class="answer-key-section">
        <hr style="border: 1px solid #000; margin-bottom: 20px;">
        <div class="header-title" style="color: #d97706;">ĐÁP ÁN VÀ LỜI GIẢI CHI TIẾT SƯ PHẠM</div>
        <div class="header-slogan">Phần bổ trợ chuyên môn dành riêng cho Giáo viên (Teacher's Guide Only)</div>
    `;

    if (includeSections.listening) {
      html += `<h3>PART ${parts.listening}: LISTENING SECTION ANSWER KEY</h3>`;
      html += `<h4>${w.part1_listening.task1Title}</h4>`;
      w.part1_listening.task1Questions.forEach((q, idx) => {
        html += `
          <div class="ans-q">
            <strong>Câu ${offsets.listening1 + idx + 1}: ${q.questionText}</strong><br>
            <span style="color:green; font-weight:bold;">&rarr; Đáp án đúng: ${q.correctAnswer}</span>
            ${q.explanation ? `
              <div class="ans-field"><strong>Phân tích bối cảnh:</strong> ${q.explanation.analysis}</div>
              <div class="ans-field"><strong>Giải thích chi tiết:</strong> ${q.explanation.explanation}</div>
              <div class="ans-field"><strong>Giải thích gây nhiễu:</strong> ${q.explanation.distractors}</div>
              <div class="ans-field"><strong>Dịch nghĩa Việt-Anh:</strong> ${q.explanation.translation}</div>
            ` : ''}
          </div>
        `;
      });

      html += `<h4>${w.part1_listening.task2Title}</h4>`;
      w.part1_listening.task2Questions.forEach((q, idx) => {
        html += `
          <div class="ans-q">
            <strong>Câu ${offsets.listening2 + idx + 1}: ${q.questionText}</strong><br>
            <span style="color:green; font-weight:bold;">&rarr; Đáp án đúng: ${q.correctAnswer}</span>
            ${q.explanation ? `
              <div class="ans-field"><strong>Phân tích bối cảnh:</strong> ${q.explanation.analysis}</div>
              <div class="ans-field"><strong>Giải thích chi tiết:</strong> ${q.explanation.explanation}</div>
              <div class="ans-field"><strong>Dịch nghĩa Việt-Anh:</strong> ${q.explanation.translation}</div>
            ` : ''}
          </div>
        `;
      });

      if (w.part1_listening.task3Questions && w.part1_listening.task3Questions.length > 0) {
        html += `<h4>${w.part1_listening.task3Title || "Task 3"}</h4>`;
        w.part1_listening.task3Questions.forEach((q, idx) => {
          html += `
            <div class="ans-q">
              <strong>Câu ${offsets.listening3 + idx + 1}: ${q.questionText}</strong><br>
              <span style="color:green; font-weight:bold;">&rarr; Đáp án đúng: ${q.correctAnswer}</span>
              ${q.explanation ? `
                <div class="ans-field"><strong>Phân tích bối cảnh:</strong> ${q.explanation.analysis}</div>
                <div class="ans-field"><strong>Giải thích chi tiết:</strong> ${q.explanation.explanation}</div>
                <div class="ans-field"><strong>Dịch nghĩa Việt-Anh:</strong> ${q.explanation.translation}</div>
              ` : ''}
            </div>
          `;
        });
      }
    }

    if (includeSections.vocabulary) {
      html += `<h3>PART ${parts.vocabulary}: KNOWLEDGE OF LANGUAGE ANSWER KEY</h3>`;
      html += `<h4>${w.part3_vocabulary.task1Title}</h4>`;
      if (w.part3_vocabulary.clozePassage) {
        w.part3_vocabulary.clozePassage.questions.forEach((q, idx) => {
          html += `
            <div class="ans-q">
              <strong>Câu ${offsets.vocabulary1 + idx + 1}: Vị trí (${offsets.vocabulary1 + idx + 1}) [${w.part3_vocabulary.clozePassage?.textType.toUpperCase()}] ${w.part3_vocabulary.clozePassage?.title}</strong><br>
              <span style="color:green; font-weight:bold;">&rarr; Đáp án đúng: ${q.correctAnswer}</span>
              ${q.explanation ? `
                <div class="ans-field"><strong>Phân tích bối cảnh:</strong> ${q.explanation.analysis}</div>
                <div class="ans-field"><strong>Giải thích chi tiết:</strong> ${q.explanation.explanation}</div>
                <div class="ans-field"><strong>Giải thích gây nhiễu:</strong> ${q.explanation.distractors}</div>
                <div class="ans-field"><strong>Dịch nghĩa Việt-Anh:</strong> ${q.explanation.translation}</div>
              ` : ''}
            </div>
          `;
        });
      } else if (w.part3_vocabulary.matchingQuestions) {
        w.part3_vocabulary.matchingQuestions.forEach((q, idx) => {
          html += `
            <div class="ans-q">
              <strong>Câu ${offsets.vocabulary1 + idx + 1}: ${q.word}</strong><br>
              <span style="color:green; font-weight:bold;">&rarr; Định nghĩa: ${q.meaningOrHint}</span>
              ${q.explanation ? `
                <div class="ans-field"><strong>Phân tích bối cảnh:</strong> ${q.explanation.analysis}</div>
                <div class="ans-field"><strong>Giải thích chi tiết:</strong> ${q.explanation.explanation}</div>
                <div class="ans-field"><strong>Dịch nghĩa Việt-Anh:</strong> ${q.explanation.translation}</div>
              ` : ''}
            </div>
          `;
        });
      }

      html += `<h4>${w.part3_vocabulary.task2Title || "Task 2: Vocabulary & Grammar Gap-Fill (Part 1)"}</h4>`;
      w.part3_vocabulary.fillQuestions.slice(0, 5).forEach((q, idx) => {
        html += `
          <div class="ans-q">
            <strong>Câu ${offsets.vocabulary2 + idx + 1}: ${q.sentenceText}</strong><br>
            <span style="color:green; font-weight:bold;">&rarr; Đáp án đúng: ${q.correctAnswer}</span>
            ${q.explanation ? `
              <div class="ans-field"><strong>Phân tích bối cảnh:</strong> ${q.explanation.analysis}</div>
              <div class="ans-field"><strong>Giải thích chi tiết:</strong> ${q.explanation.explanation}</div>
              <div class="ans-field"><strong>Giải thích gây nhiễu:</strong> ${q.explanation.distractors}</div>
              <div class="ans-field"><strong>Dịch nghĩa Việt-Anh:</strong> ${q.explanation.translation}</div>
            ` : ''}
          </div>
        `;
      });

      if (w.part3_vocabulary.fillQuestions.length > 5) {
        html += `<h4>{"Task 3: Vocabulary & Grammar Gap-Fill (Part 2)"}</h4>`;
        w.part3_vocabulary.fillQuestions.slice(5).forEach((q, idx) => {
          html += `
            <div class="ans-q">
              <strong>Câu ${offsets.vocabulary3 + idx + 1}: ${q.sentenceText}</strong><br>
              <span style="color:green; font-weight:bold;">&rarr; Đáp án đúng: ${q.correctAnswer}</span>
              ${q.explanation ? `
                <div class="ans-field"><strong>Phân tích bối cảnh:</strong> ${q.explanation.analysis}</div>
                <div class="ans-field"><strong>Giải thích chi tiết:</strong> ${q.explanation.explanation}</div>
                <div class="ans-field"><strong>Giải thích gây nhiễu:</strong> ${q.explanation.distractors}</div>
                <div class="ans-field"><strong>Dịch nghĩa Việt-Anh:</strong> ${q.explanation.translation}</div>
              ` : ''}
            </div>
          `;
        });
      }
    }

    if (includeSections.reading) {
      html += `<h3>PART ${parts.reading}: READING SECTION ANSWER KEY</h3>`;
      html += `<h4>${w.part2_reading.task1Title}</h4>`;
      w.part2_reading.task1Questions.forEach((q, idx) => {
        html += `
          <div class="ans-q">
            <strong>Câu ${offsets.reading1 + idx + 1}: ${q.questionText}</strong><br>
            <span style="color:green; font-weight:bold;">&rarr; Đáp án đúng: ${q.correctAnswer}</span>
            ${q.explanation ? `
              <div class="ans-field"><strong>Phân tích bối cảnh:</strong> ${q.explanation.analysis}</div>
              <div class="ans-field"><strong>Giải thích chi tiết:</strong> ${q.explanation.explanation}</div>
              <div class="ans-field"><strong>Giải thích gây nhiễu:</strong> ${q.explanation.distractors}</div>
              <div class="ans-field"><strong>Dịch nghĩa Việt-Anh:</strong> ${q.explanation.translation}</div>
            ` : ''}
          </div>
        `;
      });

      html += `<h4>${w.part2_reading.task2Title}</h4>`;
      w.part2_reading.task2Questions.forEach((q, idx) => {
        html += `
          <div class="ans-q">
            <strong>Câu ${offsets.reading2 + idx + 1}: ${q.statement}</strong><br>
            <span style="color:green; font-weight:bold;">&rarr; Đáp án đúng: ${q.correctAnswer}</span>
            ${q.explanation ? `
              <div class="ans-field"><strong>Phân tích bối cảnh:</strong> ${q.explanation.analysis}</div>
              <div class="ans-field"><strong>Giải thích chi tiết:</strong> ${q.explanation.explanation}</div>
              <div class="ans-field"><strong>Dịch nghĩa Việt-Anh:</strong> ${q.explanation.translation}</div>
            ` : ''}
          </div>
        `;
      });
    }

    if (includeSections.communication && w.part5_communication) {
      html += `<h3>PART ${parts.communication}: COMMUNICATION SECTION ANSWER KEY</h3>`;
      html += `<h4>Sentence Arrangement</h4>`;
      w.part5_communication.questions.forEach((q, idx) => {
        html += `
          <div class="ans-q" style="page-break-inside: avoid;">
            <strong>Câu ${offsets.communication + idx + 1}: Sắp xếp các câu thoại</strong><br>
            <span style="color:green; font-weight:bold;">&rarr; Đáp án đúng: ${q.correctAnswer}</span>
            ${q.explanation ? `
              <div class="ans-field"><strong>Phân tích bối cảnh:</strong> ${q.explanation.analysis}</div>
              <div class="ans-field"><strong>Giải thích chi tiết:</strong> ${q.explanation.explanation}</div>
              ${q.explanation.distractors ? `<div class="ans-field"><strong>Giải thích gây nhiễu:</strong> ${q.explanation.distractors}</div>` : ''}
              <div class="ans-field"><strong>Dịch nghĩa Việt-Anh:</strong> ${q.explanation.translation}</div>
            ` : ''}
          </div>
        `;
      });
    }

    if (includeSections.writing) {
      html += `<h3>PART ${parts.writing}: WRITING SECTION ANSWER KEY</h3>`;
      html += `<h4>${w.part4_writing.task1Title}</h4>`;
      w.part4_writing.transformQuestions.forEach((q, idx) => {
        html += `
          <div class="ans-q">
            <strong>Câu ${offsets.writing1 + idx + 1}: ${q.originalSentence}</strong><br>
            <span style="color:green; font-weight:bold;">&rarr; Đáp án đúng: ${q.correctAnswer}</span>
            ${q.explanation ? `
              <div class="ans-field"><strong>Phân tích ngữ pháp:</strong> ${q.explanation.analysis}</div>
              <div class="ans-field"><strong>Giải thích chi tiết:</strong> ${q.explanation.explanation}</div>
              <div class="ans-field"><strong>Dịch nghĩa Việt-Anh:</strong> ${q.explanation.translation}</div>
            ` : ''}
          </div>
        `;
      });

      html += `<h4>${w.part4_writing.task2Title}</h4>`;
      w.part4_writing.unscrambleQuestions.forEach((q, idx) => {
        html += `
          <div class="ans-q">
            <strong>Câu ${offsets.writing2 + idx + 1}: Sắp xếp câu</strong><br>
            <span style="color:green; font-weight:bold;">&rarr; Đáp án đúng: ${q.correctAnswer}</span>
            ${q.explanation ? `
              <div class="ans-field"><strong>Phân tích ngữ pháp:</strong> ${q.explanation.analysis}</div>
              <div class="ans-field"><strong>Giải thích chi tiết:</strong> ${q.explanation.explanation}</div>
              <div class="ans-field"><strong>Dịch nghĩa Việt-Anh:</strong> ${q.explanation.translation}</div>
            ` : ''}
          </div>
        `;
      });

      if (w.part4_writing.errorQuestions && w.part4_writing.errorQuestions.length > 0) {
        html += `<h4>${w.part4_writing.task3Title || "Task 3: Error Identification"}</h4>`;
        w.part4_writing.errorQuestions.forEach((q, idx) => {
          html += `
            <div class="ans-q">
              <strong>Câu ${offsets.writing3 + idx + 1}: Sửa lỗi sai</strong><br>
              <span style="color:green; font-weight:bold;">&rarr; Đáp án đúng: ${q.correctAnswer}</span>
              ${q.explanation ? `
                <div class="ans-field"><strong>Phân tích ngữ pháp:</strong> ${q.explanation.analysis}</div>
                <div class="ans-field"><strong>Giải thích chi tiết:</strong> ${q.explanation.explanation}</div>
                <div class="ans-field"><strong>Dịch nghĩa Việt-Anh:</strong> ${q.explanation.translation}</div>
              ` : ''}
            </div>
          `;
        });
      }

      html += `<h4>${w.part4_writing.paragraphWriting.title || "Task 4"}</h4>`;
      html += `
        <div class="ans-q">
          <strong>Đoạn văn tham khảo mẫu:</strong><br>
          <div style="font-style:italic; margin-top:4px; margin-bottom:4px; border-left:2px solid orange; padding-left:8px;">
            ${(w.part4_writing.paragraphWriting.sampleAnswers && w.part4_writing.paragraphWriting.sampleAnswers[0]) || "On my typical school day, I always wear my school uniform proudly. I bring my new compass and blue calculator for science and math class. At lunchtime, I enjoy reading book clues in our large library with my classmate Phong. In class, we cooperate in team projects happily. My friendly teachers always help me study hard!"}
          </div>
        </div>
      `;
    }

    html += `
      </div>
    </body>
    </html>
    `;

    const blob = new Blob(['\ufeff' + html], { type: 'application/msword' });
    const url = URL.createObjectURL(blob);
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute("href", url);
    downloadAnchor.setAttribute("download", `worksheet_${activeGrade.toLowerCase().replace(/\s/g, "_")}_${unitLabel.toLowerCase().replace(/\s/g, "_")}.doc`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
    URL.revokeObjectURL(url);
  };

  // Display labels in vietnamese for selected units
  const getSelectedUnitsLabel = () => {
    return selectedUnits.map(un => `Unit ${un}`).join(", ");
  };

  const offsets = getQuestionOffsets();
  const parts = (() => {
    let currentPart = 1;
    return {
      listening: includeSections.listening ? currentPart++ : 0,
      vocabulary: includeSections.vocabulary ? currentPart++ : 0,
      reading: includeSections.reading ? currentPart++ : 0,
      communication: includeSections.communication ? currentPart++ : 0,
      writing: includeSections.writing ? currentPart++ : 0,
    };
  })();

  return (
    <div className="min-h-screen bg-slate-100 flex flex-col antialiased font-sans">
      
      {/* HEADER BAR (Hidden in print) */}
      <header className="bg-white border-b border-slate-200 px-6 py-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 no-print shadow-sm z-30">
        <div className="flex items-center gap-3">
          <div className="bg-indigo-600 p-2.5 rounded-xl text-white shadow-md shadow-indigo-100">
            <GraduationCap className="w-6 h-6" />
          </div>
          <div>
            <h1 className="font-display font-extrabold text-lg sm:text-xl text-slate-800 tracking-tight leading-tight flex items-center gap-2">
              <span>Trung Tâm Hoa Mai Mr Hai - Worksheet Maker</span>
              <span className="text-[10px] bg-indigo-100 text-indigo-800 px-2 py-0.5 rounded font-bold">V4.0</span>
            </h1>
            <p className="text-xs text-slate-500 mt-0.5">
              Thiết kế Worksheet tiếng Anh THCS chuẩn hóa từ ảnh chụp SGK hoặc ngân hàng chủ điểm ôn tập
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          {apiCheck.checked && !apiCheck.hasKey && (
            <div className="flex items-center gap-2 bg-amber-50 border border-amber-200 text-amber-800 px-3 py-2 rounded-lg text-xs font-semibold">
              <AlertCircle className="w-4 h-4 text-amber-600 flex-shrink-0" />
              <span>Chưa cấu hình GEMINI_API_KEY ở bảng Secrets</span>
            </div>
          )}

          {/* Teacher preview mode */}
          <div className="flex items-center gap-1.5 bg-slate-50 border border-slate-200 p-1 rounded-xl">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider pl-2 pr-1">ĐÁP ÁN:</span>
            <button
              onClick={() => setIsTeacherMode(true)}
              className={`px-3 py-1 rounded-lg text-[11px] font-bold transition-all cursor-pointer ${
                isTeacherMode 
                  ? "bg-indigo-600 text-white shadow-sm" 
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              Hiện đáp án (Đề GV)
            </button>
            <button
              onClick={() => setIsTeacherMode(false)}
              className={`px-3 py-1 rounded-lg text-[11px] font-bold transition-all cursor-pointer ${
                !isTeacherMode 
                  ? "bg-indigo-600 text-white shadow-sm" 
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              Phiếu học sinh
            </button>
          </div>

          {/* Toggle config details display on sheet */}
          <div className="flex items-center gap-1.5 bg-slate-50 border border-slate-200 p-1 rounded-xl">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider pl-2 pr-1">HIỂN THỊ:</span>
            <button
              onClick={() => setShowConfigParams(!showConfigParams)}
              className={`flex items-center gap-1 px-3 py-1 rounded-lg text-[11px] font-bold transition-all cursor-pointer ${
                showConfigParams 
                  ? "bg-indigo-600 text-white shadow-sm" 
                  : "text-slate-600 hover:text-slate-950"
              }`}
            >
              <span>{showConfigParams ? "Hiện thông số soạn bài" : "Ẩn thông số soạn bài"}</span>
            </button>
          </div>

          {/* Inline editable trigger */}
          <div className="flex items-center gap-1.5 bg-slate-50 border border-slate-200 p-1 rounded-xl">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider pl-2 pr-1">BIÊN TẬP:</span>
            <button
              onClick={() => {
                setEditMode(!editMode);
                setActiveInlineEdit('none');
              }}
              className={`flex items-center gap-1.5 px-3 py-1 rounded-lg text-[11px] font-bold transition-all cursor-pointer ${
                editMode 
                  ? "bg-amber-500 text-white shadow-sm" 
                  : "text-slate-600 hover:text-slate-950"
              }`}
            >
              <Edit className="w-3.5 h-3.5" />
              <span>{editMode ? "Khóa nội dung" : "Mở Trình Sửa Nội Dung"}</span>
            </button>
          </div>
        </div>
      </header>

      {/* WORKSPACE AREA */}
      <div className="flex-1 flex flex-col lg:flex-row overflow-auto print:overflow-visible">
        
        {/* SIDEBAR - BENTO 5 BOX SYSTEM (Hidden in print) */}
        <div className="w-full lg:w-[360px] lg:shrink-0 bg-slate-50 border-r border-slate-200 p-5 flex flex-col gap-5 no-print overflow-y-auto max-h-[calc(100vh-73px)] lg:sticky lg:top-[73px]">
          
          {/* TOP TAB BAR FOR QUICK GRADE SELECTION */}
          <div className="bg-white rounded-2xl p-1.5 border border-slate-200 shadow-sm flex gap-1">
            {["Grade 6", "Grade 7", "Grade 8", "Grade 9"].map((g) => (
              <button
                key={g}
                onClick={() => handleGradeTabClick(g)}
                className={`flex-1 text-center py-2 text-xs font-bold transition-all duration-200 cursor-pointer ${
                  activeGrade === g 
                    ? "bg-indigo-600 text-white shadow-sm" 
                    : "text-slate-500 hover:text-slate-800 hover:bg-slate-50"
                }`}
              >
                {g.replace("Grade", "Lớp")}
              </button>
            ))}
          </div>

          {/* BOX 1 — TẢI PDF HOẶC ẢNH SGK MẪU */}
          <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm flex flex-col gap-3.5">
            <div className="flex items-center gap-2 pb-2.5 border-b border-slate-100">
              <div>
                <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-700">
                  Tải PDF hoặc Ảnh SGK Mẫu
                </h3>
                <p className="text-[10px] text-slate-400 mt-0.5 leading-normal">
                  Quét nội dung bài học từ ảnh chụp SGK hoặc file tài liệu PDF bài tập của thầy cô
                </p>
              </div>
            </div>

            <div 
              onDragEnter={handleDrag}
              onDragOver={handleDrag}
              onDragLeave={handleDrag}
              onDrop={handleDrop}
              onClick={triggerFileSelect}
              className={`border-2 border-dashed rounded-2xl p-6 text-center transition-all duration-200 cursor-pointer flex flex-col items-center gap-2.5 ${
                dragActive 
                  ? "border-indigo-500 bg-indigo-50" 
                  : uploadedFile 
                    ? "border-emerald-400 bg-emerald-50/20" 
                    : "border-slate-300 hover:border-indigo-400 hover:bg-slate-50/50"
              }`}
            >
              <input 
                type="file" 
                ref={fileInputRef}
                onChange={handleFileInputChange}
                accept="image/*,.pdf"
                className="hidden"
              />

              {uploadedFile ? (
                <div className="w-full relative">
                  <div className="flex items-center gap-3 bg-white p-3 rounded-xl border border-slate-200 shadow-sm">
                    {uploadedFile.type.includes("pdf") ? (
                      <div className="bg-rose-100 p-2.5 rounded-xl text-rose-600">
                        <FileText className="w-6 h-6" />
                      </div>
                    ) : (
                      <div className="bg-emerald-100 p-2.5 rounded-xl text-emerald-600">
                        <Upload className="w-6 h-6" />
                      </div>
                    )}
                    <div className="text-left overflow-hidden flex-1">
                      <p className="text-xs font-bold text-slate-800 truncate">
                        {uploadedFile.name}
                      </p>
                      <p className="text-[10px] text-slate-500">
                        {uploadedFile.size} • {uploadedFile.type.includes("pdf") ? "Document PDF" : "Image Snapshot"}
                      </p>
                    </div>
                    <button 
                      onClick={clearUploadedFile}
                      className="text-slate-400 hover:text-rose-500 p-1.5 rounded-lg hover:bg-slate-50 cursor-pointer"
                    >
                      <XCircle className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              ) : (
                <>
                  <div className="bg-indigo-50 p-3.5 rounded-full text-indigo-600">
                    <Upload className="w-6 h-6 animate-pulse" />
                  </div>
                  <p className="text-xs text-slate-600 font-extrabold">
                    Kéo thả File PDF / Ảnh hoặc Bấm để duyệt
                  </p>
                  <p className="text-[10px] text-slate-400 leading-normal max-w-xs mx-auto">
                    Chấp nhận ảnh chụp bài tập SGK (PNG, JPG) hoặc tệp PDF đề bài mẫu (tối đa 20MB)
                  </p>
                </>
              )}
            </div>
          </div>

          {/* BOX 2 — CHỌN KHỐI LỚP & PHẦN HỌC */}
          <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm flex flex-col gap-3.5">
            <div className="flex items-center gap-2 pb-2.5 border-b border-slate-100">
              <div>
                <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-700">
                  Chọn Khối Lớp & Phần Học
                </h3>
                <p className="text-[10px] text-slate-400 mt-0.5 leading-normal">
                  Lựa chọn cấp lớp và phần học phân phối chương trình của Global Success
                </p>
              </div>
            </div>

            {/* Selection indicator of Grade */}
            <div className="flex flex-col gap-1.5">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">CHỌN KHỐI LỚP:</span>
              <div className="grid grid-cols-4 gap-1">
                {["Grade 6", "Grade 7", "Grade 8", "Grade 9"].map((g) => (
                  <button
                    key={g}
                    onClick={() => handleGradeTabClick(g)}
                    className={`py-2 rounded-xl text-[10px] font-extrabold border transition-all cursor-pointer text-center ${
                      activeGrade === g 
                        ? "bg-purple-600 border-purple-600 text-white shadow-sm font-black" 
                        : "bg-slate-50 border-slate-200 hover:bg-slate-100 text-slate-700"
                    }`}
                  >
                    {g.replace("Grade ", "Lớp ")}
                  </button>
                ))}
              </div>
            </div>

            {/* Select dropdown list of lesson sections */}
            <div className="flex flex-col gap-1.5">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">CHỌN PHẦN HỌC (LESSON SECTION):</span>
              <select
                value={activeLessonPart}
                onChange={(e) => {
                  const val = e.target.value;
                  setActiveLessonPart(val);
                  setWorksheet(prev => ({
                    ...prev,
                    lesson: `Lesson – ${val}`,
                    lessonTitle: "Vocabulary & Practice Tasks"
                  }));
                }}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs text-slate-800 font-bold focus:outline-none focus:ring-2 focus:ring-purple-500 cursor-pointer"
              >
                <option value="Getting Started">Getting started</option>
                <option value="A Closer Look 1">A closer look 1</option>
                <option value="A Closer Look 2">A closer look 2</option>
                <option value="Communication">Communication</option>
                <option value="Skills 1">Skills 1</option>
                <option value="Skills 2">Skills 2</option>
                <option value="Looking Back - Project">Looking back - Project</option>
              </select>
            </div>
          </div>

          {/* BOX 3 — TUYỂN TẬP 12 UNITS (HOVER DROPDOWN) */}
          <div 
            className="bg-white rounded-2xl border-t-4 border-t-emerald-600 border-x border-b border-slate-200 shadow-sm relative z-30"
            onMouseEnter={() => setUnitsCollapsed(false)}
            onMouseLeave={() => setUnitsCollapsed(true)}
          >
            {/* Header / Trigger */}
            <button
              onClick={() => setUnitsCollapsed(!unitsCollapsed)}
              className={`w-full bg-[#005B41] text-white p-4 flex items-center justify-between text-left cursor-pointer hover:bg-[#004d37] transition-all duration-200 ${
                unitsCollapsed ? "rounded-xl" : "rounded-t-xl rounded-b-none"
              }`}
            >
              <div className="flex items-center gap-3">
                <BookOpen className="w-5 h-5 text-white shrink-0 animate-pulse" />
                <div>
                  <h3 className="text-xs sm:text-sm font-extrabold uppercase tracking-wide text-white flex items-center gap-1.5">
                    Tuyển Tập 12 Units <span className="bg-emerald-500/40 text-emerald-100 text-[9px] px-2 py-0.5 rounded-full font-bold">{selectedUnits.length} Unit</span>
                  </h3>
                  <p className="text-[10px] text-emerald-100 font-semibold mt-0.5 leading-none">
                    {unitsCollapsed ? "💡 Rê chuột để chọn ôn tập Giữa Kỳ" : "Rê chuột ra ngoài để thu gọn"}
                  </p>
                </div>
              </div>
              <div className="bg-[#004d37] p-1.5 rounded-lg text-white">
                {unitsCollapsed ? <ChevronDown className="w-4 h-4 text-white" /> : <ChevronUp className="w-4 h-4 text-white" />}
              </div>
            </button>

            {/* Absolute Floating Dropdown Content */}
            {!unitsCollapsed && (
              <div className="absolute top-full left-0 right-0 z-50 p-4 bg-white border-x border-b border-slate-200 rounded-b-2xl shadow-xl flex flex-col gap-3 max-h-[380px] overflow-y-auto">
                <p className="text-[10px] text-slate-500 leading-normal font-semibold bg-slate-50 p-2 rounded-lg border border-slate-100">
                  💡 Thầy cô có thể tích chọn đồng thời <strong>từ 2 đến 3 Units</strong> để biên soạn đề ôn tập tổng hợp giữa kỳ/cuối kỳ cực kỳ tiện lợi.
                </p>

                {/* Midterm option checkbox for ALL 12 Units selection */}
                <label className="flex items-center gap-3 bg-emerald-50 hover:bg-emerald-100/75 p-3 rounded-xl border border-emerald-100 cursor-pointer select-none transition-all">
                  <input
                    type="checkbox"
                    checked={selectedUnits.length === (GRADE_UNITS[activeGrade] || []).length}
                    onChange={(e) => {
                      if (e.target.checked) {
                        const allUnitNumbers = (GRADE_UNITS[activeGrade] || []).map(u => u.number);
                        setSelectedUnits(allUnitNumbers);
                        setWorksheet(generateCurriculumTemplate(activeGrade, allUnitNumbers, activeLessonPart));
                      } else {
                        setSelectedUnits([1]); // Default to Unit 1
                        const matchedSample = `${activeGrade.toLowerCase().replace(/\s/g, "")}_unit1`;
                        if (SAMPLE_WORKSHEETS[matchedSample]) {
                          setWorksheet(SAMPLE_WORKSHEETS[matchedSample]);
                        } else {
                          setWorksheet(generateCurriculumTemplate(activeGrade, [1], activeLessonPart));
                        }
                      }
                    }}
                    className="rounded text-emerald-600 w-4 h-4 focus:ring-emerald-500 cursor-pointer"
                  />
                  <div>
                    <span className="text-xs font-black text-[#005B41] block">Tuyển tập 12 Units</span>
                    <span className="text-[9px] text-[#005B41]/80 block font-semibold">Tích chọn để làm đề thi/kiểm tra giữa kỳ - cuối kỳ</span>
                  </div>
                </label>

                <div className="grid grid-cols-2 gap-2.5 max-h-72 overflow-y-auto pr-1">
                  {(GRADE_UNITS[activeGrade] || []).map((u) => {
                    const isSelected = selectedUnits.includes(u.number);
                    return (
                      <button
                        key={u.number}
                        onClick={() => handleUnitToggle(u.number)}
                        className={`p-3 rounded-xl text-left border-2 transition-all duration-200 cursor-pointer flex flex-col justify-between gap-2 relative ${
                          isSelected
                            ? "bg-white border-[#00D2A0] shadow-[0_0_12px_rgba(0,210,160,0.12)] ring-1 ring-[#00D2A0]"
                            : "bg-white hover:bg-slate-50 border-slate-100"
                        }`}
                      >
                        <div className="flex items-center justify-between w-full">
                          <span className="px-2 py-0.5 rounded-full text-[9px] font-black bg-[#EAF9F5] text-[#00A884]">
                            Unit {u.number}
                          </span>
                          <div className={`w-3.5 h-3.5 rounded-md border shrink-0 flex items-center justify-center transition-all ${
                            isSelected ? "bg-[#00A884] border-[#00A884] text-white" : "border-slate-300 bg-white"
                          }`}>
                            {isSelected && <Check className="w-2 h-2 stroke-[3]" />}
                          </div>
                        </div>
                        
                        <span className="text-[10px] font-black text-slate-800 uppercase tracking-tight leading-snug block mt-1">
                          {u.title}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          {/* BOX 4 — KIẾN THỨC TRỌNG TÂM ÔN TẬP */}
          <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm flex flex-col gap-3.5">
            <div className="flex items-center gap-2 pb-2.5 border-b border-slate-100">
              <div>
                <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-700">
                  Kiến Thức Trọng Tâm Ôn Tập
                </h3>
                <p className="text-[10px] text-slate-400 mt-0.5 leading-normal">
                  Tích chọn các điểm ngữ pháp/từ vựng cốt lõi của các Unit đã chọn để AI định hướng chính xác nhất
                </p>
              </div>
            </div>

            {/* List of checkable grammar points based on active grade & selected units */}
            <div className="flex flex-col gap-2 max-h-52 overflow-y-auto pr-1">
              {selectedUnits.flatMap(un => {
                const matchedFocal = UNIT_FOCAL_POINTS[activeGrade]?.[un] || [];
                return matchedFocal.map((pt) => {
                  const isChecked = selectedFocalPoints.includes(pt);
                  return (
                    <label 
                      key={`${un}-${pt}`} 
                      className={`flex items-start gap-2.5 p-2 rounded-xl text-[11px] border transition-all cursor-pointer select-none leading-normal font-semibold ${
                        isChecked 
                          ? "bg-indigo-50/50 border-indigo-200 text-indigo-950" 
                          : "bg-slate-50 border-slate-100 text-slate-600 hover:bg-slate-100/75"
                      }`}
                    >
                      <input 
                        type="checkbox"
                        checked={isChecked}
                        onChange={() => {
                          if (isChecked) {
                            setSelectedFocalPoints(prev => prev.filter(p => p !== pt));
                          } else {
                            setSelectedFocalPoints(prev => [...prev, pt]);
                          }
                        }}
                        className="rounded text-indigo-600 w-3.5 h-3.5 mt-0.5 focus:ring-indigo-500"
                      />
                      <div className="flex flex-col">
                        <span>{pt}</span>
                        <span className="text-[9px] text-slate-400 font-extrabold uppercase">Unit {un}</span>
                      </div>
                    </label>
                  );
                });
              })}

              {selectedUnits.length === 0 && (
                <div className="text-center p-3 text-xs text-slate-400">
                  Vui lòng chọn ít nhất một Unit ở Tuyển Tập 12 Units để tải ngữ pháp trọng tâm.
                </div>
              )}
            </div>
          </div>

          {/* BOX 5 — SINH ĐỀ TỰ SOẠN & CÁC DẠNG BÀI */}
          <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm flex flex-col gap-4">
            <div className="flex items-center gap-2 pb-2.5 border-b border-slate-100">
              <div>
                <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-700">
                  Sinh Đề Tự Soạn & Dạng Bài
                </h3>
                <p className="text-[10px] text-slate-400 mt-0.5 leading-normal">
                  Tích chọn các phần và dạng bài mong muốn hiển thị trên phiếu bài tập
                </p>
              </div>
            </div>

            <div>
              <label className="text-[10px] font-extrabold text-slate-500 uppercase tracking-wider block mb-2">CÁC DẠNG BÀI TẬP MUỐN XUẤT HIỆN:</label>
              <div className="flex flex-col gap-2">
                
                {/* 1. LISTENING */}
                <div className="border border-slate-100 rounded-xl overflow-hidden bg-slate-50/50">
                  <div 
                    className="flex items-center justify-between px-3 py-2.5 cursor-pointer select-none hover:bg-slate-100/70 transition-all"
                    onClick={() => setExpandedSections(p => ({ ...p, listening: !p.listening }))}
                  >
                    <div className="flex items-center gap-3" onClick={(e) => e.stopPropagation()}>
                      <input 
                        type="checkbox" 
                        checked={includeSections.listening} 
                        onChange={(e) => setIncludeSections(prev => ({ ...prev, listening: e.target.checked }))}
                        className="rounded text-purple-600 w-4 h-4 focus:ring-purple-500"
                      />
                      <span className="bg-purple-100 text-purple-800 text-[9px] px-1.5 py-0.5 rounded font-extrabold">1</span>
                      <span className="text-xs font-extrabold text-slate-700">LISTENING (Nghe hiểu)</span>
                    </div>
                    <div className="text-slate-400 hover:text-slate-600">
                      {expandedSections.listening ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                    </div>
                  </div>
                  {expandedSections.listening && (
                    <div className="bg-white px-4 py-3 border-t border-slate-100 flex flex-col gap-2.5">
                      {/* Task 1 */}
                      <div className="flex items-center justify-between text-xs">
                        <label className="flex items-center gap-2 font-medium text-slate-600 cursor-pointer">
                          <input 
                            type="checkbox" 
                            checked={subSectionConfigs.listening.task1.enabled}
                            onChange={(e) => setSubSectionConfigs(prev => ({
                              ...prev,
                              listening: { ...prev.listening, task1: { ...prev.listening.task1, enabled: e.target.checked } }
                            }))}
                            className="rounded text-purple-500 w-3.5 h-3.5 focus:ring-purple-400"
                          />
                          <span>Trắc nghiệm điền từ (MCQ)</span>
                        </label>
                        <div className="flex items-center gap-1.5">
                          <span className="text-[10px] text-slate-400">Số câu:</span>
                          <select 
                            value={subSectionConfigs.listening.task1.count}
                            onChange={(e) => setSubSectionConfigs(prev => ({
                              ...prev,
                              listening: { ...prev.listening, task1: { ...prev.listening.task1, count: parseInt(e.target.value) } }
                            }))}
                            className="border border-slate-200 rounded px-1.5 py-0.5 text-[11px] bg-slate-50 text-slate-700 font-bold"
                          >
                            {[3, 4, 5, 6, 8, 10].map(c => <option key={c} value={c}>{c}</option>)}
                          </select>
                        </div>
                      </div>
                      {/* Task 2 */}
                      <div className="flex items-center justify-between text-xs">
                        <label className="flex items-center gap-2 font-medium text-slate-600 cursor-pointer">
                          <input 
                            type="checkbox" 
                            checked={subSectionConfigs.listening.task2.enabled}
                            onChange={(e) => setSubSectionConfigs(prev => ({
                              ...prev,
                              listening: { ...prev.listening, task2: { ...prev.listening.task2, enabled: e.target.checked } }
                            }))}
                            className="rounded text-purple-500 w-3.5 h-3.5 focus:ring-purple-400"
                          />
                          <span>Điền từ vào chỗ trống (Gap-Fill)</span>
                        </label>
                        <div className="flex items-center gap-1.5">
                          <span className="text-[10px] text-slate-400">Số câu:</span>
                          <select 
                            value={subSectionConfigs.listening.task2.count}
                            onChange={(e) => setSubSectionConfigs(prev => ({
                              ...prev,
                              listening: { ...prev.listening, task2: { ...prev.listening.task2, count: parseInt(e.target.value) } }
                            }))}
                            className="border border-slate-200 rounded px-1.5 py-0.5 text-[11px] bg-slate-50 text-slate-700 font-bold"
                          >
                            {[3, 4, 5, 6, 8, 10].map(c => <option key={c} value={c}>{c}</option>)}
                          </select>
                        </div>
                      </div>
                      {/* Task 3 */}
                      <div className="flex items-center justify-between text-xs">
                        <label className="flex items-center gap-2 font-medium text-slate-600 cursor-pointer">
                          <input 
                            type="checkbox" 
                            checked={subSectionConfigs.listening.task3.enabled}
                            onChange={(e) => setSubSectionConfigs(prev => ({
                              ...prev,
                              listening: { ...prev.listening, task3: { ...prev.listening.task3, enabled: e.target.checked } }
                            }))}
                            className="rounded text-purple-500 w-3.5 h-3.5 focus:ring-purple-400"
                          />
                          <span>Nghe Đúng/Sai (True/False)</span>
                        </label>
                        <div className="flex items-center gap-1.5">
                          <span className="text-[10px] text-slate-400">Số câu:</span>
                          <select 
                            value={subSectionConfigs.listening.task3.count}
                            onChange={(e) => setSubSectionConfigs(prev => ({
                              ...prev,
                              listening: { ...prev.listening, task3: { ...prev.listening.task3, count: parseInt(e.target.value) } }
                            }))}
                            className="border border-slate-200 rounded px-1.5 py-0.5 text-[11px] bg-slate-50 text-slate-700 font-bold"
                          >
                            {[3, 4, 5, 6, 8, 10].map(c => <option key={c} value={c}>{c}</option>)}
                          </select>
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                {/* 2. KNOWLEDGE OF LANGUAGE */}
                <div className="border border-slate-100 rounded-xl overflow-hidden bg-slate-50/50">
                  <div 
                    className="flex items-center justify-between px-3 py-2.5 cursor-pointer select-none hover:bg-slate-100/70 transition-all"
                    onClick={() => setExpandedSections(p => ({ ...p, vocabulary: !p.vocabulary }))}
                  >
                    <div className="flex items-center gap-3" onClick={(e) => e.stopPropagation()}>
                      <input 
                        type="checkbox" 
                        checked={includeSections.vocabulary} 
                        onChange={(e) => setIncludeSections(prev => ({ ...prev, vocabulary: e.target.checked }))}
                        className="rounded text-blue-600 w-4 h-4 focus:ring-blue-500"
                      />
                      <span className="bg-blue-100 text-blue-800 text-[9px] px-1.5 py-0.5 rounded font-extrabold">2</span>
                      <span className="text-xs font-extrabold text-slate-700">KNOWLEDGE OF LANGUAGE</span>
                    </div>
                    <div className="text-slate-400 hover:text-slate-600">
                      {expandedSections.vocabulary ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                    </div>
                  </div>
                  {expandedSections.vocabulary && (
                    <div className="bg-white px-4 py-3 border-t border-slate-100 flex flex-col gap-2.5">
                      {/* Task 1 */}
                      <div className="flex items-center justify-between text-xs">
                        <label className="flex items-center gap-2 font-medium text-slate-600 cursor-pointer">
                          <input 
                            type="checkbox" 
                            checked={subSectionConfigs.vocabulary.task1.enabled}
                            onChange={(e) => setSubSectionConfigs(prev => ({
                              ...prev,
                              vocabulary: { ...prev.vocabulary, task1: { ...prev.vocabulary.task1, enabled: e.target.checked } }
                            }))}
                            className="rounded text-blue-500 w-3.5 h-3.5 focus:ring-blue-400"
                          />
                          <span>Đoạn văn điền từ 1 (Cloze 1)</span>
                        </label>
                        <div className="flex items-center gap-1.5">
                          <span className="text-[10px] text-slate-400">Số câu:</span>
                          <select 
                            value={subSectionConfigs.vocabulary.task1.count}
                            onChange={(e) => setSubSectionConfigs(prev => ({
                              ...prev,
                              vocabulary: { ...prev.vocabulary, task1: { ...prev.vocabulary.task1, count: parseInt(e.target.value) } }
                            }))}
                            className="border border-slate-200 rounded px-1.5 py-0.5 text-[11px] bg-slate-50 text-slate-700 font-bold"
                          >
                            {[3, 4, 5, 6, 8].map(c => <option key={c} value={c}>{c}</option>)}
                          </select>
                        </div>
                      </div>
                      {/* Task 2 */}
                      <div className="flex items-center justify-between text-xs">
                        <label className="flex items-center gap-2 font-medium text-slate-600 cursor-pointer">
                          <input 
                            type="checkbox" 
                            checked={subSectionConfigs.vocabulary.task2.enabled}
                            onChange={(e) => setSubSectionConfigs(prev => ({
                              ...prev,
                              vocabulary: { ...prev.vocabulary, task2: { ...prev.vocabulary.task2, enabled: e.target.checked } }
                            }))}
                            className="rounded text-blue-500 w-3.5 h-3.5 focus:ring-blue-400"
                          />
                          <span>Đoạn văn điền từ 2 (Cloze 2)</span>
                        </label>
                        <div className="flex items-center gap-1.5">
                          <span className="text-[10px] text-slate-400">Số câu:</span>
                          <select 
                            value={subSectionConfigs.vocabulary.task2.count}
                            onChange={(e) => setSubSectionConfigs(prev => ({
                              ...prev,
                              vocabulary: { ...prev.vocabulary, task2: { ...prev.vocabulary.task2, count: parseInt(e.target.value) } }
                            }))}
                            className="border border-slate-200 rounded px-1.5 py-0.5 text-[11px] bg-slate-50 text-slate-700 font-bold"
                          >
                            {[3, 4, 5, 6, 8].map(c => <option key={c} value={c}>{c}</option>)}
                          </select>
                        </div>
                      </div>
                      {/* Task 3 */}
                      <div className="flex items-center justify-between text-xs">
                        <label className="flex items-center gap-2 font-medium text-slate-600 cursor-pointer">
                          <input 
                            type="checkbox" 
                            checked={subSectionConfigs.vocabulary.task3.enabled}
                            onChange={(e) => setSubSectionConfigs(prev => ({
                              ...prev,
                              vocabulary: { ...prev.vocabulary, task3: { ...prev.vocabulary.task3, enabled: e.target.checked } }
                            }))}
                            className="rounded text-blue-500 w-3.5 h-3.5 focus:ring-blue-400"
                          />
                          <span>Trắc nghiệm Từ vựng & Ngữ pháp (MCQ)</span>
                        </label>
                        <div className="flex items-center gap-1.5">
                          <span className="text-[10px] text-slate-400">Số câu:</span>
                          <select 
                            value={subSectionConfigs.vocabulary.task3.count}
                            onChange={(e) => setSubSectionConfigs(prev => ({
                              ...prev,
                              vocabulary: { ...prev.vocabulary, task3: { ...prev.vocabulary.task3, count: parseInt(e.target.value) } }
                            }))}
                            className="border border-slate-200 rounded px-1.5 py-0.5 text-[11px] bg-slate-50 text-slate-700 font-bold"
                          >
                            {[5, 6, 8, 10, 12, 15].map(c => <option key={c} value={c}>{c}</option>)}
                          </select>
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                {/* 3. READING */}
                <div className="border border-slate-100 rounded-xl overflow-hidden bg-slate-50/50">
                  <div 
                    className="flex items-center justify-between px-3 py-2.5 cursor-pointer select-none hover:bg-slate-100/70 transition-all"
                    onClick={() => setExpandedSections(p => ({ ...p, reading: !p.reading }))}
                  >
                    <div className="flex items-center gap-3" onClick={(e) => e.stopPropagation()}>
                      <input 
                        type="checkbox" 
                        checked={includeSections.reading} 
                        onChange={(e) => setIncludeSections(prev => ({ ...prev, reading: e.target.checked }))}
                        className="rounded text-emerald-600 w-4 h-4 focus:ring-emerald-500"
                      />
                      <span className="bg-emerald-100 text-emerald-800 text-[9px] px-1.5 py-0.5 rounded font-extrabold">3</span>
                      <span className="text-xs font-extrabold text-slate-700">READING (Đọc hiểu)</span>
                    </div>
                    <div className="text-slate-400 hover:text-slate-600">
                      {expandedSections.reading ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                    </div>
                  </div>
                  {expandedSections.reading && (
                    <div className="bg-white px-4 py-3 border-t border-slate-100 flex flex-col gap-2.5">
                      {/* Task 1 */}
                      <div className="flex items-center justify-between text-xs">
                        <label className="flex items-center gap-2 font-medium text-slate-600 cursor-pointer">
                          <input 
                            type="checkbox" 
                            checked={subSectionConfigs.reading.task1.enabled}
                            onChange={(e) => setSubSectionConfigs(prev => ({
                              ...prev,
                              reading: { ...prev.reading, task1: { ...prev.reading.task1, enabled: e.target.checked } }
                            }))}
                            className="rounded text-emerald-500 w-3.5 h-3.5 focus:ring-emerald-400"
                          />
                          <span>Đọc hiểu Trắc nghiệm (MCQ)</span>
                        </label>
                        <div className="flex items-center gap-1.5">
                          <span className="text-[10px] text-slate-400">Số câu:</span>
                          <select 
                            value={subSectionConfigs.reading.task1.count}
                            onChange={(e) => setSubSectionConfigs(prev => ({
                              ...prev,
                              reading: { ...prev.reading, task1: { ...prev.reading.task1, count: parseInt(e.target.value) } }
                            }))}
                            className="border border-slate-200 rounded px-1.5 py-0.5 text-[11px] bg-slate-50 text-slate-700 font-bold"
                          >
                            {[3, 4, 5, 6, 8].map(c => <option key={c} value={c}>{c}</option>)}
                          </select>
                        </div>
                      </div>
                      {/* Task 2 */}
                      <div className="flex items-center justify-between text-xs">
                        <label className="flex items-center gap-2 font-medium text-slate-600 cursor-pointer">
                          <input 
                            type="checkbox" 
                            checked={subSectionConfigs.reading.task2.enabled}
                            onChange={(e) => setSubSectionConfigs(prev => ({
                              ...prev,
                              reading: { ...prev.reading, task2: { ...prev.reading.task2, enabled: e.target.checked } }
                            }))}
                            className="rounded text-emerald-500 w-3.5 h-3.5 focus:ring-emerald-400"
                          />
                          <span>Đọc hiểu Đúng/Sai (True/False)</span>
                        </label>
                        <div className="flex items-center gap-1.5">
                          <span className="text-[10px] text-slate-400">Số câu:</span>
                          <select 
                            value={subSectionConfigs.reading.task2.count}
                            onChange={(e) => setSubSectionConfigs(prev => ({
                              ...prev,
                              reading: { ...prev.reading, task2: { ...prev.reading.task2, count: parseInt(e.target.value) } }
                            }))}
                            className="border border-slate-200 rounded px-1.5 py-0.5 text-[11px] bg-slate-50 text-slate-700 font-bold"
                          >
                            {[3, 4, 5, 6, 8].map(c => <option key={c} value={c}>{c}</option>)}
                          </select>
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                {/* 4. COMMUNICATION */}
                <div className="border border-slate-100 rounded-xl overflow-hidden bg-slate-50/50">
                  <div 
                    className="flex items-center justify-between px-3 py-2.5 cursor-pointer select-none hover:bg-slate-100/70 transition-all"
                    onClick={() => setExpandedSections(p => ({ ...p, communication: !p.communication }))}
                  >
                    <div className="flex items-center gap-3" onClick={(e) => e.stopPropagation()}>
                      <input 
                        type="checkbox" 
                        checked={includeSections.communication} 
                        onChange={(e) => setIncludeSections(prev => ({ ...prev, communication: e.target.checked }))}
                        className="rounded text-indigo-600 w-4 h-4 focus:ring-indigo-500"
                      />
                      <span className="bg-indigo-100 text-indigo-800 text-[9px] px-1.5 py-0.5 rounded font-extrabold">4</span>
                      <span className="text-xs font-extrabold text-slate-700">COMMUNICATION (Giao tiếp)</span>
                    </div>
                    <div className="text-slate-400 hover:text-slate-600">
                      {expandedSections.communication ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                    </div>
                  </div>
                  {expandedSections.communication && (
                    <div className="bg-white px-4 py-3 border-t border-slate-100 flex flex-col gap-2.5">
                      {/* Task 1 */}
                      <div className="flex items-center justify-between text-xs">
                        <label className="flex items-center gap-2 font-medium text-slate-600 cursor-pointer">
                          <input 
                            type="checkbox" 
                            checked={subSectionConfigs.communication.task1.enabled}
                            onChange={(e) => setSubSectionConfigs(prev => ({
                              ...prev,
                              communication: { ...prev.communication, task1: { ...prev.communication.task1, enabled: e.target.checked } }
                            }))}
                            className="rounded text-indigo-500 w-3.5 h-3.5 focus:ring-indigo-400"
                          />
                          <span>Sắp xếp Email / Đối thoại (Dialogue)</span>
                        </label>
                        <div className="flex items-center gap-1.5">
                          <span className="text-[10px] text-slate-400">Số câu:</span>
                          <select 
                            value={subSectionConfigs.communication.task1.count}
                            onChange={(e) => setSubSectionConfigs(prev => ({
                              ...prev,
                              communication: { ...prev.communication, task1: { ...prev.communication.task1, count: parseInt(e.target.value) } }
                            }))}
                            className="border border-slate-200 rounded px-1.5 py-0.5 text-[11px] bg-slate-50 text-slate-700 font-bold"
                          >
                            {[3, 4, 5, 6].map(c => <option key={c} value={c}>{c}</option>)}
                          </select>
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                {/* 5. WRITING */}
                <div className="border border-slate-100 rounded-xl overflow-hidden bg-slate-50/50">
                  <div 
                    className="flex items-center justify-between px-3 py-2.5 cursor-pointer select-none hover:bg-slate-100/70 transition-all"
                    onClick={() => setExpandedSections(p => ({ ...p, writing: !p.writing }))}
                  >
                    <div className="flex items-center gap-3" onClick={(e) => e.stopPropagation()}>
                      <input 
                        type="checkbox" 
                        checked={includeSections.writing} 
                        onChange={(e) => setIncludeSections(prev => ({ ...prev, writing: e.target.checked }))}
                        className="rounded text-orange-600 w-4 h-4 focus:ring-orange-500"
                      />
                      <span className="bg-orange-100 text-orange-800 text-[9px] px-1.5 py-0.5 rounded font-extrabold">5</span>
                      <span className="text-xs font-extrabold text-slate-700">WRITING (Viết sáng tạo)</span>
                    </div>
                    <div className="text-slate-400 hover:text-slate-600">
                      {expandedSections.writing ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                    </div>
                  </div>
                  {expandedSections.writing && (
                    <div className="bg-white px-4 py-3 border-t border-slate-100 flex flex-col gap-2.5">
                      {/* Task 1 */}
                      <div className="flex items-center justify-between text-xs">
                        <label className="flex items-center gap-2 font-medium text-slate-600 cursor-pointer">
                          <input 
                            type="checkbox" 
                            checked={subSectionConfigs.writing.task1.enabled}
                            onChange={(e) => setSubSectionConfigs(prev => ({
                              ...prev,
                              writing: { ...prev.writing, task1: { ...prev.writing.task1, enabled: e.target.checked } }
                            }))}
                            className="rounded text-orange-500 w-3.5 h-3.5 focus:ring-orange-400"
                          />
                          <span>Viết lại câu (Transformation)</span>
                        </label>
                        <div className="flex items-center gap-1.5">
                          <span className="text-[10px] text-slate-400">Số câu:</span>
                          <select 
                            value={subSectionConfigs.writing.task1.count}
                            onChange={(e) => setSubSectionConfigs(prev => ({
                              ...prev,
                              writing: { ...prev.writing, task1: { ...prev.writing.task1, count: parseInt(e.target.value) } }
                            }))}
                            className="border border-slate-200 rounded px-1.5 py-0.5 text-[11px] bg-slate-50 text-slate-700 font-bold"
                          >
                            {[3, 4, 5, 6, 8, 10].map(c => <option key={c} value={c}>{c}</option>)}
                          </select>
                        </div>
                      </div>
                      {/* Task 2 */}
                      <div className="flex items-center justify-between text-xs">
                        <label className="flex items-center gap-2 font-medium text-slate-600 cursor-pointer">
                          <input 
                            type="checkbox" 
                            checked={subSectionConfigs.writing.task2.enabled}
                            onChange={(e) => setSubSectionConfigs(prev => ({
                              ...prev,
                              writing: { ...prev.writing, task2: { ...prev.writing.task2, enabled: e.target.checked } }
                            }))}
                            className="rounded text-orange-500 w-3.5 h-3.5 focus:ring-orange-400"
                          />
                          <span>Sắp xếp từ thành câu (Unscramble)</span>
                        </label>
                        <div className="flex items-center gap-1.5">
                          <span className="text-[10px] text-slate-400">Số câu:</span>
                          <select 
                            value={subSectionConfigs.writing.task2.count}
                            onChange={(e) => setSubSectionConfigs(prev => ({
                              ...prev,
                              writing: { ...prev.writing, task2: { ...prev.writing.task2, count: parseInt(e.target.value) } }
                            }))}
                            className="border border-slate-200 rounded px-1.5 py-0.5 text-[11px] bg-slate-50 text-slate-700 font-bold"
                          >
                            {[3, 4, 5, 6, 8, 10].map(c => <option key={c} value={c}>{c}</option>)}
                          </select>
                        </div>
                      </div>
                      {/* Task 3 */}
                      <div className="flex items-center justify-between text-xs">
                        <label className="flex items-center gap-2 font-medium text-slate-600 cursor-pointer">
                          <input 
                            type="checkbox" 
                            checked={subSectionConfigs.writing.task3.enabled}
                            onChange={(e) => setSubSectionConfigs(prev => ({
                              ...prev,
                              writing: { ...prev.writing, task3: { ...prev.writing.task3, enabled: e.target.checked } }
                            }))}
                            className="rounded text-orange-500 w-3.5 h-3.5 focus:ring-orange-400"
                          />
                          <span>Tìm lỗi sai và sửa (Error)</span>
                        </label>
                        <div className="flex items-center gap-1.5">
                          <span className="text-[10px] text-slate-400">Số câu:</span>
                          <select 
                            value={subSectionConfigs.writing.task3.count}
                            onChange={(e) => setSubSectionConfigs(prev => ({
                              ...prev,
                              writing: { ...prev.writing, task3: { ...prev.writing.task3, count: parseInt(e.target.value) } }
                            }))}
                            className="border border-slate-200 rounded px-1.5 py-0.5 text-[11px] bg-slate-50 text-slate-700 font-bold"
                          >
                            {[3, 4, 5, 6, 8, 10].map(c => <option key={c} value={c}>{c}</option>)}
                          </select>
                        </div>
                      </div>
                      {/* Task 4 */}
                      <div className="flex items-center justify-between text-xs">
                        <label className="flex items-center gap-2 font-medium text-slate-600 cursor-pointer">
                          <input 
                            type="checkbox" 
                            checked={subSectionConfigs.writing.task4.enabled}
                            onChange={(e) => setSubSectionConfigs(prev => ({
                              ...prev,
                              writing: { ...prev.writing, task4: { ...prev.writing.task4, enabled: e.target.checked } }
                            }))}
                            className="rounded text-orange-500 w-3.5 h-3.5 focus:ring-orange-400"
                          />
                          <span>Viết đoạn văn ngắn (Paragraph)</span>
                        </label>
                        <div className="flex items-center gap-1.5">
                          <span className="text-[10px] text-slate-400">Số bài:</span>
                          <select 
                            value={subSectionConfigs.writing.task4.count}
                            onChange={(e) => setSubSectionConfigs(prev => ({
                              ...prev,
                              writing: { ...prev.writing, task4: { ...prev.writing.task4, count: parseInt(e.target.value) } }
                            }))}
                            className="border border-slate-200 rounded px-1.5 py-0.5 text-[11px] bg-slate-50 text-slate-700 font-bold"
                          >
                            {[1, 2].map(c => <option key={c} value={c}>{c}</option>)}
                          </select>
                        </div>
                      </div>
                    </div>
                  )}
                </div>

              </div>
            </div>

            <div>
              <label className="text-[10px] font-extrabold text-slate-500 uppercase tracking-wider block mb-1">Ý tưởng tự soạn của thầy cô (Prompt Notes)</label>
              <textarea 
                value={customIdeas} 
                onChange={(e) => setCustomIdeas(e.target.value)}
                rows={3}
                placeholder="Ví dụ: Thiết kế thêm câu hỏi phủ định; bám sát từ vựng trang 12 SGK; biên soạn câu hỏi phù hợp cho học sinh khá giỏi..."
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500 resize-none font-semibold leading-normal animate-all"
              />
            </div>

            {/* BOX 6: LỊCH SỬ THIẾT KẾ ĐỀ (DRAFT HISTORY) */}
            <div className="bg-slate-50/50 border-t-4 border-t-slate-500 border-x border-b border-slate-200 rounded-xl p-4 flex flex-col gap-3 relative overflow-hidden transition-all duration-300">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="bg-slate-500 text-white rounded-lg w-6 h-6 flex items-center justify-center text-[10px] font-extrabold shadow-sm">6</div>
                  <h4 className="font-display font-extrabold text-[11px] sm:text-xs text-slate-800 tracking-wider uppercase">
                    LỊCH SỬ THIẾT KẾ ĐỀ ({worksheetHistory.length})
                  </h4>
                </div>
              </div>
              
              <div className="max-h-44 overflow-y-auto flex flex-col gap-1.5 pr-1">
                {worksheetHistory.length === 0 ? (
                  <p className="text-[11px] text-slate-400 font-semibold italic text-center py-2">
                    Chưa có đề nào được lưu. Bấm "Lưu đề vào Lịch sử" ở trên để lưu trữ.
                  </p>
                ) : (
                  worksheetHistory.map((item, idx) => (
                    <div 
                      key={idx}
                      onClick={() => {
                        setWorksheet(item);
                        setActiveGrade(item.grade);
                        const match = item.unit.match(/\d+/);
                        if (match) {
                          setSelectedUnits([parseInt(match[0])]);
                        }
                        alert(`Đã khôi phục thành công Worksheet: ${item.grade} - ${item.unit}!`);
                      }}
                      className="group/item flex items-center justify-between p-2 bg-white hover:bg-indigo-50 border border-slate-200 hover:border-indigo-200 rounded-lg text-[10px] font-semibold text-slate-700 cursor-pointer transition-all duration-200"
                    >
                      <div className="flex flex-col gap-0.5 truncate pr-2">
                        <span className="font-bold text-slate-900 group-hover/item:text-indigo-900 truncate">
                          {item.grade} - {item.unit}
                        </span>
                        <span className="text-[9px] text-slate-400 group-hover/item:text-indigo-400 truncate">
                          {item.unitTitle} ({item.lesson.replace("Lesson – ", "")})
                        </span>
                      </div>
                      <button
                        onClick={(e) => deleteHistoryItem(idx, e)}
                        className="text-slate-300 hover:text-rose-600 p-1 rounded hover:bg-rose-50 transition-colors shrink-0"
                        title="Xóa bản lưu này"
                      >
                        <XCircle className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ))
                )}
              </div>
            </div>

          </div>

          {/* GENERATE SUBMIT BLOCK */}
          <div className="mt-auto pt-2 border-t border-slate-200">
            {error && (
              <div className="bg-rose-50 border border-rose-200 text-rose-800 p-3 rounded-xl text-xs flex gap-2 mb-3 leading-snug">
                <AlertCircle className="w-4 h-4 text-rose-500 flex-shrink-0" />
                <span>{error}</span>
              </div>
            )}

            <button
              onClick={handleGenerate}
              disabled={isLoading}
              className="w-full flex items-center justify-center gap-2 py-3.5 rounded-2xl font-extrabold text-sm shadow-md transition-all cursor-pointer bg-indigo-600 hover:bg-indigo-700 text-white hover:scale-[1.01] active:scale-[0.99]"
            >
              <Sparkles className="w-4 h-4" />
              <span>Biên Soạn Toàn Diện Bằng AI</span>
            </button>
          </div>

        </div>

        {/* LOADING DIALOG OVERLAY */}
        {isLoading && (
          <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-6 no-print">
            <div className="bg-white rounded-2xl p-8 max-w-md w-full shadow-2xl text-center flex flex-col items-center gap-4">
              <div className="relative">
                <div className="w-16 h-16 border-4 border-indigo-200 border-t-indigo-600 rounded-full animate-spin"></div>
                <Sparkles className="w-6 h-6 text-indigo-600 absolute inset-0 m-auto animate-pulse" />
              </div>
              <div>
                <h4 className="font-display font-extrabold text-lg text-slate-800 mb-1">AI Đang Tạo Thiết Kế...</h4>
                <p className="text-sm text-slate-500 px-4 leading-relaxed">Đang đọc tài liệu đính kèm, lập biểu đồ phân tích bài học và tạo bố cục chuẩn hóa A4.</p>
              </div>
              <div className="w-full bg-slate-100 rounded-xl p-3 text-xs font-mono text-indigo-700 font-semibold leading-relaxed">
                {loadingStep}
              </div>
            </div>
          </div>
        )}

        {/* MAIN PRINT PREVIEW WRAPPER */}
        <div className="flex-1 bg-slate-200 flex flex-col items-center p-2 sm:p-6 overflow-y-auto print:bg-white print:p-0">
          
          {/* Quick Sub-actions bar corresponding to the screen layout buttons */}
          <div className="w-[210mm] max-w-full flex flex-wrap gap-2 mb-4 justify-between items-center no-print">
            <div className="text-slate-500 text-xs font-bold">
              Trang xem trước bản in (Chuẩn khổ giấy A4 dọc)
            </div>
            <div className="flex flex-wrap gap-2">
              <button 
                onClick={handleGenerate}
                className="bg-purple-100 hover:bg-purple-200 text-purple-800 px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5"
              >
                <Sparkles className="w-3.5 h-3.5" />
                Tạo đề tương tự
              </button>
              <button 
                onClick={saveToHistory}
                className="bg-indigo-100 hover:bg-indigo-200 text-indigo-800 px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer"
              >
                Lưu đề vào Lịch sử
              </button>
              <button 
                onClick={exportToWord}
                className="bg-sky-100 hover:bg-sky-200 text-sky-800 px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer"
              >
                Xuất Word (.doc)
              </button>
              <button 
                onClick={() => {
                  const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(worksheet, null, 2));
                  const downloadAnchor = document.createElement('a');
                  downloadAnchor.setAttribute("href", dataStr);
                  downloadAnchor.setAttribute("download", `worksheet_${activeGrade.toLowerCase()}_units.json`);
                  document.body.appendChild(downloadAnchor);
                  downloadAnchor.click();
                  downloadAnchor.remove();
                }}
                className="bg-amber-100 hover:bg-amber-200 text-amber-900 px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer"
              >
                Tải file (.json)
              </button>
              <button 
                onClick={() => {
                  navigator.clipboard.writeText(JSON.stringify(worksheet, null, 2));
                  alert("Đã sao chép toàn bộ mã nguồn JSON của đề bài này vào khay nhớ tạm!");
                }}
                className="bg-slate-100 hover:bg-slate-200 text-slate-800 px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer"
              >
                Copy tất cả
              </button>
              <button 
                onClick={handlePrint}
                className="bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer flex items-center gap-1 shadow-sm"
              >
                <Printer className="w-3.5 h-3.5" />
                In đề (A4)
              </button>
            </div>
          </div>

          {/* DYNAMIC A4 CONTAINER */}
          <div className="worksheet-page w-[210mm] min-h-[297mm] bg-white text-slate-800 p-10 sm:p-14 rounded-2xl border border-slate-300 shadow-xl relative print:shadow-none print:border-none print:rounded-none flex flex-col justify-between overflow-hidden">
            
            {/* PASTEL BORDER EFFECT */}
            <div className="absolute inset-0 pointer-events-none border-[12px] border-indigo-100/35 rounded-2xl print:hidden"></div>
            
            <div className="relative z-10 flex-1 flex flex-col justify-between">
              
              {/* HEADER CONTAINER */}
              <div className="border-b-2 border-slate-200 pb-5 mb-6">
                
                {/* School logo & credentials grid */}
                <div className="flex items-start justify-between mb-4">
                  {/* Left branding block */}
                  <div className="flex items-center gap-3">
                    <SchoolSvg />
                    <div>
                      <div className="bg-amber-50 border border-amber-150 text-amber-700 text-[10px] font-extrabold px-2 py-0.5 rounded tracking-wide uppercase">
                        Trung Tâm Hoa Mai
                      </div>
                      <span className="font-display font-black text-xl tracking-tight text-slate-800">
                        MR HAI ENGLISH
                      </span>
                    </div>
                  </div>

                  {/* Student details box */}
                  <div className="border border-slate-300 rounded-xl p-3.5 bg-slate-50/50 text-xs font-semibold flex flex-col gap-2 w-56 print:bg-transparent">
                    <div className="flex items-center gap-1.5">
                      <span className="text-slate-400 font-extrabold uppercase text-[9px] tracking-wider">Name:</span>
                      <input 
                        type="text" 
                        placeholder="________________________" 
                        className="border-none bg-transparent outline-none p-0 text-slate-800 font-bold w-full text-xs"
                      />
                    </div>
                    <div className="flex items-center gap-1.5">
                      <span className="text-slate-400 font-extrabold uppercase text-[9px] tracking-wider">Class:</span>
                      <input 
                        type="text" 
                        placeholder="________________________" 
                        className="border-none bg-transparent outline-none p-0 text-slate-800 font-bold w-full text-xs"
                      />
                    </div>
                    <div className="flex items-center gap-1.5">
                      <span className="text-slate-400 font-extrabold uppercase text-[9px] tracking-wider">Date:</span>
                      <input 
                        type="text" 
                        placeholder="______ / ______ / 2026" 
                        className="border-none bg-transparent outline-none p-0 text-slate-800 font-bold w-full text-xs"
                      />
                    </div>
                  </div>
                </div>

                {/* Worksheet dynamic heading title */}
                <div className="text-center mt-3 relative group">
                  {editMode ? (
                    <div className="flex flex-col gap-2 p-3.5 bg-amber-50 rounded-xl border border-amber-200 mb-2">
                      <span className="text-xs font-bold text-amber-800 uppercase block">Chỉnh sửa tiêu đề Worksheet</span>
                      <div className="grid grid-cols-2 gap-2">
                        <input 
                          type="text" 
                          value={worksheet.grade} 
                          onChange={(e) => updateTitleField('grade', e.target.value)}
                          className="border border-amber-300 bg-white p-1.5 rounded-lg text-xs font-semibold text-slate-800" 
                          placeholder="Grade"
                        />
                        <input 
                          type="text" 
                          value={worksheet.unit} 
                          onChange={(e) => updateTitleField('unit', e.target.value)}
                          className="border border-amber-300 bg-white p-1.5 rounded-lg text-xs font-semibold text-slate-800" 
                          placeholder="Unit"
                        />
                      </div>
                      <input 
                        type="text" 
                        value={worksheet.unitTitle} 
                        onChange={(e) => updateTitleField('unitTitle', e.target.value)}
                        className="border border-amber-300 bg-white p-1.5 rounded-lg text-xs font-semibold text-slate-800 w-full" 
                        placeholder="Unit Title"
                      />
                      <div className="grid grid-cols-2 gap-2">
                        <input 
                          type="text" 
                          value={worksheet.lesson} 
                          onChange={(e) => updateTitleField('lesson', e.target.value)}
                          className="border border-amber-300 bg-white p-1.5 rounded-lg text-xs font-semibold text-slate-800" 
                          placeholder="Lesson"
                        />
                        <input 
                          type="text" 
                          value={worksheet.lessonTitle} 
                          onChange={(e) => updateTitleField('lessonTitle', e.target.value)}
                          className="border border-amber-300 bg-white p-1.5 rounded-lg text-xs font-semibold text-slate-800" 
                          placeholder="Lesson Title"
                        />
                      </div>
                    </div>
                  ) : (
                    <h2 className="font-display font-extrabold text-lg sm:text-xl md:text-2xl text-slate-950 tracking-tight leading-snug">
                      TRUNG TÂM HOA MAI MR HAI – ENGLISH {worksheet.grade.toUpperCase()} – {worksheet.unit.toUpperCase()}: {worksheet.unitTitle.toUpperCase()}
                      <span className="block text-sm sm:text-base text-indigo-600 font-semibold mt-1">
                        {worksheet.lesson} – {worksheet.lessonTitle}
                      </span>
                    </h2>
                  )}

                  {/* Slogan with dynamic phone & teacher (Inline Editable) */}
                  <div className="flex items-center justify-center gap-1.5 text-slate-500 font-semibold text-xs mt-3 bg-slate-50 border border-slate-100 px-4 py-1.5 rounded-full w-max mx-auto print:bg-transparent relative">
                    <Phone className="w-3.5 h-3.5 text-indigo-500 shrink-0" />
                    
                    {editMode ? (
                      <div className="flex items-center gap-1 bg-amber-50 p-1.5 rounded-lg border border-amber-200">
                        <span className="text-[10px] text-amber-800 font-extrabold uppercase">Sửa thông tin GV:</span>
                        <input 
                          type="text"
                          value={teacherName}
                          onChange={(e) => setTeacherName(e.target.value)}
                          className="bg-white border border-amber-300 rounded px-1.5 py-0.5 text-xs text-slate-800 font-bold w-24"
                          placeholder="Tên giáo viên"
                        />
                        <span className="text-slate-300 font-extrabold">|</span>
                        <input 
                          type="text"
                          value={teacherPhone}
                          onChange={(e) => setTeacherPhone(e.target.value)}
                          className="bg-white border border-amber-300 rounded px-1.5 py-0.5 text-xs text-slate-800 font-mono font-bold w-28"
                          placeholder="SĐT liên hệ"
                        />
                      </div>
                    ) : (
                      <span className="cursor-pointer hover:text-indigo-600 font-bold" title="Bấm Sửa đề trực tiếp để chỉnh sửa thông tin này">
                        English with <span className="underline decoration-indigo-300 decoration-wavy font-extrabold">{teacherName}</span> – <strong className="text-indigo-600 font-bold">{teacherPhone}</strong>
                      </span>
                    )}
                  </div>
                </div>

                {/* Show dynamic configuration parameters as subtitle for teachers */}
                {showConfigParams && (
                  <div className="mt-3.5 mx-auto max-w-lg bg-indigo-50/40 rounded-xl p-2.5 border border-indigo-100/50 text-[10px] text-indigo-950 flex flex-wrap gap-x-4 gap-y-1 justify-center no-print">
                    <span className="font-semibold">⚙️ Cấu hình ôn tập:</span>
                    <span><strong>Lớp:</strong> {worksheet.grade}</span>
                    <span><strong>Units chọn:</strong> {getSelectedUnitsLabel()}</span>
                    <span><strong>Phần học:</strong> {activeLessonPart}</span>
                    <span><strong>Chủ điểm đã chọn:</strong> {selectedFocalPoints.join(", ") || "Tự động"}</span>
                  </div>
                )}

              </div>

              {/* WORKSHEET CONTEXT QUESTIONS BLOCK */}
              <div className="flex flex-col gap-10 flex-1">
                
                {/* 1️⃣ LISTENING SECTION */}
                {includeSections.listening && (
                  <section className="worksheet-section border-l-4 border-purple-500 pl-4">
                    <div className="flex items-center justify-between bg-purple-50/50 p-2.5 rounded-r-xl mb-3 print:bg-transparent">
                      <div className="flex items-center gap-2">
                        <span className="bg-purple-600 text-white rounded-lg w-6 h-6 flex items-center justify-center text-[11px] font-bold shadow-sm shrink-0">{parts.listening}</span>
                        <h3 className="font-display font-extrabold text-xs sm:text-sm text-purple-900 tracking-wider uppercase">
                          LISTENING SECTION
                        </h3>
                      </div>
                      
                      {/* Teacher's audio script helper */}
                      <button
                        onClick={() => setShowListeningScript(!showListeningScript)}
                        className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[10px] font-extrabold bg-purple-100 text-purple-800 hover:bg-purple-200 transition-all no-print"
                      >
                        <Volume2 className="w-3.5 h-3.5" />
                        {showListeningScript ? "Ẩn kịch bản nghe" : "Hiện kịch bản nghe"}
                      </button>
                    </div>

                    {editMode ? (
                      <input 
                        type="text" 
                        value={worksheet.part1_listening.instruction}
                        onChange={(e) => {
                          setWorksheet(prev => ({
                            ...prev,
                            part1_listening: { ...prev.part1_listening, instruction: e.target.value }
                          }));
                        }}
                        className="border border-amber-300 bg-white p-1.5 rounded-lg text-xs w-full mb-3 text-slate-800"
                      />
                    ) : (
                      <p className="text-xs italic text-slate-600 mb-3 font-semibold">
                        {worksheet.part1_listening.instruction}
                      </p>
                    )}

                    {/* Task 1: Multiple Choice */}
                    {subSectionConfigs.listening.task1.enabled && (
                      <div className="mb-6">
                        <div className="text-xs font-black text-purple-950 mb-2 uppercase tracking-wide">
                          {worksheet.part1_listening.task1Title}
                        </div>
                        <p className="text-xs italic text-slate-500 mb-3">{worksheet.part1_listening.task1Instruction}</p>
                        <div className="flex flex-col gap-4">
                          {worksheet.part1_listening.task1Questions.map((q, qidx) => (
                            <div key={q.id} className="text-xs flex flex-col gap-1.5 bg-slate-50/30 p-2 rounded-xl border border-slate-100">
                              <div className="font-bold text-slate-800 leading-snug">
                                {editMode ? (
                                  <input 
                                    type="text" 
                                    value={q.questionText} 
                                    onChange={(e) => updateListeningQuestion(1, qidx, 'questionText', e.target.value)}
                                    className="border border-amber-300 bg-white p-1 rounded text-xs w-full text-slate-800"
                                  />
                                ) : (
                                  <p>{offsets.listening1 + qidx + 1}. {q.questionText}</p>
                                )}
                              </div>

                              {q.options && (
                                <div className="flex flex-wrap gap-x-6 gap-y-1.5 pl-3 mt-1">
                                  {q.options.map((opt, oidx) => (
                                    <span 
                                      key={oidx} 
                                      className={`px-2 py-0.5 rounded-lg border text-[10px] font-semibold transition-all ${
                                        isTeacherMode && opt.trim().startsWith(q.correctAnswer)
                                          ? "bg-purple-600 text-white border-purple-600 font-extrabold shadow-sm" 
                                          : "border-slate-200 text-slate-600 bg-white/70"
                                      }`}
                                    >
                                      {opt}
                                    </span>
                                  ))}
                                </div>
                              )}

                              {editMode && (
                                <div className="pl-3 mt-1 flex items-center gap-2 bg-amber-50 p-1.5 rounded-lg border border-amber-200">
                                  <span className="text-[10px] font-bold text-amber-800">Đáp án đúng (A/B/C/D):</span>
                                  <input 
                                    type="text" 
                                    value={q.correctAnswer} 
                                    onChange={(e) => updateListeningQuestion(1, qidx, 'correctAnswer', e.target.value)}
                                    className="border border-amber-300 bg-white p-1 rounded text-xs w-12 text-center text-slate-800 font-bold"
                                  />
                                </div>
                              )}
                            </div>
                          ))}
                        </div>

                        {showListeningScript && (
                          <div className="bg-purple-50/40 border border-purple-100 rounded-xl p-3.5 mt-3 text-[11px] text-purple-950 font-medium leading-relaxed relative print:hidden flex flex-col gap-1.5">
                            <span className="bg-purple-200 text-purple-800 text-[8px] px-1.5 py-0.5 rounded font-black uppercase tracking-wider w-fit">KỊCH BẢN NGHE - TASK 1 SCRIPT</span>
                            {editMode ? (
                              <textarea
                                value={worksheet.part1_listening.audioScript1 || ""}
                                onChange={(e) => {
                                  setWorksheet(prev => ({
                                    ...prev,
                                    part1_listening: {
                                      ...prev.part1_listening,
                                      audioScript1: e.target.value
                                    }
                                  }));
                                }}
                                className="w-full border border-purple-200 bg-white p-2 rounded-lg text-xs font-medium text-slate-855"
                                rows={3}
                              />
                            ) : (
                              <p className="whitespace-pre-line text-slate-850 leading-relaxed font-normal">
                                {worksheet.part1_listening.audioScript1 || "No script provided."}
                              </p>
                            )}
                          </div>
                        )}
                      </div>
                    )}

                    {/* Task 2: Gap Fill / Short Answer */}
                    {subSectionConfigs.listening.task2.enabled && (
                      <div className="mb-6">
                        <div className="text-xs font-black text-purple-950 mb-2 uppercase tracking-wide">
                          {worksheet.part1_listening.task2Title}
                        </div>
                        <p className="text-xs italic text-slate-500 mb-3">{worksheet.part1_listening.task2Instruction}</p>
                        <div className="flex flex-col gap-4">
                          {worksheet.part1_listening.task2Questions.map((q, qidx) => (
                            <div key={q.id} className="text-xs flex flex-col gap-1.5 bg-slate-50/30 p-2 rounded-xl border border-slate-100">
                              <div className="font-bold text-slate-800 leading-snug">
                                {editMode ? (
                                  <input 
                                    type="text" 
                                    value={q.questionText} 
                                    onChange={(e) => updateListeningQuestion(2, qidx, 'questionText', e.target.value)}
                                    className="border border-amber-300 bg-white p-1 rounded text-xs w-full text-slate-800"
                                  />
                                ) : (
                                  <p>{offsets.listening2 + qidx + 1}. {q.questionText}</p>
                                )}
                              </div>

                              <div className="pl-3 font-semibold text-slate-500">
                                <span>Đáp án: </span>
                                {isTeacherMode ? (
                                  <span className="text-purple-700 font-extrabold underline italic bg-purple-50 px-2 py-0.5 rounded border border-purple-150">
                                    {q.correctAnswer}
                                  </span>
                                ) : (
                                  <span className="border-b border-dashed border-slate-400 w-32 inline-block h-4"></span>
                                )}
                              </div>

                              {editMode && (
                                <div className="pl-3 mt-1 flex items-center gap-2 bg-amber-50 p-1.5 rounded-lg border border-amber-200">
                                  <span className="text-[10px] font-bold text-amber-800">Từ điền đúng:</span>
                                  <input 
                                    type="text" 
                                    value={q.correctAnswer} 
                                    onChange={(e) => updateListeningQuestion(2, qidx, 'correctAnswer', e.target.value)}
                                    className="border border-amber-300 bg-white p-1 rounded text-xs w-28 text-slate-800"
                                  />
                                </div>
                              )}
                            </div>
                          ))}
                        </div>

                        {showListeningScript && worksheet.part1_listening.audioScript2 && (
                          <div className="bg-purple-50/40 border border-purple-100 rounded-xl p-3.5 mt-3 text-[11px] text-purple-950 font-medium leading-relaxed relative print:hidden flex flex-col gap-1.5">
                            <span className="bg-purple-200 text-purple-800 text-[8px] px-1.5 py-0.5 rounded font-black uppercase tracking-wider w-fit">KỊCH BẢN NGHE - TASK 2 SCRIPT</span>
                            {editMode ? (
                              <textarea
                                value={worksheet.part1_listening.audioScript2 || ""}
                                onChange={(e) => {
                                  setWorksheet(prev => ({
                                    ...prev,
                                    part1_listening: {
                                      ...prev.part1_listening,
                                      audioScript2: e.target.value
                                    }
                                  }));
                                }}
                                className="w-full border border-purple-200 bg-white p-2 rounded-lg text-xs font-medium text-slate-855"
                                rows={3}
                              />
                            ) : (
                              <p className="whitespace-pre-line text-slate-850 leading-relaxed font-normal">
                                {worksheet.part1_listening.audioScript2}
                              </p>
                            )}
                          </div>
                        )}
                      </div>
                    )}

                    {/* Task 3: True/False Questions */}
                    {subSectionConfigs.listening.task3.enabled && worksheet.part1_listening.task3Questions && worksheet.part1_listening.task3Questions.length > 0 && (
                      <div className="mb-6">
                        <div className="text-xs font-black text-purple-950 mb-2 uppercase tracking-wide">
                          {worksheet.part1_listening.task3Title || "Task 3: True/False Questions"}
                        </div>
                        <p className="text-xs italic text-slate-500 mb-3">
                          {worksheet.part1_listening.task3Instruction || "Listen to the audio and write True or False."}
                        </p>
                        <div className="flex flex-col gap-4">
                          {worksheet.part1_listening.task3Questions.map((q, qidx) => (
                            <div key={q.id || `l3_${qidx}`} className="text-xs flex flex-col gap-1.5 bg-slate-50/30 p-2 rounded-xl border border-slate-100">
                              <div className="font-bold text-slate-800 leading-snug">
                                {editMode ? (
                                  <input 
                                    type="text" 
                                    value={q.questionText} 
                                    onChange={(e) => updateListeningQuestion(3, qidx, 'questionText', e.target.value)}
                                    className="border border-amber-300 bg-white p-1 rounded text-xs w-full text-slate-800"
                                  />
                                ) : (
                                  <p>{offsets.listening2 + worksheet.part1_listening.task2Questions.length + qidx + 1}. {q.questionText}</p>
                                )}
                              </div>

                              <div className="flex flex-wrap gap-x-6 gap-y-1.5 pl-3 mt-1">
                                {(q.options || ["A. True", "B. False"]).map((opt, oidx) => (
                                  <span 
                                    key={oidx} 
                                    className={`px-2 py-0.5 rounded-lg border text-[10px] font-semibold transition-all ${
                                      isTeacherMode && opt.trim().startsWith(q.correctAnswer)
                                        ? "bg-purple-600 text-white border-purple-600 font-extrabold shadow-sm" 
                                        : "border-slate-200 text-slate-600 bg-white/70"
                                    }`}
                                  >
                                    {opt}
                                  </span>
                                ))}
                              </div>

                              {editMode && (
                                <div className="pl-3 mt-1 flex items-center gap-2 bg-amber-50 p-1.5 rounded-lg border border-amber-200">
                                  <span className="text-[10px] font-bold text-amber-800">Đáp án đúng:</span>
                                  <input 
                                    type="text" 
                                    value={q.correctAnswer} 
                                    onChange={(e) => updateListeningQuestion(3, qidx, 'correctAnswer', e.target.value)}
                                    className="border border-amber-300 bg-white p-1 rounded text-xs w-28 text-slate-800 font-bold"
                                  />
                                </div>
                              )}
                            </div>
                          ))}
                        </div>

                        {showListeningScript && worksheet.part1_listening.audioScript3 && (
                          <div className="bg-purple-50/40 border border-purple-100 rounded-xl p-3.5 mt-3 text-[11px] text-purple-950 font-medium leading-relaxed relative print:hidden flex flex-col gap-1.5">
                            <span className="bg-purple-200 text-purple-800 text-[8px] px-1.5 py-0.5 rounded font-black uppercase tracking-wider w-fit">KỊCH BẢN NGHE - TASK 3 SCRIPT</span>
                            {editMode ? (
                              <textarea
                                value={worksheet.part1_listening.audioScript3 || ""}
                                onChange={(e) => {
                                  setWorksheet(prev => ({
                                    ...prev,
                                    part1_listening: {
                                      ...prev.part1_listening,
                                      audioScript3: e.target.value
                                    }
                                  }));
                                }}
                                className="w-full border border-purple-200 bg-white p-2 rounded-lg text-xs font-medium text-slate-855"
                                rows={3}
                              />
                            ) : (
                              <p className="whitespace-pre-line text-slate-850 leading-relaxed font-normal">
                                {worksheet.part1_listening.audioScript3}
                              </p>
                            )}
                          </div>
                        )}
                      </div>
                    )}
                  </section>
                )}

                {/* 2️⃣ KNOWLEDGE OF LANGUAGE SECTION */}
                {includeSections.vocabulary && (
                  <section className="worksheet-section border-l-4 border-blue-500 pl-4">
                    <div className="flex items-center justify-between bg-blue-50/50 p-2.5 rounded-r-xl mb-3 print:bg-transparent">
                      <div className="flex items-center gap-2">
                        <span className="bg-blue-600 text-white rounded-lg w-6 h-6 flex items-center justify-center text-[11px] font-bold shadow-sm shrink-0">{parts.vocabulary}</span>
                        <h3 className="font-display font-extrabold text-xs sm:text-sm text-blue-900 tracking-wider uppercase">
                          KNOWLEDGE OF LANGUAGE
                        </h3>
                      </div>
                      <Volume2 className="w-5 h-5 text-blue-500" />
                    </div>

                    {editMode ? (
                      <input 
                        type="text" 
                        value={worksheet.part3_vocabulary.instruction}
                        onChange={(e) => {
                          setWorksheet(prev => ({
                            ...prev,
                            part3_vocabulary: { ...prev.part3_vocabulary, instruction: e.target.value }
                          }));
                        }}
                        className="border border-amber-300 bg-white p-1.5 rounded-lg text-xs w-full mb-3 text-slate-800"
                      />
                    ) : (
                      <p className="text-xs italic text-slate-600 mb-3 font-semibold">
                        {worksheet.part3_vocabulary.instruction}
                      </p>
                    )}

                    {(() => {
                      const cloze1 = worksheet.part3_vocabulary.clozePassage || defaultCloze1;
                      const cloze2 = worksheet.part3_vocabulary.clozePassage2 || defaultCloze2;
                      return (
                        <div className="flex flex-col gap-6 mb-4">
                          {/* Task 1: Cloze Passage 1 */}
                          {subSectionConfigs.vocabulary.task1.enabled && cloze1 && (
                            <div className="flex flex-col gap-2.5">
                              <span className="font-extrabold text-[10px] text-blue-800 uppercase tracking-wider block">
                                {worksheet.part3_vocabulary.task1Title || "Task 1: Reading Cloze Passage 1"}
                              </span>
                              <p className="text-xs text-slate-500 italic">{worksheet.part3_vocabulary.task1Instruction || "Read the text and choose the correct word to fill in each blank."}</p>
                              
                              {/* Beautiful Poster container */}
                              <div className="bg-amber-50/45 border border-amber-250 rounded-2xl p-4.5 text-xs text-slate-850 leading-relaxed font-sans tracking-wide relative shadow-sm my-1 print:bg-transparent">
                                <span className="bg-amber-600 text-white text-[8px] px-2 py-0.5 rounded-full font-bold uppercase tracking-widest absolute -top-2.5 left-5 shadow-xs">
                                  {(cloze1.textType || "text").toUpperCase()}
                                </span>
                                <div className="text-center font-display font-black text-amber-900 text-sm tracking-tight mb-3">
                                  {editMode ? (
                                    <input
                                      type="text"
                                      value={cloze1.title}
                                      onChange={(e) => updateClozePassage('title', e.target.value)}
                                      className="border border-amber-300 bg-white p-1 rounded font-bold text-center w-full text-slate-850"
                                    />
                                  ) : (
                                    cloze1.title
                                  )}
                                </div>
                                
                                <div className="text-slate-750 text-xs leading-relaxed">
                                  {editMode ? (
                                    <textarea
                                      value={cloze1.passageText}
                                      onChange={(e) => updateClozePassage('passageText', e.target.value)}
                                      className="w-full border border-amber-300 bg-white p-2 rounded text-xs leading-relaxed text-slate-850 animate-none"
                                      rows={4}
                                    />
                                  ) : (
                                    <p className="whitespace-pre-wrap">{replaceClozeBlanks(cloze1.passageText, offsets.vocabulary1)}</p>
                                  )}
                                </div>
                              </div>

                              {/* Cloze Passage Questions loop */}
                              <div className="flex flex-col gap-2 mt-2">
                                {cloze1.questions.map((q, qidx) => (
                                  <div key={q.id} className="bg-slate-50/30 border border-slate-100 rounded-xl p-2.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
                                    <div className="font-bold text-slate-800 flex items-center gap-1.5 shrink-0">
                                      <span className="bg-blue-100 text-blue-800 font-extrabold w-5 h-5 rounded-full flex items-center justify-center text-[10px]">
                                        {offsets.vocabulary1 + qidx + 1}
                                      </span>
                                    </div>

                                    <div className="flex flex-row flex-wrap items-center gap-4 pl-1 flex-1 sm:justify-start">
                                      {q.options.map((opt, oidx) => (
                                        <span
                                          key={oidx}
                                          className={`px-2 py-0.5 rounded-lg border text-[10px] font-bold transition-all ${
                                            isTeacherMode && opt.trim().startsWith(q.correctAnswer.trim())
                                              ? "bg-blue-600 text-white border-blue-600 font-black shadow-xs"
                                              : "border-slate-200 text-slate-600 bg-white/70"
                                          }`}
                                        >
                                          {opt}
                                        </span>
                                      ))}
                                    </div>

                                    {editMode && (
                                      <div className="mt-1.5 flex flex-col gap-1.5 bg-amber-50/60 p-2 rounded-lg border border-amber-200 animate-none shrink-0 w-full sm:w-auto">
                                        <div className="flex items-center gap-2">
                                          <span className="text-[10px] font-bold text-amber-800">Lựa chọn:</span>
                                          <input
                                            type="text"
                                            value={q.options.join(", ")}
                                            onChange={(e) => updateClozeQuestion(qidx, 'options', e.target.value.split(",").map(s => s.trim()))}
                                            className="border border-amber-300 bg-white p-0.5 px-1.5 rounded text-[10px] flex-1 text-slate-800 font-medium"
                                          />
                                        </div>
                                        <div className="flex items-center gap-2">
                                          <span className="text-[10px] font-bold text-amber-800">Đáp án đúng:</span>
                                          <input
                                            type="text"
                                            value={q.correctAnswer}
                                            onChange={(e) => updateClozeQuestion(qidx, 'correctAnswer', e.target.value)}
                                            className="border border-amber-300 bg-white p-0.5 px-1.5 rounded text-[10px] w-28 text-slate-800 font-bold"
                                          />
                                        </div>
                                      </div>
                                    )}
                                  </div>
                                ))}
                              </div>
                            </div>
                          )}

                          {/* Task 2: Cloze Passage 2 */}
                          {subSectionConfigs.vocabulary.task2.enabled && cloze2 && (
                            <div className="flex flex-col gap-2.5">
                              <span className="font-extrabold text-[10px] text-teal-800 uppercase tracking-wider block">
                                {worksheet.part3_vocabulary.task2Title || "Task 2: Reading Cloze Passage 2"}
                              </span>
                              <p className="text-xs text-slate-500 italic">{worksheet.part3_vocabulary.task2Instruction || "Read the text and choose the correct word to fill in each blank."}</p>
                              
                              {/* Beautiful Teal Poster container */}
                              <div className="bg-teal-50/45 border border-teal-200 rounded-2xl p-4.5 text-xs text-slate-850 leading-relaxed font-sans tracking-wide relative shadow-sm my-1 print:bg-transparent">
                                <span className="bg-teal-600 text-white text-[8px] px-2 py-0.5 rounded-full font-bold uppercase tracking-widest absolute -top-2.5 left-5 shadow-xs">
                                  {(cloze2.textType || "text").toUpperCase()}
                                </span>
                                <div className="text-center font-display font-black text-teal-900 text-sm tracking-tight mb-3">
                                  {editMode ? (
                                    <input
                                      type="text"
                                      value={cloze2.title}
                                      onChange={(e) => updateClozePassage2('title', e.target.value)}
                                      className="border border-teal-300 bg-white p-1 rounded font-bold text-center w-full text-slate-850"
                                    />
                                  ) : (
                                    cloze2.title
                                  )}
                                </div>
                                
                                <div className="text-slate-750 text-xs leading-relaxed">
                                  {editMode ? (
                                    <textarea
                                      value={cloze2.passageText}
                                      onChange={(e) => updateClozePassage2('passageText', e.target.value)}
                                      className="w-full border border-teal-300 bg-white p-2 rounded text-xs leading-relaxed text-slate-850 animate-none"
                                      rows={4}
                                    />
                                  ) : (
                                    <p className="whitespace-pre-wrap">{replaceClozeBlanks(cloze2.passageText, offsets.vocabulary2)}</p>
                                  )}
                                </div>
                              </div>

                              {/* Cloze Passage 2 Questions loop */}
                              <div className="flex flex-col gap-2 mt-2">
                                {cloze2.questions.map((q, qidx) => (
                                  <div key={q.id} className="bg-slate-50/30 border border-slate-100 rounded-xl p-2.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
                                    <div className="font-bold text-slate-800 flex items-center gap-1.5 shrink-0">
                                      <span className="bg-teal-100 text-teal-800 font-extrabold w-5 h-5 rounded-full flex items-center justify-center text-[10px]">
                                        {offsets.vocabulary2 + qidx + 1}
                                      </span>
                                    </div>

                                    <div className="flex flex-row flex-wrap items-center gap-4 pl-1 flex-1 sm:justify-start">
                                      {q.options.map((opt, oidx) => (
                                        <span
                                          key={oidx}
                                          className={`px-2 py-0.5 rounded-lg border text-[10px] font-bold transition-all ${
                                            isTeacherMode && opt.trim().startsWith(q.correctAnswer.trim())
                                              ? "bg-teal-600 text-white border-teal-600 font-black shadow-xs"
                                              : "border-slate-200 text-slate-600 bg-white/70"
                                          }`}
                                        >
                                          {opt}
                                        </span>
                                      ))}
                                    </div>

                                    {editMode && (
                                      <div className="mt-1.5 flex flex-col gap-1.5 bg-teal-50/60 p-2 rounded-lg border border-teal-200 animate-none shrink-0 w-full sm:w-auto">
                                        <div className="flex items-center gap-2">
                                          <span className="text-[10px] font-bold text-teal-800">Lựa chọn:</span>
                                          <input
                                            type="text"
                                            value={q.options.join(", ")}
                                            onChange={(e) => updateClozeQuestion2(qidx, 'options', e.target.value.split(",").map(s => s.trim()))}
                                            className="border border-teal-300 bg-white p-0.5 px-1.5 rounded text-[10px] flex-1 text-slate-800 font-medium"
                                          />
                                        </div>
                                        <div className="flex items-center gap-2">
                                          <span className="text-[10px] font-bold text-teal-800">Đáp án đúng:</span>
                                          <input
                                            type="text"
                                            value={q.correctAnswer}
                                            onChange={(e) => updateClozeQuestion2(qidx, 'correctAnswer', e.target.value)}
                                            className="border border-teal-300 bg-white p-0.5 px-1.5 rounded text-[10px] w-28 text-slate-800 font-bold"
                                          />
                                        </div>
                                      </div>
                                    )}
                                  </div>
                                ))}
                              </div>
                            </div>
                          )}

                          {/* Task 3: Multiple Choice (Vocabulary & Grammar) */}
                          {subSectionConfigs.vocabulary.task3.enabled && worksheet.part3_vocabulary.fillQuestions && worksheet.part3_vocabulary.fillQuestions.length > 0 && (
                            <div className="flex flex-col gap-2.5">
                              <span className="font-extrabold text-[10px] text-blue-800 uppercase tracking-wider block">
                                {worksheet.part3_vocabulary.task3Title || "Task 3: Vocabulary & Grammar Multiple Choice"}
                              </span>
                              <p className="text-xs text-slate-500 italic">{worksheet.part3_vocabulary.task3Instruction || "Choose the correct answer A, B, C or D to complete each sentence."}</p>
                              <div className="flex flex-col gap-3">
                                {worksheet.part3_vocabulary.fillQuestions.map((q, qidx) => (
                                  <div key={q.id} className="text-xs flex flex-col gap-1.5 bg-slate-50/30 p-2.5 rounded-xl border border-slate-100">
                                    <div className="font-bold text-slate-800 leading-snug">
                                      {editMode ? (
                                        <input 
                                          type="text" 
                                          value={q.sentenceText} 
                                          onChange={(e) => updateVocabFillQuestion(qidx, 'sentenceText', e.target.value)}
                                          className="border border-amber-300 bg-white p-1 rounded text-xs w-full text-slate-800"
                                        />
                                      ) : (
                                        <p>{offsets.vocabulary3 + qidx + 1}. {q.sentenceText}</p>
                                      )}
                                    </div>
                                    
                                    {q.options && (
                                      <div className="flex flex-wrap gap-x-6 gap-y-1.5 pl-3 mt-1">
                                        {q.options.map((opt, oidx) => (
                                          <span 
                                            key={oidx} 
                                            className={`px-2 py-0.5 rounded-lg border text-[10px] font-bold transition-all ${
                                              isTeacherMode && opt.trim().startsWith(q.correctAnswer.trim())
                                                ? "bg-blue-600 text-white border-blue-600 font-extrabold shadow-xs" 
                                                : "border-slate-200 text-slate-500 bg-white"
                                            }`}
                                          >
                                            {opt}
                                          </span>
                                        ))}
                                      </div>
                                    )}

                                    {editMode && (
                                      <div className="pl-3 mt-1 flex items-center gap-2 bg-amber-50 p-1.5 rounded-lg border border-amber-200 animate-none">
                                        <span className="text-[10px] font-bold text-amber-800">Đáp án đúng (A/B/C/D):</span>
                                        <input 
                                          type="text" 
                                          value={q.correctAnswer} 
                                          onChange={(e) => updateVocabFillQuestion(qidx, 'correctAnswer', e.target.value)}
                                          className="border border-amber-300 bg-white p-1 rounded text-xs w-12 text-center text-slate-800 font-bold"
                                        />
                                      </div>
                                    )}
                                  </div>
                                ))}
                              </div>
                            </div>
                          )}
                        </div>
                      );
                    })()}
                  </section>
                )}

                {/* 3️⃣ READING SECTION */}
                {includeSections.reading && (
                  <section className="worksheet-section border-l-4 border-emerald-500 pl-4">
                    <div className="flex items-center justify-between bg-emerald-50/50 p-2.5 rounded-r-xl mb-3 print:bg-transparent">
                      <div className="flex items-center gap-2">
                        <span className="bg-emerald-600 text-white rounded-lg w-6 h-6 flex items-center justify-center text-[11px] font-bold shadow-sm shrink-0">{parts.reading}</span>
                        <h3 className="font-display font-extrabold text-xs sm:text-sm text-emerald-900 tracking-wider uppercase">
                          READING SECTION
                        </h3>
                      </div>
                      <BookOpen className="w-5 h-5 text-emerald-500" />
                    </div>

                    {/* Task 1: Cohesive Passage 1 + MCQs */}
                    {subSectionConfigs.reading.task1.enabled && (
                      <div className="mb-6">
                        <div className="text-xs font-black text-emerald-950 mb-2 uppercase tracking-wide">
                          {worksheet.part2_reading.task1Title}
                        </div>
                        <p className="text-xs italic text-slate-500 mb-2">{worksheet.part2_reading.task1Instruction}</p>

                        <WordCountBar text={worksheet.part2_reading.passage1} />

                        <div className="bg-slate-50/50 p-4 rounded-xl border border-slate-200 text-xs text-slate-700 leading-relaxed font-semibold italic text-justify mb-4 print:bg-transparent">
                          {editMode ? (
                            <textarea 
                              value={worksheet.part2_reading.passage1} 
                              onChange={(e) => updateReadingField(1, 'passage', e.target.value)}
                              className="border border-amber-300 bg-white p-2 rounded-lg text-xs w-full text-slate-800 font-semibold"
                              rows={4}
                            />
                          ) : (
                            worksheet.part2_reading.passage1
                          )}
                        </div>

                        <div className="flex flex-col gap-4">
                          {worksheet.part2_reading.task1Questions.map((q, qidx) => (
                            <div key={q.id} className="text-xs flex flex-col gap-1.5 bg-slate-50/30 p-2 rounded-xl border border-slate-100">
                              <div className="font-bold text-slate-800 leading-snug">
                                {editMode ? (
                                  <input 
                                    type="text" 
                                    value={q.questionText} 
                                    onChange={(e) => updateReadingQuestion(1, qidx, 'questionText', e.target.value)}
                                    className="border border-amber-300 bg-white p-1 rounded text-xs w-full text-slate-800"
                                  />
                                ) : (
                                  <p>{offsets.reading1 + qidx + 1}. {q.questionText}</p>
                                )}
                              </div>
                              <div className="flex flex-wrap gap-x-6 gap-y-1.5 pl-2 mt-1">
                                {q.options.map((opt, oidx) => (
                                  <span 
                                    key={oidx} 
                                    className={`px-2 py-0.5 rounded border text-[10px] font-semibold transition-all ${
                                      isTeacherMode && opt.trim().startsWith(q.correctAnswer)
                                        ? "bg-emerald-600 text-white border-emerald-600 font-extrabold shadow-sm" 
                                        : "border-slate-100 text-slate-500 bg-white/70"
                                    }`}
                                  >
                                    {opt}
                                  </span>
                                ))}
                              </div>

                              {editMode && (
                                <div className="pl-2 mt-1 flex items-center gap-2 bg-amber-50 p-1.5 rounded-lg border border-amber-200">
                                  <span className="text-[10px] font-bold text-amber-800">Đáp án đúng (A/B/C/D):</span>
                                  <input 
                                    type="text" 
                                    value={q.correctAnswer} 
                                    onChange={(e) => updateReadingQuestion(1, qidx, 'correctAnswer', e.target.value)}
                                    className="border border-amber-300 bg-white p-1 rounded text-xs w-12 text-center text-slate-800 font-bold"
                                  />
                                </div>
                              )}
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Task 2: Cohesive Passage 2 + True/False */}
                    {subSectionConfigs.reading.task2.enabled && (
                      <div>
                        <div className="text-xs font-black text-emerald-950 mb-2 uppercase tracking-wide">
                          {worksheet.part2_reading.task2Title}
                        </div>
                        <p className="text-xs italic text-slate-500 mb-2">{worksheet.part2_reading.task2Instruction}</p>

                        <WordCountBar text={worksheet.part2_reading.passage2} />

                        <div className="bg-slate-50/50 p-4 rounded-xl border border-slate-200 text-xs text-slate-700 leading-relaxed font-semibold italic text-justify mb-4 print:bg-transparent">
                          {editMode ? (
                            <textarea 
                              value={worksheet.part2_reading.passage2} 
                              onChange={(e) => updateReadingField(2, 'passage', e.target.value)}
                              className="border border-amber-300 bg-white p-2 rounded-lg text-xs w-full text-slate-800 font-semibold"
                              rows={4}
                            />
                          ) : (
                            worksheet.part2_reading.passage2
                          )}
                        </div>

                        <div className="flex flex-col gap-3">
                          {worksheet.part2_reading.task2Questions.map((q, qidx) => (
                            <div key={q.id} className="bg-slate-50/30 p-2.5 rounded-xl border border-slate-100 flex items-center justify-between text-xs gap-3 print:bg-transparent print:border-slate-200">
                              <div className="font-bold text-slate-800 flex-1">
                                {editMode ? (
                                  <input 
                                    type="text" 
                                    value={q.statement} 
                                    onChange={(e) => updateReadingQuestion(2, qidx, 'statement', e.target.value)}
                                    className="border border-amber-300 bg-white p-0.5 rounded text-xs w-full text-slate-800"
                                  />
                                ) : (
                                  <p>{offsets.reading2 + qidx + 1}. {q.statement}</p>
                                )}
                              </div>
                              <div className="flex gap-1 shrink-0">
                                <span className={`w-8 h-6 flex items-center justify-center border rounded text-[10px] font-bold ${isTeacherMode && q.correctAnswer === 'True' ? "bg-emerald-600 text-white border-emerald-600" : "bg-white text-slate-400"}`}>T</span>
                                <span className={`w-8 h-6 flex items-center justify-center border rounded text-[10px] font-bold ${isTeacherMode && q.correctAnswer === 'False' ? "bg-rose-600 text-white border-rose-600" : "bg-white text-slate-400"}`}>F</span>
                              </div>

                              {editMode && (
                                <div className="mt-1 flex items-center gap-1.5 bg-amber-50 p-1.5 rounded-lg border border-amber-200 shrink-0">
                                  <span className="text-[9px] font-bold text-amber-800">Đáp án:</span>
                                  <select 
                                    value={q.correctAnswer} 
                                    onChange={(e) => updateReadingQuestion(2, qidx, 'correctAnswer', e.target.value)}
                                    className="border border-amber-300 bg-white p-1 rounded text-xs font-semibold text-slate-800"
                                  >
                                    <option value="True">T</option>
                                    <option value="False">F</option>
                                  </select>
                                </div>
                              )}
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </section>
                )}

                {/* 4️⃣ COMMUNICATION SECTION (Dialogue reordering) */}
                {includeSections.communication && worksheet.part5_communication && (
                  <section className="worksheet-section border-l-4 border-indigo-500 pl-4">
                    <div className="flex items-center justify-between bg-indigo-50/50 p-2.5 rounded-r-xl mb-3 print:bg-transparent">
                      <div className="flex items-center gap-2">
                        <span className="bg-indigo-600 text-white rounded-lg w-6 h-6 flex items-center justify-center text-[11px] font-bold shadow-sm shrink-0">{parts.communication}</span>
                        <h3 className="font-display font-extrabold text-xs sm:text-sm text-indigo-900 tracking-wider uppercase">
                          COMMUNICATION SECTION
                        </h3>
                      </div>
                      <MessageSquare className="w-5 h-5 text-indigo-500" />
                    </div>

                    {editMode ? (
                      <input 
                        type="text" 
                        value={worksheet.part5_communication.instruction}
                        onChange={(e) => {
                          setWorksheet(prev => {
                            if (!prev.part5_communication) return prev;
                            return {
                              ...prev,
                              part5_communication: { ...prev.part5_communication, instruction: e.target.value }
                            };
                          });
                        }}
                        className="border border-amber-300 bg-white p-1.5 rounded-lg text-xs w-full mb-3 text-slate-800"
                      />
                    ) : (
                      <p className="text-xs italic text-slate-600 mb-3 font-semibold">
                        {worksheet.part5_communication.instruction}
                      </p>
                    )}

                    {worksheet.part5_communication.questions.map((q, qIdx) => (
                      <div key={q.id} className="bg-slate-50/40 border border-slate-100 rounded-2xl p-4 flex flex-col gap-3 mb-4 print:bg-transparent print:border-slate-200">
                        <div className="text-xs font-black text-indigo-950">
                          {offsets.communication + qIdx + 1}.
                        </div>
                        <div className="grid grid-cols-1 gap-2.5">
                          {q.dialogueLines.map((line, lineIdx) => (
                            <div key={line.id} className="text-xs flex items-start gap-3 bg-white p-2.5 rounded-xl border border-slate-100 print:border-slate-200">
                              <span className="bg-indigo-50 text-indigo-700 w-6 h-6 rounded-lg font-black flex items-center justify-center text-[11px] shrink-0">
                                {line.id}
                              </span>
                              <div className="flex-1">
                                {editMode ? (
                                  <div className="flex gap-2 items-center">
                                    {line.speaker && 
                                     !line.speaker.toLowerCase().includes("line") && 
                                     !line.speaker.toLowerCase().includes("speaker") && 
                                     !line.speaker.toLowerCase().includes("câu") && (
                                      <span className="font-black text-slate-750 shrink-0">{line.speaker}:</span>
                                    )}
                                    <input 
                                      type="text" 
                                      value={line.text} 
                                      onChange={(e) => updateCommunicationDialogueLine(qIdx, lineIdx, 'text', e.target.value)}
                                      className="border border-amber-300 bg-white p-1 rounded text-xs w-full text-slate-800"
                                    />
                                  </div>
                                ) : (
                                  <p className="text-slate-600 font-semibold flex items-baseline gap-1.5 flex-wrap">
                                    {line.speaker && 
                                     !line.speaker.toLowerCase().includes("line") && 
                                     !line.speaker.toLowerCase().includes("speaker") && 
                                     !line.speaker.toLowerCase().includes("câu") && (
                                      <span className="font-black text-slate-800 shrink-0">{line.speaker}:</span>
                                    )}
                                    <span>{line.text}</span>
                                  </p>
                                )}
                              </div>
                            </div>
                          ))}
                        </div>

                        {/* Options display */}
                        {q.options && (
                          <div className="mt-2 text-xs font-bold text-slate-600 pl-2">
                            <div className="flex flex-wrap gap-2.5">
                              {q.options.map((opt, oidx) => (
                                <span 
                                  key={oidx} 
                                  className={`px-3 py-1.5 border rounded-lg transition-all ${
                                    isTeacherMode && opt.trim().startsWith(q.correctAnswer)
                                      ? "bg-indigo-600 text-white border-indigo-600 font-extrabold shadow-sm"
                                      : "bg-white border-slate-200 text-slate-700"
                                  }`}
                                >
                                  {opt}
                                </span>
                              ))}
                            </div>
                          </div>
                        )}

                        {/* Dialogue student ordering blanks */}
                        <div className="mt-2.5 p-3.5 bg-indigo-50/40 rounded-xl border border-indigo-100 flex flex-col sm:flex-row sm:items-center justify-between gap-3 print:bg-transparent print:border-slate-200">
                          <span className="text-[10px] font-black text-indigo-900 uppercase tracking-widest block">📝 Your order:</span>
                          
                          {isTeacherMode ? (
                            <div className="text-indigo-800 font-black text-xs bg-white px-3 py-1.5 rounded-lg border border-indigo-150 shadow-sm">
                              Correct key: <span className="underline italic tracking-wider text-sm font-extrabold">{q.correctAnswer}</span>
                            </div>
                          ) : (
                            <div className="flex gap-2">
                              {q.dialogueLines.map((_, pos) => (
                                <span key={pos} className="border border-dashed border-indigo-400 w-10 h-7 rounded-lg bg-white flex items-center justify-center text-xs font-bold text-indigo-700 print:border-slate-300"></span>
                              ))}
                            </div>
                          )}
                        </div>

                        {editMode && (
                          <div className="mt-2 p-2 bg-amber-50 rounded-xl border border-amber-200 text-xs flex items-center gap-2">
                            <span className="font-bold text-amber-800">Edit correct answer (A/B/C/D):</span>
                            <input 
                              type="text" 
                              value={q.correctAnswer} 
                              onChange={(e) => updateCommunicationAnswer(qIdx, e.target.value)}
                              className="border border-amber-300 bg-white px-2 py-1 rounded text-xs w-12 text-center font-bold text-slate-800"
                            />
                          </div>
                        )}
                      </div>
                    ))}
                  </section>
                )}

                {/* 5️⃣ WRITING SECTION */}
                {includeSections.writing && (
                  <section className="worksheet-section border-l-4 border-orange-500 pl-4">
                    <div className="flex items-center justify-between bg-orange-50/50 p-2.5 rounded-r-xl mb-3 print:bg-transparent">
                      <div className="flex items-center gap-2">
                        <span className="bg-orange-600 text-white rounded-lg w-6 h-6 flex items-center justify-center text-[11px] font-bold shadow-sm shrink-0">
                          {parts.writing}
                        </span>
                        <h3 className="font-display font-extrabold text-xs sm:text-sm text-orange-900 tracking-wider uppercase">
                          WRITING SECTION
                        </h3>
                      </div>
                      <WritingIllustSvg className="w-8 h-8 opacity-80 print:opacity-100" />
                    </div>

                    {editMode ? (
                      <input 
                        type="text" 
                        value={worksheet.part4_writing.instruction}
                        onChange={(e) => {
                          setWorksheet(prev => ({
                            ...prev,
                            part4_writing: { ...prev.part4_writing, instruction: e.target.value }
                          }));
                        }}
                        className="border border-amber-300 bg-white p-1.5 rounded-lg text-xs w-full mb-3 text-slate-800"
                      />
                    ) : (
                      <p className="text-xs italic text-slate-600 mb-3 font-semibold">
                        {worksheet.part4_writing.instruction}
                      </p>
                    )}

                    <div className="flex flex-col gap-6 mb-5">
                      {/* Task 1: Sentence transformation without changing meaning */}
                      <div className="flex flex-col gap-3">
                        <span className="font-extrabold text-[10px] text-orange-800 uppercase tracking-wider block">
                          {worksheet.part4_writing.task1Title || "A. Rewrite the sentences"}
                        </span>
                        <p className="text-xs text-slate-500 italic">{worksheet.part4_writing.task1Instruction || "Rewrite each sentence so that it has the same meaning as the first one."}</p>
                        <div className="flex flex-col gap-3">
                          {worksheet.part4_writing.transformQuestions.map((q, qidx) => (
                            <div key={q.id} className="text-xs flex flex-col gap-2 bg-slate-50/30 p-2.5 rounded-xl border border-slate-100">
                              <div className="font-bold text-slate-800">
                                {editMode ? (
                                  <input 
                                    type="text" 
                                    value={q.originalSentence} 
                                    onChange={(e) => updateWritingTransform(qidx, 'originalSentence', e.target.value)}
                                    className="border border-amber-300 bg-white p-1 rounded text-xs w-full text-slate-800"
                                  />
                                ) : (
                                  <p>{offsets.writing1 + qidx + 1}. {q.originalSentence}</p>
                                )}
                              </div>
                              <div className="pl-2 font-semibold">
                                <span className="text-slate-500">&rarr; {q.startWords} ..........................................................................</span>
                              </div>

                              {isTeacherMode && (
                                <div className="mt-1 pl-2 text-[11px] text-emerald-800 bg-emerald-50 border border-emerald-100 p-1 rounded">
                                  <strong>Gợi ý đáp án:</strong> {q.correctAnswer}
                                </div>
                              )}

                              {editMode && (
                                <div className="bg-amber-50 p-2 rounded-lg border border-amber-200 flex flex-col gap-1.5 mt-1">
                                  <div className="flex items-center gap-2">
                                    <span className="text-[10px] font-bold text-amber-800">Từ gợi ý bắt đầu:</span>
                                    <input 
                                      type="text" 
                                      value={q.startWords} 
                                      onChange={(e) => updateWritingTransform(qidx, 'startWords', e.target.value)}
                                      className="border border-amber-300 bg-white px-1 py-0.5 rounded text-xs text-slate-800 w-24"
                                    />
                                  </div>
                                  <div className="flex flex-col gap-1">
                                    <span className="text-[10px] font-bold text-amber-800">Đáp án viết lại đúng:</span>
                                    <input 
                                      type="text" 
                                      value={q.correctAnswer} 
                                      onChange={(e) => updateWritingTransform(qidx, 'correctAnswer', e.target.value)}
                                      className="border border-amber-300 bg-white p-1 rounded text-xs text-slate-800"
                                    />
                                  </div>
                                </div>
                              )}
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Task 2: Unscramble the sentences */}
                      <div className="flex flex-col gap-3">
                        <span className="font-extrabold text-[10px] text-orange-800 uppercase tracking-wider block">
                          {worksheet.part4_writing.task2Title || "B. Sentence Arrangement (3-4 Word Group Chunks)"}
                        </span>
                        <p className="text-xs text-slate-500 italic">{worksheet.part4_writing.task2Instruction || "Arrange the words/phrases to make a complete sentence."}</p>
                        <div className="flex flex-col gap-3">
                          {worksheet.part4_writing.unscrambleQuestions.map((q, qidx) => (
                            <div key={q.id} className="text-xs flex flex-col gap-2 bg-slate-50/30 p-2.5 rounded-xl border border-slate-100">
                              <div className="font-bold text-slate-700 leading-relaxed bg-orange-50/5 border border-orange-100/50 p-1.5 rounded-lg">
                                {offsets.writing2 + qidx + 1}. {(q.scrambledWords || (q.sentenceText ? q.sentenceText.split(" / ") : [])).join(" / ")}
                              </div>
                              
                              <div className="pl-2 flex flex-col gap-1">
                                <span className="text-[9px] text-slate-400 font-extrabold uppercase tracking-wider">Your answer:</span>
                                {isTeacherMode ? (
                                  <p className="text-orange-700 font-extrabold underline italic pl-1 leading-snug">
                                    {q.correctAnswer}
                                  </p>
                                ) : (
                                  <div className="border-b-2 border-slate-200 h-6 w-full"></div>
                                )}
                              </div>

                              {editMode && (
                                <div className="bg-amber-50 p-2 rounded-lg border border-amber-200 flex flex-col gap-1 mt-1">
                                  <span className="text-[10px] font-bold text-amber-800">Đáp án đúng sắp xếp:</span>
                                  <input 
                                    type="text" 
                                    value={q.correctAnswer} 
                                    onChange={(e) => updateWritingUnscramble(qidx, 'correctAnswer', e.target.value)}
                                    className="border border-amber-300 bg-white p-1 rounded text-xs text-slate-800"
                                  />
                                </div>
                              )}
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Task 3: Error Identification Questions */}
                      {worksheet.part4_writing.errorQuestions && worksheet.part4_writing.errorQuestions.length > 0 && (
                        <div className="flex flex-col gap-3">
                          <span className="font-extrabold text-[10px] text-orange-800 uppercase tracking-wider block">
                            {worksheet.part4_writing.task3Title || "C. Error Identification"}
                          </span>
                          <p className="text-xs text-slate-500 italic">
                            {worksheet.part4_writing.task3Instruction || "Find and correct the grammatical error in each of the following sentences."}
                          </p>
                          <div className="flex flex-col gap-3">
                            {worksheet.part4_writing.errorQuestions.map((q, qidx) => {
                              // Custom renderer for underlined sentence
                              const renderUnderlinedSentence = (sentenceText: string, q: any) => {
                                let text = sentenceText;
                                const parts = [
                                  { text: q.partA, label: 'A' },
                                  { text: q.partB, label: 'B' },
                                  { text: q.partC, label: 'C' },
                                  { text: q.partD, label: 'D' },
                                ].filter(p => p.text);
                                
                                // Sort by text length descending to avoid subset replacement bugs
                                const sortedParts = [...parts].sort((a, b) => b.text.length - a.text.length);
                                
                                let tempText = text;
                                const placeholders: { [key: string]: string } = {};
                                sortedParts.forEach((p, idx) => {
                                  const placeholder = `__ERR_PLACEHOLDER_${idx}__`;
                                  placeholders[placeholder] = `<span class="inline-block relative border-b border-rose-500 font-bold px-0.5" style="border-bottom-width: 1.5px; border-style: solid;">${p.text}<sub class="text-[9px] font-black text-rose-600 ml-0.5" style="vertical-align: sub; font-size: 8px;">${p.label}</sub></span>`;
                                  tempText = tempText.replace(p.text, placeholder);
                                });
                                
                                let finalHtml = tempText;
                                Object.keys(placeholders).forEach(key => {
                                  finalHtml = finalHtml.replace(key, placeholders[key]);
                                });
                                
                                return <span dangerouslySetInnerHTML={{ __html: finalHtml }} />;
                              };

                              return (
                                <div key={q.id || `w3_${qidx}`} className="text-xs flex flex-col gap-2.5 bg-slate-50/30 p-2.5 rounded-xl border border-slate-100">
                                  <div className="font-semibold text-slate-800 leading-relaxed text-sm">
                                    {offsets.writing2 + worksheet.part4_writing.unscrambleQuestions.length + qidx + 1}. {editMode ? (
                                      <input 
                                        type="text" 
                                        value={q.sentenceText} 
                                        onChange={(e) => updateWritingErrorQuestion(qidx, 'sentenceText', e.target.value)}
                                        className="border border-amber-300 bg-white p-1 rounded text-xs w-full text-slate-800 font-medium"
                                      />
                                    ) : (
                                      renderUnderlinedSentence(q.sentenceText, q)
                                    )}
                                  </div>

                                  {editMode && (
                                    <div className="grid grid-cols-2 gap-2 bg-amber-50/50 p-2 rounded-lg border border-amber-200">
                                      <div className="flex items-center gap-1">
                                        <span className="text-[10px] font-bold text-amber-800">A:</span>
                                        <input 
                                          type="text" 
                                          value={q.partA} 
                                          onChange={(e) => updateWritingErrorQuestion(qidx, 'partA', e.target.value)}
                                          className="border border-amber-300 bg-white p-0.5 rounded text-[11px] w-full text-slate-800"
                                        />
                                      </div>
                                      <div className="flex items-center gap-1">
                                        <span className="text-[10px] font-bold text-amber-800">B:</span>
                                        <input 
                                          type="text" 
                                          value={q.partB} 
                                          onChange={(e) => updateWritingErrorQuestion(qidx, 'partB', e.target.value)}
                                          className="border border-amber-300 bg-white p-0.5 rounded text-[11px] w-full text-slate-800"
                                        />
                                      </div>
                                      <div className="flex items-center gap-1">
                                        <span className="text-[10px] font-bold text-amber-800">C:</span>
                                        <input 
                                          type="text" 
                                          value={q.partC} 
                                          onChange={(e) => updateWritingErrorQuestion(qidx, 'partC', e.target.value)}
                                          className="border border-amber-300 bg-white p-0.5 rounded text-[11px] w-full text-slate-800"
                                        />
                                      </div>
                                      <div className="flex items-center gap-1">
                                        <span className="text-[10px] font-bold text-amber-800">D:</span>
                                        <input 
                                          type="text" 
                                          value={q.partD} 
                                          onChange={(e) => updateWritingErrorQuestion(qidx, 'partD', e.target.value)}
                                          className="border border-amber-300 bg-white p-0.5 rounded text-[11px] w-full text-slate-800"
                                        />
                                      </div>
                                    </div>
                                  )}

                                  <div className="pl-2 font-bold text-slate-650 flex items-center gap-2">
                                    <span>Lỗi sai cần sửa:</span>
                                    {isTeacherMode ? (
                                      <span className="bg-orange-100 text-orange-800 border border-orange-250 rounded-lg px-2 py-0.5 text-[10px] font-black shadow-xs">
                                        Đáp án đúng: {q.correctAnswer} ({q[`part${q.correctAnswer}` as keyof typeof q] || ""})
                                      </span>
                                    ) : (
                                      <div className="flex gap-2">
                                        {['A', 'B', 'C', 'D'].map(letter => (
                                          <span key={letter} className="border border-slate-350 w-6 h-5 rounded-md bg-white text-slate-450 font-bold flex items-center justify-center text-[10px] transition-all hover:bg-slate-50 cursor-pointer">{letter}</span>
                                        ))}
                                      </div>
                                    )}
                                  </div>

                                  {editMode && (
                                    <div className="pl-2 mt-1 flex items-center gap-2 bg-amber-50 p-1.5 rounded-lg border border-amber-200">
                                      <span className="text-[10px] font-bold text-amber-800">Chữ cái đáp án đúng (A/B/C/D):</span>
                                      <input 
                                        type="text" 
                                        value={q.correctAnswer} 
                                        onChange={(e) => updateWritingErrorQuestion(qidx, 'correctAnswer', e.target.value)}
                                        className="border border-amber-300 bg-white p-1 rounded text-xs w-12 text-center text-slate-800 font-bold"
                                      />
                                    </div>
                                  )}
                                </div>
                              );
                            })}
                          </div>
                        </div>
                      )}

                      {/* Task 4: Paragraph Writing with Word Bank */}
                      <div>
                        <span className="font-extrabold text-[10px] text-orange-800 uppercase tracking-wider block mb-2">
                          {worksheet.part4_writing.task4Title || "D. Paragraph Writing Block"}
                        </span>
                        <p className="text-xs text-slate-500 italic mb-3">{worksheet.part4_writing.task4Instruction || "Write a continuous text based on the core clues."}</p>
                        
                        <div className="border-2 border-dashed border-orange-200 rounded-2xl p-4 bg-orange-50/5 flex flex-col gap-4 print:bg-transparent print:border-slate-300">
                          <div className="text-xs font-bold text-slate-800 leading-relaxed">
                            {editMode ? (
                              <textarea 
                                value={worksheet.part4_writing.paragraphWriting.promptText} 
                                onChange={(e) => updateParagraphWriting('promptText', e.target.value)}
                                className="border border-amber-300 bg-white p-2 rounded-lg text-xs w-full font-bold text-slate-800"
                                rows={2}
                              />
                            ) : (
                              worksheet.part4_writing.paragraphWriting.promptText
                            )}
                          </div>

                          {/* Helper Word Bank */}
                          <div className="bg-amber-50 border border-amber-200 rounded-xl p-3 text-[11px] print:bg-transparent print:border-slate-300">
                            <span className="font-extrabold uppercase tracking-wider text-amber-800 block mb-1.5 text-[9px]">💡 Word Bank / Hộp Từ Vựng Gợi Ý Sư Phạm:</span>
                            <div className="flex flex-wrap gap-1.5">
                              {worksheet.part4_writing.paragraphWriting.hintBox.map((hint, hidx) => (
                                <span key={hidx} className="bg-white border border-amber-200 text-slate-700 px-2 py-0.5 rounded-lg shadow-sm text-[10px] font-semibold">
                                  {hint}
                                </span>
                              ))}
                            </div>
                          </div>

                          {/* Blank writing spaces for student */}
                          <div className="flex flex-col gap-4 mt-2">
                            <div className="border-b border-slate-300 h-5"></div>
                            <div className="border-b border-slate-300 h-5"></div>
                            <div className="border-b border-slate-300 h-5"></div>
                            <div className="border-b border-slate-300 h-5"></div>
                          </div>

                          {worksheet.part4_writing.paragraphWriting.sampleAnswers && worksheet.part4_writing.paragraphWriting.sampleAnswers.length > 0 && (
                            <div className="mt-3 bg-indigo-50/50 border border-indigo-100 rounded-xl p-3 text-[11px] no-print">
                              <span className="font-extrabold uppercase tracking-wider text-indigo-900 block mb-1.5 text-[9px] flex items-center gap-1.5">
                                <BookOpen className="w-3.5 h-3.5 text-indigo-700" />
                                ✍️ Tuyển Tập Bài Viết Mẫu (02 Sample Writings):
                              </span>
                              <div className="flex flex-col gap-2.5">
                                {worksheet.part4_writing.paragraphWriting.sampleAnswers.map((sample, sidx) => (
                                  <div key={sidx} className="bg-white p-2.5 rounded-lg border border-indigo-50 shadow-sm">
                                    <span className="font-extrabold text-indigo-700 block mb-0.5">Sample #{sidx + 1}:</span>
                                    <p className="text-slate-700 italic leading-relaxed font-medium">{sample}</p>
                                  </div>
                                ))}
                              </div>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  </section>
                )}

                {/* TEACHER'S ANSWER KEY & PEDAGOGICAL ANALYSIS SECTION (SƯ PHẠM) */}
                {isTeacherMode && (
                  <section className="worksheet-section border-t-2 border-dashed border-indigo-300 pt-8 mt-4 print:page-break-before">
                    <div className="bg-indigo-50 border border-indigo-150 p-4 rounded-2xl flex flex-col gap-4">
                      <div className="flex items-center gap-2">
                        <GraduationCap className="w-5 h-5 text-indigo-700" />
                        <h4 className="font-display font-extrabold text-sm text-indigo-900 uppercase tracking-wider">
                          ĐÁP ÁN & HƯỚNG DẪN CHẤM CHI TIẾT SƯ PHẠM (TEACHER'S GUIDE ONLY)
                        </h4>
                      </div>
                      <p className="text-[11px] text-indigo-950 font-semibold leading-relaxed">
                        Phần này cung cấp đáp án chính thức, dịch nghĩa Việt-Anh, phân tích bối cảnh, giải thích cấu trúc ngữ pháp và lý do loại trừ phương án gây nhiễu giúp giáo viên giảng dạy chi tiết và chuẩn hóa chuyên môn.
                      </p>

                      <div className="flex flex-col gap-4 divide-y divide-indigo-100 text-xs text-slate-700 max-h-96 overflow-y-auto pr-2 bg-white p-4 rounded-xl shadow-inner no-print">
                        
                        {/* Part 1 Answers */}
                        {includeSections.listening && (
                          <div className="pt-2 flex flex-col gap-3">
                            <span className="font-bold text-purple-800 text-[11px] uppercase tracking-wide">PART 1: LISTENING SECTION KEY</span>
                            
                            <div className="flex flex-col gap-2.5">
                              <span className="font-bold text-[10px] text-slate-600">{worksheet.part1_listening.task1Title}</span>
                              {worksheet.part1_listening.task1Questions.map((q, idx) => (
                                <div key={q.id} className="bg-slate-50 p-2.5 rounded-lg border border-slate-100 flex flex-col gap-1.5">
                                  <span className="font-bold text-slate-900">Câu {offsets.listening1 + idx + 1}: {q.questionText}</span>
                                  <span className="text-emerald-700 font-extrabold">&rarr; Đáp án đúng: {q.correctAnswer}</span>
                                  {q.explanation && (
                                    <div className="pl-3 border-l-2 border-indigo-100 text-[10px] flex flex-col gap-1 text-slate-600">
                                      <span><strong>Phân tích bối cảnh:</strong> {q.explanation.analysis}</span>
                                      <span><strong>Giải thích chi tiết:</strong> {q.explanation.explanation}</span>
                                      <span><strong>Loại phương án nhiễu:</strong> {q.explanation.distractors}</span>
                                      <span><strong>Dịch nghĩa câu:</strong> {q.explanation.translation}</span>
                                    </div>
                                  )}
                                </div>
                              ))}
                            </div>

                            <div className="flex flex-col gap-2.5 mt-2">
                              <span className="font-bold text-[10px] text-slate-600">{worksheet.part1_listening.task2Title}</span>
                              {worksheet.part1_listening.task2Questions.map((q, idx) => (
                                <div key={q.id} className="bg-slate-50 p-2.5 rounded-lg border border-slate-100 flex flex-col gap-1.5">
                                  <span className="font-bold text-slate-900">Câu {offsets.listening2 + idx + 1}: {q.questionText}</span>
                                  <span className="text-emerald-700 font-extrabold">&rarr; Đáp án điền đúng: {q.correctAnswer}</span>
                                  {q.explanation && (
                                    <div className="pl-3 border-l-2 border-indigo-100 text-[10px] flex flex-col gap-1 text-slate-600">
                                      <span><strong>Phân tích bối cảnh:</strong> {q.explanation.analysis}</span>
                                      <span><strong>Giải thích ngữ nghĩa:</strong> {q.explanation.explanation}</span>
                                      <span><strong>Dịch nghĩa câu:</strong> {q.explanation.translation}</span>
                                    </div>
                                  )}
                                </div>
                              ))}
                            </div>
                          </div>
                        )}

                        {/* Part 3 Reading Answers */}
                        {includeSections.reading && (
                          <div className="pt-4 flex flex-col gap-3">
                            <span className="font-bold text-emerald-800 text-[11px] uppercase tracking-wide">PART 3: READING SECTION KEY</span>
                            
                            <div className="flex flex-col gap-2.5">
                              <span className="font-bold text-[10px] text-slate-600">{worksheet.part2_reading.task1Title}</span>
                              {worksheet.part2_reading.task1Questions.map((q, idx) => (
                                <div key={q.id} className="bg-slate-50 p-2.5 rounded-lg border border-slate-100 flex flex-col gap-1.5">
                                  <span className="font-bold text-slate-900">Câu {offsets.reading1 + idx + 1}: {q.questionText}</span>
                                  <span className="text-emerald-700 font-extrabold">&rarr; Đáp án đúng: {q.correctAnswer}</span>
                                  {q.explanation && (
                                    <div className="pl-3 border-l-2 border-indigo-100 text-[10px] flex flex-col gap-1 text-slate-600">
                                      <span><strong>Phân tích bối cảnh:</strong> {q.explanation.analysis}</span>
                                      <span><strong>Giải thích chi tiết:</strong> {q.explanation.explanation}</span>
                                      <span><strong>Loại phương án nhiễu:</strong> {q.explanation.distractors}</span>
                                      <span><strong>Dịch nghĩa câu:</strong> {q.explanation.translation}</span>
                                    </div>
                                  )}
                                </div>
                              ))}
                            </div>

                            <div className="flex flex-col gap-2.5 mt-2">
                              <span className="font-bold text-[10px] text-slate-600">{worksheet.part2_reading.task2Title}</span>
                              {worksheet.part2_reading.task2Questions.map((q, idx) => (
                                <div key={q.id} className="bg-slate-50 p-2.5 rounded-lg border border-slate-100 flex flex-col gap-1.5">
                                  <span className="font-bold text-slate-900">Câu {offsets.reading2 + idx + 1}: {q.statement}</span>
                                  <span className="text-emerald-700 font-extrabold">&rarr; Đáp án đúng: {q.correctAnswer}</span>
                                  {q.explanation && (
                                    <div className="pl-3 border-l-2 border-indigo-100 text-[10px] flex flex-col gap-1 text-slate-600">
                                      <span><strong>Phân tích bối cảnh:</strong> {q.explanation.analysis}</span>
                                      <span><strong>Giải thích chi tiết:</strong> {q.explanation.explanation}</span>
                                      <span><strong>Dịch nghĩa câu:</strong> {q.explanation.translation}</span>
                                    </div>
                                  )}
                                </div>
                              ))}
                            </div>
                          </div>
                        )}

                        {/* Part 2: KNOWLEDGE OF LANGUAGE Answers */}
                        {includeSections.vocabulary && (
                          <div className="pt-4 flex flex-col gap-3">
                            <span className="font-bold text-blue-800 text-[11px] uppercase tracking-wide">PART 2: KNOWLEDGE OF LANGUAGE KEY</span>
                            
                            <div className="flex flex-col gap-2.5">
                              <span className="font-bold text-[10px] text-slate-600">{worksheet.part3_vocabulary.task1Title}</span>
                              {worksheet.part3_vocabulary.clozePassage ? (
                                worksheet.part3_vocabulary.clozePassage.questions.map((q, idx) => (
                                  <div key={q.id || `cloze_ans_${idx}`} className="bg-slate-50 p-2.5 rounded-lg border border-slate-100 flex flex-col gap-1.5">
                                    <span className="font-bold text-slate-900">Câu {offsets.vocabulary1 + idx + 1}: Vị trí ({offsets.vocabulary1 + idx + 1}) [{(worksheet.part3_vocabulary.clozePassage?.textType || "").toUpperCase()}] {worksheet.part3_vocabulary.clozePassage?.title}</span>
                                    <span className="text-emerald-700 font-extrabold">&rarr; Đáp án đúng: {q.correctAnswer}</span>
                                    {q.explanation && (
                                      <div className="pl-3 border-l-2 border-indigo-100 text-[10px] flex flex-col gap-1 text-slate-600">
                                        <span><strong>Phân tích ngữ nghĩa:</strong> {q.explanation.analysis}</span>
                                        <span><strong>Giải thích chi tiết:</strong> {q.explanation.explanation}</span>
                                        <span><strong>Dịch nghĩa từ vựng:</strong> {q.explanation.translation}</span>
                                      </div>
                                    )}
                                  </div>
                                ))
                              ) : worksheet.part3_vocabulary.matchingQuestions ? (
                                worksheet.part3_vocabulary.matchingQuestions.map((q, idx) => (
                                  <div key={q.id} className="bg-slate-50 p-2.5 rounded-lg border border-slate-100 flex flex-col gap-1.5">
                                    <span className="font-bold text-slate-900">Câu {offsets.vocabulary1 + idx + 1}: Match Word <span className="text-blue-700 font-extrabold">{q.word}</span></span>
                                    <span className="text-emerald-700 font-extrabold">&rarr; Nghĩa đúng: {q.meaningOrHint}</span>
                                    {q.explanation && (
                                      <div className="pl-3 border-l-2 border-indigo-100 text-[10px] flex flex-col gap-1 text-slate-600">
                                        <span><strong>Phân tích ngữ nghĩa:</strong> {q.explanation.analysis}</span>
                                        <span><strong>Giải thích chi tiết:</strong> {q.explanation.explanation}</span>
                                        <span><strong>Dịch nghĩa từ vựng:</strong> {q.explanation.translation}</span>
                                      </div>
                                    )}
                                  </div>
                                ))
                              ) : null}
                            </div>

                            <div className="flex flex-col gap-2.5 mt-2">
                              <span className="font-bold text-[10px] text-slate-600">{worksheet.part3_vocabulary.task2Title || "Task 2: Vocabulary & Grammar Gap-Fill (Part 1)"}</span>
                              {worksheet.part3_vocabulary.fillQuestions.slice(0, 5).map((q, idx) => (
                                <div key={q.id} className="bg-slate-50 p-2.5 rounded-lg border border-slate-100 flex flex-col gap-1.5">
                                  <span className="font-bold text-slate-900">Câu {offsets.vocabulary2 + idx + 1}: {q.sentenceText}</span>
                                  <span className="text-emerald-700 font-extrabold">&rarr; Đáp án đúng: {q.correctAnswer}</span>
                                  {q.explanation && (
                                    <div className="pl-3 border-l-2 border-indigo-100 text-[10px] flex flex-col gap-1 text-slate-600">
                                      <span><strong>Phân tích bối cảnh:</strong> {q.explanation.analysis}</span>
                                      <span><strong>Giải thích ngữ pháp:</strong> {q.explanation.explanation}</span>
                                      <span><strong>Loại phương án nhiễu:</strong> {q.explanation.distractors}</span>
                                      <span><strong>Dịch nghĩa câu:</strong> {q.explanation.translation}</span>
                                    </div>
                                  )}
                                </div>
                              ))}
                            </div>

                            {worksheet.part3_vocabulary.fillQuestions.length > 5 && (
                              <div className="flex flex-col gap-2.5 mt-2">
                                <span className="font-bold text-[10px] text-slate-600">{"Task 3: Vocabulary & Grammar Gap-Fill (Part 2)"}</span>
                                {worksheet.part3_vocabulary.fillQuestions.slice(5).map((q, idx) => (
                                  <div key={q.id} className="bg-slate-50 p-2.5 rounded-lg border border-slate-100 flex flex-col gap-1.5">
                                    <span className="font-bold text-slate-900">Câu {offsets.vocabulary3 + idx + 1}: {q.sentenceText}</span>
                                    <span className="text-emerald-700 font-extrabold">&rarr; Đáp án đúng: {q.correctAnswer}</span>
                                    {q.explanation && (
                                      <div className="pl-3 border-l-2 border-indigo-100 text-[10px] flex flex-col gap-1 text-slate-600">
                                        <span><strong>Phân tích bối cảnh:</strong> {q.explanation.analysis}</span>
                                        <span><strong>Giải thích ngữ pháp:</strong> {q.explanation.explanation}</span>
                                        <span><strong>Loại phương án nhiễu:</strong> {q.explanation.distractors}</span>
                                        <span><strong>Dịch nghĩa câu:</strong> {q.explanation.translation}</span>
                                      </div>
                                    )}
                                  </div>
                                ))}
                              </div>
                            )}
                          </div>
                        )}

                        {/* Part 4 Answers */}
                        {includeSections.communication && worksheet.part5_communication && (
                          <div className="pt-4 flex flex-col gap-3">
                            <span className="font-bold text-indigo-800 text-[11px] uppercase tracking-wide">PART 4: COMMUNICATION SECTION KEY</span>
                            {worksheet.part5_communication.questions.map((q, idx) => (
                              <div key={q.id} className="bg-slate-50 p-2.5 rounded-lg border border-slate-100 flex flex-col gap-1.5">
                                <span className="font-bold text-slate-900">{offsets.communication + idx + 1}. Reorder dialogue / email / paragraph</span>
                                <span className="text-emerald-700 font-extrabold">&rarr; Correct order: {q.correctAnswer}</span>
                                {q.explanation && (
                                  <div className="pl-3 border-l-2 border-indigo-100 text-[10px] flex flex-col gap-1 text-slate-600">
                                    <span><strong>Logical analysis:</strong> {q.explanation.analysis}</span>
                                    <span><strong>Detailed explanation:</strong> {q.explanation.explanation}</span>
                                    <span><strong>Distractor analysis:</strong> {q.explanation.distractors}</span>
                                    <span><strong>Translation:</strong> {q.explanation.translation}</span>
                                  </div>
                                )}
                              </div>
                            ))}
                          </div>
                        )}

                        {/* Part 4 Writing Answers */}
                        {includeSections.writing && (
                          <div className="pt-4 flex flex-col gap-3">
                            <span className="font-bold text-orange-800 text-[11px] uppercase tracking-wide">PART 4: WRITING SECTION KEY</span>
                            
                            <div className="flex flex-col gap-2.5">
                              <span className="font-bold text-[10px] text-slate-600">{worksheet.part4_writing.task1Title}</span>
                              {worksheet.part4_writing.transformQuestions.map((q, idx) => (
                                <div key={q.id} className="bg-slate-50 p-2.5 rounded-lg border border-slate-100 flex flex-col gap-1.5">
                                  <span className="font-bold text-slate-900">Câu {offsets.writing1 + idx + 1}: {q.originalSentence}</span>
                                  <span className="text-emerald-700 font-extrabold">&rarr; Viết lại câu đúng: {q.correctAnswer}</span>
                                  {q.explanation && (
                                    <div className="pl-3 border-l-2 border-indigo-100 text-[10px] flex flex-col gap-1 text-slate-600">
                                      <span><strong>Phân tích cấu trúc:</strong> {q.explanation.analysis}</span>
                                      <span><strong>Giải thích ngữ pháp:</strong> {q.explanation.explanation}</span>
                                      <span><strong>Dịch nghĩa câu:</strong> {q.explanation.translation}</span>
                                    </div>
                                  )}
                                </div>
                              ))}
                            </div>

                            <div className="flex flex-col gap-2.5 mt-2">
                              <span className="font-bold text-[10px] text-slate-600">{worksheet.part4_writing.task2Title}</span>
                              {worksheet.part4_writing.unscrambleQuestions.map((q, idx) => (
                                <div key={q.id} className="bg-slate-50 p-2.5 rounded-lg border border-slate-100 flex flex-col gap-1.5">
                                  <span className="font-bold text-slate-900">Câu {offsets.writing2 + idx + 1}: Sắp xếp câu</span>
                                  <span className="text-emerald-700 font-extrabold">&rarr; Thứ tự từ đúng: {q.correctAnswer}</span>
                                  {q.explanation && (
                                    <div className="pl-3 border-l-2 border-indigo-100 text-[10px] flex flex-col gap-1 text-slate-600">
                                      <span><strong>Phân tích cấu trúc:</strong> {q.explanation.analysis}</span>
                                      <span><strong>Giải thích chi tiết:</strong> {q.explanation.explanation}</span>
                                      <span><strong>Dịch nghĩa bối cảnh:</strong> {q.explanation.translation}</span>
                                    </div>
                                  )}
                                </div>
                              ))}
                            </div>

                            {worksheet.part4_writing.paragraphWriting.sampleAnswers && worksheet.part4_writing.paragraphWriting.sampleAnswers.length > 0 && (
                              <div className="flex flex-col gap-2.5 mt-3 pt-3 border-t border-indigo-100">
                                <span className="font-bold text-[10px] text-slate-600">{worksheet.part4_writing.task3Title} (BÀI MẪU SƯ PHẠM)</span>
                                <div className="bg-slate-50 p-2.5 rounded-lg border border-slate-100 flex flex-col gap-2">
                                  <span className="font-bold text-slate-900">Đề bài: {worksheet.part4_writing.paragraphWriting.promptText}</span>
                                  {worksheet.part4_writing.paragraphWriting.sampleAnswers.map((sample, sidx) => (
                                    <div key={sidx} className="bg-white p-2.5 rounded-lg border border-indigo-50 flex flex-col gap-1">
                                      <span className="font-extrabold text-indigo-800">Sample #{sidx + 1}:</span>
                                      <p className="text-slate-700 italic font-medium leading-relaxed">{sample}</p>
                                    </div>
                                  ))}
                                </div>
                              </div>
                            )}
                          </div>
                        )}

                      </div>
                    </div>
                  </section>
                )}

              </div>

              {/* FOOTER SECTION */}
              <div className="border-t-2 border-slate-200 pt-5 mt-8 flex items-center justify-between text-xs">
                
                {/* QR Code section */}
                <div className="flex items-center gap-3">
                  <CustomQrCode />
                  <div>
                    <p className="font-extrabold text-slate-800 leading-tight">
                      Scan to study with {teacherName}!
                    </p>
                    <p className="text-slate-500 font-bold text-[10px] mt-0.5">
                      Hotline: <strong className="text-indigo-600">{teacherPhone}</strong>
                    </p>
                  </div>
                </div>

                {/* Aesthetic pairing slogan block */}
                <div className="text-right flex flex-col items-end gap-1.5">
                  <div className="bg-amber-500 text-white font-extrabold text-[9px] px-2.5 py-0.5 rounded-full uppercase tracking-widest shadow-sm">
                    Slogan
                  </div>
                  <p className="font-display font-extrabold italic text-sm text-amber-600 tracking-tight">
                    "Học bản lĩnh – Thi xuất sắc – Tự hào Hoa Mai!"
                  </p>
                </div>

              </div>

            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
