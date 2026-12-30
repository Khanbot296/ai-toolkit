const fs = require('fs');
let c = fs.readFileSync('src/pages/AdminDashboardPage.tsx', 'utf8');

c = c.replace(/hover:text-\[var\(--color-ai-light-purple\)\] focus:text-\[var\(--color-ai-light-purple\)\]/g, "hover:text-[var(--color-ai-dark-purple)] focus:text-[var(--color-ai-dark-purple)]");

fs.writeFileSync('src/pages/AdminDashboardPage.tsx', c);
