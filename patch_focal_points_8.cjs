const fs = require('fs');

const grade8FocalPoints = `  "Grade 8": {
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
  },`;

function updateFile(filePath) {
  let content = fs.readFileSync(filePath, 'utf8');
  
  const startIndex = content.indexOf('"Grade 8": {');
  if (startIndex === -1) {
    console.error("Could not find Grade 8 in " + filePath);
    return;
  }
  
  // Find the end of Grade 8 object
  let bracketCount = 0;
  let endIndex = -1;
  for (let i = startIndex + '"Grade 8": '.length; i < content.length; i++) {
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
    console.error("Could not find end of Grade 8 in " + filePath);
    return;
  }

  // Find where Grade 9 starts
  const grade9Start = content.indexOf('"Grade 9": {', endIndex);

  if (grade9Start === -1) {
    console.error("Could not find Grade 9 start in " + filePath);
    return;
  }

  const before = content.substring(0, startIndex);
  const after = content.substring(grade9Start);
  
  fs.writeFileSync(filePath, before + grade8FocalPoints + "\n  " + after, 'utf8');
  console.log("Updated " + filePath);
}

updateFile('src/App.tsx');
updateFile('server.ts');
