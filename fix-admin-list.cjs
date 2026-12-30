const fs = require('fs');
let c = fs.readFileSync('src/components/admin/AdminToolsManagement.tsx', 'utf8');

c = c.replace(
  /className="hover:bg-\[var\(--color-ai-lavender\)\] transition-colors"/g,
  "className=\"bg-[#21163D] hover:bg-[#2A1A4A] border-b border-[#3D276A] transition-colors group\""
);

c = c.replace(
  /className="font-medium text-\[var\(--color-ai-primary-text\)\]"/g,
  "className=\"font-medium text-white group-hover:text-[#A78BFA] transition-colors\""
);

c = c.replace(
  /className="text-xs text-\[var\(--color-ai-muted-text\)\] mt-1"/g,
  "className=\"text-xs text-[#BEB3D1] mt-1\""
);

c = c.replace(
  /<td className="px-6 py-4 text-\[var\(--color-ai-primary-text\)\]">\{tool\.category\}<\/td>/g,
  "<td className=\"px-6 py-4 text-[#D8D0E8]\">{tool.category}</td>"
);

c = c.replace(
  /bg-\[var\(--color-ai-lavender\)\] border-b border-\[rgba\(139,92,246,0\.1\)\] text-\[var\(--color-ai-primary-text\)\]/g,
  "bg-[#180F2E] border-b border-[#5B3B91] text-[#A78BFA]"
);

c = c.replace(
  /divide-y divide-\[rgba\(139,92,246,0\.05\)\]/g,
  ""
);

fs.writeFileSync('src/components/admin/AdminToolsManagement.tsx', c);
