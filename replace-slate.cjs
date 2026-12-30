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
      
      // Remove all "dark:" classes completely
      content = content.replace(/dark:[a-zA-Z0-9\-\/\[\]\(\)\.\#\_]+/g, '');
      
      // Fix specific slate colors to use our new CSS variables
      content = content.replace(/bg-slate-900/g, 'bg-[var(--color-ai-soft)]');
      content = content.replace(/bg-slate-950/g, 'bg-[var(--color-ai-soft)]');
      content = content.replace(/bg-slate-800\/50/g, 'bg-[var(--color-ai-lavender)]');
      content = content.replace(/bg-slate-800\/60/g, 'bg-[var(--color-ai-lavender)]');
      content = content.replace(/bg-slate-800\/40/g, 'bg-[var(--color-ai-lavender)]');
      content = content.replace(/bg-slate-800/g, 'bg-[var(--color-ai-soft)]');
      
      content = content.replace(/border-slate-700/g, 'border-[var(--color-ai-border)]');
      content = content.replace(/border-slate-800/g, 'border-[var(--color-ai-border)]');
      content = content.replace(/border-slate-600/g, 'border-[var(--color-ai-border)]');
      content = content.replace(/border-slate-200/g, 'border-[var(--color-ai-border)]');
      
      content = content.replace(/text-slate-900/g, 'text-[var(--color-ai-primary-text)]');
      content = content.replace(/text-slate-800/g, 'text-[var(--color-ai-primary-text)]');
      content = content.replace(/text-slate-700/g, 'text-[var(--color-ai-primary-text)]');
      content = content.replace(/text-slate-600/g, 'text-[var(--color-ai-muted-text)]');
      content = content.replace(/text-slate-500/g, 'text-[var(--color-ai-muted-text)]');
      content = content.replace(/text-slate-400/g, 'text-[var(--color-ai-muted-text)]');
      content = content.replace(/text-slate-300/g, 'text-[var(--color-ai-primary-text)]');
      content = content.replace(/text-slate-200/g, 'text-[var(--color-ai-primary-text)]');
      content = content.replace(/text-slate-100/g, 'text-[var(--color-ai-primary-text)]');
      content = content.replace(/text-slate-50/g, 'text-[var(--color-ai-primary-text)]');
      
      content = content.replace(/bg-slate-50/g, 'bg-[var(--color-ai-soft)]');
      content = content.replace(/bg-slate-100/g, 'bg-[var(--color-ai-lavender)]');
      content = content.replace(/bg-slate-200/g, 'bg-[var(--color-ai-border)]');
      
      content = content.replace(/hover:bg-white\/5/g, 'hover:bg-[var(--color-ai-lavender)]');
      content = content.replace(/bg-white\/5/g, 'bg-[var(--color-ai-lavender)]');
      
      // Fix overlapping spaces caused by removing dark:
      content = content.replace(/\s+/g, ' ');
      
      fs.writeFileSync(fullPath, content);
    }
  }
}

replaceInDir(path.join(__dirname, 'src'));
console.log('Replaced slate colors');
