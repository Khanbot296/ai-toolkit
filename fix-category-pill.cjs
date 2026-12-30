const fs = require('fs');
let c = fs.readFileSync('src/pages/ToolDirectoryPage.tsx', 'utf8');

c = c.replace(
  /'bg-\[var\(--color-ai-purple\)\] text-\[var\(--color-ai-primary-text\)\] shadow-\[0_0_15px_rgba\(139,92,246,0\.4\)\] border border-transparent'/g,
  "'bg-[var(--color-ai-purple)] text-white shadow-[0_0_15px_rgba(139,92,246,0.4)] border border-transparent'"
);

fs.writeFileSync('src/pages/ToolDirectoryPage.tsx', c);
