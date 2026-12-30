const fs = require('fs');
let c = fs.readFileSync('src/registry/categories/specializedMedia.ts', 'utf8');
c = c.replace(/\/\/ HONEST STATUS E: Per user instructions: \/\/ \"If the capability requires an external API and no reliable API\/provider is available\.\.\. SKIP THAT TOOL\. \/\/ Mark it clearly: SKIPPED — EXTERNAL API UNAVAILABLE\. Do not pretend it works\.\"/g, "");
fs.writeFileSync('src/registry/categories/specializedMedia.ts', c);
