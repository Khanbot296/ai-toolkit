const fs = require('fs');
let c = fs.readFileSync('src/pages/AdminDashboardPage.tsx', 'utf8');

c = c.replace(
  /className="w-full text-sm px-4 py-3 pr-12 rounded-xl border border-\[var\(--color-ai-border\)\] bg-\[var\(--color-ai-soft\)\] focus:outline-hidden focus:ring-2 focus:ring-\[var\(--color-ai-purple\)\] text-\[var\(--color-ai-primary-text\)\] placeholder:text-\[var\(--color-ai-muted-text\)\] :text-\[var\(--color-ai-muted-text\)\]"/g,
  'className="w-full text-sm px-4 py-3 pr-12 rounded-xl border border-[var(--color-ai-border)] bg-white focus:outline-hidden focus:ring-2 focus:ring-[var(--color-ai-purple)] text-slate-900 placeholder:text-slate-400 selection:bg-purple-200 selection:text-slate-900"'
);

fs.writeFileSync('src/pages/AdminDashboardPage.tsx', c);
