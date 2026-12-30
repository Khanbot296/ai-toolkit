const fs = require('fs');
let c = fs.readFileSync('src/services/storageService.ts', 'utf8');
c = c.replace(/\/\* We do not store sensitive prompt data or full generated output by \*\/default for privacy, \/\/ unless strictly required\. We'll store basic metadata\. \}/g, "/* We do not store sensitive prompt data or full generated output by default for privacy, unless strictly required. We'll store basic metadata. */ }");
c = c.replace(/\/\* Keep last 100 entries \*\/const /g, "/* Keep last 100 entries */\nconst ");
fs.writeFileSync('src/services/storageService.ts', c);
