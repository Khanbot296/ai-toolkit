const fs = require('fs');
let c = fs.readFileSync('src/index.css', 'utf8');

c = c.replace(
  "--color-ai-muted-text: #878097;",
  "--color-ai-muted-text: #4B4458;\n  --color-ai-meta-text: #5F5870;"
);

fs.writeFileSync('src/index.css', c);
