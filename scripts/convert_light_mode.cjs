const fs = require('fs');

const files = ['src/pages/minister/MinisterDashboard.tsx', 'src/pages/minister/MinisterFinancial.tsx'];

files.forEach(file => {
  let content = fs.readFileSync(file, 'utf8');

  // Backgrounds
  content = content.replace(/bg-\[\#05070F\]/g, 'bg-slate-50');
  content = content.replace(/bg-\[\#0a0f20\]\/60/g, 'bg-white');
  content = content.replace(/bg-\[\#0a0f20\]\/40/g, 'bg-white');
  content = content.replace(/bg-\[var\(--color-dark-card\)\]/g, 'bg-white');

  // Borders
  content = content.replace(/border-white\/10/g, 'border-slate-200');
  content = content.replace(/border-white\/20/g, 'border-slate-300');
  content = content.replace(/border-white\/5/g, 'border-slate-100');
  content = content.replace(/border-white\/\[0\.06\]/g, 'border-slate-200');

  // Translucent Backgrounds
  content = content.replace(/bg-white\/\[0\.02\]/g, 'bg-slate-50');
  content = content.replace(/bg-white\/\[0\.04\]/g, 'bg-slate-50');
  content = content.replace(/bg-white\/5/g, 'bg-slate-100');
  content = content.replace(/bg-white\/10/g, 'bg-slate-100');
  content = content.replace(/hover:bg-white\/10/g, 'hover:bg-slate-200');
  content = content.replace(/hover:bg-white\/\[0\.04\]/g, 'hover:bg-slate-100');

  // Text Colors
  content = content.replace(/text-white\/90/g, 'text-slate-800');
  content = content.replace(/text-white\/80/g, 'text-slate-700');
  content = content.replace(/text-white\/70/g, 'text-slate-600');
  content = content.replace(/text-white\/60/g, 'text-slate-500');
  content = content.replace(/text-white\/50/g, 'text-slate-500');
  content = content.replace(/text-white\/40/g, 'text-slate-500');
  content = content.replace(/text-white\/30/g, 'text-slate-400');
  content = content.replace(/text-white\/20/g, 'text-slate-400');
  
  // Specific text-white replacements (careful not to replace button text)
  content = content.replace(/text-white(?![\/])/g, 'text-slate-900');
  
  // Fix button text colors and badge texts
  content = content.replace(/bg-blue-600 text-slate-900/g, 'bg-blue-600 text-white');
  content = content.replace(/bg-amber-500 text-slate-900/g, 'bg-amber-500 text-white');
  content = content.replace(/text-slate-900 font-black text-xl leading-none/g, 'text-slate-900 font-black text-xl leading-none');
  content = content.replace(/p-4 text-slate-900/g, 'p-4 text-white'); // gradient cards
  
  // Tooltip
  content = content.replace(/contentStyle=\{\{ backgroundColor: "rgba\(10, 15, 32, 0.9\)", borderColor: "rgba\(255,255,255,0.1\)" \}\}/g, 'contentStyle={{ backgroundColor: "rgba(255, 255, 255, 0.9)", borderColor: "rgba(0,0,0,0.1)" }}');
  content = content.replace(/itemStyle=\{\{ color: "#fff" \}\}/g, 'itemStyle={{ color: "#000" }}');
  
  // Recharts Grid
  content = content.replace(/stroke="rgba\(255,255,255,0.05\)"/g, 'stroke="rgba(0,0,0,0.05)"');

  fs.writeFileSync(file, content);
});
console.log('Conversion completed.');
