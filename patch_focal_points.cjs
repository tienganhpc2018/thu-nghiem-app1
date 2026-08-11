const fs = require('fs');

const grade7FocalPoints = `  "Grade 7": {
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
  "Grade 8": {`;

function updateFile(filePath) {
  let content = fs.readFileSync(filePath, 'utf8');
  
  const startIndex = content.indexOf('"Grade 7": {');
  if (startIndex === -1) {
    console.error("Could not find Grade 7 in " + filePath);
    return;
  }
  
  // Find the end of Grade 7 object
  let bracketCount = 0;
  let endIndex = -1;
  for (let i = startIndex + '"Grade 7": '.length; i < content.length; i++) {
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
    console.error("Could not find end of Grade 7 in " + filePath);
    return;
  }

  // The Grade 8 definition starts at the comma
  const grade8Start = content.indexOf('"Grade 8": {', endIndex);

  if (grade8Start === -1) {
    console.error("Could not find Grade 8 start in " + filePath);
    return;
  }

  const before = content.substring(0, startIndex);
  const after = content.substring(grade8Start + '"Grade 8": {'.length);
  
  fs.writeFileSync(filePath, before + grade7FocalPoints + after, 'utf8');
  console.log("Updated " + filePath);
}

updateFile('src/App.tsx');
updateFile('server.ts');
