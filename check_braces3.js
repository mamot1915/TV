import fs from 'fs';

const code = fs.readFileSync('./src/components/ProfilePage.tsx', 'utf8');

let states = ['NORMAL']; // stack of states
let braces = []; // stack of unmatched curly braces: [{ line, col, type }]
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

  const currentState = states[states.length - 1];

  if (currentState === 'NORMAL') {
    if (char === '/' && nextChar === '/') {
      states.push('LINE_COMMENT');
      i++;
    } else if (char === '/' && nextChar === '*') {
      states.push('BLOCK_COMMENT');
      i++;
    } else if (char === "'") {
      states.push('SINGLE_QUOTE');
    } else if (char === '"') {
      states.push('DOUBLE_QUOTE');
    } else if (char === '`') {
      states.push('TEMPLATE_LITERAL');
    } else if (char === '{') {
      braces.push({ line: lineNum, col: colNum, type: 'code' });
    } else if (char === '}') {
      if (braces.length === 0) {
        console.log(`EXTRA CLOSING '}' on line ${lineNum}, col ${colNum}`);
      } else {
        const top = braces.pop();
        if (top.type === 'template_expr') {
          // We were inside a template literal expression, so we popped and must exit back to template literal state
          states.pop(); // pop NORMAL
        }
      }
    }
  } else if (currentState === 'LINE_COMMENT') {
    if (char === '\n') {
      states.pop();
    }
  } else if (currentState === 'BLOCK_COMMENT') {
    if (char === '*' && nextChar === '/') {
      states.pop();
      i++;
    }
  } else if (currentState === 'SINGLE_QUOTE') {
    if (char === '\\') {
      i++;
    } else if (char === "'") {
      states.pop();
    }
  } else if (currentState === 'DOUBLE_QUOTE') {
    if (char === '\\') {
      i++;
    } else if (char === '"') {
      states.pop();
    }
  } else if (currentState === 'TEMPLATE_LITERAL') {
    if (char === '\\') {
      i++;
    } else if (char === '`') {
      states.pop();
    } else if (char === '$' && nextChar === '{') {
      braces.push({ line: lineNum, col: colNum, type: 'template_expr' });
      states.push('NORMAL');
      i++;
    }
  }
}

console.log("Unmatched braces in stack:", braces.length);
braces.forEach((item, index) => {
  console.log(`${index + 1}: Unmatched '${item.type}' '{' on line ${item.line}, col ${item.col}`);
});
