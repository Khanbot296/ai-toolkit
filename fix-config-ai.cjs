const fs = require('fs');
let c = fs.readFileSync('src/components/tools/ConfigurableAiTool.tsx', 'utf8');
c = c.replace(/\/\* Initialize \*\/default options from tool config /g, "/* Initialize default options from tool config */\n");
c = c.replace(/\/\* Build prompt using custom config logic or fallback \*\/let /g, "/* Build prompt using custom config logic or fallback */\nlet ");
c = c.replace(/\/\* Count words \*\//g, "/* Count words */\n");
fs.writeFileSync('src/components/tools/ConfigurableAiTool.tsx', c);
