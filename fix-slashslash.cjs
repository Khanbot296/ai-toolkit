const fs = require('fs');

function fixFile(file) {
  let c = fs.readFileSync(file, 'utf8');
  // Replace all // comments with block comments
  c = c.replace(/\/\/ ([a-zA-Z0-9 _,:.\-\/\(\)\&\%]*?)\s+(?=(let|const|sWidth|sHeight|sX|sY|if|return|\}|\<|TOOLS_REGISTRY|import|export|class|function))/g, "/* $1 */\n");
  fs.writeFileSync(file, c);
}

fixFile('src/components/tools/ImageCropper.tsx');
fixFile('src/pages/AdminDashboardPage.tsx');

console.log("Fixed //");
