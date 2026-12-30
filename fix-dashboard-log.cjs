const fs = require('fs');
let c = fs.readFileSync('src/pages/DashboardPage.tsx', 'utf8');

c = c.replace(
  /className="p-4 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-\[rgba\(139,92,246,0\.03\)\] transition-colors"/g,
  "className=\"p-4 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-[#21163D] hover:bg-[#2A1A4A] border-b border-[#3D276A] transition-colors group\""
);

c = c.replace(
  /className="text-sm font-semibold text-\[var\(--color-ai-primary-text\)\]"/g,
  "className=\"text-sm font-semibold text-white group-hover:text-[#A78BFA] transition-colors\""
);

c = c.replace(
  /className="text-xs text-\[var\(--color-ai-muted-text\)\]"/g,
  "className=\"text-xs text-[#BEB3D1]\""
);

c = c.replace(
  /divide-y divide-\[rgba\(139,92,246,0\.1\)\]/g,
  "divide-y divide-[#3D276A]"
);

c = c.replace(
  /className="flex items-center justify-between p-6 border-b border-\[rgba\(139,92,246,0\.1\)\]"/g,
  "className=\"flex items-center justify-between p-6 border-b border-[#5B3B91] bg-[#180F2E]\""
);

c = c.replace(
  /className="font-semibold text-\[var\(--color-ai-primary-text\)\]"/g,
  "className=\"font-semibold text-[#A78BFA]\""
);

fs.writeFileSync('src/pages/DashboardPage.tsx', c);
