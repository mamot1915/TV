import fs from 'fs';

let content = fs.readFileSync('src/App.tsx', 'utf8');

// Also update aspect-square cards
content = content.replace(/aspect-square rounded-2xl/g, 'aspect-square rounded-md');
content = content.replace(/aspect-square rounded-xl/g, 'aspect-square rounded-md');

// Check for any other aspect-[2/3] we missed that might be rounded-2xl or rounded-xl
content = content.replace(/aspect-\[2\/3\] rounded-2xl/g, 'aspect-[2/3] rounded-md');
content = content.replace(/aspect-\[2\/3\] rounded-xl/g, 'aspect-[2/3] rounded-md');

fs.writeFileSync('src/App.tsx', content, 'utf8');
console.log('done!');
