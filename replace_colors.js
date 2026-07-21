const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, 'src', 'App.tsx');
let content = fs.readFileSync(filePath, 'utf8');

content = content.replace(/#3b82f6/g, '#10b981');
content = content.replace(/#2563eb/g, '#059669');

fs.writeFileSync(filePath, content, 'utf8');
console.log('Colors reverted successfully.');
