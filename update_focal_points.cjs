const fs = require('fs');

const grade9FocalPoints = `  "Grade 9": {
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
  }`;

function updateFile(filePath) {
  let content = fs.readFileSync(filePath, 'utf8');
  
  const startIndex = content.indexOf('"Grade 9": {');
  if (startIndex === -1) {
    console.error("Could not find Grade 9 in " + filePath);
    return;
  }
  
  // Find the end of Grade 9 object
  let bracketCount = 0;
  let endIndex = -1;
  for (let i = startIndex + '"Grade 9": '.length; i < content.length; i++) {
    if (content[i] === '{') bracketCount++;
    if (content[i] === '}') {
      bracketCount--;
      if (bracketCount === 0) {
        endIndex = i + 1;
        break;
      }
    }
  }

  if (endIndex === -1) {
    console.error("Could not find end of Grade 9 in " + filePath);
    return;
  }

  const before = content.substring(0, startIndex);
  const after = content.substring(endIndex);
  
  fs.writeFileSync(filePath, before + grade9FocalPoints + after, 'utf8');
  console.log("Updated " + filePath);
}

updateFile('src/App.tsx');
updateFile('server.ts');
