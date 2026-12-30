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
      
      // Specifically replace instances of text-white that are used for headings or general text
      // We will avoid replacing it inside buttons if they are explicitly ai-btn-primary, but wait, 
      // most ai-btn-primary don't have text-white because it's defined in CSS.
      // Let's replace text-white with text-[var(--color-ai-primary-text)] everywhere
      
      content = content.replace(/text-white/g, 'text-[var(--color-ai-primary-text)]');
      
      fs.writeFileSync(fullPath, content);
    }
  }
}

replaceInDir(path.join(__dirname, 'src'));
console.log('Replaced text-white');
