const fs = require('fs');
let c = fs.readFileSync('src/components/tools/MultimodalVision.tsx', 'utf8');
c = c.replace(/\/\/ 10MB export function MultimodalVision/g, "/* 10MB */\nexport function MultimodalVision");
fs.writeFileSync('src/components/tools/MultimodalVision.tsx', c);
