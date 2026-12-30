const fs = require('fs');
let c = fs.readFileSync('src/components/ToolCard.tsx', 'utf8');

c = c.replace(
  /className=\{`group relative p-5 rounded-2xl border transition-all duration-300 cursor-pointer flex flex-col justify-between overflow-hidden backdrop-blur-sm hover:-translate-y-1 active:translate-y-0 active:scale-\[0\.98\] \$\{[\s\S]*?\}\`\}/,
  "className={`group relative p-5 rounded-2xl border transition-all duration-300 cursor-pointer flex flex-col justify-between overflow-hidden hover:-translate-y-1 active:translate-y-0 active:scale-[0.98] ${isActive ? 'border-[#7e56c9] bg-[#2A1A4A] shadow-[0_8px_30px_rgba(91,59,145,0.4)]' : 'border-[#5B3B91] bg-gradient-to-br from-[#21163D] to-[#2A1A4A] hover:border-[#7e56c9] hover:shadow-[0_8px_30px_rgba(91,59,145,0.25)]'}`}"
);

c = c.replace(
  /className=\{"ripple"\}\s*style=\{\{ left: r.x, top: r.y, backgroundColor: isActive \? 'rgba\(255, 255, 255, 0\.3\)' : 'rgba\(139, 92, 246, 0\.15\)' \}\}/,
  "className=\"ripple\"\n          style={{ left: r.x, top: r.y, backgroundColor: 'rgba(139, 92, 246, 0.3)' }}"
);

c = c.replace(
  /className=\{`absolute inset-0 transition-opacity duration-300 pointer-events-none \$\{isActive \? 'bg-transparent' : 'bg-gradient-to-br from-\[rgba\(139,92,246,0\.05\)\] to-transparent opacity-0 group-hover:opacity-100'\}\`\}/,
  "className={`absolute inset-0 transition-opacity duration-300 pointer-events-none ${isActive ? 'bg-transparent' : 'bg-gradient-to-br from-[rgba(139,92,246,0.15)] to-transparent opacity-0 group-hover:opacity-100'}`}"
);

c = c.replace(
  /className=\{`w-10 h-10 rounded-xl flex items-center justify-center transition-all duration-300 pointer-events-none group-hover:scale-110 group-hover:shadow-\[0_0_15px_rgba\(139,92,246,0\.2\)\] \$\{[\s\S]*?\}\`\}/,
  "className={`w-10 h-10 rounded-xl flex items-center justify-center transition-all duration-300 pointer-events-none group-hover:scale-110 group-hover:shadow-[0_0_15px_rgba(139,92,246,0.4)] ${isActive ? 'bg-[#5B3B91] border border-[#7e56c9] text-white' : 'bg-[#180F2E] border border-[#3D276A] text-[#A78BFA] group-hover:text-white group-hover:border-[#5B3B91]'}`}"
);

c = c.replace(
  /const getStatusColor = \(status: string\) => \{[\s\S]*?\};/,
  `const getStatusColor = (status: string) => {
    switch (status) {
      case 'A':
        return 'border-[#5B3B91] text-[#A78BFA] bg-[#2A1A4A]';
      case 'F':
        return 'border-[#265D46] text-[#39D98A] bg-[#163628]';
      default:
        return 'border-[#3D276A] text-[#BEB3D1] bg-[#180F2E]';
    }
  };`
);

c = c.replace(
  /className=\{`text-sm font-bold transition-colors \$\{[\s\S]*?\}\`\}/,
  "className={`text-sm font-bold transition-colors ${isActive ? 'text-white' : 'text-white group-hover:text-[#A78BFA]'}`}"
);

c = c.replace(
  /className=\{`text-xs line-clamp-2 leading-relaxed \$\{[\s\S]*?\}\`\}/,
  "className={`text-xs line-clamp-2 leading-relaxed ${isActive ? 'text-white/80' : 'text-[#D8D0E8]'}`}"
);

c = c.replace(
  /className=\{`relative z-10 mt-5 pt-4 border-t flex items-center justify-between text-xs pointer-events-none \$\{[\s\S]*?\}\`\}/,
  "className={`relative z-10 mt-5 pt-4 border-t flex items-center justify-between text-xs pointer-events-none ${isActive ? 'border-[#5B3B91] text-[#D8D0E8]' : 'border-[#3D276A] text-[#BEB3D1]'}`}"
);

c = c.replace(
  /className=\{`inline-flex items-center gap-1 font-bold transition-colors group-hover:translate-x-1 \$\{[\s\S]*?\}\`\}/,
  "className={`inline-flex items-center gap-1 font-bold transition-colors group-hover:translate-x-1 ${isActive ? 'text-white' : 'text-[#A78BFA] group-hover:text-white'}`}"
);

fs.writeFileSync('src/components/ToolCard.tsx', c);
