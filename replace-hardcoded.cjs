const fs = require('fs');
const path = require('path');

function replaceInDir(dir) {
  const files = fs.readdirSync(dir);
  for (const file of files) {
    const fullPath = path.join(dir, file);
    if (fs.statSync(fullPath).isDirectory()) {
      replaceInDir(fullPath);
    } else if (fullPath.endsWith('.tsx') || fullPath.endsWith('.ts')) {
      let content = fs.readFileSync(fullPath, 'utf8');
      
      // Replace hardcoded dark glass backgrounds
      content = content.replace(/bg-\[rgba\(17,17,26,[^\]]+\)\]/g, 'bg-[rgba(255,255,255,0.7)]');
      
      // Replace some generic slate text colors that might be too dark or too light
      content = content.replace(/text-slate-400/g, 'text-slate-500');
      
      // Change drop-shadows that might be too dark
      content = content.replace(/shadow-\[0_4px_30px_rgba\(0,0,0,0\.5\)\]/g, 'shadow-[0_4px_30px_rgba(167,139,250,0.15)]');
      
      fs.writeFileSync(fullPath, content);
    }
  }
}

replaceInDir(path.join(__dirname, 'src'));
console.log('Replaced hardcoded colors');
