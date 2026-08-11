const fs = require('fs');

let content = fs.readFileSync('server.ts', 'utf8');

const importFs = `import fs from "fs";
import path from "path";

let grade9Vocab: Record<string, string[]> = {};
try {
  const vocabPath = path.join(process.cwd(), "src/data/grade9_vocab.json");
  grade9Vocab = JSON.parse(fs.readFileSync(vocabPath, "utf-8"));
} catch (err) {
  console.error("Failed to load grade9_vocab.json", err);
}

`;

// First inject the imports at the top
// Find the last import
const importEndIdx = content.lastIndexOf('import ');
let nextNewline = content.indexOf('\n', importEndIdx);
if (nextNewline === -1) nextNewline = importEndIdx;

content = content.substring(0, nextNewline + 1) + '\n' + importFs + content.substring(nextNewline + 1);

// Now replace getCurriculumReference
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
    
    if (grade === "Grade 9" && grade9Vocab[un.toString()]) {
      const words = grade9Vocab[un.toString()];
      refStr += \`  * Detailed Unit \${un} Vocabulary (Strictly use these \${words.length} terms): \${words.join(", ")}\\n\`;
    }
  });
  
  return refStr;
}`;

content = content.substring(0, funcStart) + newFunc + content.substring(funcEnd);

fs.writeFileSync('server.ts', content, 'utf8');
console.log("Patched server.ts");
