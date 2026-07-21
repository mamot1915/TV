import fs from 'fs';

let content = fs.readFileSync('src/App.tsx', 'utf8');

// Remove stars
content = content.replace(/<Star className="[^"]*" \/>/g, '');

// Change background color
content = content.replace(/bg-\[#141414\]/g, 'bg-black');
content = content.replace(/bg-\[#0a0a0a\]/g, 'bg-black');
content = content.replace(/bg-\[#27272a\]/g, 'bg-[#111111]'); // if there are other dark mode cards, make them slightly lighter black if needed, or leave them.

// Change border radius of cards
// rounded-[20px] -> rounded-lg
// rounded-2xl -> rounded-lg
// rounded-xl -> rounded-md
// aspect-[2/3] rounded-xl -> aspect-[2/3] rounded-md
// aspect-[2/3] rounded-2xl -> aspect-[2/3] rounded-md
content = content.replace(/aspect-\[2\/3\] rounded-2xl/g, 'aspect-[2/3] rounded-md');
content = content.replace(/aspect-\[2\/3\] rounded-xl/g, 'aspect-[2/3] rounded-md');
content = content.replace(/aspect-\[4\/3\.2\] rounded-\[20px\]/g, 'aspect-[4/3.2] rounded-lg');

// SearchCard
content = content.replace(/aspect-\[2\/3\] rounded-xl/g, 'aspect-[2/3] rounded-md');

fs.writeFileSync('src/App.tsx', content, 'utf8');
console.log('done!');
