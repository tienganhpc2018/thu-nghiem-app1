const fs = require('fs');

const grade6FocalPoints = `  "Grade 6": {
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
  },`;

function updateFile(filePath) {
  let content = fs.readFileSync(filePath, 'utf8');
  
  const startIndex = content.indexOf('"Grade 6": {');
  if (startIndex === -1) {
    console.error("Could not find Grade 6 in " + filePath);
    return;
  }
  
  // Find the end of Grade 6 object
  let bracketCount = 0;
  let endIndex = -1;
  for (let i = startIndex + '"Grade 6": '.length; i < content.length; i++) {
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
    console.error("Could not find end of Grade 6 in " + filePath);
    return;
  }

  // Find where Grade 7 starts
  const grade7Start = content.indexOf('"Grade 7": {', endIndex);

  if (grade7Start === -1) {
    console.error("Could not find Grade 7 start in " + filePath);
    return;
  }

  const before = content.substring(0, startIndex);
  const after = content.substring(grade7Start);
  
  fs.writeFileSync(filePath, before + grade6FocalPoints + "\n  " + after, 'utf8');
  console.log("Updated " + filePath);
}

updateFile('src/App.tsx');
updateFile('server.ts');
