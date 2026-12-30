const fs = require('fs');
let c = fs.readFileSync('src/pages/DashboardPage.tsx', 'utf8');

c = c.replace(
  /className="ai-btn-secondary px-5 py-2 rounded-xl text-xs font-semibold"/g,
  "className=\"bg-[#3D276A] hover:bg-[#5B3B91] text-[#D8D0E8] hover:text-white px-5 py-2 rounded-xl text-xs font-semibold transition-colors\""
);

fs.writeFileSync('src/pages/DashboardPage.tsx', c);
