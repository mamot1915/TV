import fs from 'fs';

let content = fs.readFileSync('src/App.tsx', 'utf8');

content = content.replace(/bg-black\/60 px-1\.5 py-0\.5 rounded-\[4px\] backdrop-blur-md">\s*<span className="text-white">/g, 'bg-[#ffb800] px-1.5 py-0.5 rounded-[4px] backdrop-blur-md">\n                    <span className="text-black font-bold">');

content = content.replace(/gap-0\.5 bg-[#ffb800] px-1\.5/g, 'bg-[#ffb800] px-1.5'); // just in case

// We also need to add Mic to all cards
// Let's add dubbed to Card component first:
content = content.replace(/<div className="bg-black\/60 px-1\.5 py-0\.5 rounded-\[4px\] backdrop-blur-md text-gray-300">\s*\{item\.year \|\| '2023'\}\s*<\/div>\s*<\/div>\s*<\/div>/g, 
`<div className="bg-black/60 px-1.5 py-0.5 rounded-[4px] backdrop-blur-md text-gray-300">\n             {item.year || '2023'}\n           </div>\n        </div>\n        {item.dubbed && (\n          <div className="absolute bottom-1.5 right-1.5 bg-[#10b981] text-white p-1 rounded-full shadow-lg z-10">\n            <Mic className="w-3 h-3" />\n          </div>\n        )}\n      </div>`);

// SearchCard:
content = content.replace(/<div className="bg-black\/60 px-1\.5 py-0\.5 rounded-\[4px\] backdrop-blur-md text-gray-300 ml-auto">\s*\{item\.year\}\s*<\/div>\s*\}\s*<\/div>\s*\{\/\* Dubbed Badge \*\/\}\s*\{item\.dubbed && \(\s*<div className="absolute bottom-1\.5 right-1\.5 bg-\[#10b981\] text-white p-1 rounded-full shadow-lg">\s*<Mic className="w-3 h-3" \/>\s*<\/div>\s*\)\}\s*<\/div>/g, 
`<div className="bg-black/60 px-1.5 py-0.5 rounded-[4px] backdrop-blur-md text-gray-300 ml-auto">\n               {item.year}\n             </div>\n           )}\n        </div>\n        {item.dubbed && (\n          <div className="absolute bottom-1.5 right-1.5 bg-[#10b981] text-white p-1 rounded-full shadow-lg z-10">\n            <Mic className="w-3 h-3" />\n          </div>\n        )}\n      </div>`);

// Other places where movie.rating or item.rating is shown and might have dubbed... Wait, we can just replace the bottom div for aspect-[2/3] rounded-md
// It renders: 
// <div className="bg-black/60 px-1.5 py-0.5 rounded-[4px] backdrop-blur-md text-gray-300">
//   {movie.year || '2026'}
// </div>
// </div>
// </div>
content = content.replace(/<div className="bg-black\/60 px-1\.5 py-0\.5 rounded-\[4px\] backdrop-blur-md text-gray-300">\s*\{(item|movie)\.year \|\| '2026'\}\s*<\/div>\s*<\/div>\s*<\/div>/g, 
`<div className="bg-black/60 px-1.5 py-0.5 rounded-[4px] backdrop-blur-md text-gray-300">\n                      {$1.year || '2026'}\n                    </div>\n                  </div>\n                  {$1.dubbed && (\n                    <div className="absolute bottom-1.5 right-1.5 bg-[#10b981] text-white p-1 rounded-full shadow-lg z-10">\n                      <Mic className="w-3 h-3" />\n                    </div>\n                  )}\n                </div>`);

// Reduce rounded 
content = content.replace(/rounded-md/g, 'rounded-[4px]');
content = content.replace(/rounded-lg/g, 'rounded-[6px]');

fs.writeFileSync('src/App.tsx', content, 'utf8');
console.log('done!');
