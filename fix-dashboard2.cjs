const fs = require('fs');
let c = fs.readFileSync('src/pages/AdminDashboardPage.tsx', 'utf8');
c = c.replace(/\/\*(.*?)\*\/\s*(<|\{)/g, "/*$1*/\n$2");
fs.writeFileSync('src/pages/AdminDashboardPage.tsx', c);
