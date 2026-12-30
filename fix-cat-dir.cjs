const fs = require('fs');
let c = fs.readFileSync('src/pages/CategoriesDirectoryPage.tsx', 'utf8');

c = c.replace(/group-hover:text-\[var\(--color-ai-light-purple\)\]/g, "group-hover:text-[var(--color-ai-dark-purple)]");

fs.writeFileSync('src/pages/CategoriesDirectoryPage.tsx', c);
