import fs from 'fs';

const fileContent = fs.readFileSync('./src/components/ProfilePage.tsx', 'utf8');

let braceCount = 0;
let parenCount = 0;
let bracketCount = 0;

for (let i = 0; i < fileContent.length; i++) {
  const char = fileContent[i];
  if (char === '{') braceCount++;
  else if (char === '}') braceCount--;
  else if (char === '(') parenCount++;
  else if (char === ')') parenCount--;
  else if (char === '[') bracketCount++;
  else if (char === ']') bracketCount--;
}

console.log("Brace balance (should be 0):", braceCount);
console.log("Paren balance (should be 0):", parenCount);
console.log("Bracket balance (should be 0):", bracketCount);
