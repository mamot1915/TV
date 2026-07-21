import fs from 'fs';

const code = fs.readFileSync('./src/components/ProfilePage.tsx', 'utf8');

let state = 'NORMAL'; // NORMAL, SINGLE_QUOTE, DOUBLE_QUOTE, TEMPLATE_LITERAL, LINE_COMMENT, BLOCK_COMMENT
let stack = []; // Elements like { line, col, char }
let lineNum = 1;
let colNum = 0;

for (let i = 0; i < code.length; i++) {
  const char = code[i];
  const nextChar = code[i + 1] || '';
  
  if (char === '\n') {
    lineNum++;
    colNum = 0;
  } else {
    colNum++;
  }

  // Handle comments and strings state machine
  if (state === 'NORMAL') {
    if (char === '/' && nextChar === '/') {
      state = 'LINE_COMMENT';
      i++;
    } else if (char === '/' && nextChar === '*') {
      state = 'BLOCK_COMMENT';
      i++;
    } else if (char === "'") {
      state = 'SINGLE_QUOTE';
    } else if (char === '"') {
      state = 'DOUBLE_QUOTE';
    } else if (char === '`') {
      state = 'TEMPLATE_LITERAL';
    } else if (char === '{') {
      stack.push({ char, line: lineNum, col: colNum });
    } else if (char === '}') {
      if (stack.length === 0) {
        console.log(`EXTRA CLOSING BRACE '}' on line ${lineNum}, col ${colNum}`);
      } else {
        stack.pop();
      }
    }
  } else if (state === 'LINE_COMMENT') {
    if (char === '\n') {
      state = 'NORMAL';
    }
  } else if (state === 'BLOCK_COMMENT') {
    if (char === '*' && nextChar === '/') {
      state = 'NORMAL';
      i++;
    }
  } else if (state === 'SINGLE_QUOTE') {
    if (char === '\\') {
      i++; // skip next char
    } else if (char === "'") {
      state = 'NORMAL';
    }
  } else if (state === 'DOUBLE_QUOTE') {
    if (char === '\\') {
      i++; // skip next char
    } else if (char === '"') {
      state = 'NORMAL';
    }
  } else if (state === 'TEMPLATE_LITERAL') {
    if (char === '\\') {
      i++; // skip next
    } else if (char === '`') {
      state = 'NORMAL';
    } else if (char === '$' && nextChar === '{') {
      // template expression starts, which behaves like NORMAL curly braces inside
      stack.push({ char: '${', line: lineNum, col: colNum });
      i++;
      // We push and let it parse like NORMAL inside
      // Technically template literal contains normal blocks, so we temporarily switch state or we push it on stack
      // Let's treat it as entering normal state inside template
      // For simplicity, template literal is nested, but a simple stack can track it
    }
  }
}

console.log("Unmatched opening braces remaining in stack:", stack.length);
stack.forEach(item => {
  console.log(`Unmatched '${item.char}' opened on line ${item.line}, col ${item.col}`);
});
