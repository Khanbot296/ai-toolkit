const fs = require('fs');
let c = fs.readFileSync('src/components/ToolExecutor.tsx', 'utf8');

c = c.replace(
  /className="w-6 h-6 text-\[var\(--color-ai-primary-text\)\]"/g,
  'className="w-6 h-6 text-[var(--color-ai-dark-purple)]"'
);
c = c.replace(
  /w-12 h-12 rounded-xl bg-\[var\(--color-ai-deep\)\] border border-\[rgba\(139,92,246,0\.2\)\] text-\[var\(--color-ai-light-purple\)\]/g,
  'w-12 h-12 rounded-xl bg-[var(--color-ai-lavender)] border border-[rgba(139,92,246,0.2)] text-[var(--color-ai-dark-purple)]'
);

fs.writeFileSync('src/components/ToolExecutor.tsx', c);
