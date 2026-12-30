const fs = require('fs');
let c = fs.readFileSync('src/pages/HomePage.tsx', 'utf8');

c = c.replace(/group-hover:text-\[var\(--color-ai-light-purple\)\]/g, "group-hover:text-[var(--color-ai-dark-purple)]");

fs.writeFileSync('src/pages/HomePage.tsx', c);
