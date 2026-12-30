const fs = require('fs');
let c = fs.readFileSync('src/pages/AdminDashboardPage.tsx', 'utf8');
c = c.replace(/\/\/ Check initial auth status /g, "/* Check initial auth status */\n");
c = c.replace(/\/\/ Stats Grid /g, "/* Stats Grid */\n");
c = c.replace(/\/\/ Security Status /g, "/* Security Status */\n");
fs.writeFileSync('src/pages/AdminDashboardPage.tsx', c);
