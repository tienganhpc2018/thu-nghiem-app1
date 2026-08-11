const fs = require('fs');
let content = fs.readFileSync('server.ts', 'utf8');

const oldLoad = `let grade7Vocab: Record<string, string[]> = {};
let grade8Vocab: Record<string, string[]> = {};
let grade9Vocab: Record<string, string[]> = {};
try {
  const vocabPath7 = path.join(process.cwd(), "src/data/grade7_vocab.json");
  if (fs.existsSync(vocabPath7)) {
    grade7Vocab = JSON.parse(fs.readFileSync(vocabPath7, "utf-8"));
  }
} catch (err) {
  console.error("Failed to load grade7_vocab.json", err);
}
try {
  const vocabPath8 = path.join(process.cwd(), "src/data/grade8_vocab.json");
  if (fs.existsSync(vocabPath8)) {
    grade8Vocab = JSON.parse(fs.readFileSync(vocabPath8, "utf-8"));
  }
} catch (err) {
  console.error("Failed to load grade8_vocab.json", err);
}
try {
  const vocabPath9 = path.join(process.cwd(), "src/data/grade9_vocab.json");
  if (fs.existsSync(vocabPath9)) {
    grade9Vocab = JSON.parse(fs.readFileSync(vocabPath9, "utf-8"));
  }
} catch (err) {
  console.error("Failed to load grade9_vocab.json", err);
}`;

const newLoad = `let grade6Vocab: Record<string, string[]> = {};
let grade7Vocab: Record<string, string[]> = {};
let grade8Vocab: Record<string, string[]> = {};
let grade9Vocab: Record<string, string[]> = {};

try {
  const vocabPath6 = path.join(process.cwd(), "src/data/grade6_vocab.json");
  if (fs.existsSync(vocabPath6)) {
    grade6Vocab = JSON.parse(fs.readFileSync(vocabPath6, "utf-8"));
  }
} catch (err) {
  console.error("Failed to load grade6_vocab.json", err);
}
try {
  const vocabPath7 = path.join(process.cwd(), "src/data/grade7_vocab.json");
  if (fs.existsSync(vocabPath7)) {
    grade7Vocab = JSON.parse(fs.readFileSync(vocabPath7, "utf-8"));
  }
} catch (err) {
  console.error("Failed to load grade7_vocab.json", err);
}
try {
  const vocabPath8 = path.join(process.cwd(), "src/data/grade8_vocab.json");
  if (fs.existsSync(vocabPath8)) {
    grade8Vocab = JSON.parse(fs.readFileSync(vocabPath8, "utf-8"));
  }
} catch (err) {
  console.error("Failed to load grade8_vocab.json", err);
}
try {
  const vocabPath9 = path.join(process.cwd(), "src/data/grade9_vocab.json");
  if (fs.existsSync(vocabPath9)) {
    grade9Vocab = JSON.parse(fs.readFileSync(vocabPath9, "utf-8"));
  }
} catch (err) {
  console.error("Failed to load grade9_vocab.json", err);
}`;

content = content.replace(oldLoad, newLoad);

// Replace getCurriculumReference
const funcStart = content.indexOf('function getCurriculumReference');
const funcEndStr = '\n  return refStr;\n}';
const funcEnd = content.indexOf(funcEndStr, funcStart) + funcEndStr.length;

const newFunc = `function getCurriculumReference(grade: string, unitNums: number[]): string {
  const gUnits = GRADE_UNITS[grade] || [];
  let refStr = \`CORE CURRICULUM REFERENCE FOR \${grade.toUpperCase()}:\\n\`;
  
  unitNums.forEach(un => {
    const matchedUnit = gUnits.find(u => u.number === un);
    const title = matchedUnit ? matchedUnit.title : \`Unit \${un}\`;
    const focalPoints = UNIT_FOCAL_POINTS[grade]?.[un] || [];
    
    refStr += \`- Unit \${un}: \${title}\\n\`;
    refStr += \`  * Key focal grammar points: \${focalPoints.join(", ")}\\n\`;
    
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
      refStr += \`  * Detailed Unit \${un} Vocabulary (Strictly use these \${words.length} terms): \${words.join(", ")}\\n\`;
    }
  });
  
  return refStr;
}`;

content = content.substring(0, funcStart) + newFunc + content.substring(funcEnd);

fs.writeFileSync('server.ts', content, 'utf8');
console.log("Patched server.ts with grade 6");
