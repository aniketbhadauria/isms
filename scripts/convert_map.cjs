/* eslint-env node */
const fs = require('fs');

const file = 'src/components/shared/MalaysiaMap.tsx';

let content;
try {
  content = fs.readFileSync(file, 'utf8');
} catch (error) {
  console.error(`Failed to read file ${file}:`, error.message);
  process.exit(1);
}

content = content.replace(/bg-\[#1e293b\]/g, 'bg-white');
content = content.replace(/border-white\/10/g, 'border-slate-200');
content = content.replace(/text-white(?!\/)/g, 'text-slate-900');
content = content.replace(/text-slate-400/g, 'text-slate-500');

try {
  fs.copyFileSync(file, file + '.bak');
  fs.writeFileSync(file, content);
  console.log('MalaysiaMap conversion completed.');
} catch (error) {
  console.error(`Failed to write file ${file}:`, error.message);
}
