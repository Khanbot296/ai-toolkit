const fs = require('fs');
let c = fs.readFileSync('src/pages/ToolDetailsPage.tsx', 'utf8');

c = c.replace(
  /className="flex items-start gap-4 p-5 rounded-2xl glass-panel hover:-translate-y-1 hover:border-\[var\(--color-ai-purple\)\] hover:shadow-\[0_0_20px_rgba\(139,92,246,0\.15\)\] transition-all duration-300 group overflow-hidden relative"/g,
  "className=\"flex items-start gap-4 p-5 rounded-2xl border border-[#5B3B91] bg-gradient-to-br from-[#21163D] to-[#2A1A4A] hover:-translate-y-1 hover:border-[#7e56c9] hover:shadow-[0_8px_30px_rgba(91,59,145,0.25)] transition-all duration-300 group overflow-hidden relative\""
);

c = c.replace(
  /className="absolute inset-0 bg-gradient-to-br from-\[rgba\(139,92,246,0\.05\)\] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"/g,
  "className=\"absolute inset-0 bg-gradient-to-br from-[rgba(139,92,246,0.15)] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none\""
);

c = c.replace(
  /className="relative z-10 w-10 h-10 rounded-xl bg-\[var\(--color-ai-deep\)\] border border-\[rgba\(139,92,246,0\.2\)\] flex items-center justify-center shrink-0 group-hover:shadow-\[0_0_15px_rgba\(139,92,246,0\.3\)\] transition-all duration-300"/g,
  "className=\"relative z-10 w-10 h-10 rounded-xl bg-[#180F2E] border border-[#3D276A] flex items-center justify-center shrink-0 group-hover:border-[#5B3B91] group-hover:shadow-[0_0_15px_rgba(139,92,246,0.4)] transition-all duration-300\""
);

c = c.replace(
  /className="font-bold text-\[var\(--color-ai-muted-text\)\] group-hover:text-\[var\(--color-ai-dark-purple\)\] transition-colors"/g,
  "className=\"font-bold text-[#A78BFA] group-hover:text-white transition-colors\""
);

c = c.replace(
  /className="font-semibold text-\[var\(--color-ai-primary-text\)\] group-hover:text-\[var\(--color-ai-dark-purple\)\] transition-colors"/g,
  "className=\"font-semibold text-white group-hover:text-[#A78BFA] transition-colors\""
);

c = c.replace(
  /className="text-xs text-\[var\(--color-ai-muted-text\)\] mt-1\.5 line-clamp-2 leading-relaxed"/g,
  "className=\"text-xs text-[#D8D0E8] mt-1.5 line-clamp-2 leading-relaxed\""
);

fs.writeFileSync('src/pages/ToolDetailsPage.tsx', c);
