const fs = require('fs');

function replace(file, from, to) {
  let c = fs.readFileSync(file, 'utf8');
  c = c.replace(from, to);
  fs.writeFileSync(file, c);
}

replace('src/components/tools/ConfigurableAiTool.tsx', 
  /^default options from tool config /m, 
  "/* default options from tool config */ ");
replace('src/components/tools/ConfigurableAiTool.tsx',
  /^let finalPrompt/m,
  "let finalPrompt"); // Wait, let's see what is on line 3.

