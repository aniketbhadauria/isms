const fs = require('fs');
const path = require('path');

function getAllFiles(dirPath, arrayOfFiles) {
  let currentFiles = fs.readdirSync(dirPath);

  arrayOfFiles = arrayOfFiles || [];

  currentFiles.forEach(function (file) {
    if (fs.statSync(dirPath + "/" + file).isDirectory()) {
      arrayOfFiles = getAllFiles(dirPath + "/" + file, arrayOfFiles);
    } else {
      if (file.endsWith('.tsx') || file.endsWith('.jsx')) {
        arrayOfFiles.push(path.join(dirPath, "/", file));
      }
    }
  });

  return arrayOfFiles;
}

const files = getAllFiles('./src');

files.forEach(file => {
  let content = fs.readFileSync(file, 'utf8');

  // Backgrounds and colors
  content = content.replace(/bg-\[#05070F\]/g, 'bg-slate-50');
  content = content.replace(/bg-\[#0a0f20\]\/60/g, 'bg-white');
  content = content.replace(/bg-\[#0a0f20\]\/40/g, 'bg-white');
  content = content.replace(/bg-\[var\(--color-dark-card\)\]/g, 'bg-white');
  content = content.replace(/bg-\[#0a0f20\]/g, 'bg-white');

  // Borders
  content = content.replace(/border-white\/10/g, 'border-slate-200');
  content = content.replace(/border-white\/20/g, 'border-slate-300');
  content = content.replace(/border-white\/5/g, 'border-slate-100');
  content = content.replace(/border-white\/\[0\.06\]/g, 'border-slate-200');
  content = content.replace(/border-white\/\[0\.05\]/g, 'border-slate-100');
  content = content.replace(/border-white\/\[0\.10\]/g, 'border-slate-200');

  // Translucent Backgrounds
  content = content.replace(/bg-white\/\[0\.02\]/g, 'bg-slate-50');
  content = content.replace(/bg-white\/\[0\.03\]/g, 'bg-slate-50');
  content = content.replace(/bg-white\/\[0\.04\]/g, 'bg-slate-50');
  content = content.replace(/bg-white\/\[0\.05\]/g, 'bg-slate-50');
  content = content.replace(/bg-white\/\[0\.06\]/g, 'bg-slate-100');
  content = content.replace(/bg-white\/\[0\.07\]/g, 'bg-slate-100');
  content = content.replace(/bg-white\/5/g, 'bg-slate-50');
  content = content.replace(/bg-white\/10/g, 'bg-slate-100');
  content = content.replace(/hover:bg-white\/10/g, 'hover:bg-slate-200');
  content = content.replace(/hover:bg-white\/\[0\.04\]/g, 'hover:bg-slate-100');
  content = content.replace(/hover:bg-white\/\[0\.05\]/g, 'hover:bg-slate-100');
  content = content.replace(/hover:bg-white\/\[0\.06\]/g, 'hover:bg-slate-100');

  // Text Colors
  content = content.replace(/text-white\/90/g, 'text-slate-800');
  content = content.replace(/text-white\/85/g, 'text-slate-700');
  content = content.replace(/text-white\/80/g, 'text-slate-700');
  content = content.replace(/text-white\/75/g, 'text-slate-600');
  content = content.replace(/text-white\/70/g, 'text-slate-600');
  content = content.replace(/text-white\/60/g, 'text-slate-500');
  content = content.replace(/text-white\/50/g, 'text-slate-500');
  content = content.replace(/text-white\/40/g, 'text-slate-500');
  content = content.replace(/text-white\/35/g, 'text-slate-400');
  content = content.replace(/text-white\/30/g, 'text-slate-400');
  content = content.replace(/text-white\/25/g, 'text-slate-400');
  content = content.replace(/text-white\/20/g, 'text-slate-400');
  content = content.replace(/text-white\/15/g, 'text-slate-300');
  content = content.replace(/text-white\/10/g, 'text-slate-300');

  // Specific text-white replacements (careful not to replace button text)
  content = content.replace(/text-white(?!\/)/g, 'text-slate-900');

  // Fix button text colors and badge texts
  content = content.replace(/bg-blue-600 text-slate-900/g, 'bg-blue-600 text-white');
  content = content.replace(/bg-blue-500 text-slate-900/g, 'bg-blue-500 text-white');
  content = content.replace(/bg-amber-500 text-slate-900/g, 'bg-amber-500 text-white');
  content = content.replace(/text-slate-900 font-black text-xl leading-none/g, 'text-slate-900 font-black text-xl leading-none');
  content = content.replace(/p-4 text-slate-900/g, 'p-4 text-white'); // gradient cards

  // Tooltip & Recharts
  content = content.replace(/contentStyle=\{\{ background: "#0a0f20", border: "1px solid rgba\(255,255,255,0.1\)"/g, 'contentStyle={{ background: "#ffffff", border: "1px solid rgba(0,0,0,0.1)"');
  content = content.replace(/contentStyle=\{\{ backgroundColor: "rgba\(10, 15, 32, 0.9\)", borderColor: "rgba\(255,255,255,0.1\)" \}\}/g, 'contentStyle={{ backgroundColor: "rgba(255, 255, 255, 0.9)", borderColor: "rgba(0,0,0,0.1)" }}');
  content = content.replace(/itemStyle=\{\{ color: "#fff" \}\}/g, 'itemStyle={{ color: "#000" }}');
  content = content.replace(/stroke="rgba\(255,255,255,0.05\)"/g, 'stroke="rgba(0,0,0,0.05)"');
  content = content.replace(/stroke="rgba\(255,255,255,0.06\)"/g, 'stroke="rgba(0,0,0,0.06)"');

  // Inline styling replacements (deep navy glass card)
  content = content.replace(/linear-gradient\(160deg,\s*rgba\(8,15,35,0\.9[0-9]\)\s*0%,\s*rgba\(4,8,20,0\.9[0-9]\)\s*100%\)/g, 'linear-gradient(160deg, rgba(255,255,255,1) 0%, rgba(248,250,252,1) 100%)');
  content = content.replace(/rgba\(255,255,255,0\.20\)/g, 'rgba(0,0,0,0.1)');
  content = content.replace(/0 8px 40px rgba\(0,0,0,0\.45\), inset 0 0\.5px 0 rgba\(255,255,255,0\.07\)/g, '0 8px 30px rgba(0,0,0,0.05), inset 0 0.5px 0 rgba(255,255,255,0.5)');
  content = content.replace(/rgba\(8,15,35,0\.85\)/g, 'rgba(255,255,255,1)');
  content = content.replace(/rgba\(255,255,255,0\.0[0-9]\)/g, 'rgba(0,0,0,0.03)');
  content = content.replace(/rgba\(255,255,255,0\.1[0-9]\)/g, 'rgba(0,0,0,0.08)');

  // More specific text fixes
  content = content.replace(/text-slate-900 font-bold mb-1.5/g, 'text-slate-900 font-bold mb-1.5');
  content = content.replace(/text-slate-900 font-medium/g, 'text-slate-900 font-medium');

  fs.writeFileSync(file, content);
});
