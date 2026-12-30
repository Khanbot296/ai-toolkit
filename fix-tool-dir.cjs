const fs = require('fs');
let c = fs.readFileSync('src/pages/ToolDirectoryPage.tsx', 'utf8');

c = c.replace(/text-\[var\(--color-ai-light-purple\)\]/g, "text-[var(--color-ai-dark-purple)]");

fs.writeFileSync('src/pages/ToolDirectoryPage.tsx', c);
